import OrbitGlyph from './OrbitGlyph'
import { copy } from './dossierData'
import { useDossierLanguage } from './language'
import type { ProfileSkill } from './types'
import { useMagneticTilt } from './useMagneticTilt'

interface ProfileCardProps {
  skill: ProfileSkill
  idPrefix: string
  expanded: boolean
  reduced: boolean
  onToggle: () => void
}

export default function ProfileCard({ skill, idPrefix, expanded, reduced, onToggle }: ProfileCardProps) {
  const { t } = useDossierLanguage()
  const cardRef = useMagneticTilt<HTMLElement>(!reduced)
  const detailId = `${idPrefix}-${skill.id}-proof`

  return (
    <article ref={cardRef} className={`kd-profile-card ${expanded ? 'is-expanded' : ''}`}>
      <div className="kd-profile-card__visual" aria-hidden="true">
        <OrbitGlyph type={skill.orbit} />
      </div>
      <button
        type="button"
        className="kd-profile-card__toggle"
        aria-expanded={expanded}
        aria-controls={detailId}
        onClick={onToggle}
      >
        <span className="kd-profile-card__number">{skill.number} / {t(copy.profileBadge)}</span>
        <span className="kd-profile-card__title">{t(skill.title)}</span>
        <span className="kd-profile-card__tagline">{t(skill.tagline)}</span>
        <span className="kd-profile-card__summary">{t(skill.summary)}</span>
        <span className="kd-profile-card__action">
          {t(expanded ? copy.collapse : copy.expand)}
          <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </span>
      </button>
      {expanded && (
        <div id={detailId} className="kd-profile-card__proof">
          <span className="kd-profile-card__proof-label" aria-hidden="true">PROOF</span>
          <p>{t(skill.proof)}</p>
        </div>
      )}
    </article>
  )
}
