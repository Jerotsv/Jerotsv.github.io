import { useEffect, useRef, useState } from 'react'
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

/**
 * En el móvil las secciones van en una barra bajo la cabecera que se desliza de lado.
 * Al ir bajando por la página, la barra se desplaza sola para que la sección actual se vea siempre.
 */
function useKeepInView(active: SectionId | null) {
  const strip = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = strip.current
    if (!el || !active || el.scrollWidth <= el.clientWidth) return // en el ordenador cabe todo: nada que hacer
    const link = el.querySelector<HTMLElement>(`[href="#${active}"]`)
    if (!link) return
    const left = link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    el.scrollTo?.({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' })
  }, [active])
  return strip
}

export function Nav({ t, lang, onLang }: Props) {
  const active = useActiveSection()
  const strip = useKeepInView(active)
  const labels: Record<SectionId, string> = {
    trayectoria: t.nav.trajectory,
    proyectos: t.nav.projects,
    stack: t.nav.stack,
    formacion: t.nav.education,
    contacto: t.nav.contact,
  }

  return (
    <nav className="sticky top-0 z-10 border-b border-line bg-ink-950/90 backdrop-blur-md">
      {/* Ordenador: una fila (nombre · secciones · idioma y CV). Móvil: las secciones bajan a una segunda fila. */}
      <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-x-4 px-6 lg:h-[60px] lg:flex-nowrap">
        <a href="#top" className="flex h-[60px] items-center gap-2.5 font-bold tracking-tight" aria-label="Jerónimo Tostado">
          <Logo />
          <span className="hidden sm:inline">Jerónimo Tostado</span>
        </a>
        <div
          ref={strip}
          className="order-last -mx-6 flex w-[calc(100%+3rem)] gap-5 overflow-x-auto border-t border-line px-6 text-[14px] text-mute [scrollbar-width:none] lg:order-none lg:mx-0 lg:w-auto lg:gap-6 lg:overflow-visible lg:border-0 lg:px-0 lg:text-[15px] [&::-webkit-scrollbar]:hidden"
        >
          {SECTIONS.map((id) => {
            const current = id === active
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? 'location' : undefined}
                className={`relative flex h-11 shrink-0 items-center whitespace-nowrap transition-colors hover:text-fg lg:h-auto lg:py-1 ${current ? 'text-teal' : ''}`}
              >
                {labels[id]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 lg:-bottom-[17px] rounded-full bg-teal transition-opacity ${current ? 'opacity-100' : 'opacity-0'}`}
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
