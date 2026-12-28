import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const copyTimerRef = useRef(null)
  const submitTimerRef = useRef(null)

  const email = 'work.rishirajshukla@gmail.com'

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = email
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'absolute'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard write unavailable or blocked by browser permissions
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Inquiry from ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer')
    setIsSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    if (submitTimerRef.current) clearTimeout(submitTimerRef.current)
    submitTimerRef.current = setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section
      id="contact"
      aria-label="Contact Section"
      className="relative w-full bg-[#F4F1EC] text-[#141413] py-24 md:py-32 px-8 md:px-16 lg:px-24 select-text mt-0"
    >
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* ========================================================= */}
          {/* LEFT COLUMN: Editorial Details & Social Links (6 cols)     */}
          {/* ========================================================= */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Eyebrow */}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block font-sans text-xs uppercase tracking-[0.2em] font-normal text-[#141413]/50 mb-7 md:mb-8"
            >
              CONTACT
            </motion.span>

            {/* Main Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.08] text-[#141413]"
            >
              Let's build something <span className="font-serif italic font-normal">meaningful</span> together.
            </motion.h2>

            {/* Direct Email & Copy Action */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 md:mt-16 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <a
                href={`mailto:${email}`}
                className="font-sans text-lg sm:text-2xl font-normal text-[#141413] hover:opacity-65 transition-opacity"
              >
                {email}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="font-sans px-5 py-2.5 rounded-full border border-[#141413]/20 text-xs uppercase tracking-[0.16em] text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EC] transition-colors cursor-pointer focus:outline-none"
              >
                {copied ? 'Copied' : 'Copy Email'}
              </button>
            </motion.div>

            {/* Minimal Supporting Note */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 font-sans text-sm text-[#141413]/65 max-w-xl leading-relaxed"
            >
              Open to Frontend and Full-Stack engineering roles, internships, and project collaborations. Based in Delhi, India — working worldwide.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 md:mt-12 flex items-center gap-6 font-sans text-xs uppercase tracking-[0.18em] font-medium text-[#141413]"
            >
              <a
                href="https://github.com/rishiraj9701"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60 transition-opacity"
              >
                GITHUB ↗
              </a>
              <a
                href="https://linkedin.com/in/workrishirajshukla"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60 transition-opacity"
              >
                LINKEDIN ↗
              </a>
              <a
                href="/resume.pdf"
                download="Rishi-Raj-Shukla-Resume.pdf"
                className="hover:opacity-60 transition-opacity"
              >
                RESUME ↓
              </a>
            </motion.div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: Minimalist Architectural Contact Form (6 cols) */}
          {/* ========================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 w-full lg:pt-8"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-10 md:gap-11 w-full">
              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#141413]/55"
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-[#141413]/20 focus:border-[#141413] py-3 font-sans text-base text-[#141413] placeholder:text-[#141413]/30 outline-none transition-colors"
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#141413]/55"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b border-[#141413]/20 focus:border-[#141413] py-3 font-sans text-base text-[#141413] placeholder:text-[#141413]/30 outline-none transition-colors"
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#141413]/55"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tell me about your project, role, or idea..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full min-h-[130px] bg-transparent border-b border-[#141413]/20 focus:border-[#141413] py-3 font-sans text-base text-[#141413] placeholder:text-[#141413]/30 outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button & Confirmation Feedback */}
              <div className="pt-4 md:pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-full bg-[#141413] text-[#F4F1EC] font-sans text-xs uppercase tracking-[0.18em] font-medium hover:opacity-85 transition-opacity cursor-pointer focus:outline-none"
                >
                  SEND MESSAGE →
                </button>

                {isSubmitted && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-sans text-xs text-[#141413]/70 font-medium"
                  >
                    Message sent — I'll get back to you soon.
                  </motion.span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
