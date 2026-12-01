export interface CompetencyGroup {
  label: string
  items: string
}

export interface Milestone {
  name: string
  detail: string
}

interface SlideBase {
  label: string
  title: string
  quote: string
}

export type BookSlide =
  | (SlideBase & { kind: 'prose'; description: string })
  | (SlideBase & { kind: 'stack'; groups: CompetencyGroup[] })
  | (SlideBase & { kind: 'milestones'; items: Milestone[]; footnote: string })

export const bookSlides: BookSlide[] = [
  {
    kind: 'prose',
    label: 'ABOUT ME',
    title: 'Anas\nLakhal',
    description:
      'Full Stack Developer focused on building complete web applications and scalable backend solutions. Experienced with Java, Spring Boot, Angular, PHP, Laravel, REST APIs, authentication and relational databases.',
    quote: 'Driven by discipline, curiosity, and full ownership from first commit to production.',
  },
  {
    kind: 'stack',
    label: 'ARCHITECTURE & STACK',
    title: 'System\nCraft',
    groups: [
      { label: 'Backend', items: 'Java, Spring Boot, Spring Security, Spring Data JPA, PHP, Laravel' },
      { label: 'Frontend', items: 'Angular, React, TypeScript, Tailwind CSS' },
      { label: 'Databases', items: 'PostgreSQL, MySQL' },
      { label: 'AI', items: 'Spring AI, LLM Integration, AI Agents, Tool Calling' },
      { label: 'Engineering', items: 'REST APIs, Clean Architecture, Authentication, Docker, Git' },
    ],
    quote: 'Every layer of the stack is an opportunity for deliberate, resilient engineering.',
  },
  {
    kind: 'milestones',
    label: 'TRACK RECORD',
    title: 'Selected\nMilestones',
    items: [
      { name: 'YouCode · UM6P', detail: 'Software Engineering Training' },
      { name: 'Key Intelligent Technology', detail: 'Development Internship' },
      { name: 'KIT Support Hub', detail: 'Intelligent Customer Support Platform' },
      { name: 'Covoiturage', detail: 'Java Spring Boot REST API' },
    ],
    footnote: 'Also: EasyColoc · Swiss Army Agent · ApexMercato · GreenTech Solution · ClinikManagement.',
    quote: 'Built with rigor at YouCode · UM6P and refined from first commit to production.',
  },
]

export const SLIDE_COUNT = bookSlides.length
