type Props = {
  label: string
  className?: string
}

export function LivePulse({ label, className = '' }: Props) {
  return (
    <span className={`live-pulse font-mono text-[11px] tracking-[0.16em] text-lime uppercase ${className}`}>
      <span className="live-pulse__dot" aria-hidden="true" />
      {label}
    </span>
  )
}