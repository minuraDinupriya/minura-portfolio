import { useLayoutEffect, useRef } from 'react'

export function FluidCursor() {
  const ref = useRef<HTMLCanvasElement>(null)

  useLayoutEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let trail: ReturnType<typeof createTrail> | undefined

    function stop() {
      trail?.dispose()
      trail = undefined
    }

    function track(event: PointerEvent) {
      if (event.pointerType === 'touch' || !canvas) return
      trail ??= createTrail(canvas)
      trail?.point(event.clientX, event.clientY, event.type === 'pointerdown')
    }

    const controller = new AbortController()
    const options = { passive: true, signal: controller.signal }
    window.addEventListener('pointermove', track, options)
    window.addEventListener('pointerdown', track, options)
    window.addEventListener('resize', stop, options)
    window.addEventListener('blur', stop, options)
    document.documentElement.addEventListener('pointerleave', stop, options)
    document.addEventListener('visibilitychange', stop, options)
    return () => {
      controller.abort()
      stop()
    }
  }, [])

  return <canvas aria-hidden="true" className="fluid-cursor" ref={ref} />
}

// Advect the previous frame through a field of counter-rotating eddies.
// Two buffers keep the input intact while the next frame is being drawn.
function createTrail(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const scale = Math.min(0.4, 480 / Math.max(innerWidth, innerHeight))
  const width = (canvas.width = Math.max(1, Math.round(innerWidth * scale)))
  const height = (canvas.height = Math.max(1, Math.round(innerHeight * scale)))
  let previous = ctx.createImageData(width, height)
  let next = ctx.createImageData(width, height)
  let frame = 0
  let last = 0
  let lastInput = 0
  let fromX = 0
  let fromY = 0
  let x = 0
  let y = 0
  let burst = false
  let moved = false

  const render = (time: number) => {
    if (time - lastInput >= 1500) {
      previous.data.fill(0)
      ctx.clearRect(0, 0, width, height)
      frame = 0
      return
    }
    const dt = Math.min(2, Math.max(0.25, (time - last) / 16.67))
    last = time
    const dx = x - fromX
    const dy = y - fromY
    const speed = Math.hypot(dx, dy)
    const radius =
      scale * (burst ? 58 : 24 + Math.min(24, (speed / scale) * 0.26))
    const strength = burst
      ? 1
      : moved
        ? Math.min(1, 0.72 + speed / (scale * 12))
        : 0
    const decay = Math.exp(-dt * 0.039)
    const source = previous.data
    const dest = next.data
    // Interpolate blue, turquoise and amber as the pointer travels.
    const phase = time / 750
    const teal = Math.max(0, Math.sin(phase))
    const gold = Math.max(0, -Math.sin(phase))
    const red = 50 + 205 * gold
    const green = 120 + 118 * teal + 65 * gold
    const blue = 255 - 57 * teal - 175 * gold

    for (let row = 0; row < height; row++) {
      for (let col = 0; col < width; col++) {
        const i = (row * width + col) * 4
        const px = col - fromX
        const py = row - fromY
        const t = Math.min(
          1,
          Math.max(0, (px * dx + py * dy) / (speed * speed || 1)),
        )
        const u = (px - dx * t) / radius
        const v = (py - dy * t) / radius
        const d = u * u + v * v
        const ink = d < 5 ? strength * Math.exp(-d * 1.45) : 0
        // Skip empty regions, leaving room for the edges of a plume to expand.
        if (
          !ink &&
          !source[i + 3] &&
          !source[i - 5] &&
          !source[i + 11] &&
          !source[i - width * 8 + 3] &&
          !source[i + width * 8 + 3]
        ) {
          dest[i] = dest[i + 1] = dest[i + 2] = dest[i + 3] = 0
          continue
        }
        const a = col * 0.075 + time * 0.001 + 1.4 * Math.sin(row * 0.038)
        const b = row * 0.075 - time * 0.0007 + Math.sin(col * 0.045)
        const curlX = Math.sin(a) * Math.cos(b) + 0.45 * Math.sin(2.4 * b + a)
        const curlY = -Math.cos(a) * Math.sin(b) - 0.45 * Math.sin(2.4 * a + b)
        const spread = ink * (burst ? 6 : 2)
        const sx = Math.min(
          width - 1,
          Math.max(0, col - dt * curlX - u * spread),
        )
        const sy = Math.min(
          height - 1,
          Math.max(0, row - dt * curlY - v * spread + dt * 0.25),
        )
        const left = Math.floor(sx)
        const top = Math.floor(sy)
        const start = (top * width + left) * 4
        const right = left + 1 < width ? start + 4 : start
        const down = top + 1 < height ? width * 4 : 0
        const fx = sx - left
        const fy = sy - top
        // Bilinear sampling keeps the motion smooth between grid cells.
        for (let c = 0; c < 4; c++) {
          const upper = source[start + c]! * (1 - fx) + source[right + c]! * fx
          const lower =
            source[start + down + c]! * (1 - fx) +
            source[right + down + c]! * fx
          const old = (upper * (1 - fy) + lower * fy) * (c === 3 ? decay : 1)
          const color = c === 0 ? red : c === 1 ? green : c === 2 ? blue : 255
          dest[i + c] = Math.round(old * (1 - ink) + color * ink)
        }
      }
    }
    ctx.putImageData(next, 0, 0)
    const spare = previous
    previous = next
    next = spare
    fromX = x
    fromY = y
    moved = false
    burst = false
    frame = requestAnimationFrame(render)
  }

  return {
    point(clientX: number, clientY: number, click: boolean) {
      x = clientX * scale
      y = clientY * scale
      const now = performance.now()
      if (!frame || now - lastInput > 300) {
        fromX = x
        fromY = y
      }
      moved = true
      burst ||= click
      lastInput = now
      if (!frame) {
        last = now
        frame = requestAnimationFrame(render)
      }
    },
    dispose() {
      cancelAnimationFrame(frame)
      ctx.clearRect(0, 0, width, height)
    },
  }
}
