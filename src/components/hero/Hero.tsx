import { ArrowDownRight } from 'lucide-react'
import { motion } from 'motion/react'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { SystemDiagram } from './SystemDiagram'

export function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="top" className="grain relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr] md:px-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="font-mono text-[11px] tracking-[0.28em] text-lime uppercase">{site.role}</p>
          <p className="mt-5 font-display text-2xl text-paper md:text-3xl">{site.name}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.95] text-paper md:text-7xl">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-paper-dim">{site.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-lime px-5 py-3 font-mono text-xs tracking-[0.16em] text-ink uppercase"
            >
              Explore my work
              <ArrowDownRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center border border-line px-5 py-3 font-mono text-xs tracking-[0.16em] text-paper uppercase hover:border-lime"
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
