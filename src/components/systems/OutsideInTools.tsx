import { outsideInTools } from '../../data/systems'

export function OutsideInTools() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="panel-eyebrow text-lime">Understanding systems from the outside in</h3>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-paper-dim">
          I am interested in how applications communicate, behave under inspection, and get tested — as exploration
          and learning, not as professional penetration testing or security research.
        </p>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {outsideInTools.map((tool) => (
          <li key={tool.id} className="glass-panel border border-line/80 p-4">
            <article>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-xl text-paper">{tool.name}</h4>
                <span className="font-mono text-[10px] tracking-[0.16em] text-cobalt-soft uppercase">{tool.role}</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-paper-dim" aria-label={`${tool.name} learning notes`}>
              {tool.points.map((point) => (
                <li key={point}>— {point}</li>
              ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}