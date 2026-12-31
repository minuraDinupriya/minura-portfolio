import { projects, type Project, type ProjectSlug } from './projects'

export type SkillGroup = {
  readonly id: string
  readonly title: string
  readonly skills: readonly string[]
}

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks and runtimes',
    skills: ['Spring Boot', 'React', 'Node.js', 'Express.js', 'Flutter'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'SQLite', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'GitHub Actions',
      'Jira',
      'Postman',
      'Figma',
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    skills: ['JUnit', 'Vitest', 'Playwright', 'Flutter Testing'],
  },
  {
    id: 'practices',
    title: 'Practices',
    skills: ['REST APIs', 'OOP', 'CI/CD', 'Agile', 'Scrum'],
  },
] as const satisfies readonly SkillGroup[]

export type ToolkitGroup = {
  readonly title: string
  readonly items: readonly string[]
}

export const toolkitGroups: readonly ToolkitGroup[] = [
  {
    title: 'Languages',
    items: [
      'Java',
      'JavaScript',
      'TypeScript',
      'Python',
      'SQL',
      'Dart',
      'Embedded C',
    ],
  },
  {
    title: 'Frameworks',
    items: [
      'Spring Boot',
      'React',
      'Node.js',
      'Express.js',
      'Flutter',
      'REST APIs',
    ],
  },
  { title: 'Data', items: ['PostgreSQL', 'MongoDB', 'SQLite', 'MySQL'] },
  {
    title: 'Tools',
    items: [
      'Git',
      'GitHub',
      'Docker',
      'GitHub Actions',
      'Jira',
      'Postman',
      'Figma',
    ],
  },
  {
    title: 'Practices',
    items: [
      'JUnit',
      'Vitest',
      'Playwright',
      'Flutter Testing',
      'Agile & Scrum',
      'CI/CD',
      'OOP',
    ],
  },
]

export const techProjectSlugs: Readonly<
  Record<string, readonly ProjectSlug[]>
> = {
  Java: ['tradesphere', 'wasantha-hardware'],
  'Spring Boot': ['tradesphere', 'wasantha-hardware'],
  React: ['tradesphere', 'smart-lost-and-found-sl', 'wasantha-hardware'],
  TypeScript: ['tradesphere', 'smart-lost-and-found-sl', 'wasantha-hardware'],
  PostgreSQL: ['tradesphere', 'wasantha-hardware'],
  Docker: ['tradesphere', 'wasantha-hardware'],
  'Node.js': ['smart-lost-and-found-sl'],
  'Express.js': ['smart-lost-and-found-sl'],
  MongoDB: ['smart-lost-and-found-sl'],
  Flutter: ['focuspilot'],
  Dart: ['focuspilot'],
  SQLite: ['focuspilot'],
  Arduino: ['lumosense'],
  'Embedded C': ['lumosense'],
  'GitHub Actions': [
    'smart-lost-and-found-sl',
    'focuspilot',
    'wasantha-hardware',
  ],
  'CI/CD': [
    'tradesphere',
    'smart-lost-and-found-sl',
    'focuspilot',
    'wasantha-hardware',
  ],
}

export function getProjectsForTechnology(
  technology: string,
): readonly Project[] {
  const slugs = techProjectSlugs[technology] ?? []
  return slugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => project !== undefined)
}

export function isRelatedTechnology(
  candidate: string,
  selectedSlugs: readonly ProjectSlug[],
): boolean {
  const candidateSlugs = techProjectSlugs[candidate] ?? []
  return selectedSlugs.some((slug) => candidateSlugs.includes(slug))
}
