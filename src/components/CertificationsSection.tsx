'use client'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const certs = [
  {
    title: 'Introduction to Modern AI',
    org: 'Cisco Networking Academy',
    date: 'Feb 27, 2026',
    desc: 'Completed course covering AI & ML concepts, LLMs, object detection, machine translation, and chatbot development. Issued by Lynn Bloomer, Director.',
    color: '#00f5ff',
    badge: '🌐',
    pdf: '/certs/cisco.pdf',
    issuer: 'Lynn Bloomer — Director, Cisco Networking Academy',
    skills: ['AI & ML Basics', 'LLMs', 'Object Detection', 'Machine Translation', 'Chatbots'],
  },
  {
    title: 'Data Analytics Job Simulation',
    org: 'Deloitte (via Forage)',
    date: 'Feb 27, 2026',
    desc: 'Practical job simulation covering data analysis and forensic technology tasks. Issued by Tina McCreery, Chief Human Resources Officer.',
    color: '#7b2fff',
    badge: '📊',
    pdf: '/certs/deloitte.pdf',
    issuer: 'Tina McCreery — CHRO, Deloitte',
    skills: ['Data Analysis', 'Forensic Technology', 'Analytics'],
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    org: 'Amazon Web Services',
    date: 'Mar 07, 2026',
    desc: 'Foundational AWS cloud concepts, services, and global infrastructure. Awarded by Michelle Vaz, Director of AWS Training & Certification.',
    color: '#ff6b35',
    badge: '☁️',
    pdf: '/certs/aws.pdf',
    issuer: 'Michelle Vaz — Director, AWS Training & Certification',
    skills: ['Cloud Concepts', 'AWS Services', 'Infrastructure', 'Security'],
  },
  {
    title: 'Introduction to Algorithms & Analysis',
    org: 'IIT Kharagpur / NPTEL',
    date: 'Jul–Oct 2025',
    desc: '12-week NPTEL course via SWAYAM. Score: 56% (Assignments: 19.69/25, Exam: 36/75). Roll No: NPTEL25CS150S1158200776. 3–4 recommended credits.',
    color: '#ffe566',
    badge: '🔢',
    pdf: '/certs/nptel.pdf',
    issuer: 'Prof. Haimanti Banerji — Coordinator, IIT Kharagpur',
    skills: ['Algorithms', 'Complexity Analysis', 'Data Structures'],
  },
]

type Cert = typeof certs[0]

function CertModal({ cert, onClose }: { cert: Cert; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/85 backdrop-blur-2xl" />

      {/* Animated border glow */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl overflow-hidden"
        style={{
          border: `1px solid ${cert.color}35`,
          boxShadow: `0 0 100px ${cert.color}18, 0 40px 80px rgba(0,0,0,0.6)`,
          background: 'rgba(3,5,8,0.98)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-6 py-4 flex-shrink-0 border-b"
          style={{ borderColor: `${cert.color}20`, background: `${cert.color}08` }}
        >
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: `${cert.color}15` }}
            >
              {cert.badge}
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white leading-tight">{cert.title}</div>
              <div className="font-mono text-xs mt-1" style={{ color: cert.color }}>
                {cert.org} · {cert.date}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={cert.pdf}
              download
              className="hidden md:flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-lg border transition-all duration-200 hover:bg-white/5"
              style={{ borderColor: `${cert.color}40`, color: cert.color }}
              onClick={e => e.stopPropagation()}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download
            </a>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-200 text-lg leading-none"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Main content: PDF + sidebar */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">

          {/* PDF iframe */}
          <div className="flex-1 bg-neutral-900/50 min-h-[350px] md:min-h-0 relative">
            <iframe
              src={`${cert.pdf}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
              className="w-full h-full"
              style={{ minHeight: '350px', border: 'none' }}
              title={cert.title}
            />
            {/* Corner brackets for aesthetic */}
            {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos, i) => (
              <div key={i} className={`absolute ${pos} w-4 h-4 pointer-events-none`}
                style={{ opacity: 0.4 }}>
                <svg viewBox="0 0 16 16" fill="none">
                  <path d={
                    i === 0 ? 'M8 2H2v6' :
                    i === 1 ? 'M8 2h6v6' :
                    i === 2 ? 'M8 14H2V8' :
                    'M8 14h6V8'
                  } stroke={cert.color} strokeWidth="1.5"/>
                </svg>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div
            className="w-full md:w-72 flex-shrink-0 p-6 space-y-5 overflow-y-auto border-t md:border-t-0 md:border-l"
            style={{ borderColor: `${cert.color}15` }}
          >
            {/* Verified badge */}
            <div
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: `${cert.color}0a`, border: `1px solid ${cert.color}25` }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ background: `${cert.color}25`, color: cert.color }}
              >✓</div>
              <div>
                <div className="font-mono text-xs font-bold" style={{ color: cert.color }}>Verified Certificate</div>
                <div className="font-mono text-xs text-white/30">Authentic & Issued</div>
              </div>
            </div>

            {/* Issuer */}
            <div>
              <div className="font-mono text-xs tracking-widest uppercase mb-2 opacity-60" style={{ color: cert.color }}>
                Issued By
              </div>
              <div className="font-body text-sm text-white/70 leading-relaxed">{cert.issuer}</div>
            </div>

            {/* About */}
            <div>
              <div className="font-mono text-xs tracking-widest uppercase mb-2 opacity-60" style={{ color: cert.color }}>
                About
              </div>
              <p className="font-body text-sm text-white/50 leading-relaxed">{cert.desc}</p>
            </div>

            {/* Skills */}
            <div>
              <div className="font-mono text-xs tracking-widest uppercase mb-3 opacity-60" style={{ color: cert.color }}>
                Skills Covered
              </div>
              <div className="flex flex-wrap gap-2">
                {cert.skills.map(skill => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1 rounded-full border"
                    style={{ borderColor: `${cert.color}30`, color: `${cert.color}cc`, background: `${cert.color}0a` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${cert.color}40, transparent)` }} />

            {/* Mobile download */}
            <a
              href={cert.pdf}
              download
              className="md:hidden flex items-center justify-center gap-2 font-mono text-sm py-3 rounded-xl border transition-all duration-200"
              style={{ borderColor: `${cert.color}40`, color: cert.color, background: `${cert.color}08` }}
            >
              ↓ Download Certificate PDF
            </a>
          </div>
        </div>

        {/* Bottom glow */}
        <div className="h-px w-full flex-shrink-0"
          style={{ background: `linear-gradient(90deg, transparent, ${cert.color}60, transparent)` }} />
      </motion.div>
    </motion.div>
  )
}

