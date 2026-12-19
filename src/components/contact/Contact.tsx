import { Download, Mail } from 'lucide-react'
import { site } from '../../data/site'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { SectionHeading } from '../ui/SectionHeading'

export function Contact() {
  return (
    <section id="contact" className="section-glow border-t border-line/80 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="09"
          eyebrow="Contact"
          title="Have an interesting problem? I'd love to explore it."
          description="Write if you want to talk about AI systems, software delivery, networks, connected devices, internships, or a collaboration that needs someone willing to learn the missing pieces."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <a
            href={`mailto:${site.email}`}
            className="glass-panel card-link border border-line/80 p-5 transition-shadow hover:border-lime hover:shadow-[0_0_24px_rgba(214,255,74,0.15)]"
          >
            <Mail className="text-lime" size={18} />
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">Email</p>
            <p className="mt-2 break-all text-paper">{site.email}</p>
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="glass-panel card-link border border-line/80 p-5 transition-shadow hover:border-lime hover:shadow-[0_0_24px_rgba(214,255,74,0.15)]"
          >
            <GithubIcon className="text-lime" size={18} />
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">GitHub</p>
            <p className="mt-2 text-paper">Madhav3737</p>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="glass-panel card-link border border-line/80 p-5 transition-shadow hover:border-lime hover:shadow-[0_0_24px_rgba(214,255,74,0.15)]"
          >
            <LinkedinIcon className="text-lime" size={18} />
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">LinkedIn</p>
            <p className="mt-2 text-paper">Madhav Nandhi Vardhan Appana</p>
          </a>
          <a
            href={site.resumePath}
            target="_blank"
            rel="noreferrer"
            className="glass-panel card-link border border-line/80 p-5 transition-shadow hover:border-lime hover:shadow-[0_0_24px_rgba(214,255,74,0.15)]"
          >
            <Download className="text-lime" size={18} />
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-mute uppercase">Resume</p>
            <p className="mt-2 text-paper">Download PDF</p>
          </a>
        </div>
      </div>
    </section>
  )
}