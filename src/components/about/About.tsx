import { site } from '../../data/site'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section id="about" className="section-glow border-t border-line/80 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="02"
          eyebrow="The engineer behind the code"
          title="I like systems I can open, trace, and rebuild."
        />
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <figure className="glass-panel border border-line/80 p-3">
            <img
              src={site.photo}
              alt="Portrait of Appana Madhav Nandhi Vardhan"
              className="aspect-[4/5] w-full object-cover object-top grayscale transition-[filter] duration-500 hover:grayscale-0"
              loading="lazy"
              width={640}
              height={800}
            />
            <figcaption className="mt-3 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">
              {site.name}
            </figcaption>
          </figure>
          <div className="space-y-5 text-base leading-8 text-paper-dim">
            <p>
              I am a Computer Science undergraduate at RGUKT Nuzvid, currently working as an AI Developer Intern
              in software development at QualiZeal. The work that holds my attention is the kind that starts as a
              question and ends as a system: a retriever, an API, a constraint, a screen someone can actually use.
            </p>
            <p>
              I am especially interested in generative AI, RAG, and evaluation, because those areas punish shallow
              usage. A model call is easy. A grounded answer, a fallback path, and a reason to trust the output
              take more care. I try to learn that care by building, then by looking at what the first version got wrong.
            </p>
            <p>
              The same curiosity extends past the screen. I study IoT architecture, sensing, actuation, and feedback
              control because intelligent software is more interesting when it can observe a physical process and
              respond to it. A small ESP8266 firmware experiment made that concrete: a web request is written to
              become a GPIO change and an LED state.
            </p>
            <p>
              Outside the required labs I keep notebooks on neural networks, optimizers, sampling, and small
              networked experiments. I am still early in the craft. The portfolio is a record of that practice, not a
              claim that the practice is finished.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
