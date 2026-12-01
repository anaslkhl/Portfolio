import {
  copy,
  featuredExperience,
} from './dossierData'
import { useDossierLanguage } from './language'
import './professional-experience.css'

interface ProfessionalExperienceProps {
  idPrefix: string
}

export default function ProfessionalExperience({ idPrefix }: ProfessionalExperienceProps) {
  const { t } = useDossierLanguage()
  const contributions = [
    { en: 'Backend development and REST API architecture.', fr: 'Développement backend et architecture d’API REST.' },
    { en: 'Ticket management and customer support workflows.', fr: 'Gestion des tickets et workflows de support client.' },
    { en: 'Knowledge base, forum, reviews, and feature requests.', fr: 'Base de connaissances, forum, avis et demandes de fonctionnalités.' },
    { en: 'Authentication and authorization using Laravel Sanctum.', fr: 'Authentification et autorisation avec Laravel Sanctum.' },
    { en: 'Database design and management with PostgreSQL.', fr: 'Conception et gestion de base de données avec PostgreSQL.' },
    { en: 'AI assistant integration using Groq API and Llama 3.3.', fr: 'Intégration d’un assistant IA avec Groq API et Llama 3.3.' },
    { en: 'AI tools for web search, weather, and calculations.', fr: 'Outils IA pour la recherche web, la météo et les calculs.' },
    { en: 'Containerization and development environment using Docker.', fr: 'Conteneurisation et environnement de développement avec Docker.' },
  ]
  const technologies = ['Laravel 11', 'PHP', 'PostgreSQL', 'React', 'Laravel Sanctum', 'REST API', 'Docker', 'Groq API', 'Llama 3.3']

  return (
    <section
      id="professional-experience"
      className="kd-experience"
      aria-labelledby={`${idPrefix}-experience-title`}
    >
      <header className="kd-experience__header" data-kd-reveal>
        <p className="kd-experience__eyebrow">{t(copy.experienceEyebrow)}</p>
        <div className="kd-experience__heading">
          <h3 id={`${idPrefix}-experience-title`}>{t(copy.experienceTitle)}</h3>
          <span className="kd-experience__metadata">{t(copy.experienceMetadata)}</span>
        </div>
        <p className="kd-experience__description">{t(copy.experienceDescription)}</p>
      </header>

      <article className="kd-experience__feature" data-kd-reveal>
        <div className="kd-experience__company">
          <div className="kd-experience__logo" aria-hidden="true">KIT</div>
          <div className="kd-experience__company-copy">
            <p className="kd-experience__kicker">{t(copy.experienceFeatured)}</p>
            <h4>{featuredExperience.company}</h4>
            <p className="kd-experience__company-meta">{t(featuredExperience.industry)}</p>
            <p className="kd-experience__company-meta">{t(featuredExperience.location)}</p>
          </div>

          <dl className="kd-experience__facts">
            <div>
              <dt>{t(copy.experiencePosition)}</dt>
              <dd>{t(featuredExperience.position)}</dd>
            </div>
            <div>
              <dt>{t(copy.experiencePeriod)}</dt>
              <dd>{featuredExperience.period}</dd>
            </div>
            <div>
              <dt>{t(copy.experienceStatus)}</dt>
              <dd className="kd-experience__status">{t(featuredExperience.status)}</dd>
            </div>
          </dl>
        </div>

        <div className="kd-experience__project">
          <div className="kd-experience__project-head">
            <p>{t(copy.experienceProject)}</p>
          </div>
          <h5>{featuredExperience.project.name}</h5>
          <p className="kd-experience__project-subtitle">
            {t(featuredExperience.project.subtitle)}
          </p>
          <p className="kd-experience__project-description">
            {t(featuredExperience.project.description)}
          </p>
          <ul className="kd-experience__contributions">
            {contributions.map((contribution) => (
              <li key={contribution.en}>{t(contribution)}</li>
            ))}
          </ul>
          <div className="kd-experience__stack">
            <p>{t({ en: 'TECHNOLOGY STACK', fr: 'STACK TECHNIQUE' })}</p>
            <ul>{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </div>
        </div>
      </article>
    </section>
  )
}
