export type SimulationStage = {
  readonly id: string
  readonly number: string
  readonly name: string
  readonly symbol: string
  readonly action: string
}

export const simulationStages: readonly SimulationStage[] = [
  {
    id: 'client',
    number: '01',
    name: 'React Frontend',
    symbol: '⌁',
    action: 'Creates GET /inventory',
  },
  {
    id: 'api',
    number: '02',
    name: 'Spring Boot API',
    symbol: '<>',
    action: 'Validates request',
  },
  {
    id: 'service',
    number: '03',
    name: 'Business Logic',
    symbol: '◇',
    action: 'Applies stock rules',
  },
  {
    id: 'database',
    number: '04',
    name: 'PostgreSQL',
    symbol: '▰',
    action: 'Reads inventory data',
  },
  {
    id: 'response',
    number: '05',
    name: 'API Response',
    symbol: '↩',
    action: 'Updates the interface',
  },
]

export type SimulationStepDetail = {
  readonly number: string
  readonly title: string
  readonly description: string
}

export const simulationDetails: readonly SimulationStepDetail[] = [
  {
    number: '01',
    title: 'REQUEST',
    description:
      'The React client creates a simulated REST request for current inventory data.',
  },
  {
    number: '02',
    title: 'BUSINESS RULES',
    description:
      'The API and service layer validate access and apply inventory rules before reading data.',
  },
  {
    number: '03',
    title: 'RESPONSE',
    description:
      'Structured data returns to the client, which updates the user interface.',
  },
]

export type EngineeringDecision = {
  readonly title: string
  readonly summary: string
}

export const engineeringDecisions: readonly EngineeringDecision[] = [
  {
    title: 'Transactional stock reservations',
    summary:
      'Protect inventory consistency when orders compete for the same available stock.',
  },
  {
    title: 'REST API design',
    summary:
      'Create clear contracts between frontend experiences and backend capabilities.',
  },
  {
    title: 'Offline-first persistence',
    summary:
      'Keep core mobile workflows available without depending on a network.',
  },
  {
    title: 'Reactive state management',
    summary:
      'Make application state transitions explicit, predictable, and testable.',
  },
  {
    title: 'Automated testing',
    summary:
      'Use repeatable checks to protect important behavior as a system evolves.',
  },
  {
    title: 'CI/CD workflows',
    summary:
      'Turn integration and release steps into reliable, repeatable processes.',
  },
]

export const portfolioArchitectureHighlights: readonly string[] = [
  'React Router data-mode navigation',
  'Typed, centralized portfolio content',
  'CSS and SVG motion without a heavy 3D runtime',
  'Accessible interactive simulations',
  'Responsive desktop, tablet, and mobile compositions',
]
