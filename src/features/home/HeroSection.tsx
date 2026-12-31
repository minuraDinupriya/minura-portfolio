import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { resumeDownload } from '../../app/site'
import { ExternalLink } from '../../components/ExternalLink'
import { profile } from '../../content/profile'
import { HeroPortrait } from './HeroPortrait'

export function HeroSection() {
  const nameParts = profile.name.toUpperCase().split(' ')

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid" />
      <div className="hero-copy">
        <div className="eyebrow">
          <span>{profile.location.toUpperCase()}</span>
          <span>SOFTWARE ENGINEER</span>
        </div>
        <h1 id="hero-title">
          {nameParts.map((part) => (
            <span key={part}>{part}</span>
          ))}
        </h1>
        <h2>
          I ENGINEER SYSTEMS.
          <br />I CRAFT <em>EXPERIENCES.</em>
        </h2>
        <p>{profile.heroSummary}</p>
        <div className="hero-actions">
          <a href="#work" className="button button-primary">
            Explore my work <ArrowDown size={17} />
          </a>
          <a href={resumeDownload} download className="button button-ghost">
            Download resume <ArrowDown size={17} />
          </a>
        </div>
        <div className="hero-social">
          <ExternalLink href={profile.github}>
            GitHub <ArrowUpRight size={12} />
          </ExternalLink>
          <ExternalLink href={profile.linkedin}>
            LinkedIn <ArrowUpRight size={12} />
          </ExternalLink>
        </div>
      </div>
      <HeroPortrait />
      <div className="availability">
        <i /> {profile.availabilityBadge}{' '}
        <span>{profile.availabilityDate}</span>
        <b>{profile.location.toUpperCase()}</b>
      </div>
      <div className="scroll-cue">
        SCROLL TO EXPLORE <ArrowDown size={13} />
      </div>
    </section>
  )
}
