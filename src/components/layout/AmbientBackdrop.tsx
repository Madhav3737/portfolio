import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { pushOrbFromPointer, repulsionOrbStyle } from './ambientOrb'
import { RepulsionField } from './RepulsionField'

export function AmbientBackdrop() {
  const reduced = usePrefersReducedMotion()
  const motionOn = !reduced
  const rootRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef(0)

  useEffect(() => {
    if (!motionOn) return
    const root = rootRef.current
    if (!root) return

    const apply = (clientX: number, clientY: number) => {
      const x = (clientX / window.innerWidth) * 100
      const y = (clientY / window.innerHeight) * 100
      root.style.setProperty('--pointer-x', `${x}%`)
      root.style.setProperty('--pointer-y', `${y}%`)
      pushOrbFromPointer(root, clientX, clientY, true)
      root.dataset.react = 'on'
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => apply(event.clientX, event.clientY))
    }

    const onLeave = () => {
      root.dataset.react = 'off'
      pushOrbFromPointer(root, 0, 0, false)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [motionOn])

  return (
    <div
      ref={rootRef}
      className="ambient-scene pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      data-react="off"
      style={repulsionOrbStyle}
      aria-hidden="true"
    >
      {motionOn ? <RepulsionField /> : <div className="ambient-grid" />}
      <div className={`ambient-orb-wrap ambient-orb-wrap--cobalt ${motionOn ? 'ambient-orb-wrap--react' : ''}`}>
        <div className={`ambient-orb ambient-orb--cobalt ${motionOn ? '' : 'ambient-orb--float-a'}`} />
      </div>
      <div className={`ambient-orb-wrap ambient-orb-wrap--lime ${motionOn ? 'ambient-orb-wrap--react' : ''}`}>
        <div className={`ambient-orb ambient-orb--lime ${motionOn ? '' : 'ambient-orb--float-b'}`} />
      </div>
      {motionOn ? <div className="ambient-receptor" /> : null}
      <div className="ambient-vignette" />
      {motionOn ? null : <div className="ambient-scan" />}
    </div>
  )
}