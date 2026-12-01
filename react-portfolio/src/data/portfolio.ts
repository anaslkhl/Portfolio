export type ProjectTier = 'featured' | 'primary' | 'secondary'

export interface CaseStudyMetric {
  value: string
  label: string
}

export interface CaseStudy {
  client?: string
  duration: string
  role: string
  overview: string
  problem?: string
  solution?: string
  objectives?: string[]
  architecture: string[]
  highlights?: string[]
  challenges?: string[]
  learned?: string[]
  tools?: string[]
  metrics?: CaseStudyMetric[]
  skills?: string[]
  contribution?: string
}

export interface Project {
  id: string
  name: string
  displayTitle?: string
  monogram: string
  badge?: string
  categories: string[]
  description: string
  short?: string
  stack: string[]
  features?: string[]
  github?: string
  live?: string
  tier: ProjectTier
  ai?: boolean
  accent: string
  reviewNeeded?: boolean
  caseStudy?: CaseStudy
}

export interface Language {
  name: string
  level: string
  percent: number
  comment?: string
}

export interface TimelineItem {
  code: string
  qualification: string
  institution: string
  location?: string
  period: string
  status: 'completed' | 'ongoing'
  description: string
  skills: string[]
}

export interface Stat {
  value: string
  label: string
}

export interface ContactCard {
  label: string
  value: string
  icon: string
  href?: string
  external?: boolean
}

export const profile = {
  name: 'Anas Lakhal',
  initials: 'AL',
  brand: 'AL_PORTFOLIO',
  title: 'Full Stack Developer',
  role: 'Full Stack Developer',
  badge: 'FULL STACK DEV',
  availability: 'Available for Internship & Junior Roles',
  email: 'anas.lakhal1986@gmail.com',
  phone: '+212 6 64 06 03 79',
  phoneRaw: '+212664060379',
  location: 'Youssoufia, Morocco',
  quote: 'Le code propre est la meilleure des défenses — chaque ligne est un indice, chaque fonction une piste.',
  hobbies: ['Programmation', 'Lecture', 'Échecs', 'Basketball', 'Veille technologique'],
  languages: 'Arabe, Darija, Français, Anglais',
}

export const socials = {
  github: 'https://github.com/anaslkhl',
  linkedin: 'https://www.linkedin.com/in/anas-lakhal-682a3a2b2/',
}

export const about = {
  paragraphs: [
    'Full Stack Developer in training, specialized in PHP/Laravel and the Java ecosystem (Spring, Spring Boot, Angular). Experienced in building complete web applications including authentication systems, role management, REST APIs, and responsive interfaces.',
    'Comfortable working in Agile teams using Git for version control, with hands-on CI/CD experience through GitHub Actions and Docker. Passionate about clean architecture, scalable backends, and modern UI experiences. Currently studying at YouCode UM6P, delivering production-grade applications from day one.',
  ],
  highlights: [
    {
      icon: '⚙️',
      title: 'Backend Development',
      text: 'PHP, Laravel, Java, Spring Boot, REST APIs, MySQL — robust server-side logic.',
    },
    {
      icon: '🎨',
      title: 'Frontend Development',
      text: 'Angular, HTML5, CSS3, Tailwind, JavaScript — clean, responsive interfaces.',
    },
    {
      icon: '🚀',
      title: 'CI/CD & DevOps',
      text: 'GitHub Actions, Docker, automated pipelines — reliable, repeatable deliveries.',
    },
  ],
}

