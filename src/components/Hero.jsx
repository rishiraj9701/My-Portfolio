import React, { useEffect, useState, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useVelocity,
  useAnimationFrame,
  wrap,
} from 'framer-motion'

const MARQUEE_ITEMS = [1, 2, 3, 4]

export default function Hero({ isLoaded = true }) {
  // Smooth mouse parallax motion values
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Spring physics for buttery-smooth interpolation
  const smoothMouseX = useSpring(mouseX, { stiffness: 60, damping: 25, mass: 0.5 })
  const smoothMouseY = useSpring(mouseY, { stiffness: 60, damping: 25, mass: 0.5 })

  // Parallax transforms: Background text moves slightly in opposition
  const textX = useTransform(smoothMouseX, [-0.5, 0.5], [16, -16])
  const textY = useTransform(smoothMouseY, [-0.5, 0.5], [8, -8])

  // Parallax transforms: Foreground portrait shifts gently towards cursor for layered depth
  const portraitX = useTransform(smoothMouseX, [-0.5, 0.5], [-12, 12])
  const portraitY = useTransform(smoothMouseY, [-0.5, 0.5], [-6, 6])

  // Parallax transforms: Role callout shifts subtly
  const calloutX = useTransform(smoothMouseX, [-0.5, 0.5], [-6, 6])
  const calloutY = useTransform(smoothMouseY, [-0.5, 0.5], [-4, 4])

  // Scroll velocity tracking for direction reversal
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 65,
    stiffness: 280,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 2.2], {
    clamp: false,
  })

  // Direction: +1 = left-to-right (idle default), -1 = right-to-left (when scrolling down)
  const directionFactor = useRef(1)

  // Map baseX to percentage wrapped cleanly between -50% and 0%
  const marqueeX = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((t, delta) => {
    // Slower, calm, unhurried editorial idle drift speed
    const baseVelocity = 2.0
    const vFactor = velocityFactor.get()

    // When scrolling down (positive velocity), smoothly flip direction to right-to-left
    if (vFactor > 0.15) {
      directionFactor.current = -1
    } else if (vFactor < -0.15) {
      directionFactor.current = 1
    } else {
      // When scrolling stops/settles, seamlessly revert to left-to-right (+1)
      directionFactor.current = 1
    }

    // Advance position by delta time with gentle, softened velocity response
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000)
    if (Math.abs(vFactor) > 0.05) {
      moveBy += directionFactor.current * Math.abs(vFactor) * (delta / 1000) * 1.8
    }

    baseX.set(baseX.get() + moveBy)
  })

  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0)

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window
      const x = e.clientX / innerWidth - 0.5
      const y = e.clientY / innerHeight - 0.5
      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <section 
      id="home"
      aria-label="Hero Section"
      className="relative w-full h-screen overflow-hidden select-none flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #C9B9A5 0%, #B3A491 50%, #988976 100%)',
      }}
    >
      {/* Subtle studio texture/grain overlay to prevent digital banding */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Dynamic studio ambiance glow overlay */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-soft-light"
        style={{
          background: 'radial-gradient(circle 700px at 48% 38%, rgba(255, 255, 255, 0.28), transparent 70%)'
        }}
      />

      {/* SVG Defringe Filter Definition to erode edge halo */}
      <svg className="absolute w-0 h-0 pointer-events-none opacity-0" aria-hidden="true">
        <defs>
          <filter id="defringe-cutout" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="erode" radius="1.4" result="erodedAlpha" />
            <feGaussianBlur in="erodedAlpha" stdDeviation="0.4" result="smoothAlpha" />
            <feComposite in="SourceGraphic" in2="smoothAlpha" operator="in" />
          </filter>
        </defs>
      </svg>

      {/* Subtle architectural vignette overlay */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-black/10 via-transparent to-black/25" 
      />



      {/* ========================================================= */}
      {/* LAYER 1: Giant Architectural Typography (z-10 Background) */}
      {/* ========================================================= */}
      <motion.div
        className="absolute left-0 right-0 w-screen px-0 z-10 flex items-center pointer-events-none top-[24%] sm:top-[25%] md:top-[26%]"
        style={{
          y: isTouchDevice ? 0 : textY,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{
          duration: 1,
          delay: 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {/* Velocity-aware infinite marquee track */}
        <motion.div
          className="flex w-max whitespace-nowrap will-change-transform"
          style={{ x: marqueeX }}
        >
          {/* First loop block */}
          <div className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`marquee-block1-${item}`}
                className="font-sans font-bold tracking-[-0.04em] text-white leading-none whitespace-nowrap text-[11.2vw] sm:text-[11.4vw] md:text-[11.8vw] lg:text-[11.5vw] drop-shadow-[0_12px_30px_rgba(0,0,0,0.18)] pr-12"
              >
                Rishi Raj Shukla —&nbsp;
              </span>
            ))}
          </div>

          {/* Second identical loop block (50% offset creates seamless zero-jump loop) */}
          <div className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`marquee-block2-${item}`}
                className="font-sans font-bold tracking-[-0.04em] text-white leading-none whitespace-nowrap text-[11.2vw] sm:text-[11.4vw] md:text-[11.8vw] lg:text-[11.5vw] drop-shadow-[0_12px_30px_rgba(0,0,0,0.18)] pr-12"
              >
                Rishi Raj Shukla —&nbsp;
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ========================================================= */}
      {/* LAYER 2: Foreground Portrait Cutout (z-20 Foreground)     */}
      {/* ========================================================= */}
      <h1 className="sr-only">Rishi Raj Shukla — Web Designer &amp; Full-Stack Developer</h1>
      <motion.div
        className="absolute inset-x-0 -bottom-[10px] z-20 flex justify-center pointer-events-none"
        style={{
          x: isTouchDevice ? 0 : portraitX,
          y: isTouchDevice ? 0 : portraitY,
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
        transition={{
          duration: 0.9,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/*
          Wrapper with slight left offset matching the mockup composition
          where his face points towards the right quadrant.
        */}
        <div className="relative flex items-end justify-center w-auto -translate-x-[1.5vw] md:-translate-x-[2vw]">
          {/* Subtle contact shadow beneath chest/waist */}
          <div className="absolute -bottom-2 inset-x-8 h-10 bg-black/20 blur-xl rounded-full -z-10" />

          <img
            src="/assets/rishi-cutout.webp"
            alt="Rishi Raj Shukla — Web Designer & Full-Stack Developer"
            width={769}
            height={1024}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-auto max-w-none object-contain object-bottom pointer-events-none select-none h-[72vh] sm:h-[78vh] md:h-[82vh] lg:h-[86vh] xl:h-[88vh] max-h-[920px]"
            style={{
              mixBlendMode: 'normal',
              imageRendering: 'auto',
              filter: 'url(#defringe-cutout)',
            }}
          />
        </div>
      </motion.div>

      {/* ========================================================= */}
      {/* LAYER 3: Swiss-Editorial Bottom Bar (z-30 Foreground)     */}
      {/* ========================================================= */}
      <motion.div
        className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-12 md:right-12 z-30 flex items-center justify-between pointer-events-auto font-sans text-xs md:text-sm uppercase tracking-[0.18em] text-white/90 font-medium"
        style={{
          y: isTouchDevice ? 0 : calloutY,
        }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 15 }}
        transition={{
          duration: 0.9,
          delay: 0.3,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {/* Bottom-Left: Role Descriptor */}
        <div className="flex flex-col leading-relaxed">
          <span>FULL-STACK REACT &amp; NODE.JS DEV</span>
          <span>BUILDING SCALABLE WEB PRODUCTS</span>
        </div>

        {/* Bottom-Right: Vertical Hairline Indicator + SCROLL */}
        <button
          type="button"
          onClick={() => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="flex items-center gap-3 cursor-pointer hover:opacity-75 transition-opacity"
        >
          <span>VIEW WORK</span>
          <div className="relative h-5 w-[1px] bg-white/25 overflow-hidden">
            <motion.div
              animate={{ y: [-20, 20] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-full h-2.5 bg-white/80"
            />
          </div>
        </button>
      </motion.div>
    </section>
  )
}

