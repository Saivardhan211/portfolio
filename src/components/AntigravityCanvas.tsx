'use client'
import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  alpha: number
  life: number
  maxLife: number
  type: 'star' | 'dust' | 'orb'
}

export default function AntigravityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const particles = useRef<Particle[]>([])
  const mouseRef = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMouse)

    const colors = ['#00f5ff', '#7b2fff', '#ff6b35', '#ffe566', '#ffffff']
    const types: Particle['type'][] = ['star', 'dust', 'orb']

    const spawnParticle = (): Particle => {
      const type = types[Math.floor(Math.random() * types.length)]
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.3 + 0.1), // upward default = antigravity
        radius: type === 'orb' ? Math.random() * 3 + 2 : Math.random() * 1.5 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.7 + 0.3,
        life: 0,
        maxLife: Math.random() * 400 + 200,
        type,
      }
    }

    // init 200 particles
    for (let i = 0; i < 200; i++) {
      const p = spawnParticle()
      p.life = Math.random() * p.maxLife
      particles.current.push(p)
    }

    // Scroll-sequence tracked particles
    let scrollParticleTimer = 0

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Faint grid
      ctx.strokeStyle = 'rgba(0,245,255,0.03)'
      ctx.lineWidth = 1
      const gridSize = 80
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke()
      }

      scrollParticleTimer++
      if (scrollParticleTimer % 4 === 0) {
        particles.current.push(spawnParticle())
      }

      particles.current = particles.current.filter(p => p.life < p.maxLife)

      particles.current.forEach(p => {
        p.life++

        // antigravity: all particles float upward
        p.vy -= 0.002

        // mouse repulsion
        const dx = p.x - mouseRef.current.x
        const dy = p.y - mouseRef.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          const force = (120 - dist) / 120
          p.vx += (dx / dist) * force * 0.8
          p.vy += (dy / dist) * force * 0.8
        }

        // gentle drift
        p.vx += (Math.random() - 0.5) * 0.02
        p.vx *= 0.99
        p.vy *= 0.995

        p.x += p.vx
        p.y += p.vy

        // wrap around
        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
        if (p.y < -10) p.y = canvas.height + 10
        if (p.y > canvas.height + 10) p.y = -10

        const lifeRatio = p.life / p.maxLife
        const fadeAlpha = lifeRatio < 0.1
          ? lifeRatio * 10 * p.alpha
          : lifeRatio > 0.8
            ? (1 - lifeRatio) * 5 * p.alpha
            : p.alpha

        ctx.save()
        ctx.globalAlpha = Math.min(1, fadeAlpha)

        if (p.type === 'star') {
          // 4-pointed star
          ctx.fillStyle = p.color
          ctx.shadowBlur = 8
          ctx.shadowColor = p.color
          const size = p.radius
          ctx.beginPath()
          for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI) / 4
            const r = i % 2 === 0 ? size : size * 0.4
            const sx = p.x + Math.cos(angle) * r
            const sy = p.y + Math.sin(angle) * r
            i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy)
          }
          ctx.closePath()
          ctx.fill()
        } else if (p.type === 'orb') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2)
          grad.addColorStop(0, p.color)
          grad.addColorStop(1, 'transparent')
          ctx.fillStyle = grad
          ctx.shadowBlur = 20
          ctx.shadowColor = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius * 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          // dust
          ctx.fillStyle = p.color
          ctx.shadowBlur = 4
          ctx.shadowColor = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      })

      // Connect nearby particles with faint lines
      const pts = particles.current
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 80) {
            ctx.save()
            ctx.globalAlpha = (1 - d / 80) * 0.08
            ctx.strokeStyle = '#00f5ff'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }

      animRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  )
}
