import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Content } from '../content'

/**
 * Línea del tiempo de la cabecera: barra gris (retail) y turquesa (desarrollo) con un tirador
 * que se arrastra entre etapas y se ajusta a la más cercana al soltarlo. También se puede pulsar
 * un punto o un nombre, y usar el teclado sobre el tirador (flechas, Inicio, Fin).
 */
export function Journey({ t }: { t: Content }) {
  const stages = t.spine
  const last = stages.length - 1
  const [active, setActive] = useState(last)
  const [dragX, setDragX] = useState<number | null>(null)
  const [xs, setXs] = useState<number[]>([])

  const trackRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<HTMLDivElement>(null)
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([])

  const stage = stages[active]
  const firstDev = stages.findIndex((s) => s.era === 'dev')
  const split = `${(firstDev / stages.length) * 100}%`

  // Posición horizontal (px) del centro de cada punto dentro de la pista.
  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const left = track.getBoundingClientRect().left
    setXs(
      markerRefs.current.map((m) => {
        if (!m) return 0
        const r = m.getBoundingClientRect()
        return r.left + r.width / 2 - left
      }),
    )
  }, [])

  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    return () => ro.disconnect()
  }, [measure])

  const nearest = (x: number) => xs.reduce((best, cur, i) => (Math.abs(cur - x) < Math.abs(xs[best] - x) ? i : best), 0)

  const follow = (e: PointerEvent) => {
    const track = trackRef.current
    if (!track || xs.length === 0) return
    const x = Math.min(Math.max(e.clientX - track.getBoundingClientRect().left, xs[0]), xs[last])
    setDragX(x)
    setActive(nearest(x))
  }

  // Ref y no estado: los eventos de puntero pueden llegar antes de que React vuelva a renderizar.
  const draggingRef = useRef(false)

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    draggingRef.current = true
    follow(e)
  }
  const onPointerMove = (e: PointerEvent) => {
    if (draggingRef.current) follow(e)
  }
  const endDrag = (e: PointerEvent) => {
    if (!draggingRef.current) return
    follow(e)
    draggingRef.current = false
    setDragX(null)
    handleRef.current?.focus({ preventScroll: true })
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowRight: Math.min(active + 1, last), ArrowUp: Math.min(active + 1, last), ArrowLeft: Math.max(active - 1, 0), ArrowDown: Math.max(active - 1, 0), Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
  }

  const handleX = dragX ?? xs[active]
  const dragging = dragX !== null
  const dev = stage.era === 'dev'

  return (
    <div className="mt-11 rounded-[14px] border border-line bg-ink-900 px-4 pb-5 pt-3 sm:px-6">
      {/* Pista: se puede arrastrar en cualquier punto de esta franja */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`relative touch-pan-y select-none py-3 ${dragging ? 'cursor-grabbing' : 'cursor-pointer'}`}
      >
        <div
          aria-hidden="true"
          className="absolute left-2 right-0 top-[21px] h-1 rounded-full"
          style={{ background: `linear-gradient(90deg, var(--color-retail) 0 ${split}, var(--color-teal) ${split} 100%)` }}
        />
        <span aria-hidden="true" className="absolute -right-1 top-[17px] size-3 rounded-full border-2 border-teal bg-ink-900" />

        <div className="relative grid grid-cols-4">
          {stages.map((s, i) => (
            <span key={s.id} className="grid h-[22px] w-[22px] place-items-center">
              <span
                ref={(el) => {
                  markerRefs.current[i] = el
                }}
                aria-hidden="true"
                className={`block size-4 rounded-full border-[3px] bg-ink-900 ${s.era === 'dev' ? 'border-teal' : 'border-retail'}`}
              />
            </span>
          ))}
        </div>

        {/* Tirador */}
        <div
          ref={handleRef}
          role="slider"
          tabIndex={0}
          aria-label={t.journey.label}
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={active}
          aria-valuetext={`${stage.label}, ${stage.range}`}
          onKeyDown={onKeyDown}
          className={`absolute top-[11px] grid size-[26px] -translate-x-1/2 place-items-center rounded-full ${
            dev ? 'bg-teal shadow-[0_0_0_7px_rgb(121_199_195/.22)]' : 'bg-retail shadow-[0_0_0_7px_rgb(108_127_143/.3)]'
          } ${dragging ? 'scale-110 cursor-grabbing' : 'cursor-grab transition-[left,transform] duration-300 ease-out motion-reduce:transition-none'} ${
            xs.length ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ left: handleX ?? 0 }}
        >
          <span aria-hidden="true" className="flex gap-[3px]">
            <i className="block h-2.5 w-[2px] rounded bg-ink-950/70" />
            <i className="block h-2.5 w-[2px] rounded bg-ink-950/70" />
          </span>
        </div>
      </div>

      {/* Nombres: también se pueden pulsar */}
      <div className="grid grid-cols-4">
        {stages.map((s, i) => {
          const selected = i === active
          const isDev = s.era === 'dev'
          return (
            <button
              key={s.id}
              type="button"
              tabIndex={-1}
              onClick={() => setActive(i)}
              className="group flex flex-col items-start pr-2 text-left"
            >
              <span className={`text-[13px] ${isDev ? 'text-teal' : 'text-mute'} ${selected ? 'max-sm:font-semibold' : ''}`}>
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
            </button>
          )
        })}
      </div>

      <div
        key={stage.id}
        role="region"
        aria-live="polite"
        aria-label={`${stage.label}, ${stage.range}`}
        className="mt-5 animate-[stage-in_.25s_ease-out] rounded-xl border border-line bg-ink-800/60 px-4 py-4 motion-reduce:animate-none sm:px-5"
      >
        <p className={`mb-1 text-[13px] sm:hidden ${dev ? 'text-teal' : 'text-mute'}`}>
          {stage.label} · {stage.range}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-[17px] font-semibold">
            {stage.role}
            <span className={`ml-2 text-[15px] font-normal ${dev ? 'text-teal' : 'text-mute'}`}>· {stage.duration}</span>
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
