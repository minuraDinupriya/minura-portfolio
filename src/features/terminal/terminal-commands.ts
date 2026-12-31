import { internship, profile } from '../../content/profile'
import { projects } from '../../content/projects'
import { projectPath } from '../projects/project-path'

export type TerminalDependencies = {
  readonly navigateTo: (path: string) => void
  readonly openExternalUrl: (url: string) => void
}

const projectCommands = projects.map(({ slug, title, terminalCommand }) => ({
  command: terminalCommand ?? slug,
  slug,
  title,
}))

/**
 * Builds the interactive portfolio terminal command runner from centralized
 * content and injected navigation actions so command behavior is decoupled
 * from React rendering and easy to test in isolation.
 */
export function createTerminalExecutor({
  navigateTo,
  openExternalUrl,
}: TerminalDependencies): (command: string) => string | null {
  const commands: Record<string, () => string | null> = {
    help: () => `Commands: ${Object.keys(commands).join(', ')}`,
    about: () =>
      `${profile.name} — Software Engineering Undergraduate & Full-Stack Developer from ${profile.location}.`,
    education: () =>
      `${profile.degreeShort}, ${profile.specialization} · ${profile.university} · Current GPA ${profile.gpaValue}/${profile.gpaScale}`,
    experience: () =>
      `${internship.role} at ${internship.organization} — completed six-month internship.`,
    skills: () =>
      'Java · TypeScript · Spring Boot · React · Node.js · Flutter · PostgreSQL · MongoDB · Docker · Testing · CI/CD',
    projects: () =>
      projectCommands
        .map(({ title, command }) => `${title} (${command})`)
        .join(' · '),
    ...Object.fromEntries(
      projectCommands.map(({ command, slug, title }) => [
        command,
        () => {
          navigateTo(projectPath(slug))
          return `Opening ${title} case study…`
        },
      ]),
    ),
    contact: () => profile.email,
    github: () => {
      openExternalUrl(profile.github)
      return 'Opening GitHub profile…'
    },
    linkedin: () => {
      openExternalUrl(profile.linkedin)
      return 'Opening LinkedIn profile…'
    },
    resume: () => {
      navigateTo('/resume')
      return 'Opening résumé…'
    },
    clear: () => null,
  }

  return (command: string) =>
    Object.hasOwn(commands, command)
      ? (commands[command]?.() ?? null)
      : `Command not found: ${command}. Type “help”.`
}
