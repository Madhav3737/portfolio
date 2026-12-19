import { useState } from 'react'
import { explorations } from '../../data/explorations'
import { SectionHeading } from '../ui/SectionHeading'

export function EngineeringLab() {
  const [activeId, setActiveId] = useState(explorations[0]?.id ?? '')
  const active = explorations.find((item) => item.id === activeId) ?? explorations[0]

  if (!active) return null

  return (
    <section id="lab" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="04"
          eyebrow="Engineering lab"
          title="Things I Couldn't Resist Exploring."
          description="These are experiments, studies, and prototypes. They are not publications."
        />
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="flex flex-col border border-line">
            {explorations.map((item) => {
              const selected = item.id === active.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={selected}
                  className={`border-b border-line px-4 py-4 text-left last:border-b-0 ${
                    selected ? 'bg-lime text-ink' : 'bg-ink-soft text-paper hover:bg-panel'
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">{item.code}</span>
                  <span className="mt-2 block font-display text-xl">{item.title}</span>
                </button>
              )
            })}
          </div>
          <article className="border border-line bg-panel p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.18em] text-lime uppercase">{active.code}</span>
              <span className="border border-line px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-paper-dim uppercase">
                {active.kind}
              </span>
            </div>
            <h3 className="mt-4 font-display text-3xl text-paper">{active.question}</h3>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">Why it is interesting</dt>
                <dd className="mt-2 text-sm leading-7 text-paper-dim">{active.why}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">What I investigated</dt>
                <dd className="mt-2 text-sm leading-7 text-paper-dim">{active.investigated}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">What I learned</dt>
                <dd className="mt-2 text-sm leading-7 text-paper-dim">{active.learned}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-2">
              {active.concepts.map((concept) => (
                <span key={concept} className="border border-line px-3 py-1 font-mono text-[11px] text-paper-dim">
                  {concept}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
