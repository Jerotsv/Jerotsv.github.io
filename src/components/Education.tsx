import type { Content } from '../content'
import { Section } from './ui'

export function Education({ t }: { t: Content }) {
  return (
    <Section id="formacion" title={t.education.title} sub={t.education.sub}>
      <ul className="grid gap-x-10 md:grid-cols-2">
        {t.education.items.map((e) => (
          <li key={e.title} className="border-b border-line py-3">
            <p className="font-semibold">{e.title}</p>
            <p className="text-sm text-mute">
              {e.when} · {e.where}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
