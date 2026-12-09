import { describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { Nav, SECTIONS } from './Nav'
import { content } from '../content'

/** Pone cada sección a una altura (px desde arriba de la pantalla). */
function place(tops: Record<string, number>) {
  for (const id of SECTIONS) {
    let el = document.getElementById(id)
    if (!el) { el = document.createElement('section'); el.id = id; document.body.append(el) }
    el.getBoundingClientRect = () => ({ top: tops[id] ?? 5000 }) as DOMRect
  }
}

describe('menú', () => {
  it('incluye la trayectoria y todas las secciones', () => {
    place({})
    render(<Nav t={content.es} lang="es" onLang={vi.fn()} />)
    for (const label of ['Trayectoria', 'Proyectos', 'Stack', 'Formación', 'Contacto']) expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
  })

  it('marca la sección que estás leyendo', async () => {
    vi.stubGlobal('innerHeight', 1000)
    // una página larga: no estás al final (allí se marca siempre «Contacto»)
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 10000 })
    place({ trayectoria: -800, proyectos: 200, stack: 900 })
    render(<Nav t={content.es} lang="es" onLang={vi.fn()} />)
    expect(screen.getByRole('link', { name: 'Proyectos' })).toHaveAttribute('aria-current', 'location')
    place({ trayectoria: -2000, proyectos: -1000, stack: 100 })
    await act(async () => { window.dispatchEvent(new Event('scroll')); await new Promise((r) => requestAnimationFrame(() => r(null))) })
    expect(screen.getByRole('link', { name: 'Stack' })).toHaveAttribute('aria-current', 'location')
    expect(screen.getByRole('link', { name: 'Proyectos' })).not.toHaveAttribute('aria-current')
    vi.unstubAllGlobals()
  })
})
