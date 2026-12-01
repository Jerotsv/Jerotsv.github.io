import type { Content, Job } from '../content'
import { Rich } from '../lib/rich'
import { Section, Tag } from './ui'

export function Trajectory({ t }: { t: Content }) {
  const [current, ...past] = t.trajectory.jobs
  const edu = t.trajectory.education

  return (
    <Section id="trayectoria" title={t.trajectory.title}>
      <ol className="timeline">
        <JobItem job={current} />
        <li id="tl-formacion" className="timeline-dot relative mb-8" data-era="dev">
          <p className="text-[13.5px] text-mute">{edu.when}</p>
          <h3 className="mt-0.5 text-[21px] font-bold">{edu.title}</h3>
          <p className="text-[15px] text-teal">{edu.detail}</p>
          <ul className="ml-[18px] mt-2.5 max-w-[70ch] list-disc space-y-1.5 text-mute marker:text-line">
            {edu.items.map((item) => (
              <li key={item}>
                <Rich text={item} strongClass="font-medium text-fg" />
              </li>
            ))}
          </ul>
        </li>
        {past.map((job) => (
          <JobItem key={job.id} job={job} />
        ))}
      </ol>
    </Section>
  )
}

function JobItem({ job }: { job: Job }) {
  const dev = job.era === 'dev'
  return (
    <li id={`tl-${job.id}`} className="timeline-dot relative mb-8 last:mb-0" data-era={job.era}>
      <p className="text-[13.5px] text-mute">
        {job.when} · {job.place}
      </p>
      <h3 className="mt-0.5 text-[21px] font-bold">{job.company}</h3>
      <p className={`text-[15px] ${dev ? 'text-teal' : 'text-mute'}`}>
        {job.role}
        {job.tag && (
          <span className="ml-2 align-[2px]">
            <Tag>{job.tag}</Tag>
          </span>
        )}
      </p>
      {job.bullets.length > 0 && (
        <ul className="ml-[18px] mt-2.5 max-w-[70ch] list-disc space-y-1.5 text-mute marker:text-line">
          {job.bullets.map((b) => (
            <li key={b}>
              <Rich text={b} strongClass="font-medium text-fg" />
            </li>
          ))}
        </ul>
      )}
      {job.summary && <p className="mt-1.5 max-w-[70ch] text-mute">{job.summary}</p>}
    </li>
  )
}
