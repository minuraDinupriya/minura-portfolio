import { usePageMetadata } from '../../app/use-page-metadata'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { ContactSection } from '../contact/ContactSection'
import { EngineeringLabSection } from '../engineering-lab/EngineeringLabSection'
import { ProjectsSection } from '../projects/ProjectsSection'
import { TerminalSection } from '../terminal/TerminalSection'
import { JourneySection } from '../toolkit/JourneySection'
import { ToolkitConstellationSection } from '../toolkit/ToolkitConstellationSection'
import { AboutSection } from './AboutSection'
import { HeroSection } from './HeroSection'
import { IntroOverlay } from './IntroOverlay'
import { OpenSourceSection } from './OpenSourceSection'
import { PortfolioEvidenceSection } from './PortfolioEvidenceSection'

export function HomePage() {
  usePageMetadata()
  useRevealOnScroll()

  return (
    <main id="main" tabIndex={-1}>
      <IntroOverlay />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <EngineeringLabSection />
      <ToolkitConstellationSection />
      <JourneySection />
      <TerminalSection />
      <OpenSourceSection />
      <PortfolioEvidenceSection />
      <ContactSection />
    </main>
  )
}
