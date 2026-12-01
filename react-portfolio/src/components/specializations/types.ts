export type Lang = 'en' | 'fr'

export interface Localized {
  en: string
  fr: string
}

export type IconId =
  | 'java'
  | 'spring'
  | 'springboot'
  | 'springcore'
  | 'php'
  | 'laravel'
  | 'security'
  | 'react'
  | 'nextjs'
  | 'angular'
  | 'typescript'
  | 'tailwind'
  | 'javascript'
  | 'postgresql'
  | 'mysql'
  | 'mongodb'
  | 'redis'
  | 'jpa'
  | 'docker'
  | 'linux'
  | 'git'
  | 'architecture'
  | 'ai'

export type ProofType = 'production' | 'learning' | 'concept'

export interface Tech {
  id: string
  name: string
  icon: IconId
  color: string
  glow: string
  tag: Localized
  level: string
  usage: Localized
  anchor: Localized
  proof: ProofType
}

export interface Domain {
  id: string
  number: string
  tab: Localized
  heading: Localized
  description: Localized
  techs: Tech[]
}

export type OrbitType = 'network' | 'compass' | 'core'

export interface ProfileSkill {
  id: string
  number: string
  title: Localized
  tagline: Localized
  summary: Localized
  proof: Localized
  orbit: OrbitType
}

export interface FeaturedExperience {
  company: string
  industry: Localized
  location: Localized
  position: Localized
  period: string
  status: Localized
  project: {
    name: string
    subtitle: Localized
    description: Localized
  }
}

export interface ExperienceContribution {
  number: string
  title: Localized
  description: Localized
  tags: string[]
}

export interface Copy {
  marquee: Localized
  velocity: Localized
  arsenal: Localized
  title: Localized
  subtitle: Localized
  telemetry: Localized
  next: Localized
  inspect: Localized
  proofProduction: Localized
  proofLearning: Localized
  proofConcept: Localized
  divider: Localized
  strengths: Localized
  profileTitle: Localized
  profileSubtitle: Localized
  profileBadge: Localized
  expand: Localized
  collapse: Localized
  domain: Localized
  technologies: Localized
  langToggle: Localized
  experienceEyebrow: Localized
  experienceTitle: Localized
  experienceDescription: Localized
  experienceMetadata: Localized
  experienceFeatured: Localized
  experiencePosition: Localized
  experiencePeriod: Localized
  experienceStatus: Localized
  experienceProject: Localized
}
