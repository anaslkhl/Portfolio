import { useEffect, useState, type CSSProperties } from 'react'
import BrandIcon from './BrandIcon'
import { copy } from './dossierData'
import { useDossierLanguage } from './language'
import type { Tech } from './types'
import { useMagneticTilt } from './useMagneticTilt'

interface TechCardProps {
  tech: Tech
  index: number
  selected: boolean
  reduced: boolean
  onSelect: (id: string) => void
}

export default function TechCard({ tech, index, selected, reduced, onSelect }: TechCardProps) {
  const { t } = useDossierLanguage()
  const cardRef = useMagneticTilt<HTMLButtonElement>(!reduced)
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    if (!pulse) return
    const timer = window.setTimeout(() => setPulse(0), 620)
    return () => window.clearTimeout(timer)
  }, [pulse])

  const proofLabel = tech.proof === 'production'
    ? copy.proofProduction
    : tech.proof === 'learning'
      ? copy.proofLearning
      : copy.proofConcept

  const style = {
    '--kd-tech-color': tech.color,
    '--kd-tech-glow': tech.glow,
    animationDelay: `${Math.min(index, 14) * 65}ms`,
  } as CSSProperties

  return (
    <button
      ref={cardRef}
      type="button"
      className="kd-tech-card"
      style={style}
      data-active={selected ? 'true' : undefined}
      aria-pressed={selected}
      aria-label={`${t(copy.inspect)} ${tech.name}`}
      onClick={() => {
        setPulse((current) => current + 1)
        onSelect(tech.id)
      }}
    >
      <span className="kd-tech-card__grain" aria-hidden="true" />
      <span className="kd-tech-card__sheen" aria-hidden="true" />
      <span className="kd-tech-card__meta">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span>{t(proofLabel)}</span>
      </span>
      <span className="kd-tech-card__logo">
        <BrandIcon icon={tech.icon} />
      </span>
      <span className="kd-tech-card__name">{tech.name}</span>
      <span className="kd-tech-card__tag">{t(tech.tag)}</span>
      <span className="kd-tech-card__level">{tech.level}</span>
      <span className="kd-tech-card__corner" aria-hidden="true">↗</span>
      {pulse > 0 && <span key={pulse} className="kd-tech-card__shock" aria-hidden="true" />}
    </button>
  )
}