export const projects: Project[] = [
  {
    id: 'PROJECT_01',
    name: 'KIT Support Hub',
    displayTitle: 'AI Assistant — Intelligent Support Assistant for KIT Robotics',
    monogram: 'KS',
    badge: 'Intelligent Support Assistant',
    categories: ['Artificial Intelligence', 'Customer Support', 'KIT Robotics'],
    description:
      'An AI-powered assistant integrated into KIT Support Hub to help users access information and perform support-related tasks through natural language. It uses an LLM connected to specialized tools, allowing it to handle questions, retrieve web information, check weather conditions and perform calculations. The assistant is integrated into the customer-support platform to improve access to technical assistance.',
    short:
      'An LLM-powered support assistant inside KIT Support Hub, connected to web search, weather and calculator tools.',
    stack: [
      'Groq API',
      'Llama 3.3',
      'Laravel',
      'PHP',
      'REST API',
      'AI Tool Calling',
      'Web Search',
      'Weather Tool',
      'Calculator Tool',
    ],
    features: [
      'Authentication and authorization',
      'Ticket management system',
      'Knowledge base',
      'Community forum',
      'Document management',
      'Product reviews',
      'Feature requests',
      'Notification system',
      'AI assistant integration',
    ],
    github: 'https://github.com/anaslkhl/kit-support-hub',
    tier: 'featured',
    ai: true,
    accent: 'from-toxic/30 via-dirty-yellow/10 to-transparent',
    caseStudy: {
      client: 'Key Intelligent Technology (KIT Robotics)',
      duration: '2026',
      role: 'Full-Stack Developer',
      overview:
        'An AI-powered assistant integrated into KIT Support Hub to help users access information and perform support-related tasks through natural language.',
      problem:
        'Support users need a faster way to reach information and complete support-related tasks without navigating every section of the platform manually.',
      objectives: [
        'Provide natural-language access to support information and tasks.',
        'Connect the assistant to specialized tools for web, weather and calculation requests.',
        'Keep the assistant inside the KIT Support Hub support experience.',
      ],
      solution:
        'The assistant uses Groq with Llama 3.3, calls specialized tools when needed, and is integrated into KIT Support Hub through the Laravel/PHP REST layer.',
      architecture: [
        'Natural-language interface inside KIT Support Hub',
        'Groq API with Llama 3.3 for reasoning and tool selection',
        'Laravel / PHP REST integration layer',
        'Specialized tools: Web Search, Weather Tool and Calculator Tool',
      ],
      highlights: [
        'Natural-language access to support information and tasks',
        'AI tool calling for web search, weather and calculations',
        'Assistant integrated into the KIT Support Hub platform',
      ],
      contribution:
        'Built KIT Support Hub end-to-end, including the conversational assistant and document search, as documented in the CV.',
      challenges: [
        'Complex database design',
        'Role-based authorization',
        'Search optimization',
        'Artificial intelligence integration',
        'Application security',
      ],
      learned: [
        'Software architecture',
        'DevOps',
        'Security',
        'Database optimization',
        'Artificial intelligence integration',
      ],
    },
  },
  {
    id: 'PROJECT_02',
    name: 'Swiss Army Agent',
    monogram: 'SA',
    badge: 'First AI Agent',
    categories: ['Artificial Intelligence', 'AI Agents', 'Automation'],
    description:
      'A modular AI agent powered by Groq\u2019s Llama 3.3 that can understand natural-language requests, maintain conversation context, automatically call external tools, and return real-time information through a web interface, CLI, or REST API.',
    short:
      'Extensible AI agent powered by Llama 3.3 with conversational memory, function calling, real-time tools, and Web/CLI/API interfaces.',
    stack: ['Python 3.13', 'Flask', 'Groq API', 'Llama 3.3', 'DuckDuckGo Search', 'wttr.in'],
    features: [
      'Natural-language conversations',
      'Conversation memory',
      'Function calling',
      'Automatic tool selection',
      'Auto-discovery tool registry',
      'Real-time weather lookup',
      'Web and news search',
      'REST API',
    ],
    github: 'https://github.com/anaslkhl/swiss-army-agent',
    tier: 'featured',
    ai: true,
    accent: 'from-toxic/20 via-olive/10 to-transparent',
    caseStudy: {
      duration: 'June 2026',
      role: 'AI Developer',
      overview:
        'A modular AI agent powered by Groq\u2019s Llama 3.3 that can understand natural-language requests, maintain conversation context, automatically call external tools, and return real-time information through a web interface, CLI, or REST API.',
      problem:
        'Traditional LLMs mainly generate text and do not directly interact with external services. This project extends an LLM with tools so it can search the web, retrieve live weather information, perform calculations, and take actions based on the user\u2019s request.',
      architecture: [
        'User Interface',
        'Function Agent',
        'Auto-Discovery Tool Registry',
        'Weather / Search / Calculator Tools',
      ],
      highlights: [
        'The agent uses an extensible auto-discovery registry architecture. Every tool follows a common base interface, and new tools can be added by creating a new tool file without modifying the core agent architecture.',
      ],
      tools: [
        'Weather Tool: real-time temperature, conditions, humidity, wind speed, Celsius/Fahrenheit',
        'Search Tool: web search and current news retrieval',
        'Calculator Tool: arithmetic, percentages, scientific calculations, and unit conversions',
      ],
      metrics: [
        { value: '3', label: 'External tools' },
        { value: '3', label: 'Interfaces: Web, CLI, REST API' },
        { value: '~800', label: 'Lines of code' },
        { value: '2–5s', label: 'Typical response time' },
      ],
      skills: [
        'AI agents',
        'LLM function calling',
        'Prompt engineering',
        'API integration',
        'Modular architecture',
        'Tool orchestration',
        'Conversation memory',
        'Python backend development',
      ],
    },
  },
  {
    id: 'PROJECT_03',
    name: 'EasyColoc',
    displayTitle: 'EasyColoc — Shared Housing Management Platform',
    monogram: 'EC',
    badge: 'Shared Housing & Expense Settlement',
    categories: ['Web App', 'Laravel', 'Full-Stack'],
    description:
      'A full-stack web application for managing shared housing, recording shared expenses and calculating what each roommate owes. The implemented workflows include owner and member access, an expense ledger with categories and history, and real-time balance calculation between roommates.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    features: [
      'Real-time balance calculation between roommates',
      'Role-based access — owner manages members, members track their own spending',
      'Expense ledger with categories and history',
    ],
    github: 'https://github.com/anaslkhl/EasyColoc',
    tier: 'featured',
    accent: 'from-dirty-yellow/25 via-toxic/10 to-transparent',
    caseStudy: {
      duration: 'Not specified',
      role: 'Not specified — review needed',
      overview:
        'A full-stack web application for managing shared housing, recording shared expenses and calculating what each roommate owes.',
      problem:
        'Shared housing needs a clear way to record common spending and keep balances understandable for every roommate.',
      objectives: [
        'Structure shared-housing business functionality in a complete web application.',
        'Track shared expenses with categories and history.',
        'Calculate balances between roommates in real time.',
        'Separate owner and member workflows.',
      ],
      solution:
        'The application combines an expense ledger, role-based access and real-time balance calculation in a maintainable Laravel web app.',
      architecture: [
        'Laravel / PHP application layer',
        'MySQL persistence',
        'Tailwind CSS and JavaScript interfaces',
        'Owner and member role workflows',
      ],
      highlights: [
        'Real-time balance calculation between roommates',
        'Role-based access — owner manages members, members track their own spending',
        'Expense ledger with categories and history',
      ],
      contribution: 'Not specified — review needed.',
    },
  },
  {
    id: 'PROJECT_04',
    name: 'ApexMercato',
    displayTitle: 'Apex Mercato — Esports Team Management Platform',
    monogram: 'AM',
    badge: 'Esports Team Management Platform',
    categories: ['Web App', 'PHP OOP', 'Database'],
    description:
      'An internal platform for esports organizations to manage players, coaches, teams, contracts and transfers. Its implementation uses object-oriented PHP with PostgreSQL persistence, JavaScript and Bootstrap interfaces, and PDO prepared statements for database access.',
    stack: ['PHP OOP', 'PostgreSQL', 'JavaScript', 'Bootstrap'],
    features: [
      'Complete player & coach management',
      'Team creation and transfer system',
      'Advanced OOP with PDO prepared statements',
    ],
    github: 'https://github.com/anaslkhl/ApexMercato',
    tier: 'primary',
    accent: 'from-olive/40 via-toxic/10 to-transparent',
    caseStudy: {
      duration: 'Not specified',
      role: 'Not specified — review needed',
      overview:
        'An internal platform for esports organizations to manage players, coaches, teams, contracts and transfers.',
      problem:
        'Esports organizations need one internal place to manage roster records, teams and transfer activity.',
      objectives: [
        'Manage players, coaches, teams, contracts and transfers.',
        'Build the platform with structured object-oriented PHP.',
        'Use prepared statements for database access.',
      ],
      solution:
        'The platform organizes roster and team operations in a PHP OOP application backed by PostgreSQL and a Bootstrap/JavaScript interface.',
      architecture: [
        'PHP OOP application structure',
        'PostgreSQL relational persistence',
        'PDO prepared statements',
        'JavaScript and Bootstrap web interfaces',
      ],
      highlights: [
        'Complete player & coach management',
        'Team creation and transfer system',
        'Advanced OOP with PDO prepared statements',
      ],
      contribution: 'Not specified — review needed.',
    },
  },
  {
    id: 'PROJECT_05',
    name: 'GreenTech Solution',
    displayTitle: 'GreenTech Solution — E-commerce with Back-Office',
    monogram: 'GT',
    badge: 'E-commerce with Back-Office',
    categories: ['E-commerce', 'Laravel', 'Admin Panel'],
    description:
      'An e-commerce platform with a public product catalog and a complete back-office for managing products, orders and roles. The catalog supports search and filters, while the admin dashboard provides product CRUD and role-based permissions through Spatie.',
    stack: ['Laravel', 'Blade', 'MySQL', 'Spatie Permissions'],
    features: [
      'Public product catalog with search & filters',
      'Admin dashboard with product CRUD',
      'Role & permission system via Spatie',
    ],
    github: 'https://github.com/anaslkhl/GreenTech-Solutions',
    tier: 'primary',
    accent: 'from-toxic/40 via-dark-green/40 to-transparent',
    caseStudy: {
      duration: 'Not specified',
      role: 'Not specified — review needed',
      overview:
        'An e-commerce platform with a public product catalog and a complete back-office for managing products, orders and roles.',
      problem:
        'An online catalog needs a separate administrative space to keep product data and permissions organized.',
      objectives: [
        'Provide a public catalog with search and filters.',
        'Give administrators product CRUD and order management.',
        'Control access with role and permission handling.',
      ],
      solution:
        'The platform combines a Laravel/Blade storefront with a back-office protected by Spatie permissions.',
      architecture: [
        'Laravel application layer',
        'Blade templates for catalog and back-office views',
        'MySQL persistence',
        'Spatie role and permission system',
      ],
      highlights: [
        'Public product catalog with search & filters',
        'Admin dashboard with product CRUD',
        'Role & permission system via Spatie',
      ],
      contribution: 'Not specified — review needed.',
    },
  },
  {
    id: 'PROJECT_COVOITURAGE',
    name: 'Covoiturage',
    displayTitle: 'Covoiturage — Interurban Carpooling Platform',
    monogram: 'CV',
    badge: 'Interurban Carpooling REST API',
    categories: ['REST API', 'Java 21', 'Spring Boot'],
    description:
      'A REST API for an interurban carpooling platform that connects drivers offering trips with passengers looking for transportation. Drivers can publish trips with multiple ordered stops, while passengers can search for available journeys and reserve seats for complete routes or specific segments. The platform manages seat capacity, reservation status, route segments and segment-based pricing.',
    short:
      'A Spring Boot REST API for interurban carpooling with ordered stops, route search, seat reservations and segment-based pricing.',
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'PostgreSQL',
      'MapStruct',
      'Bean Validation',
      'Maven',
      'Docker',
      'REST API',
      'SpringDoc / OpenAPI',
    ],
    features: [
      'Drivers publish trips with multiple ordered stops',
      'Passengers search available journeys',
      'Seat reservations for complete routes or specific segments',
      'Seat capacity and reservation status management',
      'Route segment and segment-based pricing management',
    ],
    tier: 'featured',
    accent: 'from-toxic/30 via-dirty-yellow/10 to-transparent',
    caseStudy: {
      duration: 'Not specified',
      role: 'Not specified — review needed',
      overview:
        'A REST API for an interurban carpooling platform that connects drivers offering trips with passengers looking for transportation.',
      problem:
        'Interurban trips with multiple ordered stops need to be searchable and reservable by complete route or individual segment while seat capacity and pricing stay consistent.',
      objectives: [
        'Let drivers publish trips with multiple ordered stops.',
        'Let passengers search available journeys.',
        'Support reservations for complete routes or specific segments.',
        'Manage seat capacity, reservation status, route segments and segment-based pricing.',
      ],
      solution:
        'A Spring Boot REST API models trips, ordered stops, segments and reservations, with persistence in PostgreSQL.',
      architecture: [
        'Spring Boot REST API layer',
        'Spring Data JPA and Hibernate persistence',
        'PostgreSQL relational storage',
        'MapStruct mapping and Bean Validation at the request boundary',
        'SpringDoc / OpenAPI documentation and Docker packaging',
      ],
      highlights: [
        'Drivers publish trips with multiple ordered stops',
        'Passengers search available journeys',
        'Seat reservations for complete routes or specific segments',
        'Seat capacity, reservation status, route segments and segment-based pricing',
      ],
      contribution: 'Not specified — review needed.',
    },
  },
  {
    id: 'PROJECT_CLINIK',
    name: 'ClinikManagement',
    displayTitle: 'ClinikManagement — Clinic Management System',
    monogram: 'CK',
    badge: 'Java Enterprise Clinic Management',
    categories: ['Java EE', 'MVC', 'Clinic Management'],
    description:
      'A Java Enterprise application designed to organize clinic operations and manage interactions between administrators, doctors and patients. The application follows a layered MVC architecture, separating controllers, business services, repositories and persistence. It uses authentication filters, session management and database persistence to structure the clinic\'s management workflows.',
    short:
      'A Java EE clinic management application built with a layered MVC architecture, authentication filters and session-managed workflows.',
    stack: [
      'Java EE (JEE)',
      'Servlets',
      'JSP',
      'JSTL',
      'JPA',
      'Hibernate',
      'JPQL',
      'PostgreSQL',
      'MVC',
      'DTO',
      'Mapper',
    ],
    features: [
      'Layered MVC separation of controllers, services, repositories and persistence',
      'Authentication filters and session management',
      'Administrators, doctors and patients in one clinic workflow',
      'DTO and mapper structure between application layers',
      'Database persistence with JPA, Hibernate and JPQL',
    ],
    tier: 'featured',
    accent: 'from-dirty-yellow/25 via-toxic/10 to-transparent',
    caseStudy: {
      duration: 'Not specified',
      role: 'Not specified — review needed',
      overview:
        'A Java Enterprise application designed to organize clinic operations and manage interactions between administrators, doctors and patients.',
      problem:
        'Clinic operations involve several roles and need a structured way to coordinate interactions, sessions and persisted records.',
      objectives: [
        'Organize clinic operations around administrators, doctors and patients.',
        'Separate controllers, business services, repositories and persistence.',
        'Use authentication filters and session management.',
        'Persist clinic data through JPA and Hibernate.',
      ],
      solution:
        'The application implements a layered Java EE MVC architecture with filters, sessions, DTOs, mappers and JPQL-based persistence.',
      architecture: [
        'Servlet and JSP presentation layer with JSTL',
        'Controller, service and repository layers in MVC',
        'Authentication filters and session management',
        'DTO and mapper boundaries',
        'JPA / Hibernate persistence with JPQL and PostgreSQL',
      ],
      highlights: [
        'Layered MVC architecture',
        'Authentication filters and session management',
        'DTO and mapper boundaries',
        'JPA, Hibernate, JPQL and PostgreSQL persistence',
      ],
      contribution: 'Not specified — review needed.',
    },
  },
  {
    id: 'PROJECT_CLOUDCALL',
    name: 'CloudCall',
    displayTitle: 'CloudCall — Web Call-Center Platform',
    monogram: 'CC',
    badge: 'Call-Center Platform',
    categories: ['Web Platform', 'Customer Interactions'],
    description:
      'A web call-center platform for managing and tracking customer interactions, with business logic and web interfaces. Additional project details are not available in the current repository data and are marked for review.',
    short:
      'A web call-center platform for managing and tracking customer interactions. Further details are pending verification.',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    features: [
      'Manage customer interactions',
      'Track customer interactions',
      'Business logic and web interfaces',
    ],
    tier: 'secondary',
    accent: 'from-smoke/30 via-olive/10 to-transparent',
    reviewNeeded: true,
    caseStudy: {
      duration: 'Not specified',
      role: 'Not specified — review needed',
      overview:
        'A web call-center platform for managing and tracking customer interactions, with business logic and web interfaces.',
      problem: 'Not specified — review needed.',
      objectives: ['Manage and track customer interactions through a web platform.'],
      solution: 'Not specified — review needed.',
      architecture: [
        'Laravel / PHP application layer',
        'MySQL persistence',
        'JavaScript web interfaces',
        'Business logic for managing and tracking customer interactions',
      ],
      highlights: [
        'Manage customer interactions',
        'Track customer interactions',
        'Business logic and web interfaces',
      ],
      contribution: 'Not specified — review needed.',
    },
  },
]

