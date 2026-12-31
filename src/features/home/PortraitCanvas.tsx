import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

type PortraitCanvasProps = {
  readonly image: RefObject<HTMLImageElement | null>
}

export function PortraitCanvas({ image }: PortraitCanvasProps) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const photo = image.current
    const screen = canvas.current
    const ctx = screen?.getContext('2d')
    // The clipped ASCII canvas can only receive events on its visible half.
    const surface = screen?.parentElement
    if (!photo || !screen || !ctx || !surface) return

    // Work in a fixed 4:5 coordinate system, independent of device pixel ratio.
    const width = 900
    const height = 1125
    const step = 10
    const rows = 75
    const cols = width / step

    function sample() {
      if (!photo?.naturalWidth || !ctx || !screen) return
      const source = document.createElement('canvas')
      source.width = cols
      source.height = rows
      const sampler = source.getContext('2d')
      if (!sampler) return
      sampler.drawImage(photo, 0, 0, cols, rows)
      const pixels = sampler.getImageData(0, 0, cols, rows).data
      ctx.fillStyle = '#080b11'
      ctx.fillRect(0, 0, width, height)
      ctx.font = 'bold 16px monospace'
      const glyphs = ' .:;+=*#%@'

      for (let i = 0; i < cols * rows; i++) {
        const r = pixels[i * 4] ?? 0
        const g = pixels[i * 4 + 1] ?? 0
        const b = pixels[i * 4 + 2] ?? 0
        const tone = Math.min(1, (r * 0.3 + g * 0.6 + b * 0.1) / 200)
        // Suppress the light grey studio backdrop while retaining skin highlights.
        const backdrop = b >= r - 5 && g > 115
        const value = backdrop ? 0.09 : 0.14 + tone * 0.86
        const px = (i % cols) * step
        const py = (Math.floor(i / cols) * height) / rows
        const color =
          value > 0.64 ? '#edfeff' : value > 0.38 ? '#6fe7f5' : '#29b5d1'

        ctx.fillStyle = color
        ctx.globalAlpha = value
        ctx.fillText(
          glyphs.charAt(Math.round(value * (glyphs.length - 1))),
          px,
          py + 13,
        )
      }
      ctx.globalAlpha = 1
      screen.style.visibility = 'visible'
    }

    function move(event: PointerEvent) {
      const bounds = (
        event.currentTarget as HTMLElement
      ).getBoundingClientRect()
      const fraction = (event.clientX - bounds.left) / bounds.width
      screen?.style.setProperty(
        '--split',
        `${Math.max(0, Math.min(1, fraction)) * 100}%`,
      )
    }

    function reset() {
      screen?.style.removeProperty('--split')
    }

    if (photo.complete) sample()
    else photo.addEventListener('load', sample)
    surface.addEventListener('pointermove', move)
    surface.addEventListener('pointerleave', reset)
    surface.addEventListener('pointercancel', reset)

    return () => {
      photo.removeEventListener('load', sample)
      surface.removeEventListener('pointermove', move)
      surface.removeEventListener('pointerleave', reset)
      surface.removeEventListener('pointercancel', reset)
    }
  }, [image])

  return (
    <canvas
      ref={canvas}
      width={900}
      height={1125}
      aria-hidden="true"
      className="portrait-canvas"
    />
  )
}
