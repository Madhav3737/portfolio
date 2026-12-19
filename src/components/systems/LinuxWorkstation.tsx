import { linuxProfile } from '../../data/systems'

export function LinuxWorkstation() {
  return (
    <div className="terminal-panel glass-panel border border-line/80">
      <div className="terminal-panel__chrome flex items-center justify-between border-b border-line/80 px-4 py-3">
        <p className="font-mono text-[10px] tracking-[0.2em] text-mute uppercase">{linuxProfile.title}</p>
        <p className="font-mono text-[10px] text-cobalt-soft uppercase">profile — read only</p>
      </div>
      <div className="space-y-3 px-4 py-5 font-mono text-sm leading-7">
        <p className="text-paper-dim">{linuxProfile.summary}</p>
        {linuxProfile.lines.map((line) => (
          <div key={line.prompt} className="grid gap-1 sm:grid-cols-[7.5rem_1fr]">
            <span className="text-lime">{line.prompt}</span>
            <span className="text-paper-dim">{line.value}</span>
          </div>
        ))}
        <p className="border-t border-line/80 pt-3 text-[11px] leading-6 text-mute">
          Static environment notes — not a live shell and not simulated command output.
        </p>
      </div>
    </div>
  )
}