import { useState } from 'react'
import { engineeringDecisions } from '../../content/engineering-lab'

export function DecisionPanel() {
  const [active, setActive] = useState(0)
  const selected = engineeringDecisions[active]

  return (
    <div className="decisions">
      <div>
        <span>ENGINEERING DECISIONS</span>
        <h3>How I think about systems.</h3>
        <p>
          Select a topic to explore the reasoning represented in my projects.
        </p>
      </div>
      <div className="decision-tabs">
        {engineeringDecisions.map((decision, index) => (
          <button
            type="button"
            className={active === index ? 'active' : ''}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            key={decision.title}
          >
            <small>0{index + 1}</small>
            {decision.title}
          </button>
        ))}
      </div>
      <div className="decision-copy">
        <span>CONCEPT / 0{active + 1}</span>
        <h4>{selected?.title}</h4>
        <p>{selected?.summary}</p>
      </div>
    </div>
  )
}
