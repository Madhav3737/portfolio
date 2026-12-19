import { useEffect, useState } from 'react'
import { deliveryStages } from '../../data/systems'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function DeliveryPipeline() {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const stage = deliveryStages[index] ?? deliveryStages[0]

  useEffect(() => {
    if (reduced || paused) return
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % deliveryStages.length)
    }, 2200)
    return () => window.clearInterval(timer)
  }, [reduced, paused])

  if (!stage) return null

  return (
    <div className="glass-panel border border-line/80 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] tracking-[0.22em] text-mute uppercase">Software delivery path</p>
        {!reduced ? (
          <button
            type="button"
            className="font-mono text-[10px] tracking-[0.14em] text-paper-dim uppercase hover:text-lime"
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? 'Resume' : 'Pause'}
          </button>
        ) : null}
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
                className={`w-full border px-3 py-3 text-left ${
                  active ? 'border-lime bg-lime/12 text-paper' : 'border-line text-paper-dim'
                }`}
              >
                <span className="font-mono text-[10px] uppercase opacity-70">0{step + 1}</span>
                <span className="mt-1 block font-display text-lg">{item.label}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-sm leading-7 text-paper-dim">{stage.detail}</p>
      <p className="mt-3 text-[11px] leading-6 text-mute">
        Explored with Docker, Jenkins, and GitHub Actions in learning and project contexts — not claimed production
        pipeline ownership.
      </p>
    </div>
  )
}