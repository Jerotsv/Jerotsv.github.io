import type { Content } from '../content'
import { Chip, Section } from './ui'

export function Stack({ t }: { t: Content }) {
  return (
    <Section id="stack" title={t.stack.title}>
      {/* 3 grupos arriba y 2 abajo, todos llenando la fila: rejilla de 6 columnas. */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-6">
        {t.stack.groups.map((g, i) => {
          const ux = g.id === 'ux'
          const ai = g.id === 'ai'
          const span = i < 3 ? 'md:col-span-2' : 'md:col-span-3'
          const lastAlone = i === t.stack.groups.length - 1 && t.stack.groups.length % 2 === 1 ? 'sm:col-span-2' : ''
          return (
            <div key={g.id} className={`rounded-xl border p-4 ${span} ${lastAlone} ${ux ? 'border-teal-deep' : 'border-line'}`}>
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
