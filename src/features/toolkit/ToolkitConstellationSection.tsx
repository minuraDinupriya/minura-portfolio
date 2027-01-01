import { ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useState } from 'react'
import { Link } from 'react-router'
import { SectionHead } from '../../components/SectionHead'
import {
  getProjectsForTechnology,
  isRelatedTechnology,
  toolkitGroups,
} from '../../content/skills'
import { projectPath } from '../projects/project-path'

// Cap the constellation nodes to 24 so the radial coordinate layout avoids
// overcrowding while still showing the full toolkit summary list below.
const MAX_CONSTELLATION_ITEMS = 24

export function ToolkitConstellationSection() {
  const allTechnologies = toolkitGroups.flatMap((group) => group.items)
  const [selected, setSelected] = useState('Spring Boot')
  const evidenceProjects = getProjectsForTechnology(selected)
  const evidenceSlugs = evidenceProjects.map((project) => project.slug)

  return (
    <section id="expertise" tabIndex={-1} className="section toolkit">
      <SectionHead
        index="03"
        label="TECHNICAL TOOLKIT"
        title={
          <>
            THE TOOLS BEHIND
            <br />
            <em>THE IDEAS.</em>
          </>
        }
        copy="No arbitrary percentages. Select a technology to see real project evidence."
      />
      <div className="constellation reveal">
        <div
          className="constellation-map"
          role="group"
          aria-label="Technology constellation"
        >
          {allTechnologies
            .slice(0, MAX_CONSTELLATION_ITEMS)
            .map((tech, index) => {
              const isSelected = selected === tech
              const isRelated =
                !isSelected && isRelatedTechnology(tech, evidenceSlugs)

              return (
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelected(tech)}
                  className={
                    isSelected ? 'selected' : isRelated ? 'related' : ''
                  }
                  style={
                    {
                      '--x': `${8 + ((index * 37) % 86)}%`,
                      '--y': `${10 + ((index * 53) % 78)}%`,
                    } as CSSProperties
                  }
                  key={tech}
                >
                  {tech}
                </button>
              )
            })}
          <svg
            viewBox="0 0 800 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M70 100L310 210 580 75 720 300 460 420 220 370Z" />
            <path d="M310 210L460 420M580 75L220 370M70 100L720 300" />
          </svg>
        </div>
        <div className="tech-detail">
          <span>SELECTED TECHNOLOGY</span>
          <h3>{selected}</h3>
          <p>
            {evidenceProjects.length
              ? `Used in ${evidenceProjects.map((project) => project.title).join(' and ')}.`
              : 'Part of my documented technical toolkit and engineering practice.'}
          </p>
          <small>PROJECT EVIDENCE</small>
          {evidenceProjects.length ? (
            evidenceProjects.map((project) => (
              <Link key={project.slug} to={projectPath(project.slug)}>
                {project.title}
                <ArrowUpRight size={14} />
              </Link>
            ))
          ) : (
            <i>Explore the project case studies for context.</i>
          )}
        </div>
      </div>
      <div className="toolkit-list">
        {toolkitGroups.map((group, index) => (
          <div
            key={group.title}
            className="reveal"
            style={
              {
                '--reveal-delay': `${Math.min(index * 55, 220)}ms`,
              } as CSSProperties
            }
          >
            <span>{group.title}</span>
            <p>{group.items.join(' · ')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
