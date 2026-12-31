import type { CSSProperties } from 'react'
import { Fragment } from 'react'
import { SectionHead } from '../../components/SectionHead'
import { education, internship } from '../../content/profile'

export function JourneySection() {
  return (
    <section id="experience" tabIndex={-1} className="section journey">
      <SectionHead
        index="05"
        label="EXPERIENCE & EDUCATION"
        title={
          <>
            FROM LEARNING
            <br />
            <em>TO BUILDING.</em>
          </>
        }
      />
      <div className="journey-grid">
        <div className="journey-feature reveal">
          <span>INDUSTRY EXPERIENCE / {internship.durationLabel}</span>
          <h3>{internship.role}</h3>
          <h4>{internship.organization}</h4>
          <p>{internship.summary}</p>
          <div className="tags">
            {internship.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
        <div className="timeline">
          {education.map((entry, index) => (
            <article
              key={entry.id}
              className="reveal"
              style={
                {
                  '--reveal-delay': `${Math.min((index + 1) * 70, 210)}ms`,
                } as CSSProperties
              }
            >
              <span>{entry.period}</span>
              <h3>{entry.compactTitle}</h3>
              <p>
                {entry.timelineInstitutionLines.map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </p>
              {entry.timelineGpa && <b>{entry.timelineGpa}</b>}
              {entry.timelineNote && <small>{entry.timelineNote}</small>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
