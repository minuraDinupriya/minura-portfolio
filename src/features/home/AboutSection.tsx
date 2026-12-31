import { SectionHead } from '../../components/SectionHead'
import { profile } from '../../content/profile'
import { CoreVisual } from './CoreVisual'

export function AboutSection() {
  return (
    <section id="about" tabIndex={-1} className="section about">
      <SectionHead
        index="01"
        label="THE ENGINEER"
        title={
          <>
            CURIOUS BY NATURE.
            <br />
            <em>ENGINEER BY CHOICE.</em>
          </>
        }
      />
      <div className="about-grid">
        <div className="about-statement">
          <p>
            I’m {profile.name}, a Software Engineering Undergraduate at the{' '}
            {profile.university}, specializing in{' '}
            <strong>{profile.specialization}.</strong>
          </p>
          <p>{profile.aboutStatement}</p>
        </div>
        <div className="about-core">
          <span className="about-core-label">SYSTEM CORE · INTERACTIVE</span>
          <CoreVisual />
        </div>
        <div className="gpa-card">
          <span>
            CURRENT CUMULATIVE
            <br />
            UNIVERSITY GPA
          </span>
          <b>
            {profile.gpaValue}
            <small>/{profile.gpaScale}</small>
          </b>
          <i>{profile.degreeShort} · 2024—Present</i>
        </div>
        <div className="identity-panel">
          <span>ENGINEERING INTERESTS</span>
          {profile.interests.map((interest, index) => (
            <div key={interest}>
              <small>0{index + 1}</small>
              {interest}
            </div>
          ))}
        </div>
        <blockquote>{profile.aboutQuote}</blockquote>
      </div>
    </section>
  )
}
