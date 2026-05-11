'use client'

import { motion } from 'framer-motion'

const EXPERIENCES = [
  {
    role: 'Mechanical Engineering Team Member',
    company: 'Western Aero Design • Sep 2024 – Present',
    description:
      'CAD design in SolidWorks, FEA simulation, UAV prototype fabrication (foam-core + 3D printing), preparing for SAE Aero Design West competition.',
  },
  {
    role: '1st Place — EWB Case Competition',
    company: 'EWBW × Trojan Technologies • Jan 2026',
    description:
      'DFMEA on UV water disinfection system, AI-augmented failure analysis, 5-prompt validation methodology for expanding and verifying failure modes.',
  },
  {
    role: 'Sales Associate',
    company: 'Walmart Canada • Aug 2023 – Present',
    description:
      'Reliability in fast-paced environment, inventory management, customer service while balancing full academic workload.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="bg-dark-gray">
      <div className="max-w-[1200px] mx-auto px-8 py-24">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>

        <div className="relative py-8">
          {/* Vertical timeline line */}
          <div className="absolute left-[30px] top-0 bottom-0 w-[2px] bg-accent-blue" />

          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.role}
              className="ml-[100px] mb-12 relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Dot */}
              <div className="absolute left-[-88px] top-0 w-9 h-9 bg-dark-gray border-[3px] border-accent-blue rounded-full" />

              <div className="bg-card-bg p-6 rounded-lg border-l-[3px] border-accent-blue">
                <div className="font-space-grotesk text-[1.1rem] font-bold text-accent-blue mb-2">
                  {exp.role}
                </div>
                <div className="text-[0.85rem] text-text-light mb-4">{exp.company}</div>
                <div className="text-[0.95rem] text-text-light leading-[1.6]">
                  {exp.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
