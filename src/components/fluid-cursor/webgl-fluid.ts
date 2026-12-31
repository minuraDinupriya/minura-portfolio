import {
  BLOOM_ITERATIONS,
  BLOOM_KNEE,
  BLOOM_RESOLUTION,
  BLOOM_THRESHOLD,
  DEFAULT_FLUID_CONFIG,
  FRAGMENT_HEADER,
  FRAGMENT_SHADERS,
  QUALITY_PRESETS,
  VERTEX_SHADER,
  type FluidCursorConfig,
  type QualityLevel,
  type ShaderName,
} from './shaders'

type RgbColor = readonly [number, number, number]

type TextureFormat = {
  readonly internal: number
  readonly format: number
}

type RenderTarget = {
  readonly texture: WebGLTexture
  readonly fbo: WebGLFramebuffer
  width: number
  height: number
  texelX: number
  texelY: number
  attach: (unit: number) => number
}

type DoubleTarget = {
  read: RenderTarget
  write: RenderTarget
  width: number
  height: number
  texelX: number
  texelY: number
  swap: () => void
}

type UniformMap = Record<string, WebGLUniformLocation | null>

type ProgramEntry = {
  readonly program: WebGLProgram
  readonly uniforms: UniformMap
}

type PointerState = {
  x: number
  y: number
  px: number
  py: number
  ready: boolean
  moved: boolean
  offset: number
}

export type FluidSimulation = {
  readonly pointerMove: (id: string, clientX: number, clientY: number) => void
  readonly pointerDown: (clientX: number, clientY: number) => void
  readonly pointerLeave: () => void
  readonly resize: () => void
  readonly dispose: () => void
}

const WHITE: RgbColor = [1, 1, 1]

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function parseColor(value: string): RgbColor {
  let hex = value.replace('#', '').trim()
  if (hex.length === 3) {
    hex = [...hex].map((char) => char + char).join('')
  }
  const number = Number.parseInt(hex.slice(0, 6), 16)
  if (Number.isNaN(number)) return WHITE
  return [
    ((number >> 16) & 255) / 255,
    ((number >> 8) & 255) / 255,
    (number & 255) / 255,
  ]
}

function hsvToRgb(h: number, s: number, v: number): RgbColor {
  const i = Math.floor(h * 6)
  const f = h * 6 - i
  const p = v * (1 - s)
  const q = v * (1 - f * s)
  const t = v * (1 - (1 - f) * s)
  const sector = ((i % 6) + 6) % 6
  if (sector === 0) return [v, t, p]
  if (sector === 1) return [q, v, p]
  if (sector === 2) return [p, v, t]
  if (sector === 3) return [p, q, v]
  if (sector === 4) return [t, p, v]
  return [v, p, q]
}

function detectQuality(): QualityLevel {
  return window.innerWidth < 768 ? 'medium' : 'high'
}

/**
 * Initializes the WebGL2 Navier-Stokes fluid simulation on the provided canvas.
 * Returns `null` when WebGL2 or half-float framebuffers are unavailable.
 */
