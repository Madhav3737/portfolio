import type { CSSProperties } from 'react'

export function pushOrbFromPointer(root: HTMLElement, clientX: number, clientY: number, reactOn: boolean) {
  const px = clientX / window.innerWidth
  const py = clientY / window.innerHeight

  const push = (ox: number, oy: number, strength: number) => {
    const dx = ox - px
    const dy = oy - py
    const dist = Math.hypot(dx, dy)
    if (dist < 0.001) return { x: 0, y: 0 }
    const falloff = Math.min(1, Math.max(0, 1.35 - dist * 1.4))
    const scale = (strength * falloff) / dist
    return { x: dx * scale, y: dy * scale }
  }

  if (!reactOn) {
    root.style.setProperty('--orb-cobalt-shift-x', '0px')
    root.style.setProperty('--orb-cobalt-shift-y', '0px')
    root.style.setProperty('--orb-lime-shift-x', '0px')
    root.style.setProperty('--orb-lime-shift-y', '0px')
    return
  }

  const cobalt = push(0.86, 0.2, 110)
  const lime = push(0.12, 0.78, 95)
  root.style.setProperty('--orb-cobalt-shift-x', `${cobalt.x}px`)
  root.style.setProperty('--orb-cobalt-shift-y', `${cobalt.y}px`)
  root.style.setProperty('--orb-lime-shift-x', `${lime.x}px`)
  root.style.setProperty('--orb-lime-shift-y', `${lime.y}px`)
}

export const repulsionOrbStyle = {
  '--pointer-x': '50%',
  '--pointer-y': '40%',
  '--orb-cobalt-shift-x': '0px',
  '--orb-cobalt-shift-y': '0px',
  '--orb-lime-shift-x': '0px',
  '--orb-lime-shift-y': '0px',
} as CSSProperties