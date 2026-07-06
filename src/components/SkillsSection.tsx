'use client'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'

const skills = [
  { name: 'React.js', level: 80, color: '#00f5ff', cat: 'Frontend' },
  { name: 'HTML / CSS', level: 85, color: '#00f5ff', cat: 'Frontend' },
  { name: 'Node.js', level: 75, color: '#7b2fff', cat: 'Backend' },
  { name: 'Express.js', level: 72, color: '#7b2fff', cat: 'Backend' },
  { name: 'MongoDB', level: 70, color: '#ff6b35', cat: 'Database' },
  { name: 'Java / OOP', level: 75, color: '#ffe566', cat: 'Language' },
  { name: 'Git / GitHub', level: 78, color: '#00f5ff', cat: 'Tools' },
  { name: 'AWS (Basics)', level: 55, color: '#7b2fff', cat: 'Cloud' },
]

const tags = ['OOP', 'Collections', 'Exception Handling', 'RESTful APIs', 'VS Code', 'GitHub', 'LeetCode', 'Networking']

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])

  // Canvas: hexagonal grid scroll sequence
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
    const hexPath = (x: number, y: number, r: number) => {
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6
        const px = x + r * Math.cos(a)
        const py = y + r * Math.sin(a)
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
      }
      ctx.closePath()
    }

    const draw = () => {
      t += 0.01
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const w = canvas.width, h = canvas.height

      // Hex grid
      const hexR = 30
      const hexW = hexR * 2
      const hexH = Math.sqrt(3) * hexR
      const cols = Math.ceil(w / hexW) + 2
      const rows = Math.ceil(h / hexH) + 2

      for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          const x = col * hexW * 0.75
          const y = row * hexH + (col % 2 === 0 ? 0 : hexH / 2)
          const dist = Math.sqrt((x - w / 2) ** 2 + (y - h / 2) ** 2)
          const maxDist = Math.sqrt(w ** 2 + h ** 2) / 2
          const waveFactor = Math.sin(dist / 60 - t * 2) * 0.5 + 0.5
          const alpha = waveFactor * prog * 0.15

          ctx.save()
          ctx.globalAlpha = alpha
          ctx.strokeStyle = '#00f5ff'
          ctx.lineWidth = 0.5
          hexPath(x, y, hexR - 2)
          ctx.stroke()
          ctx.restore()
        }
      }

      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <section ref={ref} id="skills" className="relative py-32">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div style={{ opacity }} className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-plasma tracking-[0.4em] uppercase">02 / Skills</span>
          <div className="flex-1 h-px bg-gradient-to-r from-plasma/30 to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Skill bars */}
          <div className="space-y-6">
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              Technical <span className="text-plasma-gradient">Arsenal</span>
            </h2>
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-white/30 px-1.5 py-0.5 border border-white/10 rounded">
                      {skill.cat}
                    </span>
                    <span className="font-body font-medium text-white">{skill.name}</span>
                  </div>
                  <span className="font-mono text-xs" style={{ color: skill.color }}>{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})` }}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ delay: i * 0.08 + 0.2, duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tags cloud */}
          <div>
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              Core <span className="text-solar-gradient">Concepts</span>
            </h2>
            <div className="flex flex-wrap gap-3 mb-12">
              {tags.map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="font-mono text-sm px-4 py-2 holo-card rounded-full text-plasma hover:text-void hover:bg-plasma transition-all duration-300 cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Frameworks highlight */}
            <div className="space-y-4">
              {[
                { name: 'MERN Stack', desc: 'MongoDB · Express · React · Node', color: '#00f5ff' },
                { name: 'Java Core', desc: 'OOP · Collections · Exception Handling', color: '#ffe566' },
                { name: 'Cloud & Infra', desc: 'AWS · Networking · Git', color: '#7b2fff' },
              ].map((stack, i) => (
                <motion.div
                  key={stack.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="holo-card rounded-lg p-5 flex items-center gap-4"
                >
                  <div className="w-2 h-10 rounded-full" style={{ background: stack.color }} />
                  <div>
                    <div className="font-display text-sm font-bold" style={{ color: stack.color }}>{stack.name}</div>
                    <div className="font-mono text-xs text-white/40 mt-0.5">{stack.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
