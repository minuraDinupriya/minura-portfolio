import { ArrowDown, Mail, Send } from 'lucide-react'
import { resumeDownload } from '../../app/site'
import { ExternalLink } from '../../components/ExternalLink'
import { Github, Linkedin } from '../../components/Icons'
import { profile } from '../../content/profile'

function scrollToTop() {
  const prefersReducedMotion = matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  })
}

export function ContactSection() {
  return (
    <section id="contact" tabIndex={-1} className="contact">
      <div className="contact-orbit" />
      <span>AVAILABLE FOR INTERNSHIPS · {profile.availabilityDate}</span>
      <h2>
        LET’S BUILD
        <br />
        <em>WHAT’S NEXT.</em>
      </h2>
      <p>
        I’m currently exploring Software Engineering and Full-Stack Development
        internship opportunities starting January 2027. If your team is building
        meaningful software, I’d love to connect.
      </p>
      <a className="talk" href={`mailto:${profile.email}`}>
        LET’S TALK. <Send />
      </a>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}>
          <Mail /> Email
        </a>
        <ExternalLink href={profile.linkedin}>
          <Linkedin /> LinkedIn
        </ExternalLink>
        <ExternalLink href={profile.github}>
          <Github /> GitHub
        </ExternalLink>
        <a href={resumeDownload} download>
          <ArrowDown /> Resume
        </a>
      </div>
      <footer>
        <span>DESIGNED &amp; ENGINEERED BY {profile.name.toUpperCase()}</span>
        <span>© {new Date().getFullYear()}</span>
        <button type="button" onClick={scrollToTop}>
          BACK TO TOP <ArrowDown />
        </button>
      </footer>
    </section>
  )
}
