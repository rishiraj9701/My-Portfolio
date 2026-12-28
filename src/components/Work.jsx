import React, { useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

const categories = ['All', 'Full-Stack', 'Frontend', 'AI / ML']

const projects = [
  {
    id: 'flowgrid',
    title: 'FlowGrid',
    category: 'Full-Stack',
    description: 'Multi-workspace project management SaaS powered by RBAC and PostgreSQL',
    stack: 'React • Node.js • PostgreSQL',
    image: '/images/flowgrid.webp',
    liveUrl: 'https://flowgrid-gamma.vercel.app/',
    githubUrl: 'https://github.com/rishiraj9701/Flowgrid',
  },
  {
    id: 'inboxtrack',
    title: 'InboxTrack',
    category: 'Full-Stack',
    description: 'Automated job application tracker with Gmail OAuth sync and Prisma',
    stack: 'Next.js • TypeScript • PostgreSQL • Prisma',
    image: '/images/inboxtrack.webp',
    liveUrl: 'https://inboxtrack.vercel.app',
    githubUrl: 'https://github.com/rishiraj9701/InboxTrack',
  },
  {
    id: 'emotion-v2',
    title: 'Emotion Detection System V2',
    category: 'AI / ML',
    description: 'Real-time facial emotion detector built with FastAPI and TensorFlow inference',
    stack: 'Python • FastAPI • TensorFlow',
    image: null,
    liveUrl: null,
    githubUrl: 'https://github.com/rishiraj9701/Emotion-Detection-System-V2',
  },
  {
    id: 'shelf',
    title: 'Shelf',
    category: 'Frontend',
    description: 'Cross-device synced bookmark manager and launcher with QR sync and curated collections',
    stack: 'React • TypeScript • Tailwind CSS • Sync',
    image: '/images/shelf.webp',
    previewBg: 'bg-[#121214]',
    imageClass: 'w-full h-full object-cover object-top',
    liveUrl: 'https://shelf-bookmark.vercel.app/',
    githubUrl: 'https://github.com/rishiraj9701/shelf',
  },
  {
    id: 'flothe',
    title: 'Flothe',
    category: 'Frontend',
    description: 'Interactive café landing page with Next.js and Framer Motion choreography',
    stack: 'Next.js • Framer Motion • Tailwind',
    image: '/images/flothe.webp',
    liveUrl: 'https://flothe.vercel.app',
    githubUrl: 'https://github.com/rishiraj9701/Flothe',
  },
  {
    id: 'billbox',
    title: 'Billbox Invoicing',
    category: 'Frontend',
    description: 'SaaS invoicing landing page engineered with GSAP timelines and TypeScript',
    stack: 'React • TypeScript • GSAP',
    image: '/images/billbox.webp',
    liveUrl: 'https://billbox-invoicing.vercel.app',
    githubUrl: 'https://github.com/rishiraj9701/billbox-invoicing',
  },
  {
    id: 'retro-cassette',
    title: 'Retro Cassette Player',
    category: 'Frontend',
    description: 'Nostalgic cassette music player powered by Web Audio API synthesis',
    stack: 'React • Tailwind CSS • Web Audio API',
    image: '/images/audio-player.webp',
    liveUrl: 'https://audio-player-chi-three.vercel.app/',
    githubUrl: null,
  },
]

export default function Work() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22, mass: 0.6 })
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22, mass: 0.6 })

  useEffect(() => {
    const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    setIsTouchDevice(touch)
    if (touch) return

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const handleCategoryChange = (category) => {
    if (category === activeCategory) return
    setActiveProject(null)
    setActiveCategory(category)
  }

  const handleRowClick = (project) => {
    if (window.getSelection()?.toString().trim()) return
    const targetUrl = project.liveUrl || project.githubUrl
    if (targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="relative w-full bg-[#F4F1EC] pt-12 md:pt-16 pb-8 md:pb-12 px-8 md:px-16 lg:px-24 select-text"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Eyebrow & Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6"
        >
          <span className="block text-xs uppercase tracking-[0.2em] font-normal text-[#141413]/50">
            SELECTED WORK
          </span>

          <nav
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2 select-none"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`relative pb-1 font-sans text-xs uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'font-medium text-[#141413]'
                      : 'font-normal text-[#141413]/45 hover:text-[#141413]/75'
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-underline"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 right-0 bottom-0 h-px bg-[#141413]"
                    />
                  )}
                </button>
              )
            })}
          </nav>
        </motion.div>

        {/* Project Rows List */}
        <div
          className="border-b border-[#141413]/15"
          onMouseLeave={() => !isTouchDevice && setActiveProject(null)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => handleRowClick(project)}
                  onMouseEnter={() => {
                    if (!isTouchDevice) {
                      const canonicalIndex = projects.findIndex((p) => p.id === project.id)
                      setActiveProject(project)
                      setActiveIndex(canonicalIndex === -1 ? 0 : canonicalIndex)
                    }
                  }}
                  className="group py-8 md:py-11 border-t border-[#141413]/15 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 cursor-pointer relative transition-colors duration-300"
                >
                  {/* Left: Project Title & Description (Only hovered row changes color) */}
                  <div className="flex flex-col gap-1.5 md:gap-2">
                    <h3 className="font-sans text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#141413] group-hover:text-[#141413]/55 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm font-normal text-[#141413]/65 group-hover:text-[#141413]/45 transition-colors duration-300 tracking-tight">
                      {project.description}
                    </p>
                  </div>

                  {/* Right: Stack Label */}
                  <div className="flex items-center justify-between md:justify-end shrink-0">
                    <span className="font-sans text-xs md:text-sm text-[#141413]/65 group-hover:text-[#141413]/45 transition-colors duration-300 text-left md:text-right tracking-tight">
                      {project.stack}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Cursor-Following Floating Preview Card (Desktop/Non-Touch Only) */}
      {!isTouchDevice && (
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          className="fixed top-0 left-0 pointer-events-none z-40"
        >
          <div className="-translate-x-1/2 -translate-y-1/2">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: activeProject ? 1 : 0,
                opacity: activeProject ? 1 : 0,
              }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => activeProject && handleRowClick(activeProject)}
              className={`w-72 sm:w-80 h-80 sm:h-96 rounded-none ${activeProject?.previewBg || 'bg-[#141413]'} border border-[#141413] shadow-[0_24px_60px_rgba(20,20,19,0.35)] relative flex items-center justify-center cursor-pointer overflow-hidden`}
            >
              {/* Clipped Viewport for the Vertical Reel Carousel */}
              <div className={`w-full h-full overflow-hidden relative ${activeProject?.previewBg || 'bg-[#141413]'}`}>
                <motion.div
                  className="w-full h-full flex flex-col will-change-transform"
                  animate={{ y: `-${(activeIndex ?? 0) * 100}%` }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className={`w-full h-full shrink-0 flex items-center justify-center p-3 sm:p-4 ${proj.previewBg || 'bg-[#141413]'} overflow-hidden`}
                    >
                      {proj.image ? (
                        <img
                          src={proj.image}
                          alt={proj.title}
                          width={1280}
                          height={1600}
                          loading="lazy"
                          decoding="async"
                          className={proj.imageClass || 'w-full h-full object-contain'}
                        />
                      ) : (
                        <div className="w-full h-full p-6 flex flex-col justify-between bg-[#141413] text-[#F4F1EC] select-none">
                          <div className="flex items-center justify-between border-b border-[#F4F1EC]/15 pb-2.5">
                            <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-semibold text-[#F4F1EC]/60">
                              IN PROGRESS
                            </span>
                            <span className="font-sans text-[10px] uppercase tracking-wider text-[#F4F1EC]/60 bg-[#F4F1EC]/10 px-2 py-0.5">
                              BACKEND & AI
                            </span>
                          </div>

                          <div className="my-auto py-2">
                            <h4 className="font-sans text-xl font-medium tracking-tight text-[#F4F1EC] mb-1">
                              {proj.title}
                            </h4>
                            <p className="font-sans text-xs text-[#F4F1EC]/60 tracking-tight">
                              {proj.stack}
                            </p>
                          </div>

                          <div className="pt-2.5 border-t border-[#F4F1EC]/15 flex items-center justify-between text-xs text-[#F4F1EC]/70 font-sans">
                            <span className="text-[11px]">Repository & architecture</span>
                            <span className="font-sans font-medium text-[11px] text-[#F4F1EC]">GitHub ↗</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </section>
  )
}
