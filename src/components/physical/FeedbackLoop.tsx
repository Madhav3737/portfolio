import { useEffect, useRef, useState } from 'react'
import { loopScenarios } from '../../data/physical'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { LivePulse } from '../ui/LivePulse'

export function FeedbackLoop() {
  const reduced = usePrefersReducedMotion()
  const [scenarioId, setScenarioId] = useState(loopScenarios[0]?.id ?? '')
  const [tick, setTick] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const rootRef = useRef<HTMLDivElement>(null)
  const scenario = loopScenarios.find((item) => item.id === scenarioId) ?? loopScenarios[0]

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), {
      threshold: 0.15,
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduced || paused || !inView || !scenario) return
    const timer = window.setInterval(() => {
      setTick((value) => (value + 1) % scenario.stages.length)
    }, 1800)
    return () => window.clearInterval(timer)
  }, [reduced, paused, inView, scenario])

  if (!scenario) return null

  const activeIndex = ((tick % scenario.stages.length) + scenario.stages.length) % scenario.stages.length
  const active = scenario.stages[activeIndex] ?? scenario.stages[0]
  const flowPercent = (activeIndex / Math.max(scenario.stages.length - 1, 1)) * 100

  return (
    <div ref={rootRef} className="glass-panel border border-line/80 p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] tracking-[0.22em] text-mute uppercase">Feedback loop</p>
        <div className="flex flex-wrap items-center gap-3">
          {!reduced ? (
            <button
              type="button"
              className="chip-live px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-paper-dim uppercase hover:text-lime"
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? 'Resume flow' : 'Pause flow'}
            </button>
          ) : null}
          <LivePulse label={reduced || paused ? 'manual trace' : 'signal flow'} />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {loopScenarios.map((item) => {
          const selected = item.id === scenario.id
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setScenarioId(item.id)
                setTick(0)
                setPaused(true)
              }}
              className={`border px-3 py-2 text-left text-sm transition-colors ${
                selected ? 'border-lime bg-lime/15 text-paper shadow-[0_0_18px_rgba(214,255,74,0.2)]' : 'border-line text-paper-dim hover:border-cobalt/40'
              }`}
            >
              {item.title}
            </button>
          )
        })}
      </div>
      <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-cobalt-soft uppercase">{scenario.kind}</p>
      <p className="mt-2 max-w-3xl text-sm leading-7 text-paper-dim">{scenario.summary}</p>
      <div className="relative mt-8">
        <div className="absolute top-6 right-4 left-4 hidden h-px overflow-hidden bg-line md:block" aria-hidden="true">
          {!reduced ? (
            <div
              className="h-full bg-lime/70 transition-[width] duration-700 ease-out"
              style={{ width: `${flowPercent}%` }}
            />
          ) : null}
        </div>
        {!reduced ? (
          <div
            className="signal-dot absolute top-[21px] hidden h-2 w-2 rounded-full bg-lime md:block"
            style={{ left: `calc(${flowPercent}% - 4px)` }}
            aria-hidden="true"
          />
        ) : null}
        <ol className="grid gap-3 md:grid-cols-5">
          {scenario.stages.map((stage, index) => {
            const selected = stage.id === active.id
            return (
              <li key={stage.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setTick(index)
                    setPaused(true)
                  }}
                  className={`relative z-10 w-full border px-3 py-4 text-left transition-all duration-300 ${
                    selected
                      ? 'border-lime bg-panel text-paper shadow-[0_0_24px_rgba(214,255,74,0.2)]'
                      : 'border-line bg-ink-soft/90 text-paper-dim hover:border-cobalt/40'
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">0{index + 1}</span>
                  <span className="mt-2 block font-display text-xl text-paper">{stage.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      <p className="mt-6 min-h-16 text-sm leading-7 text-paper-dim">{active.detail}</p>
    </div>
  )
}