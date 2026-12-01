import foto from '../assets/foto.jpg'
import { contact, type Content, type Job } from '../content'
import { Rich } from '../lib/rich'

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
              <div className="status">{t.hero.status}</div>
            </div>
          </div>
          <div className="contact">
            <b>{contact.email}</b>
            <br />
            {contact.phone}
            <br />
            {contact.linkedinLabel}
            <br />
            {contact.githubLabel}
            <br />
            {contact.site}
          </div>
        </div>
        <p className="quote">{t.hero.quote}</p>
        <p className="lead">{t.hero.lead}</p>
        <div className="spine">
          <div className="bar" />
          <div className="yrs">
            {t.spine.map((s) => (
              <div key={s.year}>
                <b>{s.year}</b> {s.label}
              </div>
            ))}
          </div>
        </div>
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
                <span className="u">{p.pdfUrl}</span>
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
