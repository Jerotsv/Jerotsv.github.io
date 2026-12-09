import { useEffect, useState } from 'react'
import { pdfFileName, pdfHref, type Content, type Lang } from '../content'
import { track } from '../lib/analytics'
import { Logo } from './Logo'
import { DownloadIcon, btnPrimary } from './ui'

interface Props {
  t: Content
  lang: Lang
  onLang: (lang: Lang) => void
}

export const SECTIONS = ['trayectoria', 'proyectos', 'stack', 'formacion', 'contacto'] as const
type SectionId = (typeof SECTIONS)[number]

/** Sección visible ahora mismo: la última cuyo inicio ya ha pasado la mitad superior de la pantalla. */
function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) return setActive('contacto')
      const line = window.innerHeight * 0.4
      let current: SectionId | null = null
      for (const id of SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return active
}

export function Nav({ t, lang, onLang }: Props) {
  const active = useActiveSection()
  const labels: Record<SectionId, string> = {
    trayectoria: t.nav.trajectory,
    proyectos: t.nav.projects,
    stack: t.nav.stack,
    formacion: t.nav.education,
    contacto: t.nav.contact,
  }

  return (
    <nav className="sticky top-0 z-10 border-b border-line bg-ink-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1040px] items-center justify-between gap-4 px-6">
        <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label="Jerónimo Tostado">
          <Logo />
          <span className="hidden sm:inline">Jerónimo Tostado</span>
        </a>
        <div className="hidden gap-6 text-[15px] text-mute lg:flex">
          {SECTIONS.map((id) => {
            const current = id === active
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? 'location' : undefined}
                className={`relative py-1 transition-colors hover:text-fg ${current ? 'text-teal' : ''}`}
              >
                {labels[id]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[17px] h-0.5 rounded-full bg-teal transition-opacity ${current ? 'opacity-100' : 'opacity-0'}`}
                />
              </a>
            )
          })}
        </div>
        <div className="flex items-center gap-2">
          <div role="group" aria-label={t.nav.langLabel} className="flex rounded-lg border border-line p-0.5 text-[13px]">
            {(['es', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => onLang(l)}
                aria-pressed={lang === l}
                className={`rounded-md px-2 py-1 uppercase ${lang === l ? 'bg-ink-800 text-fg' : 'text-mute hover:text-fg'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <a href={pdfHref(lang)} download={pdfFileName} className={`${btnPrimary} px-3`} onClick={() => track(`cv-download-${lang}`)}>
            <DownloadIcon />
            {t.nav.downloadShort}
          </a>
        </div>
      </div>
    </nav>
  )
}
