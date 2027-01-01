export const CURRENT_GPA = '3.80'
export const GPA_SCALE = '4.00'

export const profile = {
  name: 'Minura Ranaweera',
  shortTitle: 'Full-Stack Developer',
  title: 'Software Engineering Undergraduate | Full-Stack Developer',
  location: 'Sri Lanka',
  availability: 'Seeking internships from January 2027',
  availabilityBadge: 'OPEN TO INTERNSHIPS',
  availabilityDate: 'JANUARY 2027',
  email: 'minuraranaweera@gmail.com',
  github: 'https://github.com/minuraDinupriya',
  linkedin: 'https://www.linkedin.com/in/minura-ranaweera',
  heroSummary:
    'Software Engineering Undergraduate & Full-Stack Developer building thoughtful, scalable digital solutions — from backend architecture to immersive user experiences.',
  summary:
    'I’m a software engineering undergraduate and full-stack developer in Sri Lanka. I build applications across web, mobile, and embedded systems, with an interest in how good design, testing, and documentation make software easier to maintain.',
  aboutStatement:
    'I care about how software works as a system: how requirements become architecture, how data moves through an application, and how thoughtful engineering creates a better experience.',
  aboutQuote:
    '“I enjoy translating requirements into technical solutions and improving applications through thoughtful engineering practices.”',
  university: 'University of Sri Jayewardenepura',
  faculty: 'Faculty of Technology',
  degreeShort: 'BICT (Hons)',
  specialization: 'Software Technology',
  gpaValue: CURRENT_GPA,
  gpaScale: GPA_SCALE,
  interests: [
    'Full-stack development',
    'Backend engineering',
    'Mobile applications',
    'System architecture',
    'Software testing',
    'Modern workflows',
  ],
} as const

export type EducationEntry = {
  readonly id: string
  readonly qualification: string
  readonly compactTitle: string
  readonly institution: string
  readonly timelineInstitutionLines: readonly string[]
  readonly period: string
  readonly detail?: string
  readonly graduation?: string
  readonly gpa?: string
  readonly timelineGpa?: string
  readonly timelineNote?: string
}

export const education: readonly EducationEntry[] = [
  {
    id: 'bict-usj',
    qualification:
      'Bachelor of Information and Communication Technology (Honours)',
    compactTitle: 'BICT (Hons) — Software Technology',
    institution: 'Faculty of Technology, University of Sri Jayewardenepura',
    timelineInstitutionLines: [
      'University of Sri Jayewardenepura',
      'Faculty of Technology',
    ],
    period: '2024 — PRESENT',
    detail: 'Specializing in Software Technology',
    graduation: 'Expected graduation: 2028',
    gpa: `Cumulative GPA: ${CURRENT_GPA}/${GPA_SCALE}`,
    timelineGpa: `Current GPA · ${CURRENT_GPA} / ${GPA_SCALE}`,
    timelineNote: 'Expected graduation: March 2028 — pending confirmation',
  },
  {
    id: 'diploma-se-icet',
    qualification: 'Diploma in Software Engineering',
    compactTitle: 'Diploma in Software Engineering',
    institution: 'iCET Sri Lanka',
    timelineInstitutionLines: [
      'Institute of Computer Engineering Technology (iCET)',
    ],
    period: 'JUN 2023 — AUG 2024',
  },
  {
    id: 'diploma-hrm-uoc',
    qualification: 'Diploma in Human Resource Management',
    compactTitle: 'Diploma in Human Resource Management',
    institution: 'University of Colombo',
    timelineInstitutionLines: ['University of Colombo'],
    period: 'JUL 2025 — OCT 2026',
    timelineNote:
      'An additional dimension in communication, collaboration, and organizational understanding.',
  },
]

export const internship = {
  role: 'Software Development Intern',
  organization: 'iCET Sri Lanka',
  duration: 'Six months',
  durationLabel: '6 MONTHS',
  summary:
    'Gained practical experience in web application development, layered architecture, and software engineering practices. Collaborated with development teams using Jira, Slack, and GitHub, reviewed technical documentation and SRS requirements, and contributed to software solutions based on identified client needs.',
  tags: ['Layered architecture', 'Jira', 'GitHub', 'SRS'],
  highlights: [
    'Worked on web applications organized around layered architecture.',
    'Contributed to software requirements and technical documentation.',
    'Collaborated on development using GitHub, Jira, and Slack.',
  ],
} as const

export const portfolioArchitectureHighlights: readonly string[] = [
  'React Router data-mode navigation',
  'Typed, centralized portfolio content',
  'CSS and SVG motion without a heavy 3D runtime',
  'Accessible interactive controls',
  'Responsive desktop, tablet, and mobile compositions',
]
