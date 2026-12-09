import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Journey } from './Journey'
import { content } from '../content'

const t = content.es
const last = t.spine.length - 1

// jsdom no mide nada: cada punto está a «left %» de una pista de 300 px.
beforeEach(() => {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const left = parseFloat((this as HTMLElement).style?.left || '0') * 3
    return { left, right: left, width: 0, height: 0, top: 0, bottom: 0, x: left, y: 0, toJSON: () => ({}) } as DOMRect
  })
})
afterEach(() => vi.restoreAllMocks())

/** Un evento de puntero (jsdom no tiene PointerEvent): ratón por defecto, o dedo. */
function pointer(el: Element, type: string, clientX: number, clientY = 0, pointerType = 'mouse') {
  const e = new MouseEvent(type, { bubbles: true, clientX, clientY, button: 0 })
  Object.defineProperty(e, 'pointerType', { value: pointerType })
  Object.defineProperty(e, 'pointerId', { value: 1 })
  fireEvent(el, e)
}

const track = () => screen.getByRole('slider').parentElement!
const now = () => Number(screen.getByRole('slider').getAttribute('aria-valuenow'))

describe('línea del tiempo', () => {
  it('empieza en la etapa actual y se mueve con el teclado', () => {
    render(<Journey t={t} />)
    expect(now()).toBe(last)
    fireEvent.keyDown(screen.getByRole('slider'), { key: 'Home' })
    expect(now()).toBe(0)
    fireEvent.keyDown(screen.getByRole('slider'), { key: 'ArrowRight' })
    expect(now()).toBe(1)
  })

  it('con el ratón, pulsar en la pista va a la etapa más cercana', () => {
    render(<Journey t={t} />)
    pointer(track(), 'pointerdown', 2)
    pointer(track(), 'pointerup', 2)
    expect(now()).toBe(0)
  })

  it('con el dedo, desplazar la página en vertical no cambia de etapa', () => {
    render(<Journey t={t} />)
    pointer(track(), 'pointerdown', 2, 0, 'touch')
    pointer(track(), 'pointermove', 4, 60, 'touch')
    pointer(track(), 'pointercancel', 0, 0, 'touch') // el navegador se queda el gesto para desplazar
    expect(now()).toBe(last)
  })

  it('con el dedo, un toque sin moverse elige la etapa', () => {
    render(<Journey t={t} />)
    pointer(track(), 'pointerdown', 2, 0, 'touch')
    pointer(track(), 'pointerup', 2, 0, 'touch')
    expect(now()).toBe(0)
  })

  it('si se cancela un arrastre, no salta a otra etapa', () => {
    render(<Journey t={t} />)
    pointer(track(), 'pointerdown', 300)
    pointer(track(), 'pointercancel', 0)
    expect(now()).toBe(last)
  })

  it('la etapa se anuncia una sola vez (por el tirador, no también por el panel)', () => {
    const { container } = render(<Journey t={t} />)
    expect(container.querySelector('[aria-live]')).toBeNull()
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', `${t.spine[last].label}, ${t.spine[last].range}`)
  })
})
