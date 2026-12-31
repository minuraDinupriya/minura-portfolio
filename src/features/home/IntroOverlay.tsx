import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'

const INTRO_SEEN_KEY = 'intro-seen'
const INTRO_DURATION_MS = 2200

function hasSeenIntro(): boolean {
  try {
    return Boolean(sessionStorage.getItem(INTRO_SEEN_KEY))
  } catch {
    return false
  }
}

function markIntroSeen(): void {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, '1')
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function IntroOverlay() {
  const [active, setActive] = useState(
    () =>
      !matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !hasSeenIntro(),
  )

  useEffect(() => {
    if (!active) return
    const timer = setTimeout(() => {
      markIntroSeen()
      setActive(false)
    }, INTRO_DURATION_MS)
    return () => clearTimeout(timer)
  }, [active])

  if (!active) return null

  return (
    <div className="intro" role="dialog" aria-label="Portfolio introduction">
      <button
        type="button"
        onClick={() => {
          markIntroSeen()
          setActive(false)
        }}
      >
        Skip intro <ArrowRight size={14} />
      </button>
      <div className="intro-mark">
        MR<span>.</span>
      </div>
      <div className="intro-copy">
        <span>INITIALIZING PORTFOLIO EXPERIENCE</span>
        <div>
          <i />
        </div>
      </div>
    </div>
  )
}
