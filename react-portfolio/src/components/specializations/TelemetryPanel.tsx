import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import gsap from 'gsap'
import BrandIcon from './BrandIcon'
import { copy } from './dossierData'
import { useDossierLanguage } from './language'
import type { Tech } from './types'

interface TelemetryPanelProps {
  tech: Tech
  reduced: boolean
  onNext: () => void
}

export default function TelemetryPanel({ tech, reduced, onNext }: TelemetryPanelProps) {
  const { t } = useDossierLanguage()
  const bodyRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!bodyRef.current || reduced) return
    const tween = gsap.fromTo(
      bodyRef.current,
      { autoAlpha: 0, y: 10 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.34,
        ease: 'power2.out',
        clearProps: 'transform,opacity,visibility',
      }
    )
    return () => { tween.kill() }
  }, [reduced, tech.id])

  const proofLabel = tech.proof === 'production'
    ? copy.proofProduction
    : tech.proof === 'learning'
      ? copy.proofLearning
      : copy.proofConcept

  const style = {
    '--kd-tech-color': tech.color,
    '--kd-tech-glow': tech.glow,
  } as CSSProperties

  return (
    <div className="kd-telemetry" style={style}>
      <div className="kd-telemetry__head">
        <span className="kd-telemetry__dot" aria-hidden="true" />
        <span>{t(copy.telemetry)}</span>
        <span className="kd-telemetry__code" aria-hidden="true">TEL · 0{tech.proof === 'production' ? '1' : tech.proof === 'learning' ? '2' : '3'}</span>
      </div>
      <div ref={bodyRef} className="kd-telemetry__body" aria-live="polite">
        <div className="kd-telemetry__identity">
          <span className="kd-telemetry__logo"><BrandIcon icon={tech.icon} /></span>
          <div>
            <p className="kd-telemetry__tag">{t(tech.tag)}</p>
            <h4>{tech.name}</h4>
            <p className="kd-telemetry__level">{tech.level}</p>
          </div>
        </div>
        <p className="kd-telemetry__usage">{t(tech.usage)}</p>
        <div className="kd-telemetry__foot">
          <span className="kd-telemetry__anchor">
            <span aria-hidden="true">↳</span>
            {t(tech.anchor)}
          </span>
          <span className="kd-telemetry__proof">{t(proofLabel)}</span>
        </div>
      </div>
      <button type="button" className="kd-next" onClick={onNext}>
        <span>{t(copy.next)}</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
