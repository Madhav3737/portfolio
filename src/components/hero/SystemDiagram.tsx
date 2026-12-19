import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { LivePulse } from '../ui/LivePulse'

const nodes = [
  {
    id: 'retrieve',
    label: 'Retrieve',
    detail: 'Ground answers in source notes before generation.',
    readout: 'state retrieve · grounded 3/3 · latency 42ms',
  },
  {
    id: 'constrain',
    label: 'Constrain',
    detail: 'Keep safety rules beside the model, not after the demo.',
    readout: 'state constrain · policy loaded · rules on',
  },
  {
    id: 'build',
    label: 'Build',
    detail: 'Turn the idea into an API, a store, and an interface.',
    readout: 'state build · api ready · store online',
  },
  {
    id: 'check',
    label: 'Check',
    detail: 'Ask whether the system is ready, not only whether it ran.',
    readout: 'state check · evals queued · launch gate',
  },
] as const

const cycleMs = 2600

export function SystemDiagram() {
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState<(typeof nodes)[number]['id']>('retrieve')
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
      <div className="relative mb-5 flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] tracking-[0.22em] text-mute uppercase">Studio loop</p>
        <LivePulse label={reduced || paused ? 'manual sketch' : 'live sketch'} />
      </div>
      <p className="chip-live relative mb-4 px-3 py-2 font-mono text-[10px] tracking-[0.12em] text-cobalt-soft uppercase" aria-hidden="true">
        {current.readout}
      </p>
      <div className="relative grid grid-cols-2 gap-3" role="group" aria-label="Studio workflow steps">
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
              className={`min-h-24 border px-4 py-4 text-left transition-all duration-300 ${
                selected
                  ? 'border-lime bg-lime/15 text-paper shadow-[0_0_28px_rgba(214,255,74,0.35)]'
                  : 'border-line bg-ink-soft/80 text-paper hover:border-cobalt/50 hover:shadow-[0_0_20px_rgba(107,140,255,0.15)]'
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">0{index + 1}</span>
              <span className="mt-3 block font-display text-2xl">{node.label}</span>
            </button>
          )
        })}
      </div>
      <p className="relative mt-5 min-h-12 text-sm leading-6 text-paper-dim">{current.detail}</p>
      {!reduced ? (
        <button
          type="button"
          className="relative mt-4 font-mono text-[10px] tracking-[0.14em] text-mute uppercase hover:text-lime"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? 'Resume auto-cycle' : 'Pause auto-cycle'}
        </button>
      ) : null}
    </div>
  )
}