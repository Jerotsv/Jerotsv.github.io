import foto from '../assets/foto.jpg'
import { contact, pdfFileName, pdfHref, type Content, type Lang } from '../content'
import { track } from '../lib/analytics'
import { ContactButton } from './ContactButton'
import { Journey } from './Journey'
import { GitHubIcon, LinkedInIcon } from './icons'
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
          </div>
        </div>

        <p className="mt-8 max-w-[40ch] font-voice text-[clamp(22px,2.8vw,29px)] italic leading-[1.35] md:mt-10">{t.hero.quote}</p>
        <p className="mt-4 max-w-[62ch] text-[16.5px] leading-relaxed text-mute">{t.hero.lead}</p>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <a href={pdfHref(lang)} download={pdfFileName} className={btnPrimary} onClick={() => track(`cv-download-${lang}`)}>
            <DownloadIcon />
            {t.nav.download}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener" className={btnGhost}>
            <LinkedInIcon />
            LinkedIn
          </a>
          <a href={contact.github} target="_blank" rel="noopener" className={btnGhost}>
            <GitHubIcon />
            GitHub
          </a>
          <ContactButton t={t} />
        </div>

        <Journey t={t} />
      </div>
    </header>
  )
}
