import { useState } from 'react'
import { engineeringStack, systemsDisclaimer } from '../../data/systems'

export function EngineeringStack() {
  const [layerId, setLayerId] = useState(engineeringStack[0]?.id ?? '')
  const layer = engineeringStack.find((item) => item.id === layerId) ?? engineeringStack[0]

  if (!layer) return null

  return (
    <div className="glass-panel border border-cobalt/25 p-5 md:p-7">
      <p className="font-mono text-[11px] tracking-[0.22em] text-cobalt-soft uppercase">Engineering stack</p>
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
              className={`border px-4 py-3 text-left transition-all ${
                selected
                  ? 'border-lime bg-panel shadow-[0_0_22px_rgba(107,140,255,0.12)]'
                  : 'border-line bg-ink-soft/70 hover:border-cobalt/35'
              }`}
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
      <p className="mt-6 text-sm leading-7 text-paper-dim">{layer.detail}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {layer.concepts.map((concept) => (
          <li key={concept} className="border border-line/80 px-2 py-1 font-mono text-[10px] text-paper-dim">
            {concept}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[11px] leading-6 text-mute">{systemsDisclaimer}</p>
    </div>
  )
}