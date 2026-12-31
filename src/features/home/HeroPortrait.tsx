import { useRef } from 'react'
import portraitSrc from '../../assets/minura-portrait.webp'
import { profile } from '../../content/profile'
import { usePointerTilt } from '../../hooks/usePointerTilt'
import { PortraitCanvas } from './PortraitCanvas'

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
