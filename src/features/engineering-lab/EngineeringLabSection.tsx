import { ChevronRight, Pause, Play, RotateCcw, SkipForward } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useState } from 'react'
import { SectionHead } from '../../components/SectionHead'
import {
  simulationDetails,
  simulationStages,
} from '../../content/engineering-lab'
import { useRequestSimulation } from '../../hooks/useRequestSimulation'
import { DecisionPanel } from './DecisionPanel'

function formatResult(step: number): string {
  if (step === 0) return '{ status: "waiting" }'
  const stage = simulationStages[step - 1]
  if (step < simulationStages.length && stage) {
    return `{ stage: "${stage.name}", processing: true }`
  }
  return '{ sku: "TS-042", available: 24, reserved: 3 }'
}

export function EngineeringLabSection() {
  const { step, running, isComplete, start, pause, stepForward, reset } =
    useRequestSimulation(simulationStages.length)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const progressPercent = (step / simulationStages.length) * 100

  return (
    <section id="expertise" tabIndex={-1} className="section lab">
      <SectionHead
        index="03"
        label="ENGINEERING LAB"
        title={
          <>
            DON’T JUST READ.
            <br />
            <em>INTERACT WITH IT.</em>
          </>
        }
        copy="A conceptual full-stack request lifecycle inspired by TradeSphere. This demonstration is not connected to a live backend."
      />
      <div
        className={`lab-console reveal ${running ? 'is-running' : ''} ${isComplete ? 'is-complete' : ''}`}
      >
        <div className="lab-progress" aria-hidden="true">
          <i style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="lab-top">
          <span>REQUEST VISUALIZER / INVENTORY</span>
          <span className={running ? 'online' : isComplete ? 'complete' : ''}>
            <i /> {running ? 'PROCESSING' : isComplete ? 'COMPLETE' : 'READY'}
          </span>
        </div>
        <div className="flow">
          {simulationStages.map((stage, index) => {
            const stageNumber = index + 1
            const isActive = step === stageNumber || (isComplete && index === 0)
            const isDone = step > stageNumber && !(isComplete && index === 0)
            const isPulsing = step === stageNumber
            const isPassed = step > stageNumber
            return (
              <div
                className={`flow-node ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                key={stage.id}
              >
                <span>{stage.number}</span>
                <div>{stage.symbol}</div>
                <b>{stage.name}</b>
                <small>{stage.action}</small>
                {index < simulationStages.length - 1 && (
                  <i
                    className={`connector ${isPassed ? 'passed' : ''} ${isPulsing ? 'pulsing' : ''}`}
                  >
                    <em />
                  </i>
                )}
              </div>
            )
          })}
        </div>
        <div className="lab-result">
          <span>SIMULATED RESULT</span>
          <code key={step}>{formatResult(step)}</code>
        </div>
        <div className="lab-controls">
          <button
            type="button"
            onClick={start}
            disabled={running || isComplete}
          >
            <Play size={14} /> Start simulation
          </button>
          <button type="button" onClick={pause}>
            <Pause size={14} /> Pause
          </button>
          <button type="button" onClick={stepForward}>
            <SkipForward size={14} /> Step through
          </button>
          <button type="button" onClick={reset}>
            <RotateCcw size={14} /> Reset
          </button>
          <button
            type="button"
            className="details-button"
            aria-expanded={detailsOpen}
            aria-controls="lab-technical-details"
            onClick={() => setDetailsOpen((open) => !open)}
          >
            {detailsOpen ? 'Hide' : 'Show'} technical details{' '}
            <ChevronRight size={14} />
          </button>
        </div>
        {detailsOpen && (
          <div id="lab-technical-details" className="technical-details">
            {simulationDetails.map((detail, index) => (
              <div
                key={detail.number}
                style={{ '--reveal-delay': `${index * 60}ms` } as CSSProperties}
              >
                <b>
                  {detail.number} — {detail.title}
                </b>
                <p>{detail.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="reveal">
        <DecisionPanel />
      </div>
    </section>
  )
}
