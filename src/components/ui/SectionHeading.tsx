type Props = {
  index: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ index, eyebrow, title, description }: Props) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-[120px_1fr] md:items-end">
      <p className="font-mono text-xs tracking-[0.28em] text-lime uppercase">{index}</p>
      <div>
        <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-mute uppercase">{eyebrow}</p>
        <h2 className="font-display text-4xl leading-[1.05] text-paper md:text-5xl">{title}</h2>
        {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-paper-dim">{description}</p> : null}
      </div>
    </div>
  )
}
