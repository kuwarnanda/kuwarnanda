'use client'

import { motion } from 'framer-motion'
import { FaCertificate, FaShieldAlt } from 'react-icons/fa'
import type { IconType } from 'react-icons'

const CERTS: { icon: IconType; name: string }[] = [
  { icon: FaCertificate, name: 'SolidWorks CAD Design Associate (CSWA)' },
  { icon: FaCertificate, name: 'Onshape — Introduction to Part Design' },
  { icon: FaCertificate, name: 'Onshape — Introduction to Assembly Design' },
  { icon: FaShieldAlt, name: 'WHMIS Training (2024–2027)' },
]

export default function Certifications() {
  return (
    <section id="certifications" className="max-w-[1200px] mx-auto px-8 py-24">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Certifications
      </motion.h2>

      <div className="grid gap-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {CERTS.map((cert, i) => (
          <motion.div
            key={cert.name}
            className="bg-card-bg border border-[rgba(79,195,247,0.1)] rounded-lg p-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{
              y: -5,
              borderColor: '#4fc3f7',
              backgroundColor: 'rgba(79,195,247,0.05)',
            }}
          >
            <cert.icon className="text-[2rem] text-accent-blue mx-auto mb-4" />
            <div className="font-space-grotesk text-[0.95rem] font-semibold text-text-dark">
              {cert.name}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
