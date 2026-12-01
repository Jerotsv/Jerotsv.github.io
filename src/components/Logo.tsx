/** Logotipo: una "J" sobre una pastilla turquesa con un cursor de ratón. */
export function Logo({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <rect x="4" y="4" width="72" height="72" rx="18" fill="var(--color-teal)" />
      <path d="M46 20 V46 a12 12 0 0 1 -24 0" fill="none" stroke="var(--color-ink-950)" strokeWidth="10" strokeLinecap="round" />
      <path d="M50 52 l14 5 -6 2.5 -2.5 6 z" fill="var(--color-ink-950)" stroke="var(--color-ink-950)" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}
