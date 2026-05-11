'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaLinkedin, FaFileAlt } from 'react-icons/fa'
import { AnimatedShaderHero } from '@/components/ui/animated-shader-hero'

const PHRASES = ['Design & Simulation', 'Fabrication & Testing', 'Systems Thinker']

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentPhrase = PHRASES[phraseIndex]
    let timeout: NodeJS.Timeout

    if (!isDeleting) {
      if (displayText === currentPhrase) {
        timeout = setTimeout(() => setIsDeleting(true), 2000)
      } else {
        timeout = setTimeout(
          () => setDisplayText(currentPhrase.slice(0, displayText.length + 1)),
          100,
        )
      }
    } else {
      if (displayText === '') {
        setIsDeleting(false)
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length)
      } else {
        timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 50)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, phraseIndex, isDeleting])

  return (
    <AnimatedShaderHero
      className="h-screen mt-[60px]"
    >
      <motion.div
        className="px-6 text-center max-w-3xl"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        {/* Name */}
        <h1 className="font-space-grotesk text-[clamp(2.5rem,8vw,5rem)] font-bold text-text-dark mb-4 tracking-tight">
          Kuwar Nanda
        </h1>

        {/* Subtitle + typed phrase */}
        <div className="text-[1.2rem] text-text-light mb-2 min-h-[3em]">
          <span>Mechanical Engineering Student</span>
          <div className="text-accent-blue font-semibold min-h-[1.5em]">
            {displayText}
            <span className="animate-cursor-blink">|</span>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-[0.9rem] tracking-[0.12em] uppercase text-text-light opacity-50 mb-12">
          Design &nbsp;·&nbsp; Simulation &nbsp;·&nbsp; Fabrication
        </p>

        {/* CTA row */}
        <div className="flex gap-4 justify-center flex-wrap">
          <motion.a
            href="mailto:Kuwar.nanda24@gmail.com"
            whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(79,195,247,0.3)' }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center gap-2 px-7 py-3 bg-accent-blue text-dark-bg font-semibold rounded-[5px] text-[0.95rem] no-underline"
          >
            <FaEnvelope size={14} />
            Email Me
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/kuwar-nanda-5b6233331/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, backgroundColor: 'rgba(79,195,247,0.1)' }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center gap-2 px-7 py-3 bg-transparent border-2 border-accent-blue text-accent-blue font-semibold rounded-[5px] text-[0.95rem] no-underline"
          >
            <FaLinkedin size={14} />
            LinkedIn
          </motion.a>

          <motion.button
            whileHover={{ y: -2, backgroundColor: 'rgba(79,195,247,0.08)' }}
            transition={{ duration: 0.2 }}
            onClick={() =>
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2 px-7 py-3 bg-transparent border-2 border-[rgba(79,195,247,0.35)] text-text-light font-semibold rounded-[5px] text-[0.95rem] cursor-pointer font-inter border-solid"
          >
            <FaFileAlt size={14} />
            View Projects
          </motion.button>
        </div>
      </motion.div>
    </AnimatedShaderHero>
  )
}
