import { experience, summerInternship } from '../../data/experience'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section-glow border-t border-line/80 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="08"
          eyebrow="Professional experience"
          title="Internship work, described without internals."
        />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="glass-panel border border-line/80 p-6 md:p-8">
            <p className="font-mono text-[11px] tracking-[0.18em] text-lime uppercase">{experience.period}</p>
            <h3 className="mt-3 font-display text-3xl text-paper">{experience.role}</h3>
            <p className="mt-2 text-paper-dim">
              {experience.org} · {experience.location}
            </p>
            <p className="mt-5 text-sm leading-7 text-paper-dim">{experience.summary}</p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-paper-dim">
              {experience.responsibilities.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-7 text-paper">{experience.learning}</p>
          </article>
          <div className="space-y-6">
            <article className="border border-line p-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">Domains</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {experience.domains.map((item) => (
                  <span key={item} className="border border-line px-3 py-1 text-sm text-paper-dim">
                    {item}
                  </span>
                ))}
              </div>
            </article>
            <article className="border border-line p-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">Technologies used</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {experience.technologies.map((item) => (
                  <span key={item} className="border border-line px-3 py-1 font-mono text-[11px] text-paper-dim">
                    {item}
                  </span>
                ))}
              </div>
            </article>
            <article className="border border-line p-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">{summerInternship.period}</p>
              <h3 className="mt-2 font-display text-2xl text-paper">{summerInternship.role}</h3>
              <p className="mt-2 text-sm text-paper-dim">{summerInternship.org}</p>
              <p className="mt-3 text-sm leading-7 text-paper-dim">{summerInternship.summary}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
