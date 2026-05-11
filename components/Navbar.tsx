'use client'

import { useState } from 'react'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const close = () => setIsOpen(false)

  return (
    <nav className="fixed top-0 w-full bg-[rgba(13,13,13,0.95)] backdrop-blur-[10px] px-8 py-4 z-[1000] border-b border-[rgba(79,195,247,0.1)]">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center">
        <a href="#" className="font-space-grotesk text-2xl font-bold text-accent-blue no-underline">
          KN
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex list-none gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="text-text-light no-underline text-[0.95rem] transition-colors duration-300 hover:text-accent-blue relative group"
              >
                {label}
                <span className="absolute bottom-[-5px] left-0 w-0 h-[2px] bg-accent-blue transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="flex md:hidden flex-col gap-[5px] cursor-pointer bg-transparent border-none p-0"
          onClick={() => setIsOpen((o) => !o)}
          aria-label="Toggle navigation menu"
        >
          <span
            className="block w-[25px] h-[3px] bg-accent-blue rounded-sm transition-all duration-300"
            style={isOpen ? { transform: 'rotate(45deg) translate(5px, 7px)' } : {}}
          />
          <span
            className="block w-[25px] h-[3px] bg-accent-blue rounded-sm transition-all duration-300"
            style={isOpen ? { opacity: 0 } : {}}
          />
          <span
            className="block w-[25px] h-[3px] bg-accent-blue rounded-sm transition-all duration-300"
            style={isOpen ? { transform: 'rotate(-45deg) translate(5px, -7px)' } : {}}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <ul className="md:hidden fixed top-[60px] left-0 w-full h-[calc(100vh-60px)] bg-[rgba(13,13,13,0.98)] flex flex-col gap-0 p-8 list-none">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={close}
                className="block py-4 text-[1.1rem] text-text-light no-underline border-b border-[rgba(79,195,247,0.1)] hover:text-accent-blue transition-colors duration-300"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
