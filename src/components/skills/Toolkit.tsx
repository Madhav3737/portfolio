import { skillGroups } from '../../data/skills'
import { SectionHeading } from '../ui/SectionHeading'

export function Toolkit() {
  return (
    <section id="toolkit" className="paper-band border-t border-line/80 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="06"
          eyebrow="Technical toolkit"
          title="Capabilities with evidence attached."
          description="No proficiency percentages. Each item points to work that actually used it."
          tone="light"
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.id}
              className="paper-card p-6 transition-shadow hover:shadow-[0_0_28px_rgba(107,140,255,0.18)]"
            >
              <h3 className="font-display text-2xl text-ink">{group.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#4a5248]">{group.summary}</p>
              <ul className="mt-6 space-y-4">
                {group.items.map((item) => (
                  <li key={item.name} className="border-t border-[#d5cfc2] pt-4">
                    <p className="text-ink">{item.name}</p>
                    <p className="mt-1 font-mono text-[11px] leading-5 text-[#6a655c]">{item.evidence}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
