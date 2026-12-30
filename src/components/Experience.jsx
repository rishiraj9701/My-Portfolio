import React from 'react'
import { motion } from 'framer-motion'

const experiences = [
  {
    id: 'morfildotech-intern',
    period: 'Jun 2026 – Nov 2026',
    meta: 'Full-time',
    durationBadge: '6 Months',
    role: 'AI Full Stack Developer Intern',
    company: 'MorfildoTech Pvt. Ltd.',
    bullets: [
      'Built, shipped, and actively maintained end-to-end production modules across full-stack applications, bridging React interfaces with Node.js & Express REST APIs and ensuring ongoing reliability.',
      'Integrated AI-powered features and LLM workflows into product surfaces to automate repetitive tasks and improve user experience.',
      'Collaborated daily with senior engineers in an agile environment on code reviews, performance tuning, and shipping production-ready releases.',
    ],
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative w-full bg-[#F4F1EC] py-8 md:py-12 px-8 md:px-16 lg:px-24 select-text"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Eyebrow */}
        <div className="mb-6 md:mb-8">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="block text-xs uppercase tracking-[0.2em] font-normal text-[#141413]/50"
          >
            EXPERIENCE
          </motion.span>
        </div>

        {/* Subtly Tinted Inset Experience Card */}
        {experiences.map((item) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full rounded-xl bg-[#EAE5DB] border border-[#141413]/15 px-6 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12"
          >
            <div className="flex flex-col md:flex-row items-stretch">
              {/* Left Column (~20% on desktop): Period, Meta & Duration Badge */}
              <div className="w-full md:w-44 lg:w-[20%] shrink-0 md:pr-8 flex flex-col items-start">
                <span className="font-sans text-sm font-medium text-[#141413] tracking-tight">
                  {item.period}
                </span>
                <span className="mt-1 font-sans text-xs font-normal text-[#141413]/60 tracking-tight">
                  {item.meta}
                </span>
                <span className="mt-3.5 inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#141413]/[0.07] font-sans text-[11px] font-medium tracking-wide text-[#141413]/75">
                  {item.durationBadge}
                </span>
              </div>

              {/* Right Column (Remaining full width) with Timeline Divider & Dot */}
              <div className="relative flex-1 min-w-0 pt-6 mt-6 border-t border-[#141413]/15 md:pt-0 md:mt-0 md:border-t-0 md:border-l md:border-[#141413]/15 md:pl-8 lg:pl-10">
                {/* Small Muted Timeline Dot near top of vertical divider (desktop) */}
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -left-[4.5px] top-[7px] w-2 h-2 rounded-full bg-[#141413]/40 ring-4 ring-[#EAE5DB]"
                />

                <h3 className="font-sans text-2xl sm:text-[1.75rem] font-normal tracking-tight text-[#141413] leading-tight">
                  {item.role}
                </h3>
                <p className="mt-1 font-sans text-sm font-normal text-[#141413]/65 tracking-tight">
                  {item.company}
                </p>

                <ul className="mt-5 flex flex-col gap-3 w-full">
                  {item.bullets.map((bullet, idx) => (
                    <li
                      key={`${item.id}-bullet-${idx}`}
                      className="flex items-start gap-3 font-sans text-sm font-normal text-[#141413]/80 leading-relaxed w-full"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] w-1 h-1 rounded-full bg-[#141413]/45 shrink-0"
                      />
                      <span className="flex-1">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
