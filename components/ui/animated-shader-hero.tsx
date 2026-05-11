'use client'

import { useEffect, useRef } from 'react'

// Fullscreen quad — two triangles covering clip space
const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

// Domain-warped FBM fluid shader
// Palette: #0d0d0d base, #4fc3f7 accent wisps kept dark so text stays readable
const FRAG = `
precision highp float;

uniform float u_time;
uniform vec2  u_res;

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float hash(vec2 p) {
  p  = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i),             hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// 5-octave FBM with rotation between octaves
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p  = rot(0.37) * p * 2.07;
    a *= 0.5;
  }
  return v;
}

void main() {
  // Normalized coords centered on screen
  vec2 uv = (gl_FragCoord.xy * 2.0 - u_res) / min(u_res.x, u_res.y);
  float t  = u_time * 0.11;

  // Two levels of domain warping
  vec2 q = vec2(
    fbm(uv + t * 0.8),
    fbm(uv + vec2(5.2, 1.3))
  );
  vec2 r = vec2(
    fbm(uv + 4.0 * q + vec2(1.7, 9.2) + t * 0.14),
    fbm(uv + 4.0 * q + vec2(8.3, 2.8) + t * 0.12)
  );
  float f = fbm(uv + 4.5 * r);

  // Color mapping
  // bg:     #0d0d0d → (0.051, 0.051, 0.051)
  // mid:    dark teal bridge
  // accent: #4fc3f7 → (0.310, 0.765, 0.969) — kept at 60% brightness
  vec3 bg     = vec3(0.051, 0.051, 0.051);
  vec3 mid    = vec3(0.055, 0.130, 0.200);
  vec3 accent = vec3(0.310, 0.765, 0.969) * 0.58;

  vec3 col = mix(bg,  mid,    clamp(f * f * 3.2,        0.0, 1.0));
  col       = mix(col, accent, clamp(pow(f, 3.8) * 2.8, 0.0, 1.0));

  // Radial vignette — pull edges back to pure bg
  float vig = 1.0 - dot(uv * 0.42, uv * 0.42);
  col *= clamp(vig, 0.0, 1.0);

  // Keep overall brightness low — this is a background, not a hero image
  col = mix(bg, col, 0.78);

  gl_FragColor = vec4(col, 1.0);
}
`

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('[shader] compile error:', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

interface Props {
  children?: React.ReactNode
  className?: string
}

export function AnimatedShaderHero({ children, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef    = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Prefer webgl, fall back to experimental (Safari < 15)
    const gl = (
      canvas.getContext('webgl') ?? canvas.getContext('experimental-webgl')
    ) as WebGLRenderingContext | null
    if (!gl) return // non-WebGL browsers get the static dark bg

    // --- compile & link ---
    const vert = compileShader(gl, gl.VERTEX_SHADER,   VERT)
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vert || !frag) return

    const program = gl.createProgram()!
    gl.attachShader(program, vert)
    gl.attachShader(program, frag)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('[shader] link error:', gl.getProgramInfoLog(program))
      return
    }

    // --- fullscreen quad ---
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    gl.useProgram(program)

    const posLoc  = gl.getAttribLocation(program,  'a_pos')
    const timeLoc = gl.getUniformLocation(program, 'u_time')
    const resLoc  = gl.getUniformLocation(program, 'u_res')

    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    // --- resize (HiDPI aware) ---
    const dpr = Math.min(window.devicePixelRatio ?? 1, 2) // cap at 2× to keep GPU load sane
    const resize = () => {
      const w = Math.floor(canvas.clientWidth  * dpr)
      const h = Math.floor(canvas.clientHeight * dpr)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width  = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    // --- render loop ---
    const startMs = performance.now()
    const render = () => {
      const t = (performance.now() - startMs) / 1000
      gl.uniform1f(timeLoc, t)
      gl.uniform2f(resLoc, canvas.width, canvas.height)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      rafRef.current = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
      gl.deleteProgram(program)
      gl.deleteShader(vert)
      gl.deleteShader(frag)
      gl.deleteBuffer(buf)
    }
  }, [])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* WebGL canvas fills the container; bg-dark-bg is the non-WebGL fallback */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full bg-dark-bg"
        style={{ display: 'block' }}
      />
      {/* Content layer */}
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        {children}
      </div>
    </div>
  )
}
