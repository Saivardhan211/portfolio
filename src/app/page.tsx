'use client'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import SkillsSection from '@/components/SkillsSection'
import ProjectsSection from '@/components/ProjectsSection'
import CertificationsSection from '@/components/CertificationsSection'
import ContactSection from '@/components/ContactSection'

// Load canvas and cursor client-side only
const AntigravityCanvas = dynamic(() => import('@/components/AntigravityCanvas'), { ssr: false })
const CustomCursor = dynamic(() => import('@/components/CustomCursor'), { ssr: false })

export default function Home() {
  return (
    <main className="relative">
      {/* Global antigravity particle background */}
      <AntigravityCanvas />
      <CustomCursor />

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <HeroSection />

      {/* Section divider */}
      <div className="section-divider mx-12" />

      <AboutSection />
      <div className="section-divider mx-12" />

      <SkillsSection />
      <div className="section-divider mx-12" />

      <ProjectsSection />
      <div className="section-divider mx-12" />

      <CertificationsSection />
      <div className="section-divider mx-12" />

      <ContactSection />
    </main>
  )
}
