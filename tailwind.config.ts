import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0d0d0d',
        'accent-blue': '#4fc3f7',
        'accent-blue-light': '#81d4fa',
        'dark-gray': '#1a1a1a',
        'card-bg': '#161616',
        'text-light': '#b0b0b0',
        'text-dark': '#ffffff',
        'footer-bg': '#0a0a0a',
      },
      fontFamily: {
        inter: ['var(--font-inter)', 'Inter', 'sans-serif'],
        'space-grotesk': ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif'],
      },
      keyframes: {
        gridMove: {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(50px, 50px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        spotlight: {
          '0%': { opacity: '0', transform: 'translate(-72%, -62%) scale(0.5)' },
          '100%': { opacity: '1', transform: 'translate(-50%, -40%) scale(1)' },
        },
      },
      animation: {
        'grid-move': 'gridMove 20s linear infinite',
        'cursor-blink': 'blink 1s step-end infinite',
        'spotlight': 'spotlight 2s ease 0.75s 1 forwards',
      },
    },
  },
  plugins: [],
}

export default config
