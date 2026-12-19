import { useEffect, useState } from 'react'
import { navItems, site } from '../../data/site'
import { useActiveSection, useScrollProgress } from '../../hooks/useScrollUi'

const sectionIds = navItems.map((item) => item.href.replace('#', ''))

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const progress = useScrollProgress()
  const activeSection = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled ? 'border-line/80 glass-panel bg-ink/75 backdrop-blur-xl' : 'border-transparent bg-ink/20 backdrop-blur-sm'
      }`}
    >
      <div
        className="h-0.5 origin-left bg-gradient-to-r from-lime via-cobalt to-lime transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <a href="#top" className="font-mono text-xs tracking-[0.22em] text-paper uppercase">
          {site.shortName}
        </a>
        <nav className="flex flex-wrap items-center gap-x-3 gap-y-2 lg:gap-4" aria-label="Primary">
          {navItems.map((item) => {
            const id = item.href.replace('#', '')
            const current = activeSection === id
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? 'location' : undefined}
                className={`nav-link rounded-sm px-1 py-2 font-mono text-[11px] tracking-[0.16em] uppercase ${
                  current ? 'nav-current-line text-lime' : 'text-paper-dim'
                }`}
              >
                {item.label}
              </a>
            )
          })}
          <a
            href={site.resumePath}
            target="_blank"
            rel="noreferrer"
            className="nav-link rounded-sm px-1 py-2 font-mono text-[11px] tracking-[0.16em] text-paper-dim uppercase"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  )
}