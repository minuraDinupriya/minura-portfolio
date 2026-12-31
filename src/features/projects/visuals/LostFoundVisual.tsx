import { useEffect, useState } from 'react'

const NETWORK_NODES: readonly [number, number][] = [
  [85, 90],
  [200, 210],
  [340, 125],
  [440, 220],
  [560, 92],
  [80, 310],
  [350, 275],
  [575, 265],
]

const NETWORK_LEGEND = ['ITEM REPORT', 'VERIFICATION', 'MESSAGE'] as const

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ??
        false),
  )

  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!query) return
    const update = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

export function LostFoundVisual() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="network-visual">
      <div className="network-copy">
        <span>REAL-TIME FLOW</span>
        <b>
          Find. Verify.
          <br />
          Reconnect.
        </b>
      </div>
      <svg viewBox="0 0 640 390" aria-hidden="true">
        <path d="M85 90C190 20 260 180 340 125S465 40 560 92M80 310c110 65 170-110 270-35s140-90 225-10M200 210c60-80 170-70 240 10" />
        {NETWORK_NODES.map(([x, y], index) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={index % 3 === 0 ? 14 : 8} />
            <circle
              className="pulse"
              cx={x}
              cy={y}
              r={index % 3 === 0 ? 24 : 16}
            />
          </g>
        ))}
        <circle
          className="packet"
          cx={reducedMotion ? 85 : undefined}
          cy={reducedMotion ? 90 : undefined}
          r="6"
        >
          {!reducedMotion && (
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              path="M85 90C190 20 260 180 340 125S465 40 560 92"
            />
          )}
        </circle>
      </svg>
      <div className="network-legend">
        {NETWORK_LEGEND.map((item) => (
          <span key={item}>
            <i /> {item}
          </span>
        ))}
      </div>
    </div>
  )
}
