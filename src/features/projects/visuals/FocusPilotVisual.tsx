import { Check, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'

type PhoneTab = 'focus' | 'tasks' | 'analytics'

const DEFAULT_FOCUS_SECONDS = 25 * 60
const SAMPLE_TASKS = [
  'Review API tests',
  'Refine dashboard UI',
  'Study software architecture',
] as const
const WEEKLY_BARS = [42, 65, 36, 78, 56, 88, 68] as const
const TABS: readonly PhoneTab[] = ['focus', 'tasks', 'analytics']

function formatClock(totalSeconds: number): string {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

export function FocusPilotVisual() {
  const [view, setView] = useState<PhoneTab>('focus')
  const [seconds, setSeconds] = useState(DEFAULT_FOCUS_SECONDS)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const timer = setInterval(
      () =>
        setSeconds((value) => (value > 0 ? value - 1 : DEFAULT_FOCUS_SECONDS)),
      1000,
    )
    return () => clearInterval(timer)
  }, [running])

  return (
    <div className="phone-scene">
      <div className="mock-label">INTERACTIVE WEB DEMONSTRATION</div>
      <div className="phone">
        <div className="phone-top" />
        <div className="phone-ui">
          <header>
            <small>GOOD MORNING,</small>
            <b>Stay focused.</b>
          </header>
          {view === 'focus' && (
            <div className="timer">
              <small>FOCUS SESSION</small>
              <strong>{formatClock(seconds)}</strong>
              <button type="button" onClick={() => setRunning(!running)}>
                {running ? <Pause size={16} /> : <Play size={16} />}{' '}
                {running ? 'Pause' : 'Begin focus'}
              </button>
            </div>
          )}
          {view === 'tasks' && (
            <div className="tasks">
              <small>TODAY&apos;S TASKS</small>
              {SAMPLE_TASKS.map((task, index) => (
                <div key={task}>
                  <span className={index === 0 ? 'done' : ''}>
                    {index === 0 && <Check size={12} />}
                  </span>
                  {task}
                </div>
              ))}
            </div>
          )}
          {view === 'analytics' && (
            <div className="analytics">
              <small>FOCUS RHYTHM</small>
              <div>
                {WEEKLY_BARS.map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <b>Weekly view</b>
            </div>
          )}
          <nav aria-label="FocusPilot demo views">
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab}
                className={view === tab ? 'active' : ''}
                aria-pressed={view === tab}
                onClick={() => setView(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}
