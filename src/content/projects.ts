export type ProjectSlug =
  | 'tradesphere'
  | 'smart-lost-and-found-sl'
  | 'focuspilot'
  | 'lumosense'
  | 'wasantha-hardware'

export type ProjectHighlight = {
  readonly title: string
  readonly detail: string
}

export type Project = {
  readonly slug: ProjectSlug
  readonly number: string
  readonly title: string
  readonly subtitle: string
  readonly type: string
  readonly resumeCategory: string
  readonly description: string
  readonly resumeSummary: string
  readonly problem: string
  readonly contribution: string
  readonly stack: readonly string[]
  readonly resumeStack?: readonly string[]
  readonly repository?: string
  readonly terminalCommand?: string
  readonly color: string
  readonly flagship?: boolean
  readonly features: readonly string[]
  readonly architecture: readonly string[]
  readonly testing: string
  readonly learnings: string
  readonly highlights: readonly ProjectHighlight[]
}

export const projects: readonly Project[] = [
  {
    slug: 'tradesphere',
    number: '01',
    title: 'TradeSphere',
    subtitle: 'B2B Commerce & Inventory Management System',
    type: 'Full-Stack Business Application',
    resumeCategory: 'Full-stack web',
    description:
      'A full-stack business management application featuring product catalogs, warehouse inventory, customer management, and order processing.',
    resumeSummary: 'A B2B commerce and inventory management system.',
    problem:
      'Business operations need coordinated product, customer, warehouse, and order information. TradeSphere brings those workflows into one system while protecting inventory consistency.',
    contribution:
      'Developed the application with organization-based access control, transactional stock reservations, order fulfillment workflows, REST APIs, and professional Git/CI workflows.',
    stack: [
      'Java 21',
      'Spring Boot',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Docker',
    ],
    repository: 'https://github.com/minuraDinupriya/tradesphere',
    color: '#8b5cf6',
    flagship: true,
    features: [
      'Product catalog and customer management',
      'Warehouse inventory and stock visibility',
      'Order processing and fulfillment workflows',
      'Organization-based access control',
      'Transactional stock reservations',
    ],
    architecture: [
      'React + TypeScript',
      'REST API',
      'Spring Boot / Java 21',
      'PostgreSQL',
      'Docker',
    ],
    testing:
      'Automated integration and end-to-end testing supported by Git and CI workflows.',
    learnings:
      'The project strengthened my understanding of transactional business rules, layered system design, and the importance of testing critical inventory workflows.',
    highlights: [
      {
        title: 'Reserve stock as part of order processing',
        detail:
          'Stock reservations happen inside a database transaction. Cancelling an eligible order releases its reservation once. Fulfillment reduces physical and reserved stock together.',
      },
      {
        title: 'Keep operations within the organization',
        detail:
          'Organization-scoped access limits which catalog, inventory, and order records an account can use. Automated tests cover order and inventory behavior against PostgreSQL.',
      },
    ],
  },
  {
    slug: 'smart-lost-and-found-sl',
    number: '02',
    title: 'Sri Lanka Smart Lost & Found',
    subtitle: 'Multilingual Full-Stack Web Platform',
    type: 'Collaborative Full-Stack Platform',
    resumeCategory: 'Collaborative web app',
    description:
      'A multilingual platform for item reporting, real-time messaging, and ownership verification.',
    resumeSummary:
      'A multilingual platform for reporting lost and found items in Sri Lanka.',
    problem:
      'Lost-and-found coordination involves disconnected information, trust, privacy, and communication. The platform supports a more structured path from report to verified return.',
    contribution:
      'Contributed to secure verification workflows, data privacy, automated testing, and GitHub Actions CI. This was a collaborative project, not an independent build.',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
    ],
    repository: 'https://github.com/minuraDinupriya/smart-lost-and-found-sl',
    terminalCommand: 'lostfound',
    color: '#00e5ff',
    features: [
      'Lost and found item reporting',
      'Real-time user communication',
      'Ownership verification workflows',
      'Multilingual platform experience',
      'Privacy-aware information handling',
    ],
    architecture: [
      'React + TypeScript',
      'Express.js / Node.js',
      'Socket.IO',
      'MongoDB',
      'GitHub Actions',
    ],
    testing:
      'Worked with automated testing and GitHub Actions CI in a collaborative workflow.',
    learnings:
      'The project developed my experience with authentication, database transactions, privacy considerations, and coordinating implementation in a team.',
    highlights: [
      {
        title: 'Check ownership privately',
        detail:
          'Claimants can supply evidence of ownership without publishing private details in the listing. The server checks access to conversations and verifies claims without returning the private answers.',
      },
      {
        title: 'Keep return completion safe to retry',
        detail:
          'A MongoDB transaction updates return records, item status, and rewards together. Integration tests cover retries, concurrent completion, and rollback.',
      },
    ],
  },
  {
    slug: 'focuspilot',
    number: '03',
    title: 'FocusPilot',
    subtitle: 'Offline-First Productivity Mobile Application',
    type: 'Mobile Engineering',
    resumeCategory: 'Mobile app',
    description:
      'A mobile productivity application featuring task management, Pomodoro timers, daily dashboards, and focus analytics.',
    resumeSummary:
      'An offline-first mobile app for tasks, focus sessions, and productivity analytics.',
    problem:
      'Productivity tools can become dependent on constant connectivity and fragmented workflows. FocusPilot keeps essential planning and focus tools available locally.',
    contribution:
      'Developed with Clean Architecture, reactive BLoC state management, local database persistence, automated testing, and CI/CD for Android APK releases.',
    stack: ['Flutter', 'Dart', 'Drift / SQLite', 'BLoC', 'GitHub Actions'],
    resumeStack: ['Flutter', 'Dart', 'Drift/SQLite', 'BLoC', 'GitHub Actions'],
    repository: 'https://github.com/minuraDinupriya/focuspilot',
    color: '#f6c453',
    features: [
      'Task planning and management',
      'Pomodoro focus timer',
      'Daily productivity dashboard',
      'Focus analytics',
      'Offline-first local persistence',
    ],
    architecture: [
      'Flutter UI',
      'BLoC',
      'Domain / Use Cases',
      'Drift Repository',
      'SQLite',
    ],
    testing:
      'Automated Flutter testing and GitHub Actions CI/CD support Android APK release workflows.',
    learnings:
      'FocusPilot deepened my understanding of clean boundaries, reactive state, dependable offline behavior, and mobile release automation.',
    highlights: [
      {
        title: 'Keep the timer logic separate from the UI',
        detail:
          'BLoC manages work and break states. Completed sessions are saved to SQLite and are available to the dashboard and focus analytics.',
      },
      {
        title: 'Organize code by feature',
        detail:
          'Clean Architecture separates presentation, domain rules, and data access. Repository contracts keep local persistence details out of the UI, and GitHub Actions runs Flutter checks.',
      },
    ],
  },
  {
    slug: 'lumosense',
    number: '04',
    title: 'LumoSense',
    subtitle: 'Smart Study Lamp — IoT Project',
    type: 'Embedded Systems',
    resumeCategory: 'Embedded system',
    description:
      'An Arduino-based smart study lamp with automatic brightness adjustment, posture monitoring, and occupancy detection.',
    resumeSummary:
      'An Arduino-based study lamp that reacts to the room and the person using it.',
    problem:
      'A study environment changes throughout the day. LumoSense explores how physical sensors can adapt lighting and support comfort without constant manual adjustment.',
    contribution:
      'Developed the sensor-driven behavior using Embedded C, focusing on energy efficiency, user comfort, and practical physical computing.',
    stack: ['Arduino', 'Embedded C', 'LDR', 'PIR', 'Ultrasonic Sensors'],
    color: '#ff785a',
    features: [
      'Ambient brightness detection',
      'Automatic light adjustment',
      'Occupancy detection',
      'Posture monitoring',
      'Energy-conscious automation',
    ],
    architecture: [
      'LDR / PIR / Ultrasonic',
      'Arduino Controller',
      'Embedded C Logic',
      'Lamp Output',
    ],
    testing:
      'Interactive behaviors were evaluated across changing light, occupancy, and posture conditions.',
    learnings:
      'LumoSense expanded my perspective beyond software interfaces into sensor integration, automation, and user-focused physical computing.',
    highlights: [
      {
        title: 'Respond to changing light',
        detail:
          'A light-dependent resistor measures ambient light so the lamp can adjust its brightness.',
      },
      {
        title: 'Sense occupancy and distance',
        detail:
          'A passive infrared sensor detects presence, and an ultrasonic sensor measures distance for posture monitoring.',
      },
    ],
  },
  {
    slug: 'wasantha-hardware',
    number: '05',
    title: 'Wasantha Hardware',
    subtitle: 'Materials Quotes & Delivery Scheduling',
    type: 'Full-Stack Web Application',
    resumeCategory: 'Full-stack web',
    description:
      'Customers can photograph a handwritten materials list or pick items from a catalogue. Shop staff price the order, share a private quote over WhatsApp and book the shop’s lorry once the customer accepts.',
    resumeSummary:
      'A hardware shop website for requesting quotes and scheduling deliveries.',
    problem:
      'A customer with a mason’s shopping list needs a price that includes transport. The shop also needs to know whether its only lorry is free before promising a delivery time.',
    contribution:
      'I built the storefront and staff workspace, connected them to a Spring Boot API and implemented private quote links and delivery scheduling.',
    stack: [
      'Java 21',
      'Spring Boot',
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Docker',
    ],
    repository:
      'https://github.com/minuraDinupriya/hardware-quote-and-delivery',
    terminalCommand: 'hardware',
    color: '#f59e42',
    features: [
      'Photo uploads for handwritten lists and a materials catalogue',
      'Itemised quotes with a separate delivery charge',
      'Private links that expire after seven days',
      'Customer acceptance and a daily lorry schedule',
      'Delivery updates from loading to arrival',
    ],
    architecture: [
      'Next.js + React',
      'REST API',
      'Spring Boot + JDBC',
      'PostgreSQL',
    ],
    testing:
      'Spring integration tests cover staff access and the quote workflow. Playwright tests follow a photo request, quote expiry and the journey from a request to a booked delivery.',
    learnings:
      'Each issued quote stores its own line items so later catalogue edits leave the customer’s price intact. The booking transaction locks the lorry schedule before checking for conflicts and saving a delivery.',
    highlights: [
      {
        title: 'Preserve the agreed price',
        detail:
          'Each issued quote stores its own line items so later catalogue edits leave the customer’s price intact.',
      },
      {
        title: 'Prevent overlapping deliveries',
        detail:
          'The booking transaction locks the lorry schedule before checking for conflicts and saving a delivery.',
      },
    ],
  },
]

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function getNextProject(current: Project): Project {
  const index = projects.indexOf(current)
  return projects[(index + 1) % projects.length] ?? current
}
