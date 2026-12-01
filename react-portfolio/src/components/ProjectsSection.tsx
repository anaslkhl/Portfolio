import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { projects, selectedProjectIds } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import useReducedMotion from '../hooks/useReducedMotion'

const selectedProjects = selectedProjectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is Project => Boolean(project))

const total = selectedProjects.length
const pending = 'Not specified — review needed'

const pad = (value: number) => String(value + 1).padStart(2, '0')
const titleOf = (project: Project) => project.displayTitle ?? project.name
const roleOf = (project: Project) => project.badge ?? project.categories[0] ?? 'Project'
const highlightOf = (project: Project) =>
  project.caseStudy?.highlights?.[0] ?? project.features?.[0] ?? project.description

function WorksArtwork({ id }: { id: Project['id'] }) {
  const gold = '#C5A052'
  const muted = '#8F713A'
  const paper = '#F2F0EB'
  const surface = '#111214'

  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      {id === 'PROJECT_COVOITURAGE' && (
        <g>
          <rect x="42" y="42" width="556" height="268" fill="none" stroke={gold} strokeOpacity="0.26" />
          <text x="66" y="74" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="2">
            INTERURBAN ROUTE / SEGMENT MAP
          </text>
          <path d="M92 260 C180 260 180 130 280 130 S390 250 548 106" fill="none" stroke={gold} strokeOpacity="0.55" strokeWidth="2" />
          {[
            { x: 92, y: 260, label: 'A' },
            { x: 188, y: 184, label: 'B' },
            { x: 280, y: 130, label: 'C' },
            { x: 404, y: 192, label: 'D' },
            { x: 548, y: 106, label: 'E' },
          ].map((stop) => (
            <g key={stop.label}>
              <circle cx={stop.x} cy={stop.y} r="10" fill={surface} stroke={gold} strokeOpacity="0.85" />
              <text x={stop.x} y={stop.y + 4} textAnchor="middle" fill={paper} fontFamily="'JetBrains Mono', monospace" fontSize="9">
                {stop.label}
              </text>
            </g>
          ))}
          <rect x="66" y="286" width="508" height="1" fill={gold} fillOpacity="0.18" />
          {['A → C', 'B → D', 'C → E'].map((segment, i) => (
            <g key={segment}>
              <rect x={72 + i * 164} y="296" width="148" height="18" fill={gold} fillOpacity="0.08" stroke={gold} strokeOpacity="0.25" />
              <text x={82 + i * 164} y="309" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="9">
                {segment}
              </text>
            </g>
          ))}
          <circle cx="548" cy="106" r="18" fill="none" stroke={gold} strokeOpacity="0.25" />
        </g>
      )}

      {id === 'PROJECT_CLINIK' && (
        <g>
          <rect x="42" y="42" width="556" height="272" fill="none" stroke={gold} strokeOpacity="0.28" />
          <line x1="42" y1="90" x2="598" y2="90" stroke={gold} strokeOpacity="0.2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`col-${i}`} x1={153 + i * 89} y1="90" x2={153 + i * 89} y2="314" stroke={gold} strokeOpacity="0.12" />
          ))}
          {[0, 1, 2].map((i) => (
            <line key={`row-${i}`} x1="42" y1={164 + i * 50} x2="598" y2={164 + i * 50} stroke={gold} strokeOpacity="0.12" />
          ))}
          {['ADMIN', 'DOCTOR', 'PATIENT', 'SESSION', 'JPA'].map((label, i) => (
            <text key={label} x={108 + i * 89} y="72" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="2">
              {label}
            </text>
          ))}
          <rect x="58" y="104" width="80" height="46" fill={gold} fillOpacity="0.14" stroke={gold} strokeOpacity="0.6" />
          <text x="70" y="132" fill={paper} fontFamily="'JetBrains Mono', monospace" fontSize="10">LOGIN</text>
          <rect x="242" y="106" width="80" height="46" fill={surface} stroke={muted} strokeOpacity="0.55" />
          <text x="254" y="134" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10">DOCTOR</text>
          <rect x="331" y="156" width="80" height="46" fill={gold} fillOpacity="0.22" stroke={gold} strokeOpacity="0.8" />
          <text x="343" y="184" fill={paper} fontFamily="'JetBrains Mono', monospace" fontSize="10">SESSION</text>
          <rect x="510" y="206" width="72" height="46" fill={gold} fillOpacity="0.12" stroke={gold} strokeOpacity="0.55" />
          <text x="522" y="234" fill={paper} fontFamily="'JetBrains Mono', monospace" fontSize="10">JPQL</text>
          <circle cx="74" cy="274" r="5" fill={gold} />
          <text x="88" y="278" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.4">MVC</text>
          <circle cx="214" cy="274" r="5" fill="none" stroke={gold} />
          <text x="228" y="278" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.4">SERVICES</text>
          <circle cx="390" cy="274" r="5" fill={gold} fillOpacity="0.35" />
          <text x="404" y="278" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.4">REPOSITORY</text>
        </g>
      )}

      {id === 'PROJECT_CLOUDCALL' && (
        <g>
          <rect x="42" y="42" width="556" height="268" fill="none" stroke={gold} strokeOpacity="0.26" />
          <text x="66" y="74" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="2">
            CUSTOMER INTERACTION / CALL CENTER
          </text>
          <rect x="66" y="104" width="184" height="154" fill={surface} stroke={gold} strokeOpacity="0.3" />
          <text x="86" y="136" fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="11" letterSpacing="1.4">INTERACTION LOG</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <line x1="86" y1={158 + i * 22} x2={226 - i * 14} y2={158 + i * 22} stroke={paper} strokeOpacity={0.45 - i * 0.06} strokeWidth="2" />
              <circle cx={236 - i * 14} cy={158 + i * 22} r="3" fill={gold} fillOpacity={0.8 - i * 0.12} />
            </g>
          ))}
          <path d="M266 180 h34 M430 180 h34" stroke={gold} strokeOpacity="0.6" strokeWidth="1.4" />
          <path d="M296 176 l4 4 l-4 4 M460 176 l4 4 l-4 4" fill="none" stroke={gold} strokeOpacity="0.6" strokeWidth="1.4" />
          <rect x="304" y="110" width="124" height="140" fill={surface} stroke={gold} strokeOpacity="0.55" />
          <path d="M330 214 v-30 c0 -22 12 -38 34 -38 s34 16 34 38 v30" fill="none" stroke={gold} strokeOpacity="0.7" strokeWidth="2" />
          <rect x="322" y="210" width="14" height="26" fill={gold} fillOpacity="0.25" stroke={gold} strokeOpacity="0.6" />
          <rect x="396" y="210" width="14" height="26" fill={gold} fillOpacity="0.25" stroke={gold} strokeOpacity="0.6" />
          <rect x="468" y="104" width="106" height="154" fill={surface} stroke={gold} strokeOpacity="0.3" />
          <text x="488" y="136" fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="11" letterSpacing="1.4">WEB UI</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="488" y={154 + i * 28} width="66" height="14" fill={gold} fillOpacity="0.08" stroke={gold} strokeOpacity="0.2" />
              <line x1="496" y1={161 + i * 28} x2={540 - i * 8} y2={161 + i * 28} stroke={paper} strokeOpacity="0.4" strokeWidth="2" />
            </g>
          ))}
          <line x1="66" y1="282" x2="574" y2="282" stroke={gold} strokeOpacity="0.18" />
          <text x="66" y="302" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.6">DETAILS PENDING VERIFICATION</text>
        </g>
      )}

      {id === 'PROJECT_01' && (
        <g>
          <rect x="44" y="44" width="552" height="268" fill="none" stroke={gold} strokeOpacity="0.24" />
          <text x="66" y="76" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="2">
            SUPPORT OPS / ASSISTANT TOOL CALLING
          </text>
          <rect x="66" y="104" width="150" height="168" fill={surface} stroke={gold} strokeOpacity="0.4" />
          <text x="84" y="132" fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="11" letterSpacing="1.4">TICKET QUEUE</text>
          {['OPEN  / 04', 'WIP   / 03', 'DONE  / 12'].map((line, i) => (
            <g key={line}>
              <rect x="84" y={150 + i * 34} width="114" height="22" fill={gold} fillOpacity="0.07" stroke={gold} strokeOpacity="0.2" />
              <text x="94" y={165 + i * 34} fill={paper} fillOpacity="0.75" fontFamily="'JetBrains Mono', monospace" fontSize="10">
                {line}
              </text>
            </g>
          ))}
          <rect x="244" y="130" width="150" height="116" fill={surface} stroke={gold} strokeOpacity="0.7" />
          <text x="262" y="158" fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="11" letterSpacing="1.4">LLAMA 3.3</text>
          <path d="M262 186 h70 M262 202 h104 M262 218 h54" stroke={paper} strokeOpacity="0.4" strokeWidth="2" />
          <circle cx="398" cy="220" r="4" fill={gold} />
          <rect x="424" y="104" width="150" height="168" fill={surface} stroke={gold} strokeOpacity="0.4" />
          <text x="442" y="132" fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="11" letterSpacing="1.4">TOOLS</text>
          {['WEB SEARCH', 'WEATHER', 'CALCULATOR'].map((line, i) => (
            <g key={line}>
              <circle cx="450" cy={158 + i * 34} r="4" fill="none" stroke={gold} strokeOpacity="0.8" />
              <text x="464" y={162 + i * 34} fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10">
                {line}
              </text>
            </g>
          ))}
          <path d="M216 188 h24 M394 188 h26" stroke={gold} strokeOpacity="0.65" strokeWidth="1.4" />
          <path d="M236 184 l4 4 l-4 4 M416 184 l4 4 l-4 4" fill="none" stroke={gold} strokeOpacity="0.65" strokeWidth="1.4" />
          <line x1="66" y1="294" x2="574" y2="294" stroke={gold} strokeOpacity="0.18" />
        </g>
      )}

      {id === 'PROJECT_03' && (
        <g>
          <rect x="42" y="42" width="556" height="268" fill="none" stroke={gold} strokeOpacity="0.24" />
          <rect x="66" y="66" width="508" height="58" fill={surface} stroke={gold} strokeOpacity="0.22" />
          <text x="86" y="90" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.2">SHARED BALANCE</text>
          <text x="86" y="112" fill={paper} fontFamily="'JetBrains Mono', monospace" fontSize="18">— 3 240 MAD</text>
          <rect x="300" y="82" width="120" height="6" fill={gold} fillOpacity="0.25" />
          <rect x="300" y="96" width="84" height="6" fill={gold} fillOpacity="0.55" />
          <text x="440" y="88" fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="10">PAID</text>
          <text x="440" y="102" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10">OWED</text>
          {[
            { name: 'RENT', amount: 0.9 },
            { name: 'INTERNET', amount: 0.35 },
            { name: 'GROCERIES', amount: 0.6 },
          ].map((item, i) => (
            <g key={item.name}>
              <circle cx="86" cy={156 + i * 34} r="9" fill={gold} fillOpacity="0.14" stroke={gold} strokeOpacity="0.5" />
              <text x="102" y={160 + i * 34} fill={paper} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1">
                {item.name}
              </text>
              <line x1="102" y1={168 + i * 34} x2={180 + item.amount * 150} y2={168 + i * 34} stroke={gold} strokeOpacity="0.6" strokeWidth="2" />
              <rect x="490" y={148 + i * 34} width="62" height="16" fill={gold} fillOpacity="0.1" stroke={gold} strokeOpacity="0.35" />
              <text x="500" y={159 + i * 34} fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="8">SPLIT</text>
            </g>
          ))}
          <line x1="66" y1="282" x2="574" y2="282" stroke={gold} strokeOpacity="0.18" />
          <text x="66" y="302" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.6">OWNER / MEMBER ROLE WORKFLOWS</text>
        </g>
      )}

      {id === 'PROJECT_05' && (
        <g>
          <rect x="42" y="42" width="556" height="268" fill="none" stroke={gold} strokeOpacity="0.24" />
          <rect x="66" y="66" width="72" height="244" fill={surface} stroke={gold} strokeOpacity="0.18" />
          {['PRD', 'ORD', 'USR', 'ROL'].map((label, i) => (
            <g key={label} opacity={i === 0 ? 0.95 : 0.55}>
              <rect x="78" y={82 + i * 34} width="12" height="12" fill={gold} fillOpacity={i === 0 ? 0.45 : 0.18} stroke={gold} strokeOpacity="0.6" />
              <text x="98" y={92 + i * 34} fill={paper} fontFamily="'JetBrains Mono', monospace" fontSize="9">
                {label}
              </text>
            </g>
          ))}
          <rect x="156" y="66" width="418" height="34" fill={surface} stroke={gold} strokeOpacity="0.2" />
          <line x1="174" y1="83" x2="300" y2="83" stroke={paper} strokeOpacity="0.4" strokeWidth="2" />
          <rect x="326" y="74" width="82" height="18" fill={gold} fillOpacity="0.1" stroke={gold} strokeOpacity="0.4" />
          <text x="338" y="87" fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="8">SEARCH</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={156 + (i % 2) * 212} y={120 + Math.floor(i / 2) * 78} width="198" height="64" fill={surface} stroke={gold} strokeOpacity="0.2" />
              <rect x={168 + (i % 2) * 212} y={132 + Math.floor(i / 2) * 78} width="38" height="40" fill={gold} fillOpacity="0.14" stroke={gold} strokeOpacity="0.4" />
              <line x1={218 + (i % 2) * 212} y1={144 + Math.floor(i / 2) * 78} x2={330 + (i % 2) * 212} y2={144 + Math.floor(i / 2) * 78} stroke={paper} strokeOpacity="0.35" strokeWidth="2" />
              <line x1={218 + (i % 2) * 212} y1={158 + Math.floor(i / 2) * 78} x2={302 + (i % 2) * 212} y2={158 + Math.floor(i / 2) * 78} stroke={muted} strokeOpacity="0.5" strokeWidth="2" />
              <text x={218 + (i % 2) * 212} y={176 + Math.floor(i / 2) * 78} fill={gold} fontFamily="'JetBrains Mono', monospace" fontSize="9">1 299 MAD</text>
            </g>
          ))}
        </g>
      )}

      {id === 'PROJECT_04' && (
        <g>
          <rect x="42" y="42" width="556" height="268" fill="none" stroke={gold} strokeOpacity="0.24" />
          <text x="66" y="74" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="2">
            ROSTER OPS / TRANSFER WINDOW
          </text>
          <path d="M70 100 l18 8 v18 c0 13 -10 20 -18 23 c-8 -3 -18 -10 -18 -23 v-18z" fill={gold} fillOpacity="0.12" stroke={gold} strokeOpacity="0.6" />
          <path d="M170 100 l18 8 v18 c0 13 -10 20 -18 23 c-8 -3 -18 -10 -18 -23 v-18z" fill={gold} fillOpacity="0.08" stroke={gold} strokeOpacity="0.4" />
          <path d="M106 122 h48 M146 116 l6 6 l-6 6" fill="none" stroke={gold} strokeOpacity="0.7" strokeWidth="1.4" />
          <text x="126" y="164" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="9" textAnchor="middle">TEAM → TEAM</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={58 + i * 130} y="192" width="112" height="72" fill={surface} stroke={gold} strokeOpacity="0.2" />
              <path d={`M${114 + i * 130} 202 a16 16 0 1 0 1 0z M${114 + i * 130} 204 a6 8 0 1 0 1 0`} fill={gold} fillOpacity="0.35" />
              <rect x={72 + i * 130} y="232" width="52" height="4" fill={paper} fillOpacity="0.35" />
              <rect x={72 + i * 130} y="242" width="36" height="3" fill={muted} fillOpacity="0.5" />
            </g>
          ))}
          <line x1="66" y1="282" x2="574" y2="282" stroke={gold} strokeOpacity="0.18" />
          <text x="66" y="302" fill={muted} fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.6">PDO PREPARED STATEMENTS / POSTGRESQL</text>
        </g>
      )}
    </svg>
  )
}

