import { portfolioArchitectureHighlights } from '../../content/engineering-lab'

export function PortfolioEvidenceSection() {
  return (
    <section className="section behind">
      <div className="behind-number">05</div>
      <div className="reveal">
        <span>BEHIND THIS PORTFOLIO</span>
        <h2>
          The experience is
          <br />
          part of the evidence.
        </h2>
      </div>
      <div
        className="reveal"
        style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
      >
        <p>
          Built as a component-based React and TypeScript application with
          routed case studies, native SVG visualizations, responsive layouts,
          keyboard-operable controls, and reduced-motion support.
        </p>
        <ul>
          {portfolioArchitectureHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <small>
          No performance, testing, or deployment result is claimed without
          measured evidence.
        </small>
      </div>
    </section>
  )
}
