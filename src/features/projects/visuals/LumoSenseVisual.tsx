import { useState } from 'react'
import { StudyLampSvg } from './StudyLampSvg'

const INITIAL_AMBIENT_LIGHT = 35
const BRIGHT_THRESHOLD = 45

export function LumoSenseVisual() {
  const [ambient, setAmbient] = useState(INITIAL_AMBIENT_LIGHT)
  const brightness = 100 - ambient * 0.7

  return (
    <div className="lamp-scene">
      <div className="mock-label">INTERACTIVE SENSOR SIMULATION</div>
      <StudyLampSvg brightness={brightness} />
      <div className="sensor-panel">
        <div>
          <span>LDR</span>
          <b>{ambient < BRIGHT_THRESHOLD ? 'LOW LIGHT' : 'BRIGHT'}</b>
        </div>
        <div>
          <span>PIR</span>
          <b>OCCUPIED</b>
        </div>
        <div>
          <span>ULTRA</span>
          <b>POSTURE OK</b>
        </div>
        <label>
          AMBIENT LIGHT <output>{ambient}%</output>
          <input
            aria-label="Ambient light"
            type="range"
            min={0}
            max={100}
            value={ambient}
            onChange={(event) => setAmbient(Number(event.target.value))}
          />
        </label>
      </div>
    </div>
  )
}
