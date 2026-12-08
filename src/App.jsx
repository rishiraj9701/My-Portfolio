import React, { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [isLoading])

  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-[#B3A491]">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      <Navbar isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      <Hero isLoaded={!isLoading} />
      <About />
      <Work />
      <Contact />
      <Footer isMenuOpen={isMenuOpen} />
    </main>
  )
}
