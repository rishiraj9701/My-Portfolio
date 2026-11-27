import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const words = ['Designing', 'Developing', 'Deploying', 'rishi.']

export default function Preloader({ onComplete }) {
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  // Cycle through developer sequence with comfortable ~360ms dwell time
  useEffect(() => {
    if (index === words.length - 1) return

    const timeout = setTimeout(() => {
      setIndex((prev) => prev + 1)
    }, 360)

    return () => clearTimeout(timeout)
  }, [index])

  // Continuous progress counter from 00 to 100 synced to ~1.4s with smooth easeInOut
  useEffect(() => {
    let frameId
    let doneTimeout
    const startTime = performance.now()
    const duration = 1400

    const easeInOutCubic = (t) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    }

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime
      const progressRatio = Math.min(elapsed / duration, 1)
      const easedProgress = easeInOutCubic(progressRatio)
      const currentProgress = Math.min(Math.round(easedProgress * 100), 100)
      setProgress(currentProgress)

      if (progressRatio < 1) {
        frameId = requestAnimationFrame(updateCounter)
      } else {
        // Brief hold on final "rishi." mark for ~150ms before split-shutter opens
        doneTimeout = setTimeout(() => {
          if (onComplete) onComplete()
        }, 150)
      }
    }

    frameId = requestAnimationFrame(updateCounter)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      if (doneTimeout) clearTimeout(doneTimeout)
    }
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-50 pointer-events-none select-none overflow-hidden">
      {/* Left Shutter Panel */}
      <motion.div
        initial={{ x: '0%' }}
        exit={{
          x: '-100%',
          transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
        }}
        className="fixed top-0 left-0 w-1/2 h-full bg-[#141517] z-40 pointer-events-auto"
      />

      {/* Right Shutter Panel */}
      <motion.div
        initial={{ x: '0%' }}
        exit={{
          x: '100%',
          transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
        }}
        className="fixed top-0 right-0 w-1/2 h-full bg-[#141517] z-40 pointer-events-auto"
      />

      {/* Center Typographic Sequence & Hairline Progress Bar */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        exit={{
          opacity: 0,
          scale: 0.96,
          transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] },
        }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="flex flex-col items-center justify-center">
          {/* Main Word Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={words[index]}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 text-white font-sans font-medium tracking-tight text-3xl sm:text-4xl md:text-5xl"
            >
              <span>{words[index]}</span>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.85)]" />
            </motion.div>
          </AnimatePresence>

          {/* Minimal hairline progress bar directly underneath (GPU-composited scaleX, zero layout reflow) */}
          <div className="w-36 sm:w-44 h-[2px] bg-white/15 rounded-full overflow-hidden mt-6">
            <div
              className="h-full w-full bg-white rounded-full origin-left will-change-transform"
              style={{
                transform: `scaleX(${progress / 100})`,
                transition: 'transform 75ms ease-out',
              }}
            />
          </div>
        </div>

        {/* Crisp tabular counter in bottom-right corner */}
        <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 flex items-center gap-2.5 text-white/50 font-sans font-medium text-xs md:text-sm tracking-widest tabular-nums uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span>{String(progress).padStart(2, '0')}%</span>
        </div>
      </motion.div>
    </div>
  )
}
