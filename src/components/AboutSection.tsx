'use client'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const xLeft = useTransform(scrollYProgress, [0, 0.5], [-60, 0])
  const xRight = useTransform(scrollYProgress, [0, 0.5], [60, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf: number
    let progress = 0
    let t = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()

    const onScroll = () => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const h = ref.current.offsetHeight
      progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + h)))
    }

    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll)

    const draw = () => {
      t += 0.02
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const w = canvas.width
      const h = canvas.height

      // Horizontal wave lines
      const lines = 30
      for (let i = 0; i < lines; i++) {
        const y = (i / lines) * h
        const amp = 20 + progress * 40
        const freq = 0.02
        const phase = t + i * 0.3

        ctx.save()
        ctx.globalAlpha = 0.15 + (i % 3 === 0 ? 0.1 : 0)
        ctx.strokeStyle = i % 2 === 0 ? '#00f5ff' : '#7b2fff'
        ctx.lineWidth = 1
        ctx.beginPath()
        for (let x = 0; x < w; x += 2) {
          const waveY = y + Math.sin(x * freq + phase) * amp
          if (x === 0) {
            ctx.moveTo(x, waveY)
          } else {
            ctx.lineTo(x, waveY)
          }
        }
        ctx.stroke()
        ctx.restore()
      }

      // Floating data nodes
      const nodes = 8
      for (let i = 0; i < nodes; i++) {
        const nx = w * 0.1 + Math.sin(t * 0.5 + i * 1.2) * w * 0.35 + w * 0.35
        const ny = h * 0.2 + Math.sin(t * 0.3 + i * 0.9) * h * 0.3 + h * 0.15
        const size = 3 + Math.sin(t + i) * 2

        ctx.save()
        ctx.globalAlpha = 0.6 * progress
        ctx.fillStyle = i % 2 === 0 ? '#00f5ff' : '#ff6b35'
        ctx.shadowBlur = 15
        ctx.shadowColor = ctx.fillStyle
        ctx.beginPath()
        ctx.arc(nx, ny, Math.max(0.5, size), 0, Math.PI * 2)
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

  const stats = [
    { label: 'GPA', value: '8.4', unit: '/10' },
    { label: 'Projects', value: '5', unit: '+' },
    { label: 'Certs', value: '4', unit: '' },
    { label: 'Year', value: '3rd', unit: '' },
  ]

  return (
    <section ref={ref} id="about" className="relative py-32 min-h-screen flex items-center">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

        <motion.div style={{ opacity }} className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-plasma tracking-[0.4em] uppercase">01 / About</span>
          <div className="flex-1 h-px bg-gradient-to-r from-plasma/30 to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <motion.div style={{ x: xLeft, opacity }}>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Aspiring to build{' '}
              <span className="text-plasma-gradient">meaningful</span> software
            </h2>
            <p className="font-body text-white/60 text-lg leading-relaxed mb-6">
              A passionate B.Tech student in Information Technology at Malla Reddy University, Hyderabad —
              with a deep love for analytics, data science, and full-stack application development.
            </p>
            <p className="font-body text-white/40 leading-relaxed mb-10">
              I build web applications that solve real problems, with hands-on experience in the MERN stack.
              From QR code scanners to defect detection systems, I turn ideas into working software.
            </p>

            <div className="space-y-3">
              {[
                { icon: '📍', label: 'Hyderabad, India 500043' },
                { icon: '📧', label: 'balusanisaivardhan997@gmail.com' },
                { icon: '📱', label: '+91 91 4111 0999' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3 font-mono text-sm text-white/40">
                  <span>{item.icon}</span>
                  <span className="hover:text-plasma transition-colors cursor-pointer">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div style={{ x: xRight, opacity }} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  className="holo-card rounded-lg p-6 text-center"
                >
                  <div className="font-display text-3xl font-bold text-plasma">
                    {stat.value}
                    <span className="text-lg text-plasma/50">{stat.unit}</span>
                  </div>
                  <div className="font-mono text-xs text-white/40 tracking-widest mt-1 uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Education */}
            <div className="holo-card rounded-lg p-6">
              <div className="font-mono text-xs text-plasma tracking-widest mb-3 uppercase">Education</div>
              <div className="font-body font-semibold text-white">B.Tech — Computer Science & IT</div>
              <div className="font-body text-white/50 text-sm">Malla Reddy University • Expected 04/2027</div>
              <div className="mt-3 w-full bg-white/5 rounded-full h-1.5">
                <div
                  className="bg-gradient-to-r from-plasma to-nebula h-1.5 rounded-full"
                  style={{ width: '60%' }}
                />
              </div>
              <div className="font-mono text-xs text-white/30 mt-1">60% complete</div>
            </div>

            {/* Languages */}
            <div className="holo-card rounded-lg p-6">
              <div className="font-mono text-xs text-plasma tracking-widest mb-3 uppercase">Languages</div>
              <div className="flex items-center gap-3">
                <div className="font-body text-white font-medium">English</div>
                <div className="flex-1 bg-white/5 rounded-full h-1.5">
                  <div className="bg-plasma h-1.5 rounded-full" style={{ width: '88%' }} />
                </div>
                <div className="font-mono text-xs text-plasma">C1</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}