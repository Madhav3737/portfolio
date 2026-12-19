import { ArrowDownRight } from 'lucide-react'
import { motion } from 'motion/react'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { LivePulse } from '../ui/LivePulse'
import { SystemDiagram } from './SystemDiagram'

const studioSignals = ['RAG pipelines', 'Linux & networks', 'Delivery & tests', 'Connected devices'] as const

export function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="top" className="grain section-glow relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr] md:px-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[11px] tracking-[0.28em] text-lime uppercase">{site.role}</p>
            <LivePulse label="studio active" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
            {studioSignals.map((item) => (
              <span key={item} className="chip-live px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-paper-dim uppercase">
                {item}
              </span>
            ))}
          </div>
          <p className="mt-5 font-display text-2xl text-paper md:text-3xl">{site.name}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.95] text-paper md:text-7xl">
            Curious by nature. Building with <span className="headline-accent">intelligence.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-paper-dim">{site.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-lime px-5 py-3 font-mono text-xs tracking-[0.16em] text-ink uppercase shadow-[0_0_32px_rgba(214,255,74,0.35)] transition-shadow hover:shadow-[0_0_40px_rgba(214,255,74,0.5)]"
            >
              Explore my work
              <ArrowDownRight size={16} />
            </a>
            <a
              href="#contact"
              className="glass-panel inline-flex items-center border border-line/80 px-5 py-3 font-mono text-xs tracking-[0.16em] text-paper uppercase hover:border-cobalt/60"
            >
              Let&apos;s connect
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-paper-dim">
            <span>{site.name}</span>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <span>{site.location}</span>
            <a href={site.github} className="inline-flex items-center gap-2 hover:text-lime" target="_blank" rel="noreferrer">
              <GithubIcon size={16} /> GitHub
            </a>
            <a href={site.linkedin} className="inline-flex items-center gap-2 hover:text-lime" target="_blank" rel="noreferrer">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </div>
        </motion.div>
        <motion.div
          className="lg:pt-10"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        >
          <SystemDiagram />
        </motion.div>
      </div>
    </section>
  )
}
