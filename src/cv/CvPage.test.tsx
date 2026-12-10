import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { CvPage } from './CvPage'
import { contact, content } from '../content'

describe('hoja del CV (PDF)', () => {
  it.each(['es', 'en'] as const)('incluye lo esencial en %s', (lang) => {
    const t = content[lang]
    const { container } = render(<CvPage t={t} />)
    const text = container.textContent ?? ''
    expect(text).toContain('Jerónimo Tostado')
    expect(text).toContain(contact.email)
    for (const j of t.trajectory.jobs) expect(text, j.company).toContain(j.company)
    for (const p of t.projects.main) expect(text, p.title).toContain(p.title)
  })

  it('no incluye teléfono', () => {
    const { container } = render(<CvPage t={content.es} />)
    expect(container.textContent).not.toMatch(/\+34|\b[6789]\d{8}\b/)
  })

  it('las direcciones de los proyectos solo se parten por las barras', () => {
    const { container } = render(<CvPage t={content.es} />)
    const sombra = [...container.querySelectorAll('.proj .u')].find((u) => u.textContent === 'jerotsv.github.io/sombra')!
    expect(sombra).toBeTruthy()
    expect(sombra.querySelectorAll('wbr')).toHaveLength(1)
  })

  it.each(['es', 'en'] as const)('lista los cuatro proyectos, con Toma a toma el segundo (%s)', (lang) => {
    const { container } = render(<CvPage t={content[lang]} />)
    const titles = [...container.querySelectorAll('.proj > div > b')].map((b) => b.textContent)
    expect(titles).toEqual(['Sombra', 'Toma a toma', 'F·STUDIO by Forestadent', 'Tostado Sánchez'])
    expect(container.textContent).toContain('jerotsv.github.io/toma-a-toma')
  })
})
