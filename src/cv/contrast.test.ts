import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Contraste WCAG entre dos colores #rrggbb.
function contrast(a: string, b: string) {
  const lum = (h: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

describe('colores del CV en PDF (texto sobre blanco)', () => {
  const css = readFileSync('src/cv/cv.css', 'utf8')
  const color = (name: string) => css.match(new RegExp(`--${name}: (#[0-9a-f]{6})`))![1]

  it.each(['tld', 'txt', 'txt2'])('--%s se lee bien (contraste AA, 4.5:1)', (name) => {
    expect(contrast(color(name), '#ffffff')).toBeGreaterThanOrEqual(4.5)
  })
})
