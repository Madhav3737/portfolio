import { skillGroups } from '../../data/skills'
import { SectionHeading } from '../ui/SectionHeading'

export function Toolkit() {
  return (
    <section id="toolkit" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="05"
          eyebrow="Technical toolkit"
          title="Capabilities with evidence attached."
          description="No proficiency percentages. Each item points to work that actually used it."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.id} className="border border-line bg-ink-soft p-6">
              <h3 className="font-display text-2xl text-paper">{group.title}</h3>
              <p className="mt-2 text-sm leading-6 text-paper-dim">{group.summary}</p>
              <ul className="mt-6 space-y-4">
                {group.items.map((item) => (
                  <li key={item.name} className="border-t border-line pt-4">
                    <p className="text-paper">{item.name}</p>
                    <p className="mt-1 font-mono text-[11px] leading-5 text-mute">{item.evidence}</p>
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
