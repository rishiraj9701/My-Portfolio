import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const words = [
  { text: 'I' },
  { text: 'believe' },
  { text: 'great' },
  { text: 'software,', isSerif: true },
  { text: 'lives' },
  { text: 'at' },
  { text: 'the' },
  { text: 'intersection' },
  { text: 'of' },
  { text: 'rigorous', isSerif: true },
  { text: 'engineering' },
  { text: 'and' },
  { text: 'thoughtful', isSerif: true },
  { text: 'interaction' },
  { text: 'design.' },
  { text: 'Rather' },
  { text: 'than' },
  { text: 'treating' },
  { text: 'frontend' },
  { text: 'and' },
  { text: 'backend' },
  { text: 'as' },
  { text: 'separate' },
  { text: 'silos,' },
  { text: 'I' },
  { text: 'approach' },
  { text: 'every' },
  { text: 'system' },
  { text: 'end-to-end' },
  { text: '—' },
  { text: 'from' },
  { text: 'relational' },
  { text: 'schemas' },
  { text: 'and' },
  { text: 'resilient' },
  { text: 'APIs' },
  { text: 'to' },
  { text: 'fluid' },
  { text: 'motion' },
  { text: 'and' },
  { text: 'scalable' },
  { text: 'interfaces.' },
  { text: 'Obsessed', isSerif: true },
  { text: 'with' },
  { text: 'fast' },
  { text: 'runtimes,' },
  { text: 'clean' },
  { text: 'codebases,' },
  { text: 'and' },
  { text: 'the' },
  { text: 'subtle' },
  { text: 'details' },
  { text: 'that' },
  { text: 'make' },
  { text: 'software' },
  { text: 'stand' },
  { text: 'out.', isSerif: true },
]

const ledger = [
  {
    label: 'DISCIPLINE',
    value: 'Full-Stack Web & UI',
  },
  {
    label: 'CORE STACK',
    value: 'React, Next.js, TypeScript, Node, PostgreSQL',
  },
  {
    label: 'EDUCATION',
    value: 'B.Tech CSE (AI/ML) • 2027',
  },
  {
    label: 'STATUS',
    value: 'Open to Internships & Roles',
    hasStatusDot: true,
  },
]

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1])

  return (
    <span className="relative inline-block mr-[0.26em] my-[0.04em]">
      <motion.span
        style={{ opacity }}
        className={
          word.isSerif
            ? 'font-serif italic font-normal text-[#141413] tracking-normal inline-block'
            : 'font-sans font-normal text-[#141413] inline-block'
        }
      >
        {word.text}
      </motion.span>
    </span>
  )
}

export default function About() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  })

  const totalWords = words.length

  return (
    <section
      ref={containerRef}
      id="about"
      aria-label="About Statement"
      className="relative w-full bg-[#F4F1EC] pt-28 md:pt-36 pb-12 md:pb-16 px-8 md:px-16 lg:px-24 select-text"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (lg:col-span-8): Mixed-Font Scroll-Reveal Statement */}
          <div className="lg:col-span-8">
            <span className="block text-xs uppercase tracking-[0.2em] font-normal text-[#141413]/50 mb-6">
              ABOUT
            </span>
            <p className="font-sans font-normal text-[#141413] text-2xl sm:text-3xl md:text-4xl lg:text-[2.55rem] leading-[1.35] tracking-[-0.015em] flex flex-wrap items-baseline">
              {words.map((word, i) => {
                const start = i / totalWords
                const end = start + 1 / totalWords
                return (
                  <Word
                    key={`about-word-${i}-${word.text}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                )
              })}
            </p>
          </div>

          {/* Right Column (lg:col-span-4): Original Swiss Index Ledger */}
          <div className="lg:col-span-4 lg:pt-2">
            <div className="divide-y divide-[#141413]/12 border-y border-[#141413]/12">
              {ledger.map((item) => (
                <div key={item.label} className="py-4 flex flex-col gap-1.5">
                  <span className="text-[11px] font-sans font-medium uppercase tracking-[0.18em] text-[#141413]/50">
                    {item.label}
                  </span>
                  <span className="text-sm font-sans font-medium text-[#141413] flex items-center gap-2">
                    {item.hasStatusDot && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                    )}
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Minimal Editorial CTAs Below Ledger */}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 text-sm font-sans font-medium text-[#141413] hover:text-[#141413]/70 transition-colors"
              >
                <span>View selected work</span>
                <span className="w-12 h-[1px] bg-[#141413] origin-left scale-x-[0.67] group-hover:scale-x-100 transition-transform duration-300 will-change-transform" />
                <span className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                  ↗
                </span>
              </a>

              <a
                href="/resume.pdf"
                download="Rishi-Raj-Shukla-Resume.pdf"
                className="group inline-flex items-center gap-1.5 text-sm font-sans font-medium text-[#141413] hover:text-[#141413]/70 transition-colors"
              >
                <span>Resume</span>
                <span className="transform group-hover:translate-y-0.5 transition-transform duration-300">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
