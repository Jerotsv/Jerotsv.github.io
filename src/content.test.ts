import { describe, expect, it } from 'vitest'
import { contact, content, pdfFileName, pdfHref } from './content'

/** Describe la forma de un valor: claves de objetos y longitud de listas, sin el texto. */
function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape)
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)).map(([k, x]) => [k, shape(x)]))
  }
  return typeof v
}

/** Todas las cadenas de texto de un valor, para buscar en ellas. */
function strings(v: unknown): string[] {
  if (typeof v === 'string') return [v]
  if (Array.isArray(v)) return v.flatMap(strings)
  if (v && typeof v === 'object') return Object.values(v).flatMap(strings)
  return []
}

const all = [...strings(content.es), ...strings(content.en), ...strings(contact)]

/** Nombres de herramientas y empresas de IA que no deben aparecer (en cualquier mayúscula o minúscula). */
export const AI_NAMES = /\b(chat ?gpt|gpt-?\d|openai|claude|anthropic|copilot|cursor|gemini|bard|midjourney|perplexity|mistral|llama|deepseek|grok|windsurf|v0\.dev|lovable|bolt\.new)\b/i

describe('contenido ES/EN', () => {
  it('español e inglés tienen exactamente la misma estructura', () => {
    expect(shape(content.en)).toEqual(shape(content.es))
  })

  it('no hay textos vacíos', () => {
    for (const lang of ['es', 'en'] as const) {
      for (const s of strings(content[lang])) expect(s.trim().length, `texto vacío en ${lang}`).toBeGreaterThan(0)
    }
  })

  it('los identificadores (ids, anclas, enlaces) son iguales en los dos idiomas', () => {
    expect(content.en.spine.map((s) => [s.id, s.target, s.era])).toEqual(content.es.spine.map((s) => [s.id, s.target, s.era]))
    expect(content.en.trajectory.jobs.map((j) => j.id)).toEqual(content.es.trajectory.jobs.map((j) => j.id))
    expect(content.en.projects.main.map((p) => [p.id, p.links.map((l) => l.href)])).toEqual(
      content.es.projects.main.map((p) => [p.id, p.links.map((l) => l.href)]),
    )
  })
})

describe('reglas de contenido', () => {
  it('no aparece ningún teléfono', () => {
    for (const s of all) {
      expect(s, s).not.toMatch(/(\+34|\b[6789]\d{2}[\s.-]?\d{3}[\s.-]?\d{3}\b)/)
      expect(s.toLowerCase(), s).not.toMatch(/tel[eé]fono|\bphone\b|tel:/)
    }
  })

  it('no aparece «Disponible para incorporación»', () => {
    for (const s of all) expect(s.toLowerCase()).not.toContain('disponible para incorporación')
  })

  it('no se nombran herramientas concretas de IA', () => {
    for (const s of all) expect(s, s).not.toMatch(AI_NAMES)
  })

  it('el titular es el acordado y pone el foco en UX/UI', () => {
    expect(content.es.hero.role).toBe('Full Stack Developer Junior · UX/UI')
    expect(content.en.hero.role).toMatch(/Full Stack Developer.*UX\/UI$/)
  })

  it('«Actualidad» va con mayúscula', () => {
    for (const s of strings(content.es)) expect(s).not.toMatch(/\bactualidad\b/)
  })
})

describe('enlaces y contacto', () => {
  it('el correo es válido', () => {
    expect(contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/)
  })

  it('todos los enlaces externos usan https', () => {
    const hrefs = [contact.linkedin, contact.github, ...content.es.projects.main.flatMap((p) => p.links.map((l) => l.href))]
    for (const h of hrefs) expect(h, h).toMatch(/^https:\/\//)
  })

  it('las direcciones que se imprimen en el PDF van sin protocolo', () => {
    for (const p of content.es.projects.main) expect(p.pdfUrl, p.pdfUrl).not.toMatch(/^https?:/)
  })

  it('el CV tiene una ruta por idioma y un nombre de archivo sin acentos', () => {
    expect(pdfHref('es')).toBe('/cv-es.pdf')
    expect(pdfHref('en')).toBe('/cv-en.pdf')
    expect(pdfFileName).toMatch(/^[\x20-\x7E]+\.pdf$/)
  })
})

describe('Toma a toma en el portfolio', () => {
  it.each(['es', 'en'] as const)('tiene caso de estudio con el problema, el diseño y la seguridad de los datos (%s)', (lang) => {
    const p = content[lang].projects.main[1]
    expect(p.id).toBe('toma')
    expect(p.caseStudy!.sections.length).toBe(content.es.projects.main[1].caseStudy!.sections.length)
    expect(p.shots).toHaveLength(3)
    const text = p.caseStudy!.sections.flatMap((s) => [s.h, ...s.p]).join(' ')
    expect(text).toMatch(lang === 'es' ? /pastillero/ : /pillbox/)
    expect(text).toMatch(lang === 'es' ? /no recomienda dosis/ : /doesn’t recommend doses/)
    expect(text).toMatch(lang === 'es' ? /Unión Europea/ : /European Union/)
  })

  it('en el PDF aparece con su dirección corta', () => {
    expect(content.es.projects.main[1].pdfUrl).toBe('jerotsv.github.io/toma-a-toma')
  })
})

describe('Sombra en el portfolio', () => {
  it.each(['es', 'en'] as const)('tiene caso de estudio con problema, decisiones y resultado (%s)', (lang) => {
    const p = content[lang].projects.main[0]
    expect(p.id).toBe('sombra')
    expect(p.caseStudy?.sections.length).toBeGreaterThanOrEqual(4)
    for (const s of p.caseStudy!.sections) {
      expect(s.h.trim()).not.toBe('')
      expect(s.p.length).toBeGreaterThan(0)
    }
  })

  it('el caso de estudio cuenta la v2 en los dos idiomas: España en beta, fuentes y navegación', () => {
    const text = (lang: 'es' | 'en') => content[lang].projects.main[0].caseStudy!.sections.flatMap((s) => [s.h, ...s.p]).join(' ')
    expect(text('es')).toMatch(/OpenStreetMap/)
    expect(text('es')).toMatch(/beta/)
    expect(text('es')).toMatch(/fuentes de agua/)
    expect(text('es')).toMatch(/recalcula/)
    expect(text('es')).toMatch(/cuándo salir/)
    expect(text('en')).toMatch(/when to leave/)
    expect(text('en')).toMatch(/OpenStreetMap/)
    expect(text('en')).toMatch(/beta/)
    expect(text('en')).toMatch(/fountains/)
    expect(text('en')).toMatch(/recalculates/)
    expect(content.es.projects.main[0].caseStudy!.sections).toHaveLength(content.en.projects.main[0].caseStudy!.sections.length)
  })

  it('en el PDF aparece con su dirección corta', () => {
    expect(content.es.projects.main[0].pdfUrl).toBe('jerotsv.github.io/sombra')
  })
})
