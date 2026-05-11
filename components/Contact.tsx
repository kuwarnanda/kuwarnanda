'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaLinkedin, FaPhone } from 'react-icons/fa'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="bg-dark-gray text-center">
      <div className="max-w-[1200px] mx-auto px-8 py-24">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Let&apos;s Connect
        </motion.h2>

        <motion.p
          className="text-[1.1rem] text-text-light mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Open to internship opportunities — let&apos;s collaborate on solving real engineering
          challenges.
        </motion.p>

        <motion.div
          className="flex gap-4 justify-center flex-wrap mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.a
            href="mailto:Kuwar.nanda24@gmail.com"
            className="px-8 py-4 rounded-[5px] font-semibold no-underline inline-flex items-center gap-2 text-[0.95rem] bg-accent-blue text-dark-bg"
            whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(79,195,247,0.3)' }}
          >
            <FaEnvelope /> Email
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/kuwar-nanda-5b6233331/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-[5px] font-semibold no-underline inline-flex items-center gap-2 text-[0.95rem] bg-transparent border-2 border-accent-blue text-accent-blue"
            whileHover={{ y: -2, backgroundColor: 'rgba(79,195,247,0.1)' }}
          >
            <FaLinkedin /> LinkedIn
          </motion.a>
          <motion.a
            href="tel:+15196152598"
            className="px-8 py-4 rounded-[5px] font-semibold no-underline inline-flex items-center gap-2 text-[0.95rem] bg-transparent border-2 border-accent-blue text-accent-blue"
            whileHover={{ y: -2, backgroundColor: 'rgba(79,195,247,0.1)' }}
          >
            <FaPhone /> Call
          </motion.a>
        </motion.div>

        <motion.div
          className="max-w-[600px] mx-auto bg-card-bg p-8 rounded-lg border border-[rgba(79,195,247,0.1)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h3 className="text-text-dark text-xl font-semibold mb-6">Send a Message</h3>

          {submitted ? (
            <motion.p
              className="text-accent-blue text-lg py-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Thanks for reaching out! I&apos;ll get back to you soon.
            </motion.p>
          ) : (
            <form onSubmit={handleSubmit} className="text-left">
              <div className="mb-6">
                <label className="block mb-2 text-text-dark font-medium text-[0.9rem]" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="form-input"
                />
              </div>

              <div className="mb-6">
                <label className="block mb-2 text-text-dark font-medium text-[0.9rem]" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="form-input"
                />
              </div>

              <div className="mb-6">
                <label
                  className="block mb-2 text-text-dark font-medium text-[0.9rem]"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="form-input resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-accent-blue text-dark-bg border-none rounded-[5px] font-semibold text-base cursor-pointer transition-all duration-300 hover:bg-accent-blue-light hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(79,195,247,0.3)] font-inter"
              >
                Send Message
              </button>

              <p className="text-text-light text-[0.85rem] mt-4">
                This form is a UI prototype. To enable email delivery, integrate with Formspree or
                a backend service.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