export function createFluidSimulation(
  canvas: HTMLCanvasElement,
  config: FluidCursorConfig = DEFAULT_FLUID_CONFIG,
): FluidSimulation | null {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
  })
  if (!gl) return null

  gl.getExtension('EXT_color_buffer_float')
  gl.getExtension('EXT_color_buffer_half_float')

  const isRenderable = (internal: number, format: number): boolean => {
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      internal,
      4,
      4,
      0,
      format,
      gl.HALF_FLOAT,
      null,
    )
    const fbo = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      texture,
      0,
    )
    const complete =
      gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.deleteFramebuffer(fbo)
    gl.deleteTexture(texture)
    return complete
  }

  const rgba: TextureFormat = { internal: gl.RGBA16F, format: gl.RGBA }
  if (!isRenderable(rgba.internal, rgba.format)) return null
  const rg: TextureFormat = isRenderable(gl.RG16F, gl.RG)
    ? { internal: gl.RG16F, format: gl.RG }
    : rgba
  const r: TextureFormat = isRenderable(gl.R16F, gl.RED)
    ? { internal: gl.R16F, format: gl.RED }
    : rg

  const compileShader = (type: number, source: string): WebGLShader | null => {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return shader
  }

  const vertexShader = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER)
  if (!vertexShader) return null

  const programs = {} as Record<ShaderName, ProgramEntry>
  let broken = false

  for (const [name, body] of Object.entries(FRAGMENT_SHADERS) as [
    ShaderName,
    string,
  ][]) {
    const fragmentShader = compileShader(
      gl.FRAGMENT_SHADER,
      FRAGMENT_HEADER + body,
    )
    const program = gl.createProgram()
    if (!fragmentShader || !program) {
      if (fragmentShader) gl.deleteShader(fragmentShader)
      if (program) gl.deleteProgram(program)
      broken = true
      continue
    }
    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragmentShader)
    gl.bindAttribLocation(program, 0, 'aPosition')
    gl.linkProgram(program)
    gl.deleteShader(fragmentShader)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      broken = true
    }
    const uniforms: UniformMap = {}
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(program, i)
      if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name)
    }
    programs[name] = { program, uniforms }
  }
  gl.deleteShader(vertexShader)

  const buffer = gl.createBuffer()
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  )
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const targets = new Set<RenderTarget>()
  let disposed = false
  let raf = 0

  const release = () => {
    if (gl.isContextLost()) return
    targets.forEach((target) => {
      gl.deleteFramebuffer(target.fbo)
      gl.deleteTexture(target.texture)
    })
    targets.clear()
    Object.values(programs).forEach((entry) => gl.deleteProgram(entry.program))
    gl.deleteBuffer(buffer)
    gl.deleteVertexArray(vao)
  }

  if (broken) {
    release()
    return null
  }

  const palette: readonly RgbColor[] = config.colors.length
    ? config.colors.map(parseColor)
    : [WHITE]

  const bindProgram = (name: ShaderName): UniformMap => {
    const entry = programs[name]
    gl.useProgram(entry.program)
    return entry.uniforms
  }

  const uniform = (
    map: UniformMap,
    name: string,
  ): WebGLUniformLocation | null => map[name] ?? null

  const blit = (target: RenderTarget | null) => {
    if (target) {
      gl.viewport(0, 0, target.width, target.height)
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo)
    } else {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  const createTarget = (
    width: number,
    height: number,
    format: TextureFormat,
    filter: number,
  ): RenderTarget => {
    gl.activeTexture(gl.TEXTURE0)
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      format.internal,
      width,
      height,
      0,
      format.format,
      gl.HALF_FLOAT,
      null,
    )
    const fbo = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      texture,
      0,
    )
    gl.viewport(0, 0, width, height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    const target: RenderTarget = {
      texture,
      fbo,
      width,
      height,
      texelX: 1 / width,
      texelY: 1 / height,
      attach(unit: number) {
        gl.activeTexture(gl.TEXTURE0 + unit)
        gl.bindTexture(gl.TEXTURE_2D, texture)
        return unit
      },
    }
    targets.add(target)
    return target
  }

  const destroyTarget = (target: RenderTarget | null) => {
    if (!target) return
    gl.deleteFramebuffer(target.fbo)
    gl.deleteTexture(target.texture)
    targets.delete(target)
  }

  const reshape = (
    target: RenderTarget,
    width: number,
    height: number,
    format: TextureFormat,
  ) => {
    gl.bindTexture(gl.TEXTURE_2D, target.texture)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      format.internal,
      width,
      height,
      0,
      format.format,
      gl.HALF_FLOAT,
      null,
    )
    target.width = width
    target.height = height
    target.texelX = 1 / width
    target.texelY = 1 / height
  }

  const createDouble = (
    width: number,
    height: number,
    format: TextureFormat,
    filter: number,
  ): DoubleTarget => ({
    read: createTarget(width, height, format, filter),
    write: createTarget(width, height, format, filter),
    width,
    height,
    texelX: 1 / width,
    texelY: 1 / height,
    swap() {
      const current = this.read
      this.read = this.write
      this.write = current
    },
  })

  const resizeDouble = (
    pair: DoubleTarget,
    width: number,
    height: number,
    format: TextureFormat,
    filter: number,
    keep: boolean,
  ) => {
    if (keep) {
      const next = createTarget(width, height, format, filter)
      const u = bindProgram('copy')
      gl.uniform1i(uniform(u, 'uTexture'), pair.read.attach(0))
      blit(next)
      destroyTarget(pair.read)
      pair.read = next
    } else {
      reshape(pair.read, width, height, format)
    }
    reshape(pair.write, width, height, format)
    pair.width = width
    pair.height = height
    pair.texelX = 1 / width
    pair.texelY = 1 / height
  }

  const getResolution = (base: number) => {
    const width = gl.drawingBufferWidth
    const height = gl.drawingBufferHeight
    const aspect =
      Math.max(width, height) / Math.max(1, Math.min(width, height))
    const short = Math.round(base)
    const long = Math.round(base * aspect)
    return width > height
      ? { width: long, height: short }
      : { width: short, height: long }
  }

  const fitCanvas = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.max(1, Math.floor(canvas.clientWidth * ratio))
    const height = Math.max(1, Math.floor(canvas.clientHeight * ratio))
    if (canvas.width === width && canvas.height === height) return
    canvas.width = width
    canvas.height = height
  }

  const getSizes = () => {
    const preset = QUALITY_PRESETS[detectQuality()]
    const shortSide = Math.min(gl.drawingBufferWidth, gl.drawingBufferHeight)
    return {
      sim: getResolution(preset.sim),
      ink: getResolution(Math.max(preset.sim, Math.min(preset.dye, shortSide))),
    }
  }

  fitCanvas()
  const initial = getSizes()
  const dye = createDouble(
    initial.ink.width,
    initial.ink.height,
    rgba,
    gl.LINEAR,
  )
  const velocity = createDouble(
    initial.sim.width,
    initial.sim.height,
    rg,
    gl.LINEAR,
  )
  const pressure = createDouble(
    initial.sim.width,
    initial.sim.height,
    r,
    gl.NEAREST,
  )
  const divergence = createTarget(
    initial.sim.width,
    initial.sim.height,
    r,
    gl.NEAREST,
  )
  const curl = createTarget(
    initial.sim.width,
    initial.sim.height,
    r,
    gl.NEAREST,
  )

  let bloom: RenderTarget | null = null
  let bloomChain: RenderTarget[] = []

  const dropBloom = () => {
    destroyTarget(bloom)
    bloomChain.forEach(destroyTarget)
    bloom = null
    bloomChain = []
  }

  const ensureBloom = (): RenderTarget => {
    if (bloom) return bloom
    const size = getResolution(BLOOM_RESOLUTION)
    const created = createTarget(size.width, size.height, rgba, gl.LINEAR)
    for (let i = 0; i < BLOOM_ITERATIONS; i++) {
      const width = size.width >> (i + 1)
      const height = size.height >> (i + 1)
      if (width < 2 || height < 2) break
      bloomChain.push(createTarget(width, height, rgba, gl.LINEAR))
    }
    bloom = created
    return created
  }

  const resizeTargets = () => {
    fitCanvas()
    const next = getSizes()
    if (dye.width !== next.ink.width || dye.height !== next.ink.height) {
      resizeDouble(dye, next.ink.width, next.ink.height, rgba, gl.LINEAR, true)
    }
    if (
      velocity.width !== next.sim.width ||
      velocity.height !== next.sim.height
    ) {
      resizeDouble(
        velocity,
        next.sim.width,
        next.sim.height,
        rg,
        gl.LINEAR,
        true,
      )
      resizeDouble(
        pressure,
        next.sim.width,
        next.sim.height,
        r,
        gl.NEAREST,
        false,
      )
      reshape(divergence, next.sim.width, next.sim.height, r)
      reshape(curl, next.sim.width, next.sim.height, r)
    }
    const glowSize = getResolution(BLOOM_RESOLUTION)
    if (
      bloom &&
      (bloom.width !== glowSize.width || bloom.height !== glowSize.height)
    ) {
      dropBloom()
    }
  }

  const radiusFor = (scale: number): number => {
    const aspect = canvas.width / canvas.height
    return ((0.2 * config.size * scale) / 100) * (aspect > 1 ? aspect : 1)
  }

  const splat = (
    ax: number,
    ay: number,
    bx: number,
    by: number,
    vx: number,
    vy: number,
    color: RgbColor,
    radius: number,
  ) => {
    const u = bindProgram('splat')
    gl.uniform1i(uniform(u, 'uTarget'), velocity.read.attach(0))
    gl.uniform1f(uniform(u, 'aspectRatio'), canvas.width / canvas.height)
    gl.uniform2f(uniform(u, 'pointA'), ax, ay)
    gl.uniform2f(uniform(u, 'pointB'), bx, by)
    gl.uniform3f(uniform(u, 'color'), vx, vy, 0)
    gl.uniform1f(uniform(u, 'radius'), radius)
    blit(velocity.write)
    velocity.swap()

    gl.uniform1i(uniform(u, 'uTarget'), dye.read.attach(0))
    gl.uniform3f(uniform(u, 'color'), color[0], color[1], color[2])
    blit(dye.write)
    dye.swap()
  }

  const colorAt = (offset: number, now: number): RgbColor => {
    const phase =
      (((offset + (now / 1000) * config.colorSpeed * 0.6) % 1) + 1) % 1
    if (config.rainbow) return hsvToRgb(phase, 1, 1)
    if (palette.length === 1) return palette[0] ?? WHITE
    const position = phase * palette.length
    const from = palette[Math.floor(position) % palette.length] ?? WHITE
    const to = palette[(Math.floor(position) + 1) % palette.length] ?? WHITE
    const t = position - Math.floor(position)
    const blend = t * t * (3 - 2 * t)
    return [
      from[0] + (to[0] - from[0]) * blend,
      from[1] + (to[1] - from[1]) * blend,
      from[2] + (to[2] - from[2]) * blend,
    ]
  }

  const inkFor = (color: RgbColor, amount: number): RgbColor => [
    (config.light ? 1 - color[0] : color[0]) * amount,
    (config.light ? 1 - color[1] : color[1]) * amount,
    (config.light ? 1 - color[2] : color[2]) * amount,
  ]

  const flush = (pointer: PointerState, dt: number, now: number) => {
    const aspect = canvas.width / canvas.height
    const length = Math.hypot(
      (pointer.x - pointer.px) * aspect,
      pointer.y - pointer.py,
    )
    if (length > 0.35) {
      pointer.px = pointer.x
      pointer.py = pointer.y
      return
    }
    let dx = pointer.x - pointer.px
    let dy = pointer.y - pointer.py
    if (aspect < 1) dx *= aspect
    else dy /= aspect
    const radius = radiusFor(1)
    const spread = 1 + length / (1.77 * Math.sqrt(radius))
    const push = (6000 * config.force) / Math.sqrt(spread)
    const amount =
      (0.15 * config.intensity * Math.min(dt * 60, 1)) / Math.sqrt(spread)
    const color = inkFor(colorAt(pointer.offset, now), amount)
    splat(
      pointer.px,
      pointer.py,
      pointer.x,
      pointer.y,
      dx * push,
      dy * push,
      color,
      radius,
    )
    pointer.px = pointer.x
    pointer.py = pointer.y
  }

  const burst = (x: number, y: number, now: number) => {
    const seed = Math.random() * Math.PI * 2
    const aspect = canvas.width / canvas.height

    let u = bindProgram('burst')
    gl.uniform1i(uniform(u, 'uTarget'), velocity.read.attach(0))
    gl.uniform1f(uniform(u, 'aspectRatio'), aspect)
    gl.uniform2f(uniform(u, 'point'), x, y)
    gl.uniform1f(uniform(u, 'radius'), radiusFor(3))
    gl.uniform1f(uniform(u, 'strength'), 1100 * config.force)
    gl.uniform1f(uniform(u, 'seed'), seed)
    blit(velocity.write)
    velocity.swap()

    const offset = Math.random()
    const amount = 1.6 * config.intensity
    const first = inkFor(colorAt(offset, now), amount)
    const second = inkFor(colorAt(offset + 0.3, now), amount)
    u = bindProgram('crown')
    gl.uniform1i(uniform(u, 'uTarget'), dye.read.attach(0))
    gl.uniform1f(uniform(u, 'aspectRatio'), aspect)
    gl.uniform2f(uniform(u, 'point'), x, y)
    gl.uniform1f(uniform(u, 'radius'), radiusFor(1.6))
    gl.uniform3f(uniform(u, 'colorA'), first[0], first[1], first[2])
    gl.uniform3f(uniform(u, 'colorB'), second[0], second[1], second[2])
    gl.uniform1f(uniform(u, 'seed'), seed)
    blit(dye.write)
    dye.swap()
  }

  const step = (dt: number) => {
    const iterations = QUALITY_PRESETS[detectQuality()].iterations
    gl.disable(gl.BLEND)

    let u = bindProgram('curl')
    gl.uniform2f(uniform(u, 'texelSize'), velocity.texelX, velocity.texelY)
    gl.uniform1i(uniform(u, 'uVelocity'), velocity.read.attach(0))
    blit(curl)

    u = bindProgram('vorticity')
    gl.uniform2f(uniform(u, 'texelSize'), velocity.texelX, velocity.texelY)
    gl.uniform1i(uniform(u, 'uVelocity'), velocity.read.attach(0))
    gl.uniform1i(uniform(u, 'uCurl'), curl.attach(1))
    gl.uniform1f(uniform(u, 'curl'), config.swirl)
    gl.uniform1f(uniform(u, 'dt'), dt)
    blit(velocity.write)
    velocity.swap()

    u = bindProgram('divergence')
    gl.uniform2f(uniform(u, 'texelSize'), velocity.texelX, velocity.texelY)
    gl.uniform1i(uniform(u, 'uVelocity'), velocity.read.attach(0))
    blit(divergence)

    u = bindProgram('clear')
    gl.uniform1i(uniform(u, 'uTexture'), pressure.read.attach(0))
    gl.uniform1f(uniform(u, 'value'), 0.1)
    blit(pressure.write)
    pressure.swap()

    u = bindProgram('pressure')
    gl.uniform2f(uniform(u, 'texelSize'), velocity.texelX, velocity.texelY)
    gl.uniform1i(uniform(u, 'uDivergence'), divergence.attach(0))
    for (let i = 0; i < iterations; i++) {
      gl.uniform1i(uniform(u, 'uPressure'), pressure.read.attach(1))
      blit(pressure.write)
      pressure.swap()
    }

    u = bindProgram('gradient')
    gl.uniform2f(uniform(u, 'texelSize'), velocity.texelX, velocity.texelY)
    gl.uniform1i(uniform(u, 'uPressure'), pressure.read.attach(0))
    gl.uniform1i(uniform(u, 'uVelocity'), velocity.read.attach(1))
    blit(velocity.write)
    velocity.swap()

    u = bindProgram('advection')
    gl.uniform2f(uniform(u, 'texelSize'), velocity.texelX, velocity.texelY)
    gl.uniform1i(uniform(u, 'uVelocity'), velocity.read.attach(0))
    gl.uniform1i(uniform(u, 'uSource'), velocity.read.attach(0))
    gl.uniform1f(uniform(u, 'dt'), dt)
    gl.uniform1f(uniform(u, 'dissipation'), 2 / config.momentum)
    blit(velocity.write)
    velocity.swap()

    gl.uniform1i(uniform(u, 'uVelocity'), velocity.read.attach(0))
    gl.uniform1i(uniform(u, 'uSource'), dye.read.attach(1))
    gl.uniform1f(uniform(u, 'dissipation'), 3.5 / config.trail)
    blit(dye.write)
    dye.swap()
  }

  const applyBloom = (amount: number) => {
    const base = ensureBloom()
    if (!bloomChain.length) return
    gl.disable(gl.BLEND)

    let u = bindProgram('prefilter')
    const knee = BLOOM_THRESHOLD * BLOOM_KNEE + 0.0001
    gl.uniform3f(
      uniform(u, 'curve'),
      BLOOM_THRESHOLD - knee,
      knee * 2,
      0.25 / knee,
    )
    gl.uniform1f(uniform(u, 'threshold'), BLOOM_THRESHOLD)
    gl.uniform1i(uniform(u, 'uTexture'), dye.read.attach(0))
    blit(base)

    u = bindProgram('blur')
    gl.uniform1f(uniform(u, 'intensity'), 1)
    let lastTarget = base
    for (const target of bloomChain) {
      gl.uniform2f(
        uniform(u, 'texelSize'),
        lastTarget.texelX,
        lastTarget.texelY,
      )
      gl.uniform1i(uniform(u, 'uTexture'), lastTarget.attach(0))
      blit(target)
      lastTarget = target
    }

    gl.blendFunc(gl.ONE, gl.ONE)
    gl.enable(gl.BLEND)
    for (let i = bloomChain.length - 2; i >= 0; i--) {
      const target = bloomChain[i]
      if (!target) continue
      gl.uniform2f(
        uniform(u, 'texelSize'),
        lastTarget.texelX,
        lastTarget.texelY,
      )
      gl.uniform1i(uniform(u, 'uTexture'), lastTarget.attach(0))
      blit(target)
      lastTarget = target
    }

    gl.disable(gl.BLEND)
    gl.uniform1f(uniform(u, 'intensity'), amount)
    gl.uniform2f(uniform(u, 'texelSize'), lastTarget.texelX, lastTarget.texelY)
    gl.uniform1i(uniform(u, 'uTexture'), lastTarget.attach(0))
    blit(base)
  }

  const render = () => {
    if (config.glow > 0) applyBloom(2 * config.glow)
    gl.disable(gl.BLEND)
    const u = bindProgram('display')
    gl.uniform2f(
      uniform(u, 'texelSize'),
      1 / gl.drawingBufferWidth,
      1 / gl.drawingBufferHeight,
    )
    gl.uniform1i(uniform(u, 'uTexture'), dye.read.attach(0))
    gl.uniform1i(uniform(u, 'uBloom'), (bloom ?? dye.read).attach(1))
    gl.uniform1f(uniform(u, 'shading'), config.shading)
    gl.uniform1f(uniform(u, 'bloom'), config.glow > 0 ? 1 : 0)
    gl.uniform1f(uniform(u, 'light'), config.light ? 1 : 0)
    blit(null)
  }

  const clearScreen = () => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
  }

  const pointers = new Map<string, PointerState>()
  const bursts: { x: number; y: number }[] = []
  const prefersReducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const introPointer: PointerState = {
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    ready: false,
    moved: false,
    offset: Math.random(),
  }
  let introStart =
    config.intro && !prefersReducedMotion ? performance.now() + 150 : -1
  let last = 0
  let lastActivity = performance.now()

  const advanceIntro = (now: number) => {
    if (introStart < 0) return
    const progress = (now - introStart) / 1100
    if (progress < 0) return
    const t = Math.min(progress, 1)
    const eased = t * t * (3 - 2 * t)
    const x = 0.2 + 0.6 * eased
    const y = 0.5 + 0.12 * Math.sin(eased * Math.PI * 2)
    if (!introPointer.ready) {
      introPointer.x = introPointer.px = x
      introPointer.y = introPointer.py = y
      introPointer.ready = true
    } else {
      introPointer.x = x
      introPointer.y = y
      introPointer.moved = true
    }
    if (t >= 1) introStart = -1
    lastActivity = now
  }

  const frame = (now: number) => {
    raf = 0
    if (disposed || gl.isContextLost()) return
    const dt = clamp((now - last) / 1000, 0, 1 / 60)
    last = now
    resizeTargets()
    advanceIntro(now)
    if (introPointer.moved) {
      introPointer.moved = false
      flush(introPointer, dt, now)
    }
    pointers.forEach((pointer) => {
      if (!pointer.moved) return
      pointer.moved = false
      flush(pointer, dt, now)
    })
    bursts.splice(0).forEach((point) => burst(point.x, point.y, now))
    step(dt)
    render()
    const quietMs = (2.2 * config.trail + 0.4) * 1000
    if (introStart >= 0 || now - lastActivity < quietMs) {
      raf = requestAnimationFrame(frame)
    } else {
      clearScreen()
    }
  }

  const wake = () => {
    lastActivity = performance.now()
    if (raf || disposed || gl.isContextLost()) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }

  const locate = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return null
    return {
      x: clamp((clientX - rect.left) / rect.width, 0, 1),
      y: clamp(1 - (clientY - rect.top) / rect.height, 0, 1),
    }
  }

  resizeTargets()
  if (introStart >= 0) wake()

  return {
    pointerMove(id: string, clientX: number, clientY: number) {
      const point = locate(clientX, clientY)
      if (!point) return
      let pointer = pointers.get(id)
      if (!pointer) {
        pointer = {
          x: 0,
          y: 0,
          px: 0,
          py: 0,
          ready: false,
          moved: false,
          offset: Math.random(),
        }
        pointers.set(id, pointer)
      }
      if (!pointer.ready) {
        pointer.x = pointer.px = point.x
        pointer.y = pointer.py = point.y
        pointer.ready = true
        return
      }
      pointer.x = point.x
      pointer.y = point.y
      pointer.moved = true
      wake()
    },
    pointerDown(clientX: number, clientY: number) {
      if (!config.clickSplash) return
      const point = locate(clientX, clientY)
      if (!point) return
      bursts.push(point)
      wake()
    },
    pointerLeave() {
      pointers.forEach((pointer) => {
        pointer.ready = false
      })
    },
    resize() {
      resizeTargets()
      wake()
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(raf)
      raf = 0
      release()
    },
  }
}
