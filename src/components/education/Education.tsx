import { achievements, coursework, education } from '../../data/education'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section id="education" className="section-glow border-t border-line/80 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="09" eyebrow="Education and achievements" title="A clean record of study." />
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            {education.map((item) => (
              <article key={item.title} className="border-l border-lime pl-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">{item.period}</p>
                <h3 className="mt-2 font-display text-2xl text-paper">{item.title}</h3>
                <p className="mt-2 text-sm text-paper-dim">{item.place}</p>
                {item.detail ? <p className="mt-1 text-sm text-lime">{item.detail}</p> : null}
              </article>
            ))}
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">Relevant coursework</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {coursework.map((item) => (
                  <span key={item} className="border border-line px-3 py-1 text-sm text-paper-dim">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {achievements.map((item) => (
              <article key={item.title} className="border border-line bg-ink-soft px-5 py-4">
                <p className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">{item.period}</p>
                <h3 className="mt-2 text-paper">{item.title}</h3>
                <p className="mt-1 text-sm text-lime">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
