import { AmbientBackdrop } from './components/layout/AmbientBackdrop'
import { About } from './components/about/About'
import { Contact } from './components/contact/Contact'
import { Education } from './components/education/Education'
import { EngineeringLab } from './components/engineering-lab/EngineeringLab'
import { Experience } from './components/experience/Experience'
import { Hero } from './components/hero/Hero'
import { PhysicalWorld } from './components/physical/PhysicalWorld'
import { SystemsBehindSoftware } from './components/systems/SystemsBehindSoftware'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/navigation/SiteHeader'
import { SelectedWork } from './components/projects/SelectedWork'
import { Toolkit } from './components/skills/Toolkit'

export default function App() {
  return (
    <>
      <AmbientBackdrop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:bg-lime focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to work
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <SelectedWork />
        <Experience />
        <Education />
        <Toolkit />
        <About />
        <EngineeringLab />
        <SystemsBehindSoftware />
        <PhysicalWorld />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}