export default function CertificationsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])
  const [activeCert, setActiveCert] = useState<Cert | null>(null)

  return (
    <section ref={ref} id="certifications" className="relative py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <motion.div style={{ opacity }} className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-plasma tracking-[0.4em] uppercase">04 / Certifications</span>
          <div className="flex-1 h-px bg-gradient-to-r from-plasma/30 to-transparent" />
        </motion.div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
          Credentials &amp; <span className="text-solar-gradient">Achievements</span>
        </h2>
        <p className="font-mono text-xs text-white/25 tracking-widest mb-16 uppercase">
          ↗ Click any card to view the certificate
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-plasma/50 via-nebula/30 to-transparent hidden md:block" />

          <div className="space-y-6">
            {certs.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.7, ease: 'easeOut' }}
                className="md:pl-16 relative group"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-3.5 top-7 w-5 h-5 rounded-full border-2 hidden md:flex items-center justify-center transition-all duration-300 group-hover:scale-150"
                  style={{ borderColor: cert.color, background: `${cert.color}20` }}
                />

                {/* Card */}
                <motion.div
                  onClick={() => setActiveCert(cert)}
                  whileHover={{ x: 6 }}
                  whileTap={{ scale: 0.985 }}
                  className="holo-card rounded-xl p-6 flex items-start gap-5 cursor-pointer relative overflow-hidden"
                >
                  {/* Hover radial glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 0% 50%, ${cert.color}10, transparent 60%)` }}
                  />

                  {/* Badge */}
                  <div
                    className="text-3xl w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${cert.color}15` }}
                  >
                    {cert.badge}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="font-display text-base md:text-lg font-bold text-white">{cert.title}</h3>
                      <span className="font-mono text-xs text-white/30 flex-shrink-0">{cert.date}</span>
                    </div>
                    <div className="font-mono text-sm mb-2" style={{ color: cert.color }}>{cert.org}</div>
                    <p className="font-body text-white/45 text-sm leading-relaxed line-clamp-2">{cert.desc}</p>

                    {/* Mini skill tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {cert.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="font-mono text-xs text-white/25 border border-white/8 px-2 py-0.5 rounded">
                          {skill}
                        </span>
                      ))}
                      {cert.skills.length > 3 && (
                        <span className="font-mono text-xs text-white/20">+{cert.skills.length - 3}</span>
                      )}
                    </div>
                  </div>

                  {/* View arrow — appears on hover */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-1.5 opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-0 transition-all duration-300">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-base"
                      style={{ background: `${cert.color}15`, color: cert.color }}
                    >
                      ↗
                    </div>
                    <span className="font-mono text-xs" style={{ color: `${cert.color}99` }}>Open</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-24"
        >
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-xs text-solar tracking-[0.4em] uppercase">Interests</span>
            <div className="flex-1 h-px bg-gradient-to-r from-solar/30 to-transparent" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '⚽', label: 'Sports & Athletics' },
              { icon: '💪', label: 'Physical Fitness' },
              { icon: '🥗', label: 'Nutritious Food' },
              { icon: '🏕️', label: 'Outdoor Activities' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="holo-card rounded-xl p-6 text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="font-body text-sm text-white/60">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeCert && (
          <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
