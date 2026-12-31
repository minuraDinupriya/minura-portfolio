import { useEffect, useRef, useState } from 'react'
import { DEFAULT_FLUID_CONFIG } from './fluid-cursor/shaders'
import { createFluidSimulation } from './fluid-cursor/webgl-fluid'

export function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [generation, setGeneration] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const simulation = createFluidSimulation(canvas, DEFAULT_FLUID_CONFIG)
    if (!simulation) return

    const controller = new AbortController()
    const passiveCapture = {
      passive: true,
      capture: true,
      signal: controller.signal,
    }
    const signalOnly = { signal: controller.signal }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      simulation.pointerMove(
        `p${event.pointerId}`,
        event.clientX,
        event.clientY,
      )
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      simulation.pointerDown(event.clientX, event.clientY)
    }
    const onContextLost = (event: Event) => {
      event.preventDefault()
      simulation.dispose()
    }
    const onContextRestored = () => {
      setGeneration((value) => value + 1)
    }

    window.addEventListener('pointermove', onPointerMove, passiveCapture)
    window.addEventListener('pointerdown', onPointerDown, passiveCapture)
    window.addEventListener('resize', simulation.resize, {
      passive: true,
      signal: controller.signal,
    })
    document.documentElement.addEventListener(
      'pointerleave',
      simulation.pointerLeave,
      signalOnly,
    )
    canvas.addEventListener('webglcontextlost', onContextLost, signalOnly)
    canvas.addEventListener(
      'webglcontextrestored',
      onContextRestored,
      signalOnly,
    )

    return () => {
      controller.abort()
      simulation.dispose()
    }
  }, [generation])

  return <canvas aria-hidden="true" className="fluid-cursor" ref={canvasRef} />
}
