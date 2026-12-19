import { useState } from 'react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { nodemcuExperiment, physicalNotes } from '../../data/physical'
import { SectionHeading } from '../ui/SectionHeading'
import { FeedbackLoop } from './FeedbackLoop'

export function PhysicalWorld() {
  const reduced = usePrefersReducedMotion()
  const [activeId, setActiveId] = useState(physicalNotes[0]?.id ?? '')
  const active = physicalNotes.find((item) => item.id === activeId) ?? physicalNotes[0]

  if (!active) return null

  return (
    <section id="physical" className="section-glow border-t border-line/80 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="05"
          eyebrow="Beyond the screen"
          title="Engineering in the physical world."
          description="Software is only one layer. I also study how sensors, controllers, networks, and actuators let an intelligent system observe and change a real environment."
        />
        <FeedbackLoop />
        <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="flex flex-col border border-line">
            {physicalNotes.map((item) => {
              const selected = item.id === active.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(item.id)}
                  className={`border-b border-line px-4 py-4 text-left transition-colors last:border-b-0 ${
                    selected
                      ? 'border-l-2 border-l-lime bg-lime/12 text-paper'
                      : 'bg-ink-soft text-paper hover:border-l-lime/40 hover:bg-panel'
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
            className="glass-panel border border-lime/20 bg-ink-soft/80 p-6 md:p-8"
            initial={reduced ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <p className="font-mono text-[11px] tracking-[0.18em] text-lime uppercase">{active.code}</p>
            <h3 className="mt-3 font-display text-3xl text-paper">{active.title}</h3>
            <p className="mt-4 text-sm leading-7 text-paper-dim">{active.body}</p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-paper-dim">
              {active.points.map((point) => (
                <li key={point}>— {point}</li>
              ))}
            </ul>
          </motion.article>
        </div>
        <aside className="glass-panel mt-8 border border-line/80 p-6 md:p-8">
          <p className="font-mono text-[11px] tracking-[0.18em] text-cobalt-soft uppercase">{nodemcuExperiment.status}</p>
          <h3 className="mt-3 font-display text-3xl text-paper">{nodemcuExperiment.title}</h3>
          <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">{nodemcuExperiment.period}</p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-paper-dim">{nodemcuExperiment.summary}</p>
          <ul className="mt-5 grid gap-2 text-sm text-paper-dim md:grid-cols-2">
            {nodemcuExperiment.facts.map((fact) => (
              <li key={fact}>— {fact}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
