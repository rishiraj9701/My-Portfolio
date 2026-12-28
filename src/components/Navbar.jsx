import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Home', href: '#home', number: '01' },
  { label: 'About', href: '#about', number: '02' },
  { label: 'Work', href: '#work', number: '03' },
  { label: 'Contact', href: '#contact', number: '04' },
]

const brandLetters = ['r', 'i', 's', 'h', 'i', '.']

const letterBounceVariants = {
  initial: { y: 0, scale: 1 },
  hover: (i) => ({
    y: [0, -5, 1, 0],
    scale: [1, 1.12, 0.97, 1],
    transition: {
      duration: 0.45,
      delay: i * 0.035,
      ease: 'easeOut',
    },
  }),
}

export default function Navbar({ isOpen, setIsOpen }) {
  const [isPastHero, setIsPastHero] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Threshold: ~80% of window height (transitioning out of Hero section)
      const threshold = window.innerHeight * 0.8
      setIsPastHero(window.scrollY > threshold)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, setIsOpen])

  const handleBrandClick = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => {
      window.location.reload()
    }, 100)
  }

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setIsOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* 1. Fixed Top-Left Brand Mark with Dynamic Hero-to-Alabaster Contrast & Bubbly Hover */}
      <motion.button
        type="button"
        initial="initial"
        whileHover="hover"
        whileTap={{ scale: 0.94 }}
        onClick={handleBrandClick}
        aria-label="Reload page and scroll to top"
        className={`fixed top-6 left-6 md:top-8 md:left-10 z-50 font-sans font-bold tracking-[-0.04em] text-2xl sm:text-[26px] leading-none select-none inline-flex items-baseline cursor-pointer focus:outline-none transition-colors duration-300 ${
          isPastHero && !isOpen
            ? 'text-[#141413]'
            : 'text-white'
        }`}
      >
        {brandLetters.map((char, index) => (
          <motion.span
            key={`brand-char-${index}`}
            custom={index}
            variants={letterBounceVariants}
            className="inline-block will-change-transform origin-bottom"
          >
            {char}
          </motion.span>
        ))}
      </motion.button>

      {/* 2. Always-Floating Top-Right Hamburger / Inverted Close Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        className={`fixed top-6 right-6 md:top-8 md:right-10 z-50 w-12 h-12 rounded-full flex flex-col items-center justify-center gap-1.5 shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer focus:outline-none ${
          isOpen
            ? 'bg-[#F4F1EC] text-[#141413] hover:bg-[#EAE5DC]'
            : 'bg-[#141413] text-[#F4F1EC]'
        }`}
      >
        <span
          className={`w-5 h-[1.5px] transition-all duration-300 origin-center ${
            isOpen ? 'bg-[#141413] rotate-45 translate-y-[4.5px]' : 'bg-[#F4F1EC]'
          }`}
        />
        <span
          className={`w-5 h-[1.5px] transition-all duration-300 ${
            isOpen ? 'opacity-0 scale-x-0' : 'bg-[#F4F1EC] opacity-100 scale-x-100'
          }`}
        />
        <span
          className={`w-5 h-[1.5px] transition-all duration-300 origin-center ${
            isOpen ? 'bg-[#141413] -rotate-45 -translate-y-[4.5px]' : 'bg-[#F4F1EC]'
          }`}
        />
      </button>

      {/* 2. Half-Page Animated Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Subtle Dimmed Backdrop */}
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-[#141413]/40 backdrop-blur-[2px]"
            />

            {/* Half-Screen Drawer Panel */}
            <motion.aside
              key="nav-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 h-full w-full sm:w-1/2 z-40 bg-[#141413] text-[#F4F1EC] border-l border-[#F4F1EC]/15 shadow-2xl flex flex-col justify-between p-8 sm:p-12 md:p-16 select-text overflow-y-auto"
            >
              {/* Top: Header & Nav Links */}
              <div className="pt-8 sm:pt-4">
                <div className="font-sans text-xs uppercase tracking-[0.22em] text-[#F4F1EC]/50 mb-10 md:mb-14">
                  NAVIGATION
                </div>

                <nav className="flex flex-col gap-6 md:gap-8">
                  {navItems.map((item, i) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.15 + i * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="group inline-flex items-baseline gap-4 text-4xl sm:text-5xl md:text-6xl font-sans font-normal tracking-tight text-[#F4F1EC] hover:text-[#F4F1EC]/65 transition-colors"
                      >
                        <span className="text-xs font-sans font-medium text-[#F4F1EC]/45 tracking-widest tabular-nums">
                          {item.number}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Bottom: Minimal Divider & Connect Info */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="pt-8 mt-12 border-t border-[#F4F1EC]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-xs uppercase tracking-wider text-[#F4F1EC]/60"
              >
                <div className="text-sm font-sans normal-case tracking-normal text-[#F4F1EC]/85">
                  <span className="font-serif italic text-base">Let's connect</span> — Open for roles
                </div>
                <div className="flex items-center gap-5">
                  <a
                    href="https://github.com/rishiraj9701"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F4F1EC] transition-colors"
                  >
                    GITHUB ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/workrishirajshukla/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F4F1EC] transition-colors"
                  >
                    LINKEDIN ↗
                  </a>
                  <a
                    href="/resume.pdf"
                    download="Rishi-Raj-Shukla-Resume.pdf"
                    className="hover:text-[#F4F1EC] transition-colors"
                  >
                    RESUME ↓
                  </a>
                </div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
