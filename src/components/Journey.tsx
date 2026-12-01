import { useRef, useState, type KeyboardEvent } from 'react'
import type { Content } from '../content'

/**
 * Navegador de etapas de la cabecera: cada etapa es una pestaña con su tramo de barra
 * (gris retail, turquesa desarrollo). Al elegir una se ve su resumen y un enlace a la trayectoria.
 * Teclado: flechas izquierda/derecha, Inicio y Fin.
 */
export function Journey({ t }: { t: Content }) {
  const stages = t.spine
  const [active, setActive] = useState(stages.length - 1)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const stage = stages[active]

  const select = (i: number) => {
    setActive(i)
    tabs.current[i]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const last = stages.length - 1
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select(next)
  }

  return (
    <div className="mt-11 overflow-hidden rounded-[14px] border border-line bg-ink-900">
      <div role="tablist" aria-label={t.journey.label} onKeyDown={onKeyDown} className="grid grid-cols-2 sm:grid-cols-4">
        {stages.map((s, i) => {
          const selected = i === active
          const dev = s.era === 'dev'
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`stage-tab-${s.id}`}
              aria-selected={selected}
              aria-controls="stage-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group relative px-4 pb-3.5 pt-5 text-left transition-colors focus-visible:z-10 sm:px-5 ${
                selected ? 'bg-ink-800' : 'hover:bg-ink-800/50'
              } ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line sm:border-t-0' : ''} ${
                i === 2 ? 'sm:border-l' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 transition-all ${selected ? 'h-1.5' : 'h-1'} ${dev ? 'bg-teal' : 'bg-retail'} ${
                  selected ? '' : 'opacity-60 group-hover:opacity-100'
                }`}
              />
              <span className={`block text-[13px] ${dev ? 'text-teal' : 'text-mute'}`}>{s.range}</span>
              <span className={`mt-0.5 block font-semibold ${selected ? 'text-fg' : 'text-fg/85'}`}>{s.label}</span>
            </button>
          )
        })}
      </div>

      <div
        key={stage.id}
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${stage.id}`}
        className="animate-[stage-in_.25s_ease-out] border-t border-line px-5 py-5 motion-reduce:animate-none sm:px-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-[17px] font-semibold">
            {stage.role}
            <span className={`ml-2 text-[15px] font-normal ${stage.era === 'dev' ? 'text-teal' : 'text-mute'}`}>· {stage.duration}</span>
          </p>
          <a href={`#${stage.target}`} className="inline-flex items-center gap-1 text-[15px] text-teal underline-offset-4 hover:underline">
            {t.journey.cta}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
              <path d="M12 5v14m0 0-5-5m5 5 5-5" />
            </svg>
          </a>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {stage.points.map((p) => (
            <li key={p} className="rounded-lg border border-line px-3 py-1.5 text-[14.5px] text-mute">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
