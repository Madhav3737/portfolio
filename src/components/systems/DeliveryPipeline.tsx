import { useEffect, useRef, useState } from 'react'
import { deliveryStages } from '../../data/systems'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { LivePulse } from '../ui/LivePulse'

export function DeliveryPipeline() {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const rootRef = useRef<HTMLDivElement>(null)
  const stage = deliveryStages[index] ?? deliveryStages[0]

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), {
      threshold: 0.15,
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduced || paused || !inView) return
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % deliveryStages.length)
    }, 2200)
    return () => window.clearInterval(timer)
  }, [reduced, paused, inView])

  if (!stage) return null

  const flowActive = !reduced && !paused && inView

  return (
    <div ref={rootRef} className="glass-panel border border-line/80 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="panel-eyebrow">Software delivery path</h3>
        <div className="flex flex-wrap items-center gap-3">
          {!reduced ? (
            <button
              type="button"
              aria-pressed={paused}
              className="chip-live px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-paper-dim uppercase hover:text-lime"
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
          ) : null}
          <LivePulse label={flowActive ? 'stage cycle' : 'manual trace'} active={flowActive} />
        </div>
      </div>
      <ol className="mt-5 grid gap-2 md:grid-cols-5">
        {deliveryStages.map((item, step) => {
          const active = step === index
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setIndex(step)
                  setPaused(true)
                }}
                className="step-btn px-3 py-3"
              >
                <span className="font-mono text-[10px] uppercase opacity-70">0{step + 1}</span>
                <span className="mt-1 block font-display text-lg">{item.label}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 min-h-16 text-sm leading-7 text-paper-dim" aria-live="polite">
        {stage.detail}
      </p>
      <p className="mt-3 text-[11px] leading-6 text-mute">
        Explored with Docker, Jenkins, and GitHub Actions in learning and project contexts — not claimed production
        pipeline ownership.
      </p>
    </div>
  )
}