function DossierList({ items }: { items: string[] }) {
  return (
    <ul className="works-dossier-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function ProjectsSection() {
  const [active, setActive] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const modalCloseRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()

  const project = selectedProjects[active]
  const caseStudy = project.caseStudy
  const title = titleOf(project)

  const goTo = useCallback((index: number) => {
    setActive(Math.max(0, Math.min(total - 1, index)))
  }, [])

  const step = useCallback((direction: -1 | 1) => {
    setActive((current) => Math.max(0, Math.min(total - 1, current + direction)))
  }, [])

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.12,
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || modalOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        step(1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [inView, modalOpen, step])

  useEffect(() => {
    if (!modalOpen) return
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    modalCloseRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false)
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [modalOpen])

  return (
    <section
      ref={sectionRef}
      className={`works-section ${inView ? 'is-visible' : ''} ${reduced ? 'works-section--reduced' : ''}`}
      aria-labelledby="works-heading"
    >
      <div className="works-inner">
        <header className="works-header">
          <div>
            <p className="works-header-kicker">Anas Lakhal / Portfolio Dossier</p>
            <h2 id="works-heading" className="works-header-title">
              SELECTED PROJECTS
            </h2>
          </div>
        </header>

        <div className="works-grid">
          <div className="works-narrative">
            <div key={project.id} className="works-copy">
              <h3 className="works-title">{title}</h3>
              <p className="works-role">
                {roleOf(project)} <span aria-hidden="true">—</span> {project.categories.slice(0, 2).join(' · ')}
              </p>
              <p className="works-summary">{project.description}</p>

              <div className="works-highlight">
                <span className="works-highlight-label">Architectural Highlight</span>
                <p>{highlightOf(project)}</p>
              </div>

              <div className="works-tags" aria-label={`${title} technology stack`}>
                {project.stack.length > 0 ? (
                  project.stack.map((item) => <span key={item}>{item}</span>)
                ) : (
                  <span>Technology stack pending review</span>
                )}
              </div>
            </div>

            <div className="works-controls">
              <div className="works-nav" aria-label="Project navigation">
                <button type="button" onClick={() => step(-1)} disabled={active === 0} aria-label="Previous project">
                  ←
                </button>
                <div className="works-dots">
                  {selectedProjects.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goTo(index)}
                      className={index === active ? 'is-active' : ''}
                      aria-label={`Show ${titleOf(item)}`}
                      aria-current={index === active ? 'true' : undefined}
                    />
                  ))}
                </div>
                <button type="button" onClick={() => step(1)} disabled={active === total - 1} aria-label="Next project">
                  →
                </button>
              </div>

              <button type="button" className="works-inspect" onClick={() => setModalOpen(true)}>
                Inspect Dossier <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          <div className="works-deck" aria-label="Selected project card deck">
            {selectedProjects.map((item, index) => {
              const depth = (index - active + total) % total
              const style = {
                '--depth': depth,
                zIndex: total - depth,
              } as CSSProperties

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`works-card ${depth === 0 ? 'works-card--active' : ''}`}
                  style={style}
                  onClick={() => goTo(index)}
                  aria-label={`Bring ${titleOf(item)} to the front`}
                  aria-current={depth === 0 ? 'true' : undefined}
                  tabIndex={depth === 0 ? 0 : -1}
                >
                  <span className="works-card-media">
                    <WorksArtwork id={item.id} />
                    <span className="works-card-index">{pad(index)} / {String(total).padStart(2, '0')}</span>
                    <span className="works-card-category">{roleOf(item)}</span>
                  </span>
                  <span className="works-card-body">
                    <span className="works-card-kicker">{item.categories.slice(0, 2).join(' · ')}</span>
                    <span className="works-card-title">{titleOf(item)}</span>
                    <span className="works-card-copy">{item.description}</span>
                    <span className="works-card-tags">
                      {item.stack.length > 0 ? (
                        item.stack.slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)
                      ) : (
                        <span>Stack pending review</span>
                      )}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <p className="works-hint">
          <span>{pad(active)}</span>
          <span className="works-hint-line" aria-hidden="true" />
          <span>{title}</span>
          <span aria-hidden="true">·</span>
          <span>click a layer, use the arrows, or press ← / →</span>
        </p>
      </div>

      <style>{`
        .works-section {
          --works-bg: #08090B;
          --works-panel: #111214;
          --works-card: #17181B;
          --works-gold: #C5A052;
          --works-gold-light: #DFC17A;
          --works-gold-muted: #8F713A;
          --works-text: #F2F0EB;
          --works-text-secondary: #A5A39E;
          --works-border: #34312A;
          --works-line: var(--works-border);
          --works-ease: cubic-bezier(0.22, 1, 0.36, 1);
          --deck-shift-x: 38px;
          --deck-shift-y: -14px;
          --deck-scale: 0.035;
          --deck-fade: 0.19;
          --deck-rotate: -2.5deg;
          position: relative;
          overflow: hidden;
          background: var(--works-bg);
          color: var(--works-text);
          font-family: 'Inter', sans-serif;
          padding: clamp(4.5rem, 8vw, 8rem) 0;
          isolation: isolate;
        }

        .works-section::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(17, 18, 20, 0.72), rgba(8, 9, 11, 0));
        }

        .works-section::after {
          content: '';
          position: absolute;
          inset: 14px;
          z-index: -1;
          pointer-events: none;
          border: 1px solid var(--works-border);
          opacity: 0.5;
        }

        .works-inner {
          position: relative;
          width: min(100% - 2rem, 82rem);
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .works-inner { width: min(100% - 4rem, 82rem); }
        }

        .works-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem 3rem;
          padding-bottom: clamp(2rem, 4vw, 3.5rem);
          border-bottom: 1px solid var(--works-line);
        }

        .works-header-kicker,
        .works-highlight-label,
        .works-card-kicker,
        .works-card-index,
        .works-card-category,
        .works-hint {
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 0.2em;
        }

        .works-header-kicker {
          color: var(--works-gold);
          font-size: 0.62rem;
        }

        .works-header-title {
          margin-top: 0.7rem;
          color: var(--works-text);
          font-family: 'Space Grotesk', Arial, sans-serif;
          font-size: clamp(2rem, 4.4vw, 4rem);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.045em;
          text-transform: uppercase;
        }

        .works-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: clamp(2.5rem, 5vw, 4.5rem);
          padding-top: clamp(2.5rem, 5vw, 4.5rem);
        }

        @media (min-width: 1024px) {
          .works-grid {
            grid-template-columns: minmax(0, 0.93fr) minmax(0, 1.07fr);
            align-items: center;
          }
        }

        .works-narrative { min-width: 0; }

        .works-copy { animation: works-copy-in 680ms var(--works-ease) both; }

        .works-title {
          color: var(--works-gold);
          font-family: 'Space Grotesk', Arial, sans-serif;
          font-size: clamp(1.85rem, 3.2vw, 3rem);
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.035em;
          text-wrap: balance;
        }

        .works-role {
          margin-top: 0.9rem;
          color: var(--works-text);
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.01em;
        }

        .works-role span { margin: 0 0.45rem; color: var(--works-gold-muted); }

        .works-summary {
          margin-top: 1.35rem;
          max-width: 36rem;
          color: var(--works-text-secondary);
          font-family: 'Inter', sans-serif;
          font-size: 0.92rem;
          line-height: 1.75;
        }

        .works-highlight {
          position: relative;
          margin-top: 1.8rem;
          padding: 1.1rem 1.25rem 1.1rem 1.5rem;
          border: 1px solid var(--works-border);
          border-left: 2px solid var(--works-gold);
          background: var(--works-panel);
        }

        .works-highlight-label {
          display: block;
          color: var(--works-gold);
          font-size: 0.56rem;
        }

        .works-highlight p {
          margin-top: 0.7rem;
          color: var(--works-text);
          font-family: 'Inter', sans-serif;
          font-size: 0.86rem;
          line-height: 1.7;
        }

        .works-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-top: 1.5rem;
        }

        .works-tags span,
        .works-card-tags span {
          border: 1px solid var(--works-border);
          background: var(--works-panel);
          color: var(--works-text-secondary);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.06em;
          padding: 0.32rem 0.55rem;
        }

        .works-controls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem 1.5rem;
          margin-top: 2.25rem;
        }

        .works-nav { display: flex; align-items: center; gap: 0.9rem; }

        .works-nav > button {
          display: grid;
          place-items: center;
          width: 2.5rem;
          height: 2.5rem;
          border: 1px solid var(--works-border);
          background: var(--works-panel);
          color: var(--works-gold);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.95rem;
          transition: border-color 350ms var(--works-ease), background 350ms var(--works-ease), color 350ms var(--works-ease), transform 350ms var(--works-ease);
        }

        .works-nav > button:hover:not(:disabled) {
          border-color: var(--works-gold);
          background: var(--works-card);
          color: var(--works-gold-light);
          transform: translateY(-2px);
        }

        .works-nav > button:disabled { cursor: not-allowed; opacity: 0.3; }

        .works-dots { display: flex; align-items: center; gap: 0.4rem; }

        .works-dots button {
          width: 1.2rem;
          height: 2px;
          background: var(--works-gold-muted);
          opacity: 0.55;
          transition: background 350ms var(--works-ease), opacity 350ms var(--works-ease), width 350ms var(--works-ease);
        }

        .works-dots button.is-active { width: 2.2rem; background: var(--works-gold); opacity: 1; }
        .works-dots button:hover:not(.is-active) { background: var(--works-gold-light); opacity: 1; }

        .works-inspect {
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
          border: 1px solid var(--works-gold);
          background: var(--works-gold);
          color: var(--works-bg);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          padding: 0.85rem 1.1rem;
          text-transform: uppercase;
          transition: background 350ms var(--works-ease), color 350ms var(--works-ease), transform 350ms var(--works-ease), box-shadow 350ms var(--works-ease);
        }

        .works-inspect:hover {
          background: transparent;
          color: var(--works-gold-light);
          border-color: var(--works-gold-light);
          transform: translateY(-3px);
          box-shadow: 0 14px 30px -24px rgba(197, 160, 82, 0.65);
        }

        .works-deck {
          position: relative;
          min-width: 0;
          height: clamp(430px, 46vw, 570px);
          perspective: 1200px;
        }

        .works-card {
          --depth: 0;
          position: absolute;
          inset: 0 0 34px 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          padding: 0;
          border: 1px solid var(--works-border);
          background: var(--works-card);
          color: var(--works-text);
          text-align: left;
          transform-origin: 50% 50%;
          transform: translate3d(calc(var(--depth) * var(--deck-shift-x)), calc(var(--depth) * var(--deck-shift-y)), 0)
            rotateY(calc(var(--depth) * var(--deck-rotate)))
            scale(calc(1 - var(--depth) * var(--deck-scale)));
          opacity: calc(1 - var(--depth) * var(--deck-fade));
          filter: brightness(calc(1 - var(--depth) * 0.12)) saturate(calc(1 - var(--depth) * 0.1));
          box-shadow: 0 34px 70px -38px rgba(0, 0, 0, 0.95);
          transition:
            transform 760ms var(--works-ease),
            opacity 760ms var(--works-ease),
            filter 760ms var(--works-ease),
            border-color 420ms var(--works-ease),
            box-shadow 420ms var(--works-ease);
          transition-delay: calc(var(--depth) * 24ms);
          will-change: transform, opacity;
        }

        .works-card--active {
          border-color: var(--works-gold);
          box-shadow:
            0 32px 64px -38px rgba(0, 0, 0, 0.95),
            0 0 0 1px rgba(197, 160, 82, 0.2);
        }

        .works-card--active::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
          background: linear-gradient(105deg, transparent 34%, rgba(223, 193, 122, 0.06) 50%, transparent 66%);
          transform: translateX(-120%);
          animation: works-card-sheen 1100ms var(--works-ease) 120ms both;
        }

        .works-card:hover {
          border-color: var(--works-gold-muted);
          transform: translate3d(calc(var(--depth) * var(--deck-shift-x)), calc(var(--depth) * var(--deck-shift-y) - 8px), 0)
            rotateY(calc(var(--depth) * var(--deck-rotate)))
            scale(calc(1 - var(--depth) * var(--deck-scale) + 0.008));
        }

        .works-card--active:hover { transform: translate3d(0, -8px, 0) scale(1.008); }

        .works-card-media {
          position: relative;
          display: block;
          flex: 0 0 auto;
          height: clamp(180px, 25vw, 250px);
          overflow: hidden;
          border-bottom: 1px solid var(--works-border);
          background: var(--works-panel);
        }

        .works-card-media::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(8, 9, 11, 0.35), transparent 35%, rgba(8, 9, 11, 0.5));
        }

        .works-card--active .works-card-media svg { animation: works-art-in 900ms var(--works-ease) both; }

        .works-card-index,
        .works-card-category {
          position: absolute;
          z-index: 2;
          top: 0.9rem;
          font-size: 0.54rem;
        }

        .works-card-index { left: 1rem; color: var(--works-gold); }
        .works-card-category { right: 1rem; color: var(--works-text-secondary); }

        .works-card-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          min-height: 0;
          padding: clamp(1rem, 2.4vw, 1.6rem);
          background: var(--works-card);
        }

        .works-card-kicker {
          color: var(--works-gold);
          font-size: 0.55rem;
        }

        .works-card-title {
          display: block;
          margin-top: 0.55rem;
          color: var(--works-text);
          font-family: 'Space Grotesk', Arial, sans-serif;
          font-size: clamp(1.1rem, 1.8vw, 1.5rem);
          font-weight: 600;
          line-height: 1.2;
          letter-spacing: -0.025em;
          text-wrap: balance;
        }

        .works-card-copy {
          display: -webkit-box;
          overflow: hidden;
          margin-top: 0.65rem;
          color: var(--works-text-secondary);
          font-family: 'Inter', sans-serif;
          font-size: 0.76rem;
          line-height: 1.65;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 4;
        }

        .works-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin-top: auto;
          padding-top: 1rem;
        }

        .works-hint {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
          margin: clamp(2rem, 4vw, 3rem) 0 0;
          color: var(--works-text-secondary);
          font-size: 0.55rem;
        }

        .works-hint span:first-child { color: var(--works-gold); }
        .works-hint-line { width: 2.5rem; height: 1px; background: var(--works-gold-muted); }

        .works-header,
        .works-narrative,
        .works-deck,
        .works-hint {
          opacity: 0;
          transform: translateY(26px);
        }

        .works-section.is-visible .works-header,
        .works-section.is-visible .works-narrative,
        .works-section.is-visible .works-deck,
        .works-section.is-visible .works-hint {
          animation: works-section-in 900ms var(--works-ease) both;
        }

        .works-section.is-visible .works-header { animation-delay: 40ms; }
        .works-section.is-visible .works-narrative { animation-delay: 120ms; }
        .works-section.is-visible .works-deck { animation-delay: 200ms; }
        .works-section.is-visible .works-hint { animation-delay: 280ms; }

        @media (max-width: 1023px) {
          .works-deck { height: clamp(440px, 72vw, 540px); }
          .works-card-media { height: clamp(190px, 34vw, 240px); }
        }

        @media (max-width: 640px) {
          .works-section { --deck-shift-x: 0px; --deck-shift-y: 14px; --deck-scale: 0.022; --deck-fade: 0.45; --deck-rotate: 0deg; }
          .works-header-title { font-size: clamp(1.85rem, 9vw, 2.5rem); }
          .works-title { font-size: clamp(1.6rem, 8vw, 2.2rem); }
          .works-controls { align-items: stretch; }
          .works-inspect { justify-content: center; }
          .works-deck { height: 480px; }
          .works-card-media { height: 190px; }
          .works-card-category { display: none; }
          .works-card-copy { font-size: 0.7rem; -webkit-line-clamp: 3; }
          .works-hint { justify-content: flex-start; font-size: 0.5rem; }
        }

        .works-modal-backdrop {
          --works-bg: #08090B;
          --works-panel: #111214;
          --works-card: #17181B;
          --works-gold: #C5A052;
          --works-gold-light: #DFC17A;
          --works-gold-muted: #8F713A;
          --works-text: #F2F0EB;
          --works-text-secondary: #A5A39E;
          --works-border: #34312A;
          --works-line: var(--works-border);
          --works-ease: cubic-bezier(0.22, 1, 0.36, 1);
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: grid;
          place-items: center;
          padding: 1rem;
          background: rgba(4, 5, 6, 0.84);
          backdrop-filter: blur(12px);
        }

        .works-modal {
          width: min(100%, 64rem);
          max-height: min(88vh, 54rem);
          overflow-y: auto;
          border: 1px solid var(--works-border);
          background: var(--works-card);
          color: var(--works-text);
          font-family: 'Inter', sans-serif;
          box-shadow: 0 50px 120px -50px rgba(0, 0, 0, 1);
          animation: works-modal-in 520ms var(--works-ease) both;
        }

        @media (min-width: 768px) {
          .works-modal-backdrop { padding: 2rem; }
        }

        .works-modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 2rem;
          padding: clamp(1.5rem, 4vw, 2.5rem);
          border-bottom: 1px solid var(--works-line);
        }

        .works-modal-index {
          color: var(--works-gold);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .works-modal-header h3 {
          margin-top: 0.75rem;
          color: var(--works-gold);
          font-family: 'Space Grotesk', Arial, sans-serif;
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.03em;
          text-wrap: balance;
        }

        .works-modal-role {
          margin-top: 0.6rem;
          color: var(--works-text-secondary);
          font-family: 'Inter', sans-serif;
          font-size: 0.8rem;
        }

        .works-modal-close {
          display: grid;
          flex: 0 0 auto;
          place-items: center;
          width: 2.5rem;
          height: 2.5rem;
          border: 1px solid var(--works-border);
          color: var(--works-gold);
          font-size: 1.4rem;
          line-height: 1;
          transition: background 300ms var(--works-ease), color 300ms var(--works-ease);
        }

        .works-modal-close:hover { background: var(--works-gold); color: var(--works-bg); border-color: var(--works-gold); }

        .works-modal-body {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: clamp(1.5rem, 4vw, 3rem);
          padding: clamp(1.5rem, 4vw, 2.5rem);
        }

        @media (min-width: 768px) {
          .works-modal-body { grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.8fr); }
        }

        .works-modal-notice {
          margin-bottom: 1.5rem;
          border-left: 2px solid var(--works-gold-muted);
          padding: 0.75rem 1rem;
          background: var(--works-panel);
          color: var(--works-text-secondary);
          font-family: 'Inter', sans-serif;
          font-size: 0.78rem;
          line-height: 1.65;
        }

        .works-modal-summary {
          margin-bottom: 1.6rem;
          color: var(--works-text);
          font-family: 'Inter', sans-serif;
          font-size: 0.95rem;
          line-height: 1.7;
        }

        .works-modal-main section + section,
        .works-modal-aside section + section { margin-top: 1.8rem; }

        .works-modal h4 {
          color: var(--works-gold);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .works-dossier-list {
          display: grid;
          gap: 0.7rem;
          margin: 1rem 0 0;
          padding: 0;
          list-style: none;
        }

        .works-dossier-list li {
          position: relative;
          padding-left: 1.1rem;
          color: var(--works-text-secondary);
          font-family: 'Inter', sans-serif;
          font-size: 0.82rem;
          line-height: 1.7;
        }

        .works-dossier-list li::before {
          content: '';
          position: absolute;
          top: 0.65rem;
          left: 0;
          width: 5px;
          height: 5px;
          border: 1px solid var(--works-gold);
          transform: rotate(45deg);
        }

        .works-modal-aside {
          align-self: start;
          border: 1px solid var(--works-border);
          background: var(--works-panel);
          padding: 1.25rem;
        }

        .works-modal-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 1rem; }

        .works-modal-stack span {
          border: 1px solid var(--works-border);
          color: var(--works-text-secondary);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          padding: 0.35rem 0.5rem;
        }

        .works-modal-links { display: grid; gap: 0.6rem; margin-top: 1rem; }

        .works-modal-links a {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          border-bottom: 1px solid var(--works-line);
          color: var(--works-gold);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.08em;
          padding-bottom: 0.6rem;
          text-decoration: none;
          transition: color 300ms var(--works-ease), border-color 300ms var(--works-ease);
        }

        .works-modal-links a:hover { color: var(--works-text); border-color: var(--works-gold); }
        .works-modal-links p { margin: 0.4rem 0 0; color: var(--works-text-secondary); font-family: 'Inter', sans-serif; font-size: 0.68rem; line-height: 1.6; }

        @keyframes works-section-in {
          from { opacity: 0; transform: translateY(26px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes works-copy-in {
          from { opacity: 0; transform: translateY(14px); filter: blur(6px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }

        @keyframes works-art-in {
          from { opacity: 0.4; transform: scale(1.035); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes works-card-sheen {
          from { transform: translateX(-120%); }
          to { transform: translateX(120%); }
        }

        @keyframes works-modal-in {
          from { opacity: 0; transform: translateY(18px) scale(0.98); filter: blur(8px); }
          to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }

        .works-section--reduced .works-header,
        .works-section--reduced .works-narrative,
        .works-section--reduced .works-deck,
        .works-section--reduced .works-hint,
        .works-section--reduced .works-copy,
        .works-section--reduced .works-card--active .works-card-media svg {
          opacity: 1;
          transform: none;
          animation: none;
        }

        .works-section--reduced .works-card--active::after { animation: none; opacity: 0; }
        .works-section--reduced .works-card,
        .works-section--reduced .works-inspect,
        .works-section--reduced .works-nav > button { transition-duration: 0.01ms; }
      `}</style>

      {modalOpen &&
        createPortal(
          <div
            className="works-modal-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setModalOpen(false)
            }}
          >
            <div className="works-modal" role="dialog" aria-modal="true" aria-labelledby="works-modal-title" ref={dialogRef}>
              <header className="works-modal-header">
                <div>
                  <p className="works-modal-index">
                    {pad(active)} / {String(total).padStart(2, '0')} · DOSSIER
                  </p>
                  <h3 id="works-modal-title">{title}</h3>
                  <p className="works-modal-role">{roleOf(project)} — {project.categories.slice(0, 2).join(' · ')}</p>
                </div>
                <button
                  type="button"
                  ref={modalCloseRef}
                  onClick={() => setModalOpen(false)}
                  aria-label="Close dossier"
                  className="works-modal-close"
                >
                  ×
                </button>
              </header>

              <div className="works-modal-body">
                <div className="works-modal-main">
                  {project.reviewNeeded && (
                    <p className="works-modal-notice">
                      Some project details are unavailable in the current repository data and are marked for review.
                    </p>
                  )}

                  <section aria-labelledby="works-modal-overview">
                    <h4 id="works-modal-overview">Project Overview</h4>
                    <p className="works-modal-summary">{caseStudy?.overview ?? project.description}</p>
                  </section>

                  <section aria-labelledby="works-modal-problem">
                    <h4 id="works-modal-problem">Problem &amp; Objectives</h4>
                    <p className="works-modal-summary">{caseStudy?.problem ?? pending}</p>
                    <DossierList items={caseStudy?.objectives ?? [pending]} />
                  </section>

                  <section aria-labelledby="works-modal-features">
                    <h4 id="works-modal-features">Main Features</h4>
                    <DossierList items={project.features ?? [pending]} />
                  </section>

                  <section aria-labelledby="works-modal-architecture">
                    <h4 id="works-modal-architecture">Technical Architecture</h4>
                    <DossierList items={caseStudy?.architecture ?? [pending]} />
                  </section>
                </div>

                <aside className="works-modal-aside">
                  <section aria-labelledby="works-modal-stack">
                    <h4 id="works-modal-stack">Tech Stack</h4>
                    <div className="works-modal-stack">
                      {project.stack.length > 0 ? (
                        project.stack.map((item) => <span key={item}>{item}</span>)
                      ) : (
                        <span>Pending verification</span>
                      )}
                    </div>
                  </section>

                  <section aria-labelledby="works-modal-contribution">
                    <h4 id="works-modal-contribution">My Contribution</h4>
                    <DossierList items={[caseStudy?.contribution ?? caseStudy?.role ?? pending]} />
                  </section>

                  <section aria-labelledby="works-modal-links">
                    <h4 id="works-modal-links">Repository / Demo</h4>
                    <div className="works-modal-links">
                      <Link to={`/projects/${project.id}`}>
                        Open full case study <span aria-hidden="true">→</span>
                      </Link>
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          Source repository <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {project.live ? (
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          Live demo <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <p>No verified public demo link is available for this project.</p>
                      )}
                      {!project.github && <p>No verified project repository link is available. Marked for review.</p>}
                    </div>
                  </section>
                </aside>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
