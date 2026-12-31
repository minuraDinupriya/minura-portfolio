import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { ExternalLink } from '../../components/ExternalLink'
import { Github } from '../../components/Icons'
import { SectionHead } from '../../components/SectionHead'
import { projects } from '../../content/projects'
import { projectPath } from './project-path'
import { ProjectVisual } from './visuals/ProjectVisual'

export function ProjectsSection() {
  const totalProjects = String(projects.length).padStart(2, '0')

  return (
    <section id="work" tabIndex={-1} className="section projects-section">
      <SectionHead
        index="02"
        label="SELECTED WORK"
        title={
          <>
            REAL PROBLEMS.
            <br />
            <em>ENGINEERED SOLUTIONS.</em>
          </>
        }
        copy={`${projects.length} projects across full-stack, mobile, and embedded engineering.`}
      />
      <div className="project-list">
        {projects.map((project) => (
          <article
            aria-label={project.title}
            className={`project project-${project.slug}`}
            key={project.slug}
          >
            <div className="project-meta">
              <span>
                {project.number} / {totalProjects}
              </span>
              <span>{project.type}</span>
            </div>
            <div className="project-title">
              <h3>{project.title}</h3>
              <p>{project.subtitle}</p>
            </div>
            <div className="project-visual">
              <ProjectVisual slug={project.slug} />
            </div>
            <div className="project-bottom">
              <p>{project.description}</p>
              <div className="tags">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-actions">
                <Link
                  className="button button-light"
                  to={projectPath(project.slug)}
                >
                  View case study <ArrowRight size={16} />
                </Link>
                {project.repository && (
                  <ExternalLink
                    className="circle-link"
                    href={project.repository}
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <Github size={18} />
                  </ExternalLink>
                )}
              </div>
            </div>
            {project.flagship && (
              <span className="flagship">FLAGSHIP PROJECT</span>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
