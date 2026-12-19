import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, teamNote } from '../../data/projects'
import { SectionHeading } from '../ui/SectionHeading'

export function SelectedWork() {
  const [openId, setOpenId] = useState(projects[0]?.id ?? '')

  return (
    <section id="work" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Case studies, not thumbnail cards."
          description="Each project is described from the code and the role I actually had. Metrics from reports are left out unless they can be checked."
        />
        <div className="space-y-4">
          {projects.map((project) => {
            const open = openId === project.id
            return (
              <article key={project.id} className="border border-line bg-ink-soft">
                <button
                  type="button"
                  className="grid w-full gap-4 px-5 py-6 text-left md:grid-cols-[80px_1fr_auto] md:items-center md:px-8"
                  aria-expanded={open}
                  aria-controls={`${project.id}-details`}
                  onClick={() => setOpenId(open ? '' : project.id)}
                >
                  <span className="font-mono text-sm text-lime">{project.index}</span>
                  <span>
                    <span className="block font-mono text-[11px] tracking-[0.18em] text-mute uppercase">{project.kicker}</span>
                    <span className="mt-2 block font-display text-3xl text-paper md:text-4xl">{project.title}</span>
                    <span className="mt-3 block max-w-3xl text-sm leading-6 text-paper-dim">{project.summary}</span>
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-paper-dim uppercase">
                    {open ? 'Close' : 'Open'}
                  </span>
                </button>
                {open ? (
                  <div id={`${project.id}-details`} className="grid gap-8 border-t border-line px-5 py-8 md:grid-cols-2 md:px-8">
                    <div>
                      <h3 className="font-mono text-[11px] tracking-[0.18em] text-lime uppercase">Problem</h3>
                      <p className="mt-3 text-sm leading-7 text-paper-dim">{project.problem}</p>
                      <h3 className="mt-6 font-mono text-[11px] tracking-[0.18em] text-lime uppercase">Contribution</h3>
                      <p className="mt-3 text-sm leading-7 text-paper-dim">{project.contribution}</p>
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] tracking-[0.18em] text-lime uppercase">Architecture</h3>
                      <ul className="mt-3 space-y-2 text-sm leading-7 text-paper-dim">
                        {project.architecture.map((item) => (
                          <li key={item}>— {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] tracking-[0.18em] text-lime uppercase">Decisions</h3>
                      <ul className="mt-3 space-y-2 text-sm leading-7 text-paper-dim">
                        {project.decisions.map((item) => (
                          <li key={item}>— {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] tracking-[0.18em] text-lime uppercase">Challenges</h3>
                      <ul className="mt-3 space-y-2 text-sm leading-7 text-paper-dim">
                        {project.challenges.map((item) => (
                          <li key={item}>— {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-2 flex flex-wrap items-center gap-3">
                      {project.stack.map((item) => (
                        <span key={item} className="border border-line px-3 py-1 font-mono text-[11px] text-paper-dim">
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4">
                      <p className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">{project.status}</p>
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-lime hover:underline"
                        >
                          View repository <ArrowUpRight size={16} />
                        </a>
                      ) : null}
                    </div>
                    {project.note ? <p className="md:col-span-2 text-sm text-mute">{project.note}</p> : null}
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>
        <aside className="mt-8 border border-dashed border-line px-5 py-6 md:px-8">
          <p className="font-mono text-[11px] tracking-[0.18em] text-cobalt uppercase">Team note</p>
          <h3 className="mt-2 font-display text-2xl text-paper">{teamNote.title}</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-paper-dim">{teamNote.body}</p>
        </aside>
      </div>
    </section>
  )
}
