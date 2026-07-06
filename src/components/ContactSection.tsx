'use client'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])

  const contacts = [
    { label: 'Email', value: 'balusanisaivardhan997@gmail.com', href: 'mailto:balusanisaivardhan997@gmail.com', icon: '📧', color: '#00f5ff' },
    { label: 'Phone', value: '+91 91 4111 0999', href: 'tel:+919141110999', icon: '📱', color: '#7b2fff' },
    { label: 'LinkedIn', value: 'balusani-sai-vardhan', href: 'https://linkedin.com/in/balusani-sai-vardhan', icon: '💼', color: '#ff6b35' },
    { label: 'GitHub', value: 'Saivardhan211', href: 'https://github.com/Saivardhan211', icon: '⚡', color: '#ffe566' },
  ]

  return (
    <section ref={ref} id="contact" className="relative py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div style={{ opacity }} className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-plasma tracking-[0.4em] uppercase">05 / Contact</span>
          <div className="flex-1 h-px bg-gradient-to-r from-plasma/30 to-transparent" />
        </motion.div>

        {/* Big CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-none">
            LET'S <span className="text-plasma-gradient">CONNECT</span>
          </h2>
          <p className="font-body text-white/40 text-xl max-w-xl mx-auto">
            Open to internships, collaborations, and interesting projects.
            Hyderabad, India — or remote.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="holo-card rounded-xl p-5 flex items-center gap-4 group no-underline"
              whileHover={{ y: -4 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${c.color}15` }}
              >
                {c.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-xs mb-0.5" style={{ color: c.color }}>{c.label}</div>
                <div className="font-body text-white/70 text-sm truncate group-hover:text-white transition-colors">{c.value}</div>
              </div>
              <div className="text-white/20 group-hover:text-white/60 transition-colors text-sm">→</div>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-24 pt-8 border-t border-white/5"
        >
          <div className="font-display text-sm text-white/20 tracking-widest mb-2">BALUSANI SAI VARDHAN</div>
          <div className="font-mono text-xs text-white/15">© 2024 · Hyderabad, India · Aspiring Software Developer</div>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-plasma/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-plasma/50" />
            <div className="h-px w-8 bg-plasma/30" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
