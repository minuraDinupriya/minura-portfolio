import { useEffect, useState } from 'react'

const STEP_DELAY_MS = 900

/**
 * Manages step-by-step progression and timer cleanup for an interactive
 * multi-stage pipeline demonstration.
 */
export function useRequestSimulation(totalSteps: number) {
  const [step, setStep] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      setStep((current) => Math.min(totalSteps, current + 1))
      if (step + 1 >= totalSteps) setRunning(false)
    }, STEP_DELAY_MS)
    return () => clearTimeout(timer)
  }, [running, step, totalSteps])

  function start() {
    if (step >= totalSteps) return
    if (step === 0) setStep(1)
    setRunning(true)
  }

  function pause() {
    setRunning(false)
  }

  function stepForward() {
    setRunning(false)
    setStep((current) => Math.min(totalSteps, current + 1))
  }

  function reset() {
    setRunning(false)
    setStep(0)
  }

  return {
    step,
    running,
    isComplete: step >= totalSteps,
    start,
    pause,
    stepForward,
    reset,
  }
}
