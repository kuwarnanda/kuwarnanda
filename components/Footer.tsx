'use client'

import { FaEnvelope, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-footer-bg py-8 px-8 text-center text-text-light text-[0.9rem] border-t border-[rgba(79,195,247,0.1)]">
      <p>© 2025 Kuwar Nanda · Mechanical Engineering @ Western University</p>
      <div className="flex justify-center gap-6 mt-4">
        <a
          href="mailto:Kuwar.nanda24@gmail.com"
          className="text-accent-blue no-underline transition-colors duration-300 hover:text-accent-blue-light inline-flex items-center gap-1"
        >
          <FaEnvelope /> Email
        </a>
        <a
          href="https://www.linkedin.com/in/kuwar-nanda-5b6233331/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-blue no-underline transition-colors duration-300 hover:text-accent-blue-light inline-flex items-center gap-1"
        >
          <FaLinkedin /> LinkedIn
        </a>
      </div>
    </footer>
  )
}
