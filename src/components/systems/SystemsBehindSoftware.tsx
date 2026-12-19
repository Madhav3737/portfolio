import { SectionHeading } from '../ui/SectionHeading'
import { DeliveryPipeline } from './DeliveryPipeline'
import { EngineeringStack } from './EngineeringStack'
import { LinuxWorkstation } from './LinuxWorkstation'
import { NetworkFlow } from './NetworkFlow'
import { OutsideInTools } from './OutsideInTools'

export function SystemsBehindSoftware() {
  return (
    <section id="systems" className="section-glow border-t border-line/80 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="07"
          eyebrow="Understanding the systems behind the software"
          title="From code to connected systems."
          description="AI and application work sit on top of operating systems, networks, packaging, automation, and inspection. This is how I map the rest of the stack — as sustained curiosity, not a second résumé."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <LinuxWorkstation />
          <NetworkFlow />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <DeliveryPipeline />
          <EngineeringStack />
        </div>
        <div className="mt-10">
          <OutsideInTools />
        </div>
      </div>
    </section>
  )
}