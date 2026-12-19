import { useState } from 'react'
import { engineeringStack, systemsDisclaimer } from '../../data/systems'

export function EngineeringStack() {
  const [layerId, setLayerId] = useState(engineeringStack[0]?.id ?? '')
  const layer = engineeringStack.find((item) => item.id === layerId) ?? engineeringStack[0]

  if (!layer) return null

  return (
    <div className="glass-panel border border-line/80 p-5 md:p-7">
      <h3 className="panel-eyebrow text-cobalt-soft">Engineering stack</h3>
      <p className="mt-2 text-sm leading-7 text-paper-dim">
        Illustrative layers — how delivery, networking, and inspection connect to the code I write.
      </p>
      <div className="mt-6 flex flex-col gap-2">
        {engineeringStack.map((item, index) => {
          const selected = item.id === layer.id
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setLayerId(item.id)}
              className="step-btn px-4 py-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.18em] text-mute uppercase">L{index + 1}</span>
                <span className="font-display text-xl text-paper">{item.title}</span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-cobalt-soft">{item.subtitle}</p>
            </button>
          )
        })}
      </div>
      <div key={layer.id}>
        <p className="mt-6 text-sm leading-7 text-paper-dim">{layer.detail}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {layer.concepts.map((concept) => (
            <li key={concept} className="border border-line/80 px-2 py-1 font-mono text-[10px] text-paper-dim">
              {concept}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-5 text-[11px] leading-6 text-mute">{systemsDisclaimer}</p>
    </div>
  )
}