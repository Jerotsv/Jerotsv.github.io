import type { Content, EducationItem } from '../content'
import { Chip, Section, Tag } from './ui'

export function Education({ t }: { t: Content }) {
  const degrees = t.education.items.filter((e) => e.kind === 'degree')
  const courses = t.education.items.filter((e) => e.kind === 'course')

  return (
    <Section id="formacion" title={t.education.title} sub={t.education.sub}>
      <h3 className="mb-3 text-sm font-medium text-mute">{t.education.degrees}</h3>
      <div className="grid gap-3.5 md:grid-cols-2">
        {degrees.map((e) => (
          <EduCard key={e.title} item={e} t={t} large />
        ))}
      </div>
      <h3 className="mb-3 mt-8 text-sm font-medium text-mute">{t.education.courses}</h3>
      <div className="grid gap-3.5 md:grid-cols-3">
        {courses.map((e) => (
          <EduCard key={e.title} item={e} t={t} />
        ))}
      </div>
    </Section>
  )
}

function EduCard({ item, t, large = false }: { item: EducationItem; t: Content; large?: boolean }) {
  return (
    <article
      className={`flex flex-col gap-2 rounded-[14px] border p-5 ${
        item.current ? 'border-teal-deep bg-ink-900' : 'border-line'
      }`}
    >
      <p className="flex flex-wrap items-center gap-2 text-[13.5px] text-mute">
        {item.when}
        {item.current && <Tag tone="teal">{t.education.current}</Tag>}
      </p>
      <h4 className={`font-bold leading-snug ${large ? 'text-[19px]' : 'text-[17px]'}`}>{item.title}</h4>
      <p className="text-[15px] text-mute">{item.where}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
        {item.topics.map((topic) => (
          <Chip key={topic}>{topic}</Chip>
        ))}
      </div>
    </article>
  )
}
