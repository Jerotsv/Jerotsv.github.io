import { contact, type Content } from '../content'
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons'
import { btnGhost, btnPrimary } from './ui'

export function Footer({ t }: { t: Content }) {
  return (
    <footer id="contacto" className="border-t border-line pb-16 pt-12 md:pb-20 md:pt-14">
      <div className="mx-auto max-w-[1040px] px-6">
        <h2 className="mb-5 text-[28px] font-bold tracking-tight md:text-[30px]">{t.footer.title}</h2>
        <div className="flex flex-wrap gap-2.5">
          <a href={`mailto:${contact.email}`} className={btnPrimary}>
            <MailIcon />
            {contact.email}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener" className={btnGhost}>
            <LinkedInIcon />
            LinkedIn
          </a>
          <a href={contact.github} target="_blank" rel="noopener" className={btnGhost}>
            <GitHubIcon />
            GitHub
          </a>
        </div>
        <p className="mt-8 max-w-[68ch] text-sm text-mute">{t.footer.privacy}</p>
      </div>
    </footer>
  )
}
