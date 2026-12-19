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
    if (next === mode) return
    setMode(next)
    const list = next === 'request' ? networkFlowStages : tcpIpLayers
    setActiveId(list[0]?.id ?? '')
  }

  return (
    <div className="glass-panel border border-line/80 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="panel-eyebrow">How traffic moves</h3>
        <LivePulse label="interactive trace" active />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Network trace mode">
        <button
          id="network-flow-tab-request"
          type="button"
          role="tab"
          aria-selected={mode === 'request'}
          aria-pressed={mode === 'request'}
          aria-controls="network-flow-panel"
          onClick={() => switchMode('request')}
          className="chip-live toggle-chip px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase"
        >
          Request path
        </button>
        <button
          id="network-flow-tab-stack"
          type="button"
          role="tab"
          aria-selected={mode === 'stack'}
          aria-pressed={mode === 'stack'}
          aria-controls="network-flow-panel"
          onClick={() => switchMode('stack')}
          className="chip-live toggle-chip px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase"
        >
          TCP/IP layers
        </button>
      </div>
      <div
        id="network-flow-panel"
        role="tabpanel"
        aria-labelledby={mode === 'request' ? 'network-flow-tab-request' : 'network-flow-tab-stack'}
        className="relative mt-6"
      >
        <div className="absolute top-5 right-2 left-2 hidden h-px bg-line md:block" aria-hidden="true" />
        <ol
          role="group"
          aria-label="Trace stages"
          className={`grid gap-2 ${stages.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-5'}`}
        >
          {stages.map((stage, index) => {
            const selected = stage.id === active?.id
            return (
              <li key={stage.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(stage.id)}
                  className="step-btn px-3 py-3"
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