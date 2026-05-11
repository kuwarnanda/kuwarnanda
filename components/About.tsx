'use client'

import { motion } from 'framer-motion'
import { FaChartLine, FaHammer, FaTrophy, FaCertificate } from 'react-icons/fa'
import type { IconType } from 'react-icons'

const STATS: { icon: IconType; number: string; label: string }[] = [
  { icon: FaChartLine, number: '25+', label: 'FEA Simulations Run' },
  { icon: FaHammer, number: '3', label: 'Build-and-Test Projects' },
  { icon: FaTrophy, number: '1st', label: 'Place — EWB Case Competition' },
  { icon: FaCertificate, number: 'CSWA', label: 'SolidWorks Certified' },
]

export default function About() {
  return (
    <section id="about" className="max-w-[1200px] mx-auto px-8 py-24">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        About
      </motion.h2>

      <motion.p
        className="text-base leading-[1.8] text-text-light max-w-[800px] mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        I&apos;m a second-year Mechanical Engineering student at Western University with hands-on
        experience in SolidWorks CAD, FEA simulation, UAV fabrication, and prototype testing.
        I&apos;m drawn to projects that solve real problems — from water access in remote
        communities to designing systems that push physical limits. Currently seeking engineering
        internship opportunities for 2025–2026.
      </motion.p>

      <div className="grid gap-8 mt-12" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="text-center p-8 bg-[rgba(79,195,247,0.05)] rounded-lg border border-[rgba(79,195,247,0.1)] transition-colors duration-300 hover:border-accent-blue hover:bg-[rgba(79,195,247,0.1)]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <stat.icon className="text-[2.5rem] text-accent-blue mx-auto mb-4" />
            <div className="text-[1.8rem] font-bold text-accent-blue mb-2">{stat.number}</div>
            <div className="text-[0.9rem] text-text-light">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
