import { useRef, useState, type KeyboardEvent } from 'react'
import type { Content } from '../content'

/**
 * Línea del tiempo de la cabecera: una barra (gris retail, turquesa desarrollo) con un punto
 * por etapa. Cada punto es pulsable y muestra debajo el resumen de esa etapa y un enlace a la
 * trayectoria. Teclado: flechas izquierda/derecha, Inicio y Fin.
 */
export function Journey({ t }: { t: Content }) {
  const stages = t.spine
  const [active, setActive] = useState(stages.length - 1)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const stage = stages[active]
  // Donde empieza la etapa de desarrollo, la barra cambia de gris a turquesa.
  const firstDev = stages.findIndex((s) => s.era === 'dev')
  const split = `${(firstDev / stages.length) * 100}%`

  const select = (i: number) => {
    setActive(i)
    buttons.current[i]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const last = stages.length - 1
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select(next)
  }

  return (
    <div className="mt-11 rounded-[14px] border border-line bg-ink-900 px-4 pb-5 pt-6 sm:px-6">
      <div className="relative">
        {/* La línea */}
        <div
          aria-hidden="true"
          className="absolute left-2 right-0 top-[9px] h-1 rounded-full"
          style={{ background: `linear-gradient(90deg, var(--color-retail) 0 ${split}, var(--color-teal) ${split} 100%)` }}
        />
        {/* Final de la línea: hoy */}
        <span aria-hidden="true" className="absolute -right-1 top-[5px] size-3 rounded-full border-2 border-teal bg-ink-900" />

        <div role="tablist" aria-label={t.journey.label} onKeyDown={onKeyDown} className="relative grid grid-cols-4">
          {stages.map((s, i) => {
            const selected = i === active
            const dev = s.era === 'dev'
            return (
              <button
                key={s.id}
                ref={(el) => {
                  buttons.current[i] = el
                }}
                type="button"
                role="tab"
                id={`stage-tab-${s.id}`}
                aria-selected={selected}
                aria-controls="stage-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className="group flex flex-col items-start rounded-lg pb-1 pr-2 text-left"
              >
                <span className="grid h-[22px] w-[22px] place-items-center">
                  <span
                    aria-hidden="true"
                    className={`block rounded-full border-[3px] transition-all duration-200 motion-reduce:transition-none ${
                      dev ? 'border-teal' : 'border-retail'
                    } ${
                      selected
                        ? `size-[22px] ${dev ? 'bg-teal shadow-[0_0_0_6px_rgb(121_199_195/.2)]' : 'bg-retail shadow-[0_0_0_6px_rgb(108_127_143/.25)]'}`
                        : 'size-4 bg-ink-900 group-hover:scale-125'
                    }`}
                  />
                </span>
                <span
                  className={`mt-2.5 text-[13px] ${dev ? 'text-teal' : 'text-mute'} ${selected ? 'max-sm:font-semibold' : ''}`}
                >
                  <span className="sm:hidden">{s.year}</span>
                  <span className="hidden sm:inline">{s.range}</span>
                </span>
                <span
                  className={`hidden text-[15px] leading-tight sm:block ${
                    selected ? 'font-semibold text-fg' : 'text-fg/75 group-hover:text-fg'
                  }`}
                >
                  {s.label}
                </span>
                <span className="sr-only sm:hidden">{s.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div
        key={stage.id}
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${stage.id}`}
        className="mt-5 animate-[stage-in_.25s_ease-out] rounded-xl border border-line bg-ink-800/60 px-4 py-4 motion-reduce:animate-none sm:px-5"
      >
        <p className={`mb-1 text-[13px] sm:hidden ${stage.era === 'dev' ? 'text-teal' : 'text-mute'}`}>
          {stage.label} · {stage.range}
        </p>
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
