import { describe, expect, it } from 'vitest'
import { projectPath } from '../features/projects/project-path'
import { findProject, getNextProject, projects } from './projects'
import { getProjectsForTechnology, techProjectSlugs } from './skills'

describe('project content integrity', () => {
  it('gives each case study a distinct URL and resolves it back to the same project', () => {
    const paths = projects.map(({ slug }) => projectPath(slug))
    expect(new Set(paths).size).toBe(projects.length)

    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      expect(findProject(project.slug)).toBe(project)
    }
  })

  it('leaves unknown or missing slugs unresolved for the not-found page', () => {
    expect(findProject('unlisted-project')).toBeUndefined()
    expect(findProject(undefined)).toBeUndefined()
  })

  it('wraps around cleanly when finding the next case study', () => {
    const first = projects[0]
    const last = projects[projects.length - 1]
    expect(first).toBeDefined()
    expect(last).toBeDefined()
    if (first && last) {
      expect(getNextProject(last)).toBe(first)
    }
  })

  it('maps every technology evidence slug to a real project', () => {
    for (const [tech, slugs] of Object.entries(techProjectSlugs)) {
      const resolved = getProjectsForTechnology(tech)
      expect(resolved).toHaveLength(slugs.length)
    }
  })
})
