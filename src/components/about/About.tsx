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
              I am a Computer Science undergraduate at RGUKT Nuzvid and an AI Developer Intern in software development
              at QualiZeal. The problems that hold my attention usually start as a question and end as something you
              can run: an API, a retrieval path, a test, a container, or an interface someone else can use.
            </p>
            <p>
              My interests are deliberately wide. I work on generative AI, RAG, and evaluation, and I also care about
              the layers underneath — Linux as a long-term environment, computer networks, how packets and DNS actually
              move a request, Docker for reproducible runtimes, CI/CD ideas, and unit tests that keep components honest.
              I have used Kali Linux as my daily operating system since 11th standard; that continuity matters more than
              treating Linux as a checklist item.
            </p>
            <p>
              I explore inspection tools such as Wireshark, Nmap, Burp Suite, and ngrok to understand communication and
              exposure, not to present myself as a penetration tester or security researcher. The same curiosity extends
              to IoT and physical control loops: intelligent software is more interesting when it can sense and act in
              the world, as in my compiled ESP8266 firmware experiment.
            </p>
            <p>
              I am still early in the craft. This site is a record of verified projects, declared study, and the
              connections I am learning to draw between AI, software engineering, delivery, networks, and physical
              systems — not a claim that every layer is mastered.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}