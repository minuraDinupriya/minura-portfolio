import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { ExternalLink } from '../../components/ExternalLink'
import { Github } from '../../components/Icons'
import { SectionHead } from '../../components/SectionHead'
import { projects } from '../../content/projects'
import { projectPath } from './project-path'
import { ProjectVisual } from './visuals/ProjectVisual'

const DARK_PROJECT_SLUGS = new Set(['smart-lost-and-found-sl', 'lumosense'])

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeProject = projects[activeIndex] ?? projects[0]
  if (!activeProject) return null

  const totalCount = projects.length
  const totalLabel = String(totalCount).padStart(2, '0')
  const progressPercent = ((activeIndex + 1) / totalCount) * 100
  const isDark = DARK_PROJECT_SLUGS.has(activeProject.slug)

  function selectIndex(nextIndex: number, moveFocus = false) {
    const wrapped = (nextIndex + totalCount) % totalCount
    if (wrapped !== activeIndex) {
      setDirection(nextIndex >= activeIndex ? 1 : -1)
      setActiveIndex(wrapped)
    }
    if (moveFocus) {
      tabRefs.current[wrapped]?.focus()
    }
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      selectIndex(index + 1, true)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      selectIndex(index - 1, true)
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectIndex(0, true)
    } else if (event.key === 'End') {
      event.preventDefault()
      selectIndex(totalCount - 1, true)
    }
  }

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
        copy={`${totalCount} projects across full-stack, mobile, and embedded engineering. Select a project to explore it in place.`}
      />

      <div
        className={`showcase-shell reveal ${isDark ? 'is-dark' : 'is-light'}`}
        style={
          {
            '--project': activeProject.color,
            '--slide-dir': direction,
          } as CSSProperties
        }
      >
        <div
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${activeProject.slug}`}
          className="showcase-tabpanel"
        >
          <article
            key={activeProject.slug}
            aria-label={activeProject.title}
            className={`showcase-stage project-${activeProject.slug}`}
          >
            <span className="showcase-watermark" aria-hidden="true">
              {activeProject.number}
            </span>

            <div className="showcase-meta">
              <span>
                {activeProject.number} / {totalLabel} · {activeProject.type}
              </span>
              {activeProject.flagship && (
                <span className="showcase-badge">FLAGSHIP PROJECT</span>
              )}
            </div>

            <div className="showcase-heading">
              <h3>{activeProject.title}</h3>
              <p>{activeProject.subtitle}</p>
            </div>

            <div className="showcase-visual">
              <ProjectVisual slug={activeProject.slug} />
            </div>

            <div className="showcase-footer">
              <div className="showcase-summary">
                <p>{activeProject.description}</p>
                <div className="tags">
                  {activeProject.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
              <div className="project-actions">
                <Link
                  className="button button-light showcase-cta"
                  to={projectPath(activeProject.slug)}
                >
                  View case study <ArrowRight size={16} />
                </Link>
                {activeProject.repository && (
                  <ExternalLink
                    className="circle-link showcase-repo"
                    href={activeProject.repository}
                    aria-label={`${activeProject.title} GitHub repository`}
                  >
                    <Github size={18} />
                  </ExternalLink>
                )}
              </div>
            </div>
          </article>
        </div>

        <aside className="showcase-rail">
          <div className="showcase-rail-head">
            <div className="showcase-rail-title">
              <span>PROJECT INDEX</span>
              <b>
                {activeProject.number} / {totalLabel}
              </b>
            </div>
            <div className="showcase-progress" aria-hidden="true">
              <i style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          <div
            className="showcase-tablist"
            role="tablist"
            aria-label="Portfolio projects"
          >
            {projects.map((project, index) => {
              const isSelected = index === activeIndex
              return (
                <button
                  key={project.slug}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  id={`project-tab-${project.slug}`}
                  aria-selected={isSelected}
                  aria-controls="project-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`showcase-tab ${isSelected ? 'is-active' : ''}`}
                  style={{ '--tab-accent': project.color } as CSSProperties}
                >
                  <span className="showcase-tab-num">{project.number}</span>
                  <span className="showcase-tab-copy">
                    <strong>{project.title}</strong>
                    <small>{project.type}</small>
                  </span>
                  <span className="showcase-tab-indicator" aria-hidden="true">
                    <ArrowUpRight size={14} />
                  </span>
                </button>
              )
            })}
          </div>

          <div className="showcase-rail-foot">
            <div className="showcase-steppers">
              <button
                type="button"
                onClick={() => selectIndex(activeIndex - 1)}
                aria-label="Previous project"
              >
                <ArrowLeft size={15} /> Previous
              </button>
              <button
                type="button"
                onClick={() => selectIndex(activeIndex + 1)}
                aria-label="Next project"
              >
                Next <ArrowRight size={15} />
              </button>
            </div>
            <span className="showcase-hint" aria-hidden="true">
              ↑ ↓ to browse
            </span>
          </div>
        </aside>
      </div>
    </section>
  )
}
