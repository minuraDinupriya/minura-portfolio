import type { CSSProperties } from 'react'
import { useRef } from 'react'
import portraitSrc from '../../assets/minura-portrait.webp'
import { profile } from '../../content/profile'
import { usePointerTilt } from '../../hooks/usePointerTilt'
import { PortraitCanvas } from './PortraitCanvas'

const TELEMETRY_PARTICLES = [
  { x: '-6%', y: '14%', delay: '0s', duration: '7s', size: '3px' },
  { x: '104%', y: '22%', delay: '-1.8s', duration: '8.4s', size: '3px' },
  { x: '-9%', y: '48%', delay: '-3.2s', duration: '9s', size: '2px' },
  { x: '107%', y: '58%', delay: '-0.9s', duration: '7.6s', size: '4px' },
  { x: '18%', y: '-4%', delay: '-2.4s', duration: '8.2s', size: '2px' },
  { x: '84%', y: '-3%', delay: '-4.1s', duration: '7.2s', size: '3px' },
  { x: '-4%', y: '82%', delay: '-1.2s', duration: '8.6s', size: '3px' },
  { x: '103%', y: '86%', delay: '-2.9s', duration: '7.8s', size: '2px' },
] as const

export function HeroPortrait() {
  const imageRef = useRef<HTMLImageElement>(null)
  const { ref, onMouseMove, onMouseLeave } = usePointerTilt<HTMLElement>({
    xVar: '--tx',
    yVar: '--ty',
    maxDegrees: 6,
  })

  return (
    <figure
      className="hero-portrait"
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="portrait-particles" aria-hidden="true">
        {TELEMETRY_PARTICLES.map((dot, index) => (
          <i
            key={index}
            style={
              {
                '--px': dot.x,
                '--py': dot.y,
                '--pd': dot.delay,
                '--pt': dot.duration,
                '--ps': dot.size,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="portrait-frame">
        <img
          ref={imageRef}
          src={portraitSrc}
          alt={`Portrait of ${profile.name}`}
          width={900}
          height={1125}
          fetchPriority="high"
          decoding="async"
        />
        <PortraitCanvas image={imageRef} />
        <span className="portrait-scanline" aria-hidden="true" />
        <span className="portrait-corner tl" aria-hidden="true" />
        <span className="portrait-corner tr" aria-hidden="true" />
        <span className="portrait-corner bl" aria-hidden="true" />
        <span className="portrait-corner br" aria-hidden="true" />
      </div>
      <figcaption>
        <span>
          <small>ROLE</small>
          {profile.shortTitle}
        </span>
        <span>
          <small>STATUS</small>
          <i className="portrait-status" />
          Open to internships
        </span>
      </figcaption>
      <span className="portrait-axis" aria-hidden="true">
        SOFTWARE TECHNOLOGY · USJ
      </span>
    </figure>
  )
}
