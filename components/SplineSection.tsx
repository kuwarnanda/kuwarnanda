'use client'

import { motion } from 'framer-motion'
import { SplineScene } from '@/components/ui/splite'
import { Card } from '@/components/ui/card'
import { Spotlight } from '@/components/ui/spotlight'

const TAGS = ['SolidWorks', 'FEA', 'Onshape', '3D Design']

export default function SplineSection() {
  return (
    <section className="bg-dark-bg py-16 px-4 md:px-8">
      <motion.div
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Card className="w-full md:h-[500px] bg-dark-bg border-[rgba(79,195,247,0.12)] relative overflow-hidden shadow-none">
          {/* Aceternity spotlight sweep */}
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="white"
          />

          <div className="flex flex-col md:flex-row h-full">
            {/* Left — text content */}
            <div className="flex-1 p-8 md:p-12 relative z-10 flex flex-col justify-center">
              <p className="text-[0.75rem] tracking-[0.15em] uppercase text-accent-blue opacity-70 mb-4 font-medium">
                Interactive 3D
              </p>

              <h2 className="font-space-grotesk text-[2rem] md:text-[2.8rem] font-bold text-text-dark tracking-tight leading-[1.1]">
                Engineering<br />
                <span className="text-accent-blue">in Motion</span>
              </h2>

              <p className="mt-5 text-text-light text-[0.95rem] leading-[1.8] max-w-[340px]">
                Every system starts as a 3D problem — solved through simulation, fabrication, and iteration. Drag and explore the scene.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.75rem] px-3 py-1 bg-[rgba(79,195,247,0.08)] border border-[rgba(79,195,247,0.25)] rounded-sm text-accent-blue font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-8 text-[0.75rem] text-text-light opacity-40">
                ↗ Drag to interact with the scene
              </p>
            </div>

            {/* Right — Spline 3D scene */}
            <div className="flex-1 relative min-h-[320px] md:min-h-0">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </Card>
      </motion.div>
    </section>
  )
}
