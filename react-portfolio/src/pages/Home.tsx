import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Section from '../components/Section'
import ProjectsSection from '../components/ProjectsSection'
import Timeline from '../components/Timeline'
import AboutSection from '../components/about/AboutSection'
import ContactSection from '../components/ContactSection'
import Hero from '../components/hero/Hero'
import Specializations from '../components/Specializations'
import { timeline, certifications } from '../data/portfolio'

export default function Home() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setTimeout(() => {
      const target = document.querySelector(hash)
      if (!target) return
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }, 80)
    return () => window.clearTimeout(id)
  }, [pathname, hash])

  return (
    <div>
      {/* ── 01 HERO ────────────────────────────────────── */}
      <Hero />

      {/* ── 02 ABOUT ──────────────────────────────────── */}
      <AboutSection />

      {/* ── 04 SPECIALIZATIONS ────────────────────────── */}
      <Specializations />

      {/* ── 03 PROJECTS ───────────────────────────────── */}
      <Section id="projects" className="px-0 py-0">
        <ProjectsSection />
      </Section>

      {/* ── 05 EXPERIENCE ─────────────────────────────── */}
      <Section
        id="experience"
        labelledBy="academic-heading"
        className="bg-[#08090B] px-4 md:px-8 lg:px-12 xl:px-16"
      >
        <Timeline items={timeline} certifications={certifications} />
      </Section>

      {/* ── 06 CONTACT ────────────────────────────────── */}
      <ContactSection />
    </div>
  )
}




