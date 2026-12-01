import { pdfFileName, pdfHref, type Content, type Lang } from '../content'
import { track } from '../lib/analytics'
import { Logo } from './Logo'
import { DownloadIcon, btnPrimary } from './ui'

interface Props {
  t: Content
  lang: Lang
  onLang: (lang: Lang) => void
}

export function Nav({ t, lang, onLang }: Props) {
  const links = [
    ['#trayectoria', t.nav.trajectory],
    ['#proyectos', t.nav.projects],
    ['#stack', t.nav.stack],
    ['#formacion', t.nav.education],
    ['#contacto', t.nav.contact],
  ] as const

  return (
    <nav className="sticky top-0 z-10 border-b border-line bg-ink-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1040px] items-center justify-between gap-4 px-6">
        <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label="Jerónimo Tostado">
          <Logo />
          <span className="hidden sm:inline">Jerónimo Tostado</span>
        </a>
        <div className="hidden gap-6 text-[15px] text-mute lg:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-fg">
              {label}
            </a>
          ))}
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
