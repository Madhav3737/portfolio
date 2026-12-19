import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { LivePulse } from '../ui/LivePulse'

const nodes = [
  {
    id: 'learn',
    label: 'Learn',
    detail: 'Start with the question, the notes, and the missing pieces.',
    readout: 'state learn · notes open · questions queued',
  },
  {
    id: 'apply',
    label: 'Apply',
    detail: 'Use what I just learned on a real problem, with the limits in view.',
    readout: 'state apply · idea mapped · limits on',
  },
  {
    id: 'build',
    label: 'Build',
    detail: 'Turn that into software I can run, inspect, and improve.',
    readout: 'state build · api ready · store online',
  },
  {
    id: 'check',
    label: 'Check',
    detail: 'Ask whether it is actually ready, not only whether it ran.',
    readout: 'state check · tests queued · launch gate',
  },
] as const

const cycleMs = 2600

export function SystemDiagram() {
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState<(typeof nodes)[number]['id']>('learn')
  const [paused, setPaused] = useState(false)
  const current = nodes.find((node) => node.id === active) ?? nodes[0]
  const activeIndex = nodes.findIndex((node) => node.id === active)

  useEffect(() => {
    if (reduced || paused) return
    const timer = window.setInterval(() => {
      setActive((value) => {
        const index = nodes.findIndex((node) => node.id === value)
        const next = nodes[(index + 1) % nodes.length]
        return next.id
      })
    }, cycleMs)
    return () => window.clearInterval(timer)
  }, [reduced, paused])

  return (
    <div className="glass-panel relative border border-line/80 p-5 md:p-6">
      <svg className="pointer-events-none absolute inset-3 hidden h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] md:block" aria-hidden="true">
        <line className="studio-loop-line" x1="25%" y1="28%" x2="75%" y2="28%" />
        <line className="studio-loop-line" x1="25%" y1="72%" x2="75%" y2="72%" />
        <line className="studio-loop-line" x1="25%" y1="28%" x2="25%" y2="72%" />
        <line className="studio-loop-line" x1="75%" y1="28%" x2="75%" y2="72%" />
        <circle
          className="studio-loop-pulse"
          r="4"
          cx={`${activeIndex % 2 === 0 ? 25 : 75}%`}
          cy={`${activeIndex < 2 ? 28 : 72}%`}
        />
      </svg>
      <div className="relative mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="panel-eyebrow">Studio loop</h3>
        <div className="flex flex-wrap items-center gap-3">
          {!reduced ? (
            <button
              type="button"
              className="chip-live px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-paper-dim uppercase hover:text-lime"
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? 'Resume auto-cycle' : 'Pause auto-cycle'}
            </button>
          ) : null}
          <LivePulse label={reduced || paused ? 'manual sketch' : 'live sketch'} active={!reduced && !paused} />
        </div>
      </div>
      <p className="chip-live relative mb-4 px-3 py-2 font-mono text-[10px] tracking-[0.12em] text-cobalt-soft uppercase" aria-hidden="true">
        {current.readout}
      </p>
      <div className="relative grid grid-cols-2 gap-3" role="group" aria-label="Learn, apply, build, and check">
        {nodes.map((node, index) => {
          const selected = node.id === active
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => {
                setActive(node.id)
                setPaused(true)
              }}
              aria-pressed={selected}
              className="step-btn min-h-24 px-4 py-4"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">0{index + 1}</span>
              <span className="mt-3 block font-display text-2xl">{node.label}</span>
            </button>
          )
        })}
      </div>
      <p className="relative mt-5 min-h-12 text-sm leading-6 text-paper-dim">{current.detail}</p>
    </div>
  )
}