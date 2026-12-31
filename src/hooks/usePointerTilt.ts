import type { MouseEvent } from 'react'
import { useCallback, useRef } from 'react'

type PointerTiltOptions = {
  readonly xVar: string
  readonly yVar: string
  readonly maxDegrees: number
}

/**
 * Updates CSS custom properties based on cursor position within an element so
 * stylesheets can render a bounded 3D tilt effect without React re-renders.
 */
export function usePointerTilt<T extends HTMLElement>({
  xVar,
  yVar,
  maxDegrees,
}: PointerTiltOptions) {
  const ref = useRef<T>(null)

  const onMouseMove = useCallback(
    (event: MouseEvent<T>) => {
      const element = ref.current
      if (!element) return
      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -maxDegrees
      const ry = ((event.clientX - rect.left) / rect.width - 0.5) * maxDegrees
      element.style.setProperty(xVar, `${rx}deg`)
      element.style.setProperty(yVar, `${ry}deg`)
    },
    [maxDegrees, xVar, yVar],
  )

  const onMouseLeave = useCallback(() => {
    ref.current?.removeAttribute('style')
  }, [])

  return { ref, onMouseMove, onMouseLeave }
}
