'use client'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'

const projects = [
  {
    title: 'CodeScanner Application',
    desc: 'Web-based app to generate and scan QR/barcodes with real-time code detection and backend API integration to store and retrieve associated data efficiently.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    color: '#00f5ff',
    icon: '📡',
    featured: true,
  },
  {
    title: 'Image Detection & Code Generation',
    desc: 'Detects images and automatically generates corresponding codes. Integrated frontend interface with backend to capture codes and fetch detailed information dynamically.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    color: '#7b2fff',
    icon: '🔬',
    featured: true,
  },
  {
    title: 'Defect Detection Application',
    desc: 'Defect detection system with interactive UI and backend processing. Automated defect reporting and data management through RESTful APIs.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    color: '#ff6b35',
    icon: '🛡️',
    featured: true,
  },
  {
    title: 'Track Your Amazon Order',
    desc: 'Feature to track delivery personnel\'s live location, helping users estimate product delivery time and enhancing overall time efficiency.',
    tech: ['Location API', 'JavaScript'],
    color: '#ffe566',
    date: 'Jul 2024',
    icon: '📦',
    featured: false,
  },
  {
    title: 'Generate Bar & QR Code',
    desc: 'Generate QR codes linking to online resume or portfolio. Barcodes with personal details or unique IDs. Option to customize and download codes.',
    tech: ['QR API', 'React.js'],
    color: '#00f5ff',
    date: 'Feb 2024',
    icon: '⬛',
    featured: false,
  },
]

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])

  // Canvas: scanning line sequence
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let raf: number
    let prog = 0

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)

    const onScroll = () => {
      if (!ref.current) return
      const r = ref.current.getBoundingClientRect()
      prog = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight + r.height)))
    }
    window.addEventListener('scroll', onScroll)

    let t = 0
    const draw = () => {
      t += 0.015
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const w = canvas.width, h = canvas.height

      // Horizontal scan lines
      const scanY = (t * 0.5 % 1) * h
      const scanGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40)
      scanGrad.addColorStop(0, 'transparent')
      scanGrad.addColorStop(0.5, `rgba(0,245,255,${0.08 * prog})`)
      scanGrad.addColorStop(1, 'transparent')
      ctx.fillStyle = scanGrad
      ctx.fillRect(0, scanY - 40, w, 80)

      // Corner brackets
      const bSize = 20
      const positions = [[0, 0], [w, 0], [0, h], [w, h]]
      positions.forEach(([px, py], i) => {
        const sx = px === 0 ? 1 : -1
        const sy = py === 0 ? 1 : -1
        ctx.save()
        ctx.globalAlpha = 0.3 * prog
        ctx.strokeStyle = '#00f5ff'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(px + sx * bSize, py)
        ctx.lineTo(px, py)
        ctx.lineTo(px, py + sy * bSize)
        ctx.stroke()
        ctx.restore()
      })

      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('scroll', onScroll) }
  }, [])

  const featured = projects.filter(p => p.featured)
  const minor = projects.filter(p => !p.featured)

  return (
    <section ref={ref} id="projects" className="relative py-32 scanlines">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div style={{ opacity }} className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-plasma tracking-[0.4em] uppercase">03 / Projects</span>
          <div className="flex-1 h-px bg-gradient-to-r from-plasma/30 to-transparent" />
        </motion.div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-16">
          What I've <span className="text-plasma-gradient">Built</span>
        </h2>

        {/* Featured projects */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {featured.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: 'easeOut' }}
              className="holo-card rounded-xl p-6 group cursor-pointer"
              whileHover={{ y: -8 }}
            >
              {/* Glow top border on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-px rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${proj.color}, transparent)` }}
              />

              <div className="text-3xl mb-4">{proj.icon}</div>
              <h3 className="font-display text-lg font-bold text-white mb-3 leading-snug">{proj.title}</h3>
              <p className="font-body text-white/50 text-sm leading-relaxed mb-6">{proj.desc}</p>

              <div className="flex flex-wrap gap-2">
                {proj.tech.map(t => (
                  <span
                    key={t}
                    className="font-mono text-xs px-2 py-1 rounded border text-white/50 border-white/10"
                    style={{ borderColor: `${proj.color}30` }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="h-px flex-1" style={{ background: proj.color }} />
                <span className="font-mono text-xs" style={{ color: proj.color }}>View Project →</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Minor projects */}
        <div className="grid md:grid-cols-2 gap-6">
          {minor.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.15 }}
              className="holo-card rounded-xl p-5 flex gap-4 items-start group cursor-pointer"
              whileHover={{ x: 6 }}
            >
              <span className="text-2xl">{proj.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-display text-base font-bold text-white">{proj.title}</h3>
                  {proj.date && <span className="font-mono text-xs text-white/30">{proj.date}</span>}
                </div>
                <p className="font-body text-white/40 text-sm leading-relaxed mb-3">{proj.desc}</p>
                <div className="flex gap-2">
                  {proj.tech.map(t => (
                    <span key={t} className="font-mono text-xs text-white/30 border border-white/10 px-2 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
