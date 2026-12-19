type Props = {
  label: string
  className?: string
  active?: boolean
}

export function LivePulse({ label, className = '', active = true }: Props) {
  return (
    <span className={`live-pulse font-mono text-[11px] tracking-[0.16em] text-lime uppercase ${className}`}>
      <span className={`live-pulse__dot ${active ? '' : 'live-pulse__dot--idle'}`} aria-hidden="true" />
      {label}
    </span>
  )
}