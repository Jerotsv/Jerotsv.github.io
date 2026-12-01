import type { ReactNode } from 'react'

export function Chip({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'ai' }) {
  const toneClass = tone === 'ai' ? 'border-amber/55 text-amber' : 'border-line text-fg'
  return <span className={`rounded-md border px-2 py-0.5 font-mono text-xs ${toneClass}`}>{children}</span>
}

/** Ámbar = IA, turquesa = desarrollo / UX, neutro = el resto. */
export function Tag({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'ai' | 'teal' | 'neutral' }) {
  const toneClass = { ai: 'border-amber/45 text-amber', teal: 'border-teal/45 text-teal', neutral: 'border-line text-mute' }[tone]
  return <span className={`inline-block rounded-md border px-1.5 text-xs leading-5 ${toneClass}`}>{children}</span>
}

export function DownloadIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
    </svg>
  )
}

const btnBase = 'inline-flex items-center gap-2 rounded-[9px] border px-4 py-2 text-[15px] font-medium transition-colors'
export const btnPrimary = `${btnBase} border-teal bg-teal font-bold text-[#0e2a2a] hover:bg-[#8fd3cf]`
export const btnGhost = `${btnBase} border-line text-fg hover:border-mute`

export function Section({ id, title, sub, children }: { id: string; title: string; sub?: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-10 md:py-14">
      <div className="mx-auto max-w-[1040px] px-6">
        <h2 className={`text-[28px] font-bold tracking-tight md:text-[30px] ${sub ? '' : 'mb-8'}`}>{title}</h2>
        {sub && <p className="mb-8 mt-1.5 max-w-[60ch] text-mute">{sub}</p>}
        {children}
      </div>
    </section>
  )
}
