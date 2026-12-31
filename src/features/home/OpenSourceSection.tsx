import { ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { ExternalLink } from '../../components/ExternalLink'
import { Github } from '../../components/Icons'
import { SectionHead } from '../../components/SectionHead'
import { projects } from '../../content/projects'

export function OpenSourceSection() {
  const publicRepos = projects.filter(
    (project): project is typeof project & { readonly repository: string } =>
      Boolean(project.repository),
  )

  return (
    <section className="section open-source">
      <SectionHead
        index="07"
        label="OPEN SOURCE / ENGINEERING ACTIVITY"
        title={
          <>
            THE CODE IS
            <br />
            <em>PART OF THE STORY.</em>
          </>
        }
        copy="Real repositories, accurate summaries, and no invented statistics."
      />
      <div className="repo-list">
        {publicRepos.map((project, index) => (
          <ExternalLink
            href={project.repository}
            key={project.slug}
            className="reveal"
            style={
              {
                '--reveal-delay': `${Math.min(index * 60, 240)}ms`,
              } as CSSProperties
            }
          >
            <div>
              <Github size={20} />
              <span>PUBLIC REPOSITORY</span>
            </div>
            <h3>{project.repository.split('/').pop()}</h3>
            <p>{project.description}</p>
            <footer>
              <span>{project.stack.slice(0, 3).join(' · ')}</span>
              <ArrowUpRight />
            </footer>
          </ExternalLink>
        ))}
      </div>
    </section>
  )
}
