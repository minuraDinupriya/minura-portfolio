import { usePointerTilt } from '../../hooks/usePointerTilt'

export function CoreVisual() {
  const { ref, onMouseMove, onMouseLeave } = usePointerTilt<HTMLDivElement>({
    xVar: '--rx',
    yVar: '--ry',
    maxDegrees: 12,
  })

  return (
    <div
      className="core-stage"
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      aria-label="Interactive computational core illustration"
    >
      <div className="orbit orbit-a">
        <i />
        <i />
        <i />
      </div>
      <div className="orbit orbit-b">
        <i />
        <i />
      </div>
      <div className="core-object">
        <div className="core-face face-front">
          <span>01</span>
          <b>MR/SYS</b>
        </div>
        <div className="core-face face-back" />
        <div className="core-face face-left" />
        <div className="core-face face-right" />
        <div className="core-inner">
          <i />
          <i />
          <i />
        </div>
      </div>
      <svg className="core-lines" viewBox="0 0 600 600" aria-hidden="true">
        <path d="M62 302H182L222 260M378 260l46-62h112M379 342h70l44 88" />
        <circle cx="62" cy="302" r="5" />
        <circle cx="536" cy="198" r="5" />
        <circle cx="493" cy="430" r="5" />
      </svg>
      <div className="core-label label-a">DATA FLOW / 01</div>
      <div className="core-label label-b">SYSTEM ONLINE</div>
    </div>
  )
}
