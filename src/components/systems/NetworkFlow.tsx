import { useState } from 'react'
import { networkFlowStages, tcpIpLayers } from '../../data/systems'
import { LivePulse } from '../ui/LivePulse'

type Mode = 'request' | 'stack'

export function NetworkFlow() {
  const [mode, setMode] = useState<Mode>('request')
  const stages = mode === 'request' ? networkFlowStages : tcpIpLayers
  const [activeId, setActiveId] = useState(stages[0]?.id ?? '')
  const active = stages.find((stage) => stage.id === activeId) ?? stages[0]

  const switchMode = (next: Mode) => {
    setMode(next)
    const list = next === 'request' ? networkFlowStages : tcpIpLayers
    setActiveId(list[0]?.id ?? '')
  }

  return (
    <div className="glass-panel border border-line/80 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] tracking-[0.22em] text-mute uppercase">How traffic moves</p>
        <LivePulse label="interactive trace" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={mode === 'request'}
          onClick={() => switchMode('request')}
          className={`chip-live px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase ${
            mode === 'request' ? 'border-lime text-lime' : 'text-paper-dim'
          }`}
        >
          Request path
        </button>
        <button
          type="button"
          aria-pressed={mode === 'stack'}
          onClick={() => switchMode('stack')}
          className={`chip-live px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase ${
            mode === 'stack' ? 'border-lime text-lime' : 'text-paper-dim'
          }`}
        >
          TCP/IP layers
        </button>
      </div>
      <div className="relative mt-6">
        <div className="absolute top-5 right-2 left-2 hidden h-px bg-line md:block" aria-hidden="true" />
        <ol className={`grid gap-2 ${stages.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-5'}`}>
          {stages.map((stage, index) => {
            const selected = stage.id === active?.id
            return (
              <li key={stage.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(stage.id)}
                  className={`relative z-10 w-full border px-3 py-3 text-left transition-colors ${
                    selected
                      ? 'border-lime bg-lime/12 text-paper shadow-[0_0_20px_rgba(214,255,74,0.15)]'
                      : 'border-line bg-ink-soft/80 text-paper-dim hover:border-cobalt/40'
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">0{index + 1}</span>
                  <span className="mt-1 block font-display text-lg">{stage.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      {active ? <p className="mt-5 min-h-16 text-sm leading-7 text-paper-dim">{active.detail}</p> : null}
    </div>
  )
}