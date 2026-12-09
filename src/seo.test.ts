import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const read = (f: string) => readFileSync(resolve(process.cwd(), f), 'utf8')

describe('la web no se indexa', () => {
  it.each(['index.html', 'cv.html'])('%s lleva noindex', (f) => {
    expect(read(f)).toMatch(/<meta name="robots" content="noindex, nofollow"/)
  })

  it('robots.txt bloquea los PDF y la hoja del CV, pero no la web', () => {
    const r = read('public/robots.txt')
    for (const p of ['/cv-es.pdf', '/cv-en.pdf', '/cv.html']) expect(r).toContain(`Disallow: ${p}`)
    expect(r).not.toMatch(/^Disallow: \/\s*$/m)
  })
})
