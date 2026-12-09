import { Fragment } from 'react'
import foto from '../assets/foto.jpg'
import { contact, type Content, type Job } from '../content'
import { Rich } from '../lib/rich'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/icons'

/** Hoja A4 que Playwright imprime como PDF. Medidas en mm/pt para que sea exacta. */
export function CvPage({ t }: { t: Content }) {
  return (
    <div className="page">
      <header className="head">
        <div className="row">
          <div className="id">
            <img className="ph" src={foto} alt="" />
            <div>
              <h1>Jerónimo Tostado</h1>
              <div className="role">{t.hero.role}</div>
            </div>
          </div>
          {/* Enlaces reales: en el PDF se pueden pulsar */}
          <ul className="contact">
            <li>
              <a href={`mailto:${contact.email}`}>
                <b>{contact.email}</b>
                <MailIcon className="ic" />
              </a>
            </li>
            <li>
              <a href={contact.linkedin}>
                {contact.linkedinLabel}
                <LinkedInIcon className="ic" />
              </a>
            </li>
            <li>
              <a href={contact.github}>
                {contact.githubLabel}
                <GitHubIcon className="ic" />
              </a>
            </li>
            <li>
              <a href={`https://${contact.site}`}>{contact.site}</a>
            </li>
          </ul>
        </div>
        <p className="quote">{t.hero.quote}</p>
        <p className="lead">{t.hero.lead}</p>
      </header>

      <div className="body">
        <div className="col-main">
          <h2>{t.pdf.experience}</h2>
          {t.trajectory.jobs.map((job, i) => (
            <CvJob key={job.id} job={job} last={i === t.trajectory.jobs.length - 1} />
          ))}

          <div className="push">
          <h2>{t.pdf.projects}</h2>
          <div className="proj">
            {t.projects.main.map((p) => (
              <div key={p.id}>
                <b>{p.title}</b>
                <p>{p.pdfDescription}</p>
                {/* Solo se puede partir por las barras, no a mitad de palabra. */}
                <span className="u">{p.pdfUrl.split('/').map((part, i) => (i ? <Fragment key={i}>/<wbr />{part}</Fragment> : part))}</span>
              </div>
            ))}
            <div className="wide">{t.projects.othersPdf}</div>
          </div>
          </div>
        </div>

        <aside className="side">
          <h2>{t.pdf.stack}</h2>
          {t.stack.groups.map((g) => (
            <div key={g.id}>
              <h3>{g.title}</h3>
              <div className="chips">
                {g.items.map((i) => (
                  <span key={i} className={g.id === 'ai' ? 'ai' : undefined}>
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <h2 className="next">{t.pdf.education}</h2>
          <div className="edu">
            {t.education.items.map((e) => (
              <div key={e.title}>
                <b>{e.short}</b>
                <span>
                  {e.whenShort} · {e.whereShort}
                </span>
              </div>
            ))}
          </div>
          <p className="foot">
            {t.pdf.webVersion} <b>{contact.site}</b>
          </p>
        </aside>
      </div>
    </div>
  )
}

function CvJob({ job, last }: { job: Job; last: boolean }) {
  return (
    <div className={`job ${job.era === 'dev' ? 'dev' : ''} ${last ? 'last' : ''}`}>
      <div className="t">
        <b>
          {job.company} · {job.place}
        </b>
        <span>{job.whenShort}</span>
      </div>
      <div className="p">
        {job.role}
        {job.tag && <span className="tag">{job.tag}</span>}
      </div>
      {job.pdfBullets.length > 0 && (
        <ul>
          {job.pdfBullets.map((b) => (
            <li key={b}>
              <Rich text={b} />
            </li>
          ))}
        </ul>
      )}
      {job.summary && <p>{job.summary}</p>}
    </div>
  )
}
