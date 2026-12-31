import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { NotFoundPage } from '../../app/NotFoundPage'
import { caseStudySections } from '../../app/site'
import { usePageMetadata } from '../../app/use-page-metadata'
import { ExternalLink } from '../../components/ExternalLink'
import { Github } from '../../components/Icons'
import { profile } from '../../content/profile'
import {
  findProject,
  getNextProject,
  type Project,
} from '../../content/projects'
import { projectPath } from './project-path'
import { ProjectVisual } from './visuals/ProjectVisual'

export function CaseStudyPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  return project ? <ProjectCaseStudy project={project} /> : <NotFoundPage />
}

function ProjectCaseStudy({ project }: { readonly project: Project }) {
  const { search } = useLocation()
  usePageMetadata(`${project.title} | ${profile.name}`, project.description)
  const nextProject = getNextProject(project)

  return (
    <main
      id="main"
      tabIndex={-1}
      className="case-study"
      style={{ '--project': project.color } as CSSProperties}
    >
      <header className="case-hero">
        <Link to="/#work">
          <ArrowLeft /> Back to selected work
        </Link>
        <div className="case-index">{project.number} / CASE STUDY</div>
        <h1>{project.title}</h1>
        <p>{project.subtitle}</p>
        <div className="case-tags">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="case-hero-visual">
          <ProjectVisual slug={project.slug} />
        </div>
      </header>
      <section className="case-intro">
        <span>OVERVIEW</span>
        <h2>{project.description}</h2>
        <div>
          <h3>My contribution</h3>
          <p>{project.contribution}</p>
        </div>
      </section>
      <section className="case-content">
        <nav className="case-toc" aria-labelledby="case-toc-label">
          <span id="case-toc-label">On this page</span>
          {caseStudySections.map((section) => (
            <Link
              key={section}
              to={{ search, hash: `#${section.toLowerCase()}` }}
            >
              {section}
            </Link>
          ))}
        </nav>
        <div>
          <CaseBlock id="problem" index="01" title="Problem being addressed">
            <p>{project.problem}</p>
          </CaseBlock>
          <CaseBlock id="features" index="02" title="Real features">
            <div className="feature-grid">
              {project.features.map((feature, index) => (
                <div key={feature}>
                  <span>0{index + 1}</span>
                  <p>{feature}</p>
                </div>
              ))}
            </div>
          </CaseBlock>
          <CaseBlock id="architecture" index="03" title="Architecture">
            <p>
              This diagram communicates the confirmed technology flow at a
              conceptual level. It does not imply unverified production
              infrastructure.
            </p>
            <div className="architecture">
              {project.architecture.map((layer, index) => (
                <div key={layer}>
                  <span>{layer}</span>
                  {index < project.architecture.length - 1 && <ArrowRight />}
                </div>
              ))}
            </div>
          </CaseBlock>
          <CaseBlock id="testing" index="04" title="Testing & workflows">
            <p>{project.testing}</p>
          </CaseBlock>
          <CaseBlock id="learnings" index="05" title="Engineering learnings">
            <p>{project.learnings}</p>
          </CaseBlock>
          {project.repository && (
            <ExternalLink className="repo-cta" href={project.repository}>
              <Github /> Explore source on GitHub <ArrowUpRight />
            </ExternalLink>
          )}
        </div>
      </section>
      <div className="next-project">
        <span>NEXT CASE STUDY</span>
        <Link to={projectPath(nextProject.slug)}>
          {nextProject.title}
          <ArrowRight />
        </Link>
      </div>
    </main>
  )
}

function CaseBlock({
  id,
  index,
  title,
  children,
}: {
  readonly id: string
  readonly index: string
  readonly title: string
  readonly children: ReactNode
}) {
  return (
    <article className="case-block">
      <span>{index}</span>
      <h2 id={id} tabIndex={-1}>
        {title}
      </h2>
      {children}
    </article>
  )
}
