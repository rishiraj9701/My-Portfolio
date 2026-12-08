import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LETTERS = ['r', 'i', 's', 'h', 'i']

export default function Footer({ isMenuOpen = false }) {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('about')
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect()
        // Appears once the user scrolls past the end of the About section
        setShowBackToTop(rect.bottom <= window.innerHeight)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className="overflow-hidden relative pt-12 md:pt-16 pb-0 mb-0 w-full flex flex-col items-center justify-end select-none text-[#141413]"
      style={{
        background: 'linear-gradient(to top, #C1B39F 0%, #D7CBB9 42%, #EAE3D8 76%, #F4F1EC 100%)',
      }}
    >
      {/* Centered Wordmark with Locked 10% Bottom Cut-Off (90% Clearly Visible) */}
      <div className="w-full flex justify-center items-end overflow-hidden select-none pointer-events-none translate-y-[10%]">
        <div className="font-sans font-bold tracking-[-0.045em] leading-[0.74] text-[28vw] sm:text-[27vw] md:text-[25vw] text-[#141413] text-center inline-flex justify-center items-end select-none pointer-events-auto">
          {LETTERS.map((char, index) => (
            <motion.span
              key={`rishi-letter-${index}`}
              whileHover={{
                y: -10,
                transition: { type: 'spring', stiffness: 340, damping: 24 },
              }}
              className="inline-block cursor-default will-change-transform"
            >
              {char}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Bottom-Right Back to Top Icon Button - Visible Past About Section */}
      <AnimatePresence>
        {showBackToTop && !isMenuOpen && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 md:bottom-10 md:right-12 z-40 w-11 h-11 rounded-full bg-[#F4F1EC]/90 backdrop-blur-sm border border-[#141413]/20 text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EC] hover:border-[#141413] shadow-sm flex items-center justify-center transition-colors duration-300 cursor-pointer focus:outline-none"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  )
}
