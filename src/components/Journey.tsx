import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Content } from '../content'

/**
 * Línea del tiempo de la cabecera: barra gris con un círculo turquesa por etapa. El tirador
 * (círculo relleno) se arrastra entre etapas y se ajusta a la más cercana al soltarlo. También se puede pulsar
 * un punto o un nombre, y usar el teclado sobre el tirador (flechas, Inicio, Fin).
 */
/** Movimiento horizontal (px) a partir del cual un toque con el dedo se considera arrastre. */
const DRAG_PX = 8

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
  // Puntos repartidos de extremo a extremo: el primero al inicio de la línea, el último al final.
  const pos = (i: number) => `${(i / last) * 100}%`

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
  /**
   * Con el dedo, tocar la pista no mueve nada todavía: puede que quieras desplazar la página.
   * Solo cuenta como arrastre si el dedo se mueve en horizontal; un toque sin moverse elige la etapa.
   */
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const startDrag = (e: PointerEvent) => {
    try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId) } catch { /* sin puntero real */ }
    draggingRef.current = true
    follow(e)
  }
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    if (e.pointerType === 'touch' || e.pointerType === 'pen') { touchStart.current = { x: e.clientX, y: e.clientY }; return }
    startDrag(e)
  }
  const onPointerMove = (e: PointerEvent) => {
    const t0 = touchStart.current
    if (t0 && !draggingRef.current) {
      const dx = Math.abs(e.clientX - t0.x)
      if (dx > DRAG_PX && dx > Math.abs(e.clientY - t0.y)) { touchStart.current = null; startDrag(e) }
      return
    }
    if (draggingRef.current) follow(e)
  }
  const finish = () => {
    draggingRef.current = false
    touchStart.current = null
    setDragX(null)
  }
  const onPointerUp = (e: PointerEvent) => {
    if (touchStart.current) { follow(e); finish(); return } // un toque: elige la etapa tocada
    if (!draggingRef.current) return
    follow(e)
    finish()
    handleRef.current?.focus({ preventScroll: true })
  }
  // Si el navegador se queda el gesto (p. ej. para desplazar la página), no se salta a ninguna etapa:
  // el tirador vuelve a la que estaba elegida.
  const onPointerCancel = () => finish()

  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowRight: Math.min(active + 1, last), ArrowUp: Math.min(active + 1, last), ArrowLeft: Math.max(active - 1, 0), ArrowDown: Math.max(active - 1, 0), Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
  }

  const handleX = dragX ?? xs[active]
  const dragging = dragX !== null

  return (
    <div className="mt-11 rounded-[14px] border border-line bg-ink-900 px-4 pb-5 pt-3 sm:px-6">
      {/* Pista: se puede arrastrar en cualquier punto de esta franja */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        className={`relative touch-pan-y select-none py-3 ${dragging ? 'cursor-grabbing' : 'cursor-pointer'}`}
      >
        {/* Raíl: la línea va del primer al último punto; cada punto es una etapa. */}
        <div className="relative mx-[11px] h-[22px]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[9px] h-1 rounded-full bg-retail"
          />
          {stages.map((s, i) => (
            <span
              key={s.id}
              ref={(el) => {
                markerRefs.current[i] = el
              }}
              aria-hidden="true"
              style={{ left: pos(i) }}
              className="absolute top-[3px] block size-4 -translate-x-1/2 rounded-full border-[3px] border-teal bg-ink-900"
            />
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
          className={`absolute top-[14px] size-5 -translate-x-1/2 rounded-full bg-teal shadow-[0_0_0_6px_rgb(121_199_195/.22)] ${dragging ? 'scale-110 cursor-grabbing' : 'cursor-grab transition-[left,transform] duration-300 ease-out motion-reduce:transition-none'} ${
            xs.length ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ left: handleX ?? 0 }}
        />
      </div>

      {/* Nombres bajo cada punto: también se pueden pulsar */}
      <div className="relative mx-[11px] h-6 sm:h-11">
        {stages.map((s, i) => {
          const selected = i === active
          // El primero se alinea a la izquierda, el último a la derecha y los demás centrados en su punto.
          const align = i === 0 ? '-ml-[11px] items-start text-left' : i === last ? '-translate-x-[calc(100%-11px)] items-end text-right' : '-translate-x-1/2 items-center text-center'
          return (
            <button
              key={s.id}
              type="button"
              tabIndex={-1}
              onClick={() => setActive(i)}
              style={{ left: pos(i) }}
              className={`group absolute top-0 flex flex-col whitespace-nowrap ${align}`}
            >
              <span className={`text-[13px] text-mute ${selected ? 'max-sm:font-semibold max-sm:text-fg' : ''}`}>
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
        // Sin aria-live: el tirador ya anuncia la etapa (aria-valuetext); si no, se oiría dos veces.
        role="region"
        aria-label={`${stage.label}, ${stage.range}`}
        className="mt-5 animate-[stage-in_.25s_ease-out] rounded-xl border border-line bg-ink-800/60 px-4 py-4 motion-reduce:animate-none sm:px-5"
      >
        <p className="mb-1 text-[13px] text-mute sm:hidden">
          {stage.label} · {stage.range}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-[17px] font-semibold">
            {stage.role}
            <span className="ml-2 text-[15px] font-normal text-mute">· {stage.duration}</span>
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