export const selectedProjectIds = [
  'PROJECT_COVOITURAGE',
  'PROJECT_CLINIK',
  'PROJECT_CLOUDCALL',
  'PROJECT_01',
  'PROJECT_03',
  'PROJECT_05',
  'PROJECT_04',
]

export const basicInfo: [string, string][] = [
  ['Full Name', 'Anas Lakhal'],
  ['Location', 'Youssoufia, Morocco'],
  ['Status', 'Open to Internship'],
  ['Email', 'anas.lakhal1986@gmail.com'],
  ['Phone', '+212 6 64 06 03 79'],
]

export const languages: Language[] = [
  { name: 'Arabe', level: 'Natif', percent: 100, comment: 'Langue maternelle' },
  { name: 'Darija', level: 'Natif', percent: 100, comment: 'Courant quotidien' },
  { name: 'Français', level: 'A2', percent: 40, comment: 'En progression' },
  { name: 'Anglais', level: 'A2', percent: 40, comment: 'Technique acceptable' },
]

export const professionalSummary =
  'Full Stack Developer in training, specialized in PHP/Laravel and the Java ecosystem (Spring, Spring Boot, Angular), with solid JavaScript and MySQL skills. Experienced in building complete web applications including authentication systems, role management, REST APIs, and responsive interfaces, backed by CI/CD pipelines with GitHub Actions and Docker. Comfortable in Agile teams using Git. Passionate about clean architecture and scalable backends.'

