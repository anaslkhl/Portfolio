import { useCallback, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import gsap from 'gsap'
import useReducedMotion from '../hooks/useReducedMotion'
import BrandIcon from './specializations/BrandIcon'
import DomainTabs from './specializations/DomainTabs'
import ProfileCard from './specializations/ProfileCard'
import ProfessionalExperience from './specializations/ProfessionalExperience'
import TechCard from './specializations/TechCard'
import TelemetryPanel from './specializations/TelemetryPanel'
import { copy, domains, profileSkills } from './specializations/dossierData'
import { DossierLanguageProvider, useDossierLanguage } from './specializations/language'
import { useKineticMarquee } from './specializations/useKineticMarquee'
import { useKineticReveal } from './specializations/useKineticReveal'
import './specializations/specializations.css'

interface SpecializationsProps {
  delay?: number
  showHeading?: boolean
}

function KineticDossier({ delay = 0, showHeading = true }: SpecializationsProps) {
  const { lang, setLang, t } = useDossierLanguage()
  const reduced = useReducedMotion()
  const idPrefix = useId().replace(/:/g, '')
  const [activeDomainId, setActiveDomainId] = useState(domains[0].id)
  const [selectedTechId, setSelectedTechId] = useState(domains[0].techs[0].id)
  const [expandedSkills, setExpandedSkills] = useState<string[]>(['autonomy'])

  const firstTrackRef = useRef<HTMLDivElement>(null)
  const secondTrackRef = useRef<HTMLDivElement>(null)
  const readoutRef = useRef<HTMLSpanElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const activeDomain = domains.find((domain) => domain.id === activeDomainId) ?? domains[0]
  const activeTech = activeDomain.techs.find((tech) => tech.id === selectedTechId) ?? activeDomain.techs[0]

  const setMarqueePaused = useKineticMarquee(
    { first: firstTrackRef, second: secondTrackRef, readout: readoutRef },
    !reduced
  )
  const rootRef = useKineticReveal<HTMLElement>(!reduced)

  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid || reduced) return
    const cards = grid.querySelectorAll<HTMLElement>('.kd-tech-card')
    const timeline = gsap.fromTo(
      cards,
      { autoAlpha: 0, rotateX: 8, rotateY: -14, y: 30, scale: 0.94 },
      {
        autoAlpha: 1,
        rotateX: 0,
        rotateY: 0,
        y: 0,
        scale: 1,
        duration: 0.52,
        stagger: 0.065,
        ease: 'back.out(1.35)',
        clearProps: 'transform,opacity,visibility',
      }
    )
    return () => { timeline.kill() }
  }, [activeDomainId, reduced])

  const handleDomainChange = useCallback((id: string) => {
    setActiveDomainId(id)
    const next = domains.find((domain) => domain.id === id)
    if (next) setSelectedTechId(next.techs[0].id)
  }, [])

  const handleNextTech = useCallback(() => {
    const index = activeDomain.techs.findIndex((tech) => tech.id === selectedTechId)
    const next = activeDomain.techs[(index + 1) % activeDomain.techs.length]
    setSelectedTechId(next.id)
  }, [activeDomain.techs, selectedTechId])

  const toggleSkill = useCallback((id: string) => {
    setExpandedSkills((current) => (
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    ))
  }, [])

  const marqueeItems = useMemo(
    () => domains.flatMap((domain) => domain.techs.map((tech) => ({
      id: tech.id,
      label: tech.name,
      tag: tech.tag[lang],
      color: tech.color,
      icon: tech.icon,
    }))),
    [lang]
  )

  const sectionStyle = { '--kd-delay': `${delay}s` } as CSSProperties

  const renderMarqueeTrack = (track: 'first' | 'second') => (
    <div
      ref={track === 'first' ? firstTrackRef : secondTrackRef}
      className={`kd-marquee__track kd-marquee__track--${track}`}
      aria-hidden="true"
    >
      {Array.from({ length: 3 }).flatMap((clone) => marqueeItems.map((item) => (
        <span
          key={`${track}-${clone}-${item.id}`}
          className="kd-marquee__item"
          style={{ '--kd-tech-color': item.color } as CSSProperties}
        >
          <BrandIcon icon={item.icon} className="kd-marquee__icon" />
          <strong>{item.label}</strong>
          <em>{item.tag}</em>
          <b aria-hidden="true">◇</b>
        </span>
      )))}
    </div>
  )

  return (
    <section
      ref={rootRef}
      id="skills"
      aria-labelledby={showHeading ? `${idPrefix}-title` : undefined}
      aria-label={showHeading ? undefined : t(copy.title)}
      className="kd-section"
      style={sectionStyle}
    >
      <div aria-hidden="true" className="kd-grid-bg" />
      <div aria-hidden="true" className="kd-ambient kd-ambient--left" />
      <div aria-hidden="true" className="kd-ambient kd-ambient--right" />

      <div className="kd-inner">
        {showHeading ? (
          <header className="kd-header" data-kd-reveal>
            <div className="kd-header__copy">
              <p className="kd-eyebrow"><span aria-hidden="true">↳</span><strong>02</strong><span>/</span>{t(copy.arsenal)}</p>
              <h2 id={`${idPrefix}-title`}>{t(copy.title)}</h2>
              <p className="kd-header__subtitle">{t(copy.subtitle)}</p>
            </div>
            <div className="kd-lang" role="group" aria-label={t(copy.langToggle)}>
              <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
              <button type="button" aria-pressed={lang === 'fr'} onClick={() => setLang('fr')}>FR</button>
            </div>
          </header>
        ) : (
          <div className="kd-compact-toolbar" data-kd-reveal>
            <p className="kd-eyebrow"><span aria-hidden="true">↳</span><strong>02</strong><span>/</span>{t(copy.arsenal)}</p>
            <div className="kd-lang" role="group" aria-label={t(copy.langToggle)}>
              <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
              <button type="button" aria-pressed={lang === 'fr'} onClick={() => setLang('fr')}>FR</button>
            </div>
          </div>
        )}

        <div className="kd-marquee" data-kd-reveal>
          <div className="kd-marquee__head">
            <span>{t(copy.marquee)}</span>
            <span className="kd-marquee__velocity">
              {t(copy.velocity)}
              <strong ref={readoutRef}>1.0×</strong>
            </span>
          </div>
          <div
            className="kd-marquee__window"
            onPointerEnter={() => setMarqueePaused(true)}
            onPointerLeave={() => setMarqueePaused(false)}
            onFocus={() => setMarqueePaused(true)}
            onBlur={() => setMarqueePaused(false)}
          >
            {renderMarqueeTrack('first')}
            {renderMarqueeTrack('second')}
          </div>
        </div>

        <div data-kd-reveal>
          <DomainTabs domains={domains} activeId={activeDomain.id} idPrefix={idPrefix} onChange={handleDomainChange} />
        </div>

        <div
          id={`${idPrefix}-panel`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-${activeDomain.id}`}
          className="kd-domain"
        >
          <div className="kd-domain__head" data-kd-reveal>
            <div>
              <p className="kd-eyebrow kd-eyebrow--domain"><strong>{activeDomain.number}</strong><span>/</span>{t(copy.domain)}</p>
              <h3>{t(activeDomain.heading)}</h3>
              <p className="kd-domain__description">{t(activeDomain.description)}</p>
            </div>
            <span className="kd-domain__count">
              {String(activeDomain.techs.length).padStart(2, '0')}
              <i />
              {t(copy.technologies)}
            </span>
          </div>

          <div ref={gridRef} className="kd-domain__grid">
            {activeDomain.techs.map((tech, index) => (
              <TechCard
                key={tech.id}
                tech={tech}
                index={index}
                reduced={reduced}
                selected={tech.id === activeTech.id}
                onSelect={setSelectedTechId}
              />
            ))}
          </div>

          <TelemetryPanel tech={activeTech} reduced={reduced} onNext={handleNextTech} />
        </div>

        <div className="kd-divider" data-kd-reveal>
          <span>{t(copy.divider)}</span>
        </div>

        <section className="kd-profile" aria-labelledby={`${idPrefix}-profile-title`}>
          <header className="kd-profile__header" data-kd-reveal>
            <div>
              <p className="kd-eyebrow kd-eyebrow--profile"><span aria-hidden="true">✦</span>{t(copy.strengths)}</p>
              <h3 id={`${idPrefix}-profile-title`}>{t(copy.profileTitle)}</h3>
              <p>{t(copy.profileSubtitle)}</p>
            </div>
            <span className="kd-profile__badge" aria-hidden="true">
              02 <i /> {t(copy.profileBadge)}
            </span>
          </header>

          <div className="kd-profile__grid">
            {profileSkills.map((skill) => (
              <div key={skill.id} data-kd-reveal>
                <ProfileCard
                  skill={skill}
                  idPrefix={idPrefix}
                  expanded={expandedSkills.includes(skill.id)}
                  reduced={reduced}
                  onToggle={() => toggleSkill(skill.id)}
                />
              </div>
            ))}
          </div>
        </section>

        <ProfessionalExperience idPrefix={idPrefix} />
      </div>
    </section>
  )
}

export default function Specializations(props: SpecializationsProps) {
  return (
    <DossierLanguageProvider>
      <KineticDossier {...props} />
    </DossierLanguageProvider>
  )
}
