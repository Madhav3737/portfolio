import { useState } from 'react'

const nodes = [
  { id: 'retrieve', label: 'Retrieve', detail: 'Ground answers in source notes before generation.' },
  { id: 'constrain', label: 'Constrain', detail: 'Keep safety rules beside the model, not after the demo.' },
  { id: 'build', label: 'Build', detail: 'Turn the idea into an API, a store, and an interface.' },
  { id: 'check', label: 'Check', detail: 'Ask whether the system is ready, not only whether it ran.' },
] as const

export function SystemDiagram() {
  const [active, setActive] = useState<(typeof nodes)[number]['id']>('retrieve')
  const current = nodes.find((node) => node.id === active) ?? nodes[0]

  return (
    <div className="relative border border-line bg-panel/80 p-5 md:p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-mono text-[11px] tracking-[0.22em] text-mute uppercase">Studio loop</p>
        <p className="font-mono text-[11px] text-lime">live sketch</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {nodes.map((node, index) => {
          const selected = node.id === active
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActive(node.id)}
              aria-pressed={selected}
              className={`min-h-24 border px-4 py-4 text-left transition-colors ${
                selected ? 'border-lime bg-lime text-ink' : 'border-line bg-ink-soft text-paper hover:border-paper-dim'
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">0{index + 1}</span>
              <span className="mt-3 block font-display text-2xl">{node.label}</span>
            </button>
          )
        })}
      </div>
      <p className="mt-5 min-h-12 text-sm leading-6 text-paper-dim">{current.detail}</p>
    </div>
  )
}
