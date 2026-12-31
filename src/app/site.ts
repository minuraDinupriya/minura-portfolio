import { profile } from '../content/profile'

export const siteTitle = `${profile.name} | Software Engineering Portfolio`
export const siteDescription =
  'Software engineering undergraduate and full-stack developer in Sri Lanka. Explore Minura Ranaweera’s projects, experience, and availability for January 2027 internships.'
export const resumeDownload = '/minura-ranaweera-resume.pdf'

export const primaryNavItems = [
  { label: 'Work', to: '/#work' },
  { label: 'Expertise', to: '/#expertise' },
  { label: 'About', to: '/#about' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Contact', to: '/#contact' },
] as const

export const caseStudySections = [
  'Problem',
  'Features',
  'Architecture',
  'Testing',
  'Learnings',
] as const
