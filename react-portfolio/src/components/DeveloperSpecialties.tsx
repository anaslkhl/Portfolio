import { useState } from 'react'
import Reveal from './Reveal'
import HeroIdentityCarousel from './hero/HeroIdentityCarousel'

export default function DeveloperSpecialties() {
  const [activeIdentity, setActiveIdentity] = useState(0)

  return (
    <section id="developer-specialties" aria-labelledby="developer-specialties-title" className="relative overflow-hidden border-y border-olive-border/30 bg-night/70 px-5 py-12 sm:px-8 md:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(39,52,66,.28),transparent_65%)]" />
      <div className="relative mx-auto max-w-[88rem]">
        <Reveal>
          <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-toxic">Developer specialties</p>
              <h2 id="developer-specialties-title" className="mt-2 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                Focus areas
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-smudge">Explore the development and integration profiles.</p>
          </header>
        </Reveal>
        <Reveal delay={0.1}>
          <HeroIdentityCarousel activeIndex={activeIdentity} onChange={setActiveIdentity} />
        </Reveal>
      </div>
    </section>
  )
}
