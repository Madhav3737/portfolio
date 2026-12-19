import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { site } from '../../data/site'
import { LivePulse } from '../ui/LivePulse'

function formatIstTime(date: Date) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

export function SiteFooter() {
  const [time, setTime] = useState(() => formatIstTime(new Date()))

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatIstTime(new Date())), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <footer className="border-t border-line/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-mute md:flex-row md:items-center md:justify-between md:px-8">
        <p>{site.name}</p>
        <div className="flex flex-wrap items-center gap-4">
          <LivePulse label="system ready" />
          <a
            href={site.resumePath}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.14em] text-paper-dim uppercase hover:text-lime"
          >
            Resume (PDF)
          </a>
          <p className="font-mono text-[11px] tracking-[0.14em] text-paper-dim uppercase">IST {time}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-paper-dim uppercase hover:text-lime"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}