// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Projects } from './Projects'
import { content } from '../content'

describe('proyectos', () => {
  it('Sombra es el primer proyecto', () => {
    expect(content.es.projects.main[0].id).toBe('sombra')
    expect(content.en.projects.main[0].id).toBe('sombra')
    render(<Projects t={content.es} />)
    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles[0]).toBe('Sombra')
  })

  it('Sombra muestra sus tres capturas de móvil a la vez, con texto alternativo', () => {
    render(<Projects t={content.es} />)
    const card = screen.getByRole('article', { name: 'Sombra' })
    const imgs = within(card).getAllByRole('img')
    expect(imgs).toHaveLength(3)
    for (const img of imgs) expect(img.getAttribute('alt')).toMatch(/^Sombra: /)
    // ruta en Madrid, navegación en 3D y el resto de España (beta)
    expect(imgs.map((i) => i.getAttribute('alt')).join(' ')).toMatch(/Sol al Prado.*3D.*Sevilla/)
  })

  it('enlaza a la app publicada y al código', () => {
    render(<Projects t={content.es} />)
    const card = screen.getByRole('article', { name: 'Sombra' })
    expect(within(card).getByRole('link', { name: 'Abrir la app' })).toHaveAttribute('href', 'https://jerotsv.github.io/sombra/')
    expect(within(card).getByRole('link', { name: 'Ver código' })).toHaveAttribute('href', 'https://github.com/Jerotsv/sombra')
  })

  it.each(['es', 'en'] as const)('el caso de estudio se abre y se cierra (%s)', async (lang) => {
    const t = content[lang]
    const cs = t.projects.main[0].caseStudy!
    render(<Projects t={t} />)
    const toggle = within(screen.getByRole('article', { name: 'Sombra' })).getByRole('button', { name: cs.open })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('heading', { name: cs.sections[0].h })).toBeNull()
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    for (const s of cs.sections) expect(screen.getByRole('heading', { name: s.h })).toBeInTheDocument()
    await userEvent.click(toggle)
    expect(screen.queryByRole('heading', { name: cs.sections[0].h })).toBeNull()
  })

  it('Toma a toma es el segundo proyecto, destacado como Sombra: tres capturas, enlaces y caso de estudio', async () => {
    expect(content.es.projects.main[1].id).toBe('toma')
    expect(content.en.projects.main[1].id).toBe('toma')
    render(<Projects t={content.es} />)
    const card = screen.getByRole('article', { name: 'Toma a toma' })
    const imgs = within(card).getAllByRole('img')
    expect(imgs).toHaveLength(3)
    for (const img of imgs) expect(img.getAttribute('alt')).toMatch(/^Toma a toma: /)
    expect(imgs.map((i) => i.getAttribute('alt')).join(' ')).toMatch(/Ahora.*pastillero.*modo noche/)
    expect(within(card).getByRole('link', { name: 'Abrir la app' })).toHaveAttribute('href', 'https://jerotsv.github.io/toma-a-toma/')
    expect(within(card).getByRole('link', { name: 'Ver código' })).toHaveAttribute('href', 'https://github.com/Jerotsv/toma-a-toma')
    const toggle = within(card).getByRole('button', { name: 'Caso de estudio' })
    await userEvent.click(toggle)
    expect(within(card).getByRole('heading', { name: 'Datos de salud' })).toBeInTheDocument()
  })

  it('los demás proyectos siguen con su galería', () => {
    render(<Projects t={content.es} />)
    expect(screen.getByRole('article', { name: 'Tostado Sánchez' })).toBeInTheDocument()
    expect(screen.getByRole('article', { name: 'F·STUDIO by Forestadent' })).toBeInTheDocument()
  })
})
