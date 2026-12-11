import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const workflow = (f: string) => readFileSync(resolve(process.cwd(), '.github/workflows', f), 'utf8')

describe('GitHub Actions', () => {
  it.each(['deploy.yml', 'comprobar.yml'])('%s pasa los tests y comprueba que el CV cabe en un A4', (f) => {
    const w = workflow(f)
    expect(w).toMatch(/npm (run check|test)/)
    expect(w).toContain('npm run build')
    expect(w).toContain('npm run pdf')
  })

  it('el PDF se genera etiquetado (accesible) y falla si no cabe', () => {
    const script = readFileSync(resolve(process.cwd(), 'scripts/generate-pdf.mjs'), 'utf8')
    expect(script).toMatch(/tagged: true/)
    expect(script).toContain('no cabe en una página A4')
  })
})
