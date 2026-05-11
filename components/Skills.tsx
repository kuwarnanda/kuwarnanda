'use client'

import { motion } from 'framer-motion'

const SKILL_CATEGORIES = [
  {
    title: 'CAD & Simulation',
    skills: ['SolidWorks (CSWA)', 'Onshape', 'AutoCAD', 'FEA'],
  },
  {
    title: 'Manufacturing & Prototyping',
    skills: ['3D Printing', 'Composite Fabrication', 'Design for Assembly', 'Hand Tools'],
  },
  {
    title: 'Programming & Controls',
    skills: ['Python', 'MATLAB', 'Microcontrollers', 'Wiring Schematics'],
  },
  {
    title: 'Engineering Tools',
    skills: ['Excel', 'Word', 'PowerPoint', 'Technical Documentation', 'BOM Development'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="bg-dark-gray">
      <div className="max-w-[1200px] mx-auto px-8 py-24">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Technical Skills
        </motion.h2>

        {SKILL_CATEGORIES.map((category, catIdx) => (
          <motion.div
            key={category.title}
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: catIdx * 0.1 }}
          >
            <div className="font-space-grotesk text-[1.2rem] font-semibold text-text-dark mb-4 pb-2 border-b-2 border-accent-blue inline-block">
              {category.title}
            </div>

            <div className="flex flex-wrap gap-4 mt-4">
              {category.skills.map((skill, skillIdx) => (
                <motion.span
                  key={skill}
                  className="px-5 py-2 bg-accent-blue text-dark-bg rounded-[20px] text-[0.9rem] font-medium cursor-default"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: catIdx * 0.1 + skillIdx * 0.05 }}
                  whileHover={{ y: -3, boxShadow: '0 5px 15px rgba(79,195,247,0.3)' }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
