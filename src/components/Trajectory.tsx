import type { Content, Job } from '../content'
import { Rich } from '../lib/rich'
import { Section, Tag } from './ui'

export function Trajectory({ t }: { t: Content }) {
  const now = t.trajectory.now

  return (
    <Section id="trayectoria" title={t.trajectory.title} sub={t.trajectory.sub}>
      <ol className="timeline">
        <li className="timeline-dot timeline-now relative mb-8" data-era="dev">
          <p className="text-[15px] text-mute">
            <strong className="mr-2 font-bold text-teal">{now.label}</strong>
            {now.text}{' '}
            <a href="#formacion" className="whitespace-nowrap text-teal underline-offset-4 hover:underline">
              {now.link}
            </a>
          </p>
        </li>
        {t.trajectory.jobs.map((job) => (
          <JobItem key={job.id} job={job} />
        ))}
      </ol>
    </Section>
  )
}

function JobItem({ job }: { job: Job }) {
  const dev = job.era === 'dev'
  return (
    <li className="timeline-dot relative mb-8 last:mb-0" data-era={job.era}>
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
