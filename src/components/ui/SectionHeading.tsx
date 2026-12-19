import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Props = {
  index: string
  eyebrow: string
  title: string
  description?: string
  tone?: 'dark' | 'light'
}

export function SectionHeading({ index, eyebrow, title, description, tone = 'dark' }: Props) {
  const reduced = usePrefersReducedMotion()
  const light = tone === 'light'

  return (
    <motion.div
      className="mb-12 grid gap-6 md:grid-cols-[120px_1fr] md:items-end"
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <p className={`font-mono text-xs tracking-[0.28em] uppercase ${light ? 'text-[#3d5bd6]' : 'text-lime'}`}>{index}</p>
      <div>
        <p className={`mb-3 font-mono text-[11px] tracking-[0.24em] uppercase ${light ? 'text-[#6a655c]' : 'text-mute'}`}>{eyebrow}</p>
        <h2 className={`font-display text-4xl leading-[1.05] md:text-5xl ${light ? 'text-ink' : 'text-paper'}`}>{title}</h2>
        {description ? (
          <p className={`mt-4 max-w-2xl text-base leading-7 ${light ? 'text-[#3f453d]' : 'text-paper-dim'}`}>{description}</p>
        ) : null}
      </div>
    </motion.div>
  )
}