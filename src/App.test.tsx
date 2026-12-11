import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from './App'
import { contact, content } from './content'

function renderIn(lang: 'es' | 'en') {
  window.history.replaceState(null, '', `/?lang=${lang}`)
  return render(<App />)
}

describe('la web', () => {
  it.each(['es', 'en'] as const)('se muestra completa en %s', (lang) => {
    const t = content[lang]
    renderIn(lang)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Jerónimo Tostado')
    expect(document.title).toBe(t.meta.title)
    for (const p of t.projects.main) expect(screen.getAllByText(p.title).length, p.title).toBeGreaterThan(0)
    for (const id of ['proyectos', 'stack', 'formacion', 'contacto']) expect(document.getElementById(id), id).not.toBeNull()
  })

  it('cada enlace interno (#ancla) lleva a un elemento que existe', () => {
    renderIn('es')
    const anchors = [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].map((a) => a.getAttribute('href')!)
    expect(anchors.length).toBeGreaterThan(3)
    for (const href of anchors) if (href !== '#') expect(document.getElementById(href.slice(1)), href).not.toBeNull()
  })

  it('no hay enlaces de teléfono y los externos se abren de forma segura', () => {
    renderIn('es')
    expect(document.querySelector('a[href^="tel:"]')).toBeNull()
    for (const a of document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')) expect(a.rel, a.href).toMatch(/noreferrer|noopener/)
  })

  it('todas las imágenes tienen texto alternativo', () => {
    renderIn('es')
    for (const img of document.querySelectorAll('img')) expect(img.hasAttribute('alt'), img.src).toBe(true)
  })

  it('el contacto usa solo el correo del portfolio', () => {
    renderIn('es')
    const mail = document.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]')
    expect(mail.length).toBeGreaterThan(0)
    for (const a of mail) expect(a.getAttribute('href')).toBe(`mailto:${contact.email}`)
  })

  it('el botón de idioma cambia los textos', async () => {
    const user = userEvent.setup()
    renderIn('es')
    const group = screen.getByRole('group', { name: content.es.nav.langLabel })
    await user.click(within(group).getByRole('button', { name: 'en' }))
    expect(screen.getAllByText(content.en.nav.projects).length).toBeGreaterThan(0)
    expect(document.documentElement.lang).toBe('en')
  })

  it('el enlace de descarga del CV apunta al PDF del idioma', () => {
    renderIn('en')
    const links = [...document.querySelectorAll<HTMLAnchorElement>('a[href$=".pdf"]')].map((a) => a.getAttribute('href'))
    expect(links).toContain('/cv-en.pdf')
    expect(links).not.toContain('/cv-es.pdf')
  })

  it('pulsar Contacto no rompe si el navegador no deja usar el portapapeles', async () => {
    const user = userEvent.setup()
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('no')) }, configurable: true })
    renderIn('es')
    await user.click(screen.getAllByRole('link', { name: content.es.hero.write })[0])
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })
})

describe('privacidad', () => {
  it.each(['es', 'en'] as const)('el pie explica qué se cuenta, quién es el responsable y dónde reclamar (%s)', (lang) => {
    const { privacy } = content[lang].footer
    expect(privacy).toContain(contact.email)
    expect(privacy).toMatch(/GoatCounter/)
    expect(privacy).toMatch(/aepd\.es/)
  })
})
