import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function AmbientBackdrop() {
  const reduced = usePrefersReducedMotion()

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className={`ambient-grid ${reduced ? '' : 'ambient-grid--drift'}`} />
      <div className={`ambient-orb ambient-orb--cobalt ${reduced ? '' : 'ambient-orb--float-a'}`} />
      <div className={`ambient-orb ambient-orb--lime ${reduced ? '' : 'ambient-orb--float-b'}`} />
      <div className="ambient-vignette" />
      {!reduced ? <div className="ambient-scan" /> : null}
    </div>
  )
}