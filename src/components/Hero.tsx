import foto from '../assets/foto.jpg'
import { contact, pdfFileName, pdfHref, type Content, type Lang } from '../content'
import { track } from '../lib/analytics'
import { DownloadIcon, btnGhost, btnPrimary } from './ui'

export function Hero({ t, lang }: { t: Content; lang: Lang }) {
  return (
    <header id="top" className="py-9 md:pb-14 md:pt-16">
      <div className="mx-auto max-w-[1040px] px-6">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <img
            src={foto}
            alt=""
            width={112}
            height={112}
            className="size-[84px] shrink-0 rounded-full border-[3px] border-teal object-cover sm:size-28"
          />
          <div>
            <h1 className="text-[clamp(40px,7vw,72px)] font-extrabold leading-[.95] tracking-[-.035em]">Jerónimo Tostado</h1>
            <p className="mt-2 text-[clamp(17px,2.2vw,21px)] text-teal">{t.hero.role}</p>
            <p className="mt-2.5 inline-flex items-center gap-2 text-sm text-mute">
              <span className="size-2 rounded-full bg-teal shadow-[0_0_0_4px_rgb(121_199_195/.18)]" aria-hidden="true" />
              {t.hero.status}
            </p>
          </div>
        </div>

        <p className="mt-8 max-w-[40ch] font-voice text-[clamp(22px,2.8vw,29px)] italic leading-[1.35] md:mt-10">{t.hero.quote}</p>
        <p className="mt-4 max-w-[62ch] text-[16.5px] leading-relaxed text-mute">{t.hero.lead}</p>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <a href={pdfHref(lang)} download={pdfFileName} className={btnPrimary} onClick={() => track(`cv-download-${lang}`)}>
            <DownloadIcon />
            {t.nav.download}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener" className={btnGhost}>LinkedIn</a>
          <a href={contact.github} target="_blank" rel="noopener" className={btnGhost}>GitHub</a>
          <a href={`mailto:${contact.email}`} className={btnGhost}>{t.hero.write}</a>
        </div>

        <Spine t={t} />
      </div>
    </header>
  )
}

/** Barra 2006 → 2026: gris para retail, turquesa para desarrollo. El corte coincide con la columna de 2024. */
function Spine({ t }: { t: Content }) {
  return (
    <div className="mt-11 rounded-[14px] border border-line bg-ink-900 px-5 py-5 sm:px-6">
      <div
        className="relative my-1.5 h-1 rounded-sm"
        style={{ background: 'linear-gradient(90deg, var(--color-retail) 0 75%, var(--color-teal) 75% 100%)' }}
        aria-hidden="true"
      >
        <span className="absolute -right-0.5 -top-[5px] size-3.5 rounded-full bg-teal shadow-[0_0_0_5px_rgb(121_199_195/.2)]" />
      </div>
      <ol className="mt-3.5 grid grid-cols-2 gap-y-3 text-[13px] text-mute lg:grid-cols-[10fr_8fr_3fr_3fr] lg:gap-x-3">
        {t.spine.map((s, i) => (
          <li key={s.year} className={i === t.spine.length - 1 ? 'lg:text-right' : ''}>
            <span className={`block text-[13.5px] font-medium ${i >= 2 ? 'text-teal' : 'text-fg'}`}>
              {s.year} · {s.label}
            </span>
            {s.detail}
          </li>
        ))}
      </ol>
    </div>
  )
}
