import { useState } from 'react'
import { motion } from 'motion/react'
import { explorations } from '../../data/explorations'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { SectionHeading } from '../ui/SectionHeading'

export function EngineeringLab() {
  const reduced = usePrefersReducedMotion()
  const [activeId, setActiveId] = useState(explorations[0]?.id ?? '')
  const active = explorations.find((item) => item.id === activeId) ?? explorations[0]

  if (!active) return null

  return (
    <section id="lab" className="section-glow border-t border-line/80 py-20 md:py-28">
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
                  className={`border-b border-line px-4 py-4 text-left transition-colors last:border-b-0 ${
                    selected
                      ? 'border-l-2 border-l-cobalt bg-cobalt/10 text-paper'
                      : 'bg-ink-soft text-paper hover:border-l-cobalt/40 hover:bg-panel'
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">{item.code}</span>
                  <span className="mt-2 block font-display text-xl">{item.title}</span>
                </button>
              )
            })}
          </div>
          <motion.article
            key={active.id}
            className="glass-panel border border-cobalt/25 p-6 md:p-8"
            initial={reduced ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.18em] text-cobalt-soft uppercase">{active.code}</span>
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
          </motion.article>
        </div>
      </div>
    </section>
  )
}
