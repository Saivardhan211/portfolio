'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect } from 'react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Contact']

export default function Navbar() {
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    const unsub = scrollY.on('change', v => setScrolled(v > 50))
    return unsub
  }, [scrollY])

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 backdrop-blur-xl bg-black/50 border-b border-plasma/10' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="font-display text-sm tracking-[0.3em] text-plasma cursor-pointer"
          onClick={() => scrollTo('Home')}
        >
          BSV<span className="text-white/30">.</span>
        </motion.div>

        {/* Nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className={`font-mono text-xs tracking-widest uppercase transition-all duration-300 relative group ${
                  active === link ? 'text-plasma' : 'text-white/40 hover:text-white/80'
                }`}
              >
                {link}
                <span className={`absolute -bottom-1 left-0 h-px bg-plasma transition-all duration-300 ${
                  active === link ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            </li>
          ))}
        </ul>

        {/* Status indicator */}
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-mono text-xs text-white/40 hidden md:block">Available for work</span>
        </div>
      </div>
    </motion.nav>
  )
}
