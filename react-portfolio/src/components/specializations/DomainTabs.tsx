import type { KeyboardEvent } from 'react'
import { useDossierLanguage } from './language'
import type { Domain } from './types'

interface DomainTabsProps {
  domains: Domain[]
  activeId: string
  idPrefix: string
  onChange: (id: string) => void
}

export default function DomainTabs({ domains, activeId, idPrefix, onChange }: DomainTabsProps) {
  const { t } = useDossierLanguage()

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const next = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? domains.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : domains.length - 1)) % domains.length
    onChange(domains[next].id)
    document.getElementById(`${idPrefix}-tab-${domains[next].id}`)?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={t({ en: 'Specialization domains', fr: 'Domaines de spécialisation' })}
      className="kd-tabs"
    >
      <span aria-hidden="true" className="kd-tabs__rule" />
      {domains.map((domain, index) => {
        const selected = domain.id === activeId
        return (
          <button
            key={domain.id}
            id={`${idPrefix}-tab-${domain.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(domain.id)}
            onKeyDown={(event) => move(event, index)}
            className={`kd-tab ${selected ? 'is-active' : ''}`}
          >
            <span className="kd-tab__number">{domain.number}</span>
            <span className="kd-tab__label">{t(domain.tab)}</span>
            <span aria-hidden="true" className="kd-tab__spring" />
          </button>
        )
      })}
    </div>
  )
}
