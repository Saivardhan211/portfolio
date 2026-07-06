'use client'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef, useEffect } from 'react'

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8])

  // Canvas scroll-sequence: orbiting rings that expand on scroll
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let raf: number
    let scrollProgress = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      scrollProgress = Math.max(0, Math.min(1, -rect.top / total))
    }
    window.addEventListener('scroll', onScroll)

    let t = 0
    const draw = () => {
      t += 0.008
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cx = canvas.width / 2
      const cy = canvas.height / 2

      // Expanding rings on scroll
      const ringCount = 5
      for (let i = 0; i < ringCount; i++) {
        const base = 60 + i * 50
        const expansion = scrollProgress * 200
        const r = base + expansion + Math.sin(t + i) * 8
        const alpha = (1 - scrollProgress * 0.7) * (1 - i * 0.15) * 0.5

        ctx.save()
        ctx.globalAlpha = alpha
        ctx.strokeStyle = i % 2 === 0 ? '#00f5ff' : '#7b2fff'
        ctx.lineWidth = 1
        ctx.setLineDash([4 + i * 2, 8 + i * 3])
        ctx.lineDashOffset = t * 20 * (i % 2 === 0 ? 1 : -1)
        ctx.beginPath()
        ctx.ellipse(cx, cy, r, r * 0.4, -Math.PI / 6 + i * 0.2, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }

      // Central glow
      const glowSize = 40 + scrollProgress * 100
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowSize)
      grad.addColorStop(0, `rgba(0,245,255,${0.3 - scrollProgress * 0.2})`)
      grad.addColorStop(1, 'transparent')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(cx, cy, glowSize, 0, Math.PI * 2)
      ctx.fill()

      // Orbiting dots that fly away on scroll
      const orbitCount = 6
      for (let i = 0; i < orbitCount; i++) {
        const angle = t * (0.5 + i * 0.1) + (i * Math.PI * 2) / orbitCount
        const orbitR = (80 + i * 20) * (1 + scrollProgress * 2)
        const ox = cx + Math.cos(angle) * orbitR
        const oy = cy + Math.sin(angle) * orbitR * 0.4
        const dotAlpha = Math.max(0, 0.8 - scrollProgress)

        ctx.save()
        ctx.globalAlpha = dotAlpha
        ctx.fillStyle = i % 3 === 0 ? '#00f5ff' : i % 3 === 1 ? '#7b2fff' : '#ff6b35'
        ctx.shadowBlur = 12
        ctx.shadowColor = ctx.fillStyle
        ctx.beginPath()
        ctx.arc(ox, oy, 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section ref={ref} id="home" className="relative min-h-[200vh]">
      {/* Sticky content */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Canvas scroll sequence */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        />

        <motion.div
          style={{ y, opacity, scale }}
          className="relative z-10 text-center px-6"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-plasma" />
            <span className="font-mono text-xs tracking-[0.4em] text-plasma uppercase">
              Software Developer
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-plasma" />
          </motion.div>

          {/* Main name */}
          <div className="overflow-hidden mb-2">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white leading-none glitch"
              data-text="SAI"
            >
              SAI
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-plasma-gradient leading-none"
            >
              VARDHAN
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="font-body text-white/50 text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed"
          >
            Building digital experiences with React · Node.js · MongoDB<br />
            <span className="text-plasma/70">B.Tech IT @ Malla Reddy University</span>
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 py-3 font-mono text-sm tracking-widest uppercase text-void bg-plasma hover:bg-transparent hover:text-plasma transition-all duration-300 border border-plasma"
            >
              <span className="relative z-10">View Work</span>
              <div className="absolute inset-0 bg-plasma origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 font-mono text-sm tracking-widest uppercase text-plasma border border-plasma/30 hover:border-plasma transition-all duration-300"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="font-mono text-xs text-white/25 tracking-widest uppercase">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-plasma/50 to-transparent animate-pulse" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
