import { Mail } from 'lucide-react'
import { site } from '../../data/site'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="font-mono text-[11px] tracking-[0.24em] text-lime uppercase">08 / Contact</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] text-paper md:text-6xl">
          Have an interesting problem? I&apos;d love to explore it.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-paper-dim">
          Write if you want to talk about AI systems, internships, or a collaboration that needs someone willing to
          learn the missing pieces.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <a href={`mailto:${site.email}`} className="border border-line bg-panel p-5 hover:border-lime">
            <Mail className="text-lime" size={18} />
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">Email</p>
            <p className="mt-2 break-all text-paper">{site.email}</p>
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className="border border-line bg-panel p-5 hover:border-lime">
            <GithubIcon className="text-lime" size={18} />
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">GitHub</p>
            <p className="mt-2 text-paper">Madhav3737</p>
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="border border-line bg-panel p-5 hover:border-lime">
            <LinkedinIcon className="text-lime" size={18} />
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">LinkedIn</p>
            <p className="mt-2 text-paper">Madhav Nandhi Vardhan Appana</p>
          </a>
        </div>
      </div>
    </section>
  )
}