export const timeline: TimelineItem[] = [
  {
    code: 'EDU-01',
    qualification: 'Développement Web Full Stack — 2ème année',
    institution: 'YouCode | UM6P',
    location: 'Campus Youssoufia',
    period: '2025 • En cours',
    status: 'ongoing',
    description:
      "Formation orientée conception d'applications web : Java, Spring Boot, Angular, bases de données, architecture logicielle et outils de développement.",
    skills: ['Java', 'Spring Boot', 'Angular', 'Bases de données', 'Architecture logicielle'],
  },
  {
    code: 'EDU-02',
    qualification: 'Piscine 1337 Coding School',
    institution: '1337 Coding School',
    location: 'Maroc',
    period: '07/2024',
    status: 'completed',
    description:
      'Formation intensive d’un mois en programmation. Initiation intensive à la programmation, avec un focus sur le langage C, l’algorithmique et la résolution de problèmes.',
    skills: ['Langage C', 'Algorithmique', 'Résolution de problèmes', 'Débogage', 'Autonomie'],
  },
  {
    code: 'EDU-03',
    qualification: 'Baccalauréat — Sciences de la Vie et de la Terre (SVT)',
    institution: 'Parcours scolaire',
    period: '2023 • 2024',
    status: 'completed',
    description: 'Niveau Baccalauréat, filière Sciences de la Vie et de la Terre.',
    skills: ['Sciences de la Vie', 'Sciences de la Terre'],
  },
]

export const certifications: { name: string; issuer: string }[] = [
  { name: 'Introduction to Java', issuer: 'SoloLearn' },
  { name: 'Prompt Engineering', issuer: 'SoloLearn' },
]

export const softSkills = [
  'Teamwork',
  'Leadership',
  'Autonomy',
  'Communication',
  'Problem Solving',
  'Adaptability',
]

export const contactCards: ContactCard[] = [
  {
    label: 'Email',
    value: 'anas.lakhal1986@gmail.com',
    icon: '📧',
    href: 'mailto:anas.lakhal1986@gmail.com',
  },
  {
    label: 'Phone',
    value: '+212 6 64 06 03 79',
    icon: '📞',
    href: 'tel:+212664060379',
  },
  { label: 'Location', value: 'Youssoufia, Morocco', icon: '📍' },
  {
    label: 'GitHub',
    value: 'github.com/anaslkhl',
    icon: '🐙',
    href: 'https://github.com/anaslkhl',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'Anas Lakhal',
    icon: '💼',
    href: 'https://www.linkedin.com/in/anas-lakhal-682a3a2b2/',
    external: true,
  },
]
