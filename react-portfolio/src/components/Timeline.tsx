import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useReducedMotion from '../hooks/useReducedMotion'
import type { TimelineItem } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface TimelineProps {
  items: TimelineItem[]
  certifications?: { name: string; issuer: string }[]
}

export default function Timeline({ items, certifications }: TimelineProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = rootRef.current
    const track = trackRef.current
    const progress = progressRef.current
    if (!root || !track || !progress) return

    const ctx = gsap.context(() => {
      if (reduced) return

      gsap.set(progress, { scaleY: 0, transformOrigin: 'top center' })

      gsap.fromTo(
        '.academic-header',
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: root, start: 'top 88%', once: true },
        }
      )

      gsap.utils.toArray<HTMLElement>('.academic-row').forEach((row) => {
        gsap.fromTo(
          row,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: row, start: 'top 88%', once: true },
          }
        )
      })

      gsap.utils.toArray<HTMLElement>('.academic-node').forEach((node) => {
        gsap.fromTo(
          node,
          { autoAlpha: 0, scale: 0.7 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: { trigger: node, start: 'top 90%', once: true },
          }
        )
      })

      gsap.to(progress, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.6,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div ref={rootRef} className="academic-timeline">
      <header className="academic-header">
        <div className="academic-heading-group">
          <span className="academic-eyebrow">PARCOURS SCOLAIRE</span>
          <h2 id="academic-heading" className="academic-title">
            Academic Background
          </h2>
        </div>
        <p className="academic-intro">
          A concise view of the academic path, from foundational coding training to current
          full-stack engineering studies.
        </p>
      </header>

      <div ref={trackRef} className="academic-track">
        <span aria-hidden="true" className="academic-line" />
        <span aria-hidden="true" ref={progressRef} className="academic-line-progress" />

        <ol className="academic-list">
          {items.map((item) => {
            const isOngoing = item.status === 'ongoing'
            return (
              <li className="academic-row" key={item.code}>
                <div className="academic-marker" aria-hidden="true">
                  <span className="academic-node" data-status={item.status}>
                    <span className="academic-node-core" />
                  </span>
                </div>

                <article
                  className="academic-card"
                  data-current={isOngoing ? 'true' : undefined}
                >
                  <div className="academic-card-top">
                    <span className="academic-code">{item.code}</span>
                    <span className="academic-status" data-status={item.status}>
                      <span className="academic-status-dot" aria-hidden="true" />
                      {isOngoing ? 'En cours' : 'Validé'}
                    </span>
                  </div>

                  <h3 className="academic-institution">{item.institution}</h3>
                  <p className="academic-qualification">{item.qualification}</p>

                  <div className="academic-meta">
                    <span className="academic-period">{item.period}</span>
                    {item.location && (
                      <>
                        <span className="academic-separator" aria-hidden="true">
                          ·
                        </span>
                        <span className="academic-location">{item.location}</span>
                      </>
                    )}
                  </div>

                  <p className="academic-description">{item.description}</p>

                  {item.skills.length > 0 && (
                    <ul className="academic-skills">
                      {item.skills.map((skill) => (
                        <li key={skill} className="academic-skill">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            )
          })}
        </ol>
      </div>

      {certifications && certifications.length > 0 && (
        <div className="academic-cert-block">
          <p className="academic-cert-label">— Certifications</p>
          <div className="academic-cert-grid">
            {certifications.map((cert) => (
              <article className="academic-cert-card" key={cert.name}>
                <span className="academic-cert-badge" aria-hidden="true">
                  ★
                </span>
                <div className="academic-cert-copy">
                  <p className="academic-cert-name">{cert.name}</p>
                  <p className="academic-cert-issuer">{cert.issuer}</p>
                </div>
                <span className="academic-cert-stamp">Certifié</span>
              </article>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .academic-timeline {
          --academic-bg: #08090B;
          --academic-card: #141518;
          --academic-surface: #1B1C20;
          --academic-gold: #C5A052;
          --academic-gold-light: #DFC17A;
          --academic-gold-muted: rgba(197, 160, 82, 0.42);
          --academic-text: #F2F0EB;
          --academic-muted: #A5A39E;
          --academic-border: #34312A;
          --academic-rail-col: 1.5rem;
          --academic-ease: cubic-bezier(0.22, 1, 0.36, 1);
          position: relative;
          background: var(--academic-bg);
          color: var(--academic-text);
          font-family: 'Inter', sans-serif;
          padding: clamp(3rem, 6vw, 5rem) 0;
          isolation: isolate;
        }

        @media (min-width: 768px) {
          .academic-timeline { --academic-rail-col: 1.9rem; }
        }

        .academic-header {
          display: grid;
          gap: 1rem;
          padding-bottom: clamp(2rem, 4vw, 3rem);
          border-bottom: 1px solid var(--academic-border);
        }

        @media (min-width: 768px) {
          .academic-header {
            grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
            align-items: end;
            gap: 3rem;
          }
        }

        .academic-eyebrow {
          color: var(--academic-gold);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.24em;
          text-transform: uppercase;
        }

        .academic-title {
          margin-top: 0.7rem;
          color: var(--academic-text);
          font-family: 'Space Grotesk', Arial, sans-serif;
          font-size: clamp(1.9rem, 4vw, 3.2rem);
          font-weight: 600;
          line-height: 1.1;
          letter-spacing: -0.04em;
        }

        .academic-intro {
          max-width: 35rem;
          color: var(--academic-muted);
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          line-height: 1.75;
        }

        .academic-track {
          position: relative;
          margin-top: clamp(2rem, 4vw, 3.25rem);
        }

        .academic-line,
        .academic-line-progress {
          position: absolute;
          top: 1.05rem;
          left: calc(var(--academic-rail-col) / 2);
          width: 1px;
          pointer-events: none;
        }

        .academic-line {
          bottom: 1.05rem;
          background: rgba(197, 160, 82, 0.22);
        }

        .academic-line-progress {
          height: calc(100% - 2.1rem);
          background: linear-gradient(to bottom, var(--academic-gold), var(--academic-gold-light));
          transform-origin: top center;
        }

        .academic-list {
          display: grid;
          gap: clamp(1rem, 2vw, 1.5rem);
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .academic-row {
          display: grid;
          grid-template-columns: var(--academic-rail-col) minmax(0, 1fr);
          gap: 0.9rem;
          align-items: start;
        }

        @media (min-width: 768px) {
          .academic-row { gap: 1.5rem; }
        }

        .academic-marker {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          padding-top: 0.85rem;
        }

        .academic-node {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 0.9rem;
          height: 0.9rem;
          border: 1px solid var(--academic-gold);
          border-radius: 9999px;
          background: var(--academic-bg);
          box-shadow: 0 0 0 3px var(--academic-bg);
          transition: border-color 300ms ease, transform 300ms ease;
        }

        .academic-node[data-status='ongoing'] {
          border-color: var(--academic-gold-light);
        }

        .academic-row:hover .academic-node {
          border-color: var(--academic-gold-light);
          transform: scale(1.08);
        }

        .academic-node-core {
          width: 0.32rem;
          height: 0.32rem;
          border-radius: 9999px;
          background: var(--academic-gold);
        }

        .academic-node[data-status='ongoing'] .academic-node-core {
          background: var(--academic-gold-light);
        }

        .academic-card {
          position: relative;
          border: 1px solid var(--academic-border);
          border-radius: 10px;
          background: var(--academic-card);
          padding: 1rem;
          box-shadow: 0 24px 48px -36px rgba(0, 0, 0, 0.9);
          transition: border-color 300ms ease, background 300ms ease, transform 300ms ease;
        }

        @media (min-width: 768px) {
          .academic-card { padding: 1.25rem 1.5rem; }
        }

        .academic-card:hover {
          border-color: var(--academic-gold);
          transform: translateY(-2px);
        }

        .academic-card[data-current='true'] {
          border-color: rgba(197, 160, 82, 0.48);
          background: var(--academic-surface);
          box-shadow: inset 3px 0 0 var(--academic-gold), 0 24px 48px -36px rgba(0, 0, 0, 0.9);
        }

        .academic-card-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--academic-border);
        }

        .academic-code,
        .academic-status,
        .academic-period,
        .academic-location,
        .academic-skill,
        .academic-cert-label,
        .academic-cert-issuer,
        .academic-cert-stamp {
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
        }

        .academic-code {
          color: var(--academic-gold);
          font-size: 0.58rem;
          letter-spacing: 0.22em;
        }

        .academic-status {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: var(--academic-muted);
          font-size: 0.54rem;
          letter-spacing: 0.18em;
        }

        .academic-status-dot {
          width: 5px;
          height: 5px;
          border-radius: 9999px;
          background: var(--academic-gold-muted);
        }

        .academic-status[data-status='ongoing'] { color: var(--academic-gold-light); }
        .academic-status[data-status='ongoing'] .academic-status-dot {
          background: var(--academic-gold-light);
        }

        .academic-institution {
          margin-top: 1rem;
          color: var(--academic-text);
          font-family: 'Space Grotesk', Arial, sans-serif;
          font-size: clamp(1.15rem, 2vw, 1.45rem);
          font-weight: 600;
          line-height: 1.2;
          letter-spacing: -0.025em;
        }

        .academic-qualification {
          margin-top: 0.35rem;
          color: var(--academic-text);
          font-family: 'Space Grotesk', Arial, sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          line-height: 1.4;
        }

        .academic-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem;
          margin-top: 0.7rem;
          color: var(--academic-muted);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.1em;
        }

        .academic-period { color: var(--academic-gold); }
        .academic-separator { color: var(--academic-border); }

        .academic-description {
          margin-top: 0.85rem;
          color: var(--academic-muted);
          font-family: 'Inter', sans-serif;
          font-size: 0.84rem;
          line-height: 1.75;
        }

        .academic-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin: 1rem 0 0;
          padding: 0;
          list-style: none;
        }

        .academic-skill {
          border: 1px solid var(--academic-border);
          border-radius: 4px;
          background: var(--academic-bg);
          padding: 0.3rem 0.5rem;
          color: var(--academic-muted);
          font-size: 0.54rem;
          letter-spacing: 0.08em;
          transition: border-color 300ms ease, color 300ms ease;
        }

        .academic-card:hover .academic-skill {
          border-color: var(--academic-gold-muted);
          color: var(--academic-text);
        }

        .academic-cert-block { margin-top: 2.75rem; }

        .academic-cert-label {
          margin-bottom: 1rem;
          color: var(--academic-gold);
          font-size: 0.58rem;
          letter-spacing: 0.22em;
        }

        .academic-cert-grid {
          display: grid;
          gap: 0.85rem;
        }

        @media (min-width: 640px) {
          .academic-cert-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        .academic-cert-card {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          border: 1px solid var(--academic-border);
          border-radius: 10px;
          background: var(--academic-card);
          padding: 1rem;
        }

        .academic-cert-badge {
          display: flex;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          width: 2rem;
          height: 2rem;
          border: 1px solid var(--academic-gold);
          border-radius: 9999px;
          color: var(--academic-gold);
          font-size: 0.8rem;
        }

        .academic-cert-copy { min-width: 0; }

        .academic-cert-name {
          font-family: 'Space Grotesk', Arial, sans-serif;
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--academic-text);
        }

        .academic-cert-issuer {
          margin-top: 0.15rem;
          color: var(--academic-muted);
          font-size: 0.52rem;
          letter-spacing: 0.16em;
        }

        .academic-cert-stamp {
          margin-left: auto;
          border: 1px solid var(--academic-gold-muted);
          border-radius: 4px;
          padding: 0.25rem 0.4rem;
          color: var(--academic-gold);
          font-size: 0.5rem;
          letter-spacing: 0.18em;
        }
      `}</style>
    </div>
  )
}
