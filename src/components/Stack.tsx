import type { Content } from '../content'
import { Chip, Section } from './ui'

export function Stack({ t }: { t: Content }) {
  return (
    <Section id="stack" title={t.stack.title} sub={t.stack.sub}>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
        {t.stack.groups.map((g) => {
          const ux = g.id === 'ux'
          const ai = g.id === 'ai'
          return (
            <div key={g.id} className={`rounded-xl border p-4 ${ux ? 'border-teal-deep md:row-span-2' : 'border-line'}`}>
              <h3 className={`mb-2.5 text-sm font-medium ${ux ? 'text-teal' : ai ? 'text-amber' : 'text-mute'}`}>{g.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <Chip key={item} tone={ai ? 'ai' : 'default'}>
                    {item}
                  </Chip>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
