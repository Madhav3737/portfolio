import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { projects, teamNote } from '../../data/projects'
import { SectionHeading } from '../ui/SectionHeading'

export function SelectedWork() {
  const [openId, setOpenId] = useState(projects[0]?.id ?? '')

  return (
    <section id="work" className="section-glow border-t border-line/80 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="01"
          eyebrow="Selected work"
          title="Case studies, not thumbnail cards."
          description="Each project is described from the code and the role I actually had. Metrics from reports are left out unless they can be checked."
        />
        <div className="space-y-4">
          {projects.map((project) => {
            const open = openId === project.id
            return (
              <article
                key={project.id}
                className={`glass-panel relative border border-line/80 bg-ink-soft/70 transition-shadow hover:shadow-[0_0_28px_rgba(107,140,255,0.12)] ${
                  open ? 'shadow-[0_0_32px_rgba(214,255,74,0.12)]' : ''
                }`}
              >
                {open ? <span className="absolute top-0 left-0 h-full w-1 bg-lime" aria-hidden="true" /> : null}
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
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-paper-dim uppercase">
                    {open ? 'Close' : 'Open'}
                    <ChevronDown size={14} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </span>
                </button>
                <div className="expand-panel border-t border-line/80" data-open={open}>
                  <div className="expand-panel__inner">
                    <div id={`${project.id}-details`} className="grid gap-8 px-5 py-8 md:grid-cols-2 md:px-8">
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
                        <span
                          key={item}
                          className="border border-cobalt/30 bg-cobalt/10 px-3 py-1 font-mono text-[11px] text-cobalt-soft"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4">
                      <p className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">{project.status}</p>
                      <div className="flex flex-wrap gap-4">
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
                        {project.demo ? (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-lime hover:underline"
                          >
                            Open live demo <ArrowUpRight size={16} />
                          </a>
                        ) : null}
                      </div>
                    </div>
                    {project.note ? <p className="md:col-span-2 text-sm text-mute">{project.note}</p> : null}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <aside className="mt-8 border border-dashed border-line px-5 py-6 md:px-8">
          <p className="font-mono text-[11px] tracking-[0.18em] text-cobalt uppercase">Team note</p>
          <h3 className="mt-2 font-display text-2xl text-paper">{teamNote.title}</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-paper-dim">{teamNote.body}</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <a
              href={teamNote.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-lime hover:underline"
            >
              View repository <ArrowUpRight size={16} />
            </a>
            <a
              href={teamNote.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-lime hover:underline"
            >
              Open live simulation <ArrowUpRight size={16} />
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}
