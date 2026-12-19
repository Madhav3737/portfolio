import { site } from '../../data/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-mute md:flex-row md:items-center md:justify-between md:px-8">
        <p>{site.name}</p>
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase">Experimental engineering studio</p>
      </div>
    </footer>
  )
}
