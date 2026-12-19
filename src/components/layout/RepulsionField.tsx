import { useEffect, useRef } from 'react'

const GRID_SPACING = 56
const GRID_STEP = 12
const FIELD_RADIUS = 340
const FIELD_STRENGTH = 96
const MAX_WAVES = 2
const WAVE_INTERVAL_MS = 900
const WAVE_MOVE_PX = 130

type Wave = { x: number; y: number; born: number }

function displace(x: number, y: number, mx: number, my: number, strength: number) {
  const dx = x - mx
  const dy = y - my
  const dist = Math.hypot(dx, dy)
  if (dist > FIELD_RADIUS) return [x, y] as const
  const t = 1 - dist / FIELD_RADIUS
  const push = t * t * strength
  const ux = dx / (dist || 1)
  const uy = dy / (dist || 1)
  return [x + ux * push, y + uy * push] as const
}

export function RepulsionField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef({ tx: -9999, ty: -9999, x: -9999, y: -9999, active: false })
  const wavesRef = useRef<Wave[]>([])
  const lastWaveRef = useRef({ t: 0, x: 0, y: 0 })
  const rafRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawGrid = (mx: number, my: number, strength: number) => {
      ctx.strokeStyle = 'rgba(107, 140, 255, 0.12)'
      ctx.lineWidth = 1

      const cols = Math.ceil(width / GRID_SPACING) + 2
      const rows = Math.ceil(height / GRID_SPACING) + 2

      for (let col = -1; col <= cols; col++) {
        const baseX = col * GRID_SPACING
        ctx.beginPath()
        let start = true
        for (let y = -GRID_SPACING; y <= height + GRID_SPACING; y += GRID_STEP) {
          const [px, py] = displace(baseX, y, mx, my, strength)
          if (start) {
            ctx.moveTo(px, py)
            start = false
          } else {
            ctx.lineTo(px, py)
          }
        }
        ctx.stroke()
      }

      for (let row = -1; row <= rows; row++) {
        const baseY = row * GRID_SPACING
        ctx.beginPath()
        let start = true
        for (let x = -GRID_SPACING; x <= width + GRID_SPACING; x += GRID_STEP) {
          const [px, py] = displace(x, baseY, mx, my, strength)
          if (start) {
            ctx.moveTo(px, py)
            start = false
          } else {
            ctx.lineTo(px, py)
          }
        }
        ctx.stroke()
      }
    }

    const drawWaves = (now: number) => {
      const next: Wave[] = []
      for (const wave of wavesRef.current) {
        const age = (now - wave.born) / 1000
        if (age > 1.25) continue
        const radius = 50 + age * 360
        const alpha = Math.max(0, 0.32 - age * 0.3)
        ctx.strokeStyle = `rgba(214, 255, 74, ${alpha})`
        ctx.lineWidth = 1.25
        ctx.beginPath()
        ctx.arc(wave.x, wave.y, radius, 0, Math.PI * 2)
        ctx.stroke()
        next.push(wave)
      }
      wavesRef.current = next
    }

    const frame = (now: number) => {
      const pointer = pointerRef.current
      pointer.x += (pointer.tx - pointer.x) * 0.22
      pointer.y += (pointer.ty - pointer.y) * 0.22
      const strength = pointer.active ? FIELD_STRENGTH : 0

      ctx.clearRect(0, 0, width, height)
      drawGrid(pointer.x, pointer.y, strength)
      drawWaves(now)

      rafRef.current = requestAnimationFrame(frame)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const pointer = pointerRef.current
      pointer.tx = event.clientX
      pointer.ty = event.clientY
      pointer.active = true

      const now = Date.now()
      const moved = Math.hypot(event.clientX - lastWaveRef.current.x, event.clientY - lastWaveRef.current.y)
      const due = now - lastWaveRef.current.t > WAVE_INTERVAL_MS && moved > WAVE_MOVE_PX
      if (due && wavesRef.current.length < MAX_WAVES) {
        wavesRef.current.push({ x: event.clientX, y: event.clientY, born: performance.now() })
        lastWaveRef.current = { t: now, x: event.clientX, y: event.clientY }
      }
    }

    const onLeave = () => {
      pointerRef.current.active = false
    }

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(rafRef.current)
      else rafRef.current = requestAnimationFrame(frame)
    }

    resize()
    rafRef.current = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="ambient-repulsion-canvas" aria-hidden="true" />
}