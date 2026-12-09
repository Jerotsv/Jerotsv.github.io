// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

// analytics.ts lee el código al cargarse: se importa de nuevo en cada test.
async function load(code: string | undefined, host = 'jerotsv.github.io') {
  vi.resetModules()
  vi.stubEnv('VITE_GOATCOUNTER_CODE', code ?? '')
  vi.spyOn(window, 'location', 'get').mockReturnValue({ ...window.location, hostname: host })
  return import('./analytics')
}

const counterScript = () => document.head.querySelector<HTMLScriptElement>('script[data-goatcounter]')

afterEach(() => {
  vi.unstubAllEnvs()
  counterScript()?.remove()
  delete window.goatcounter
})

describe('contador de visitas (GoatCounter)', () => {
  it('con código, carga el contador del portfolio', async () => {
    const { loadAnalytics } = await load('jerotsv-portfolio')
    loadAnalytics()
    expect(counterScript()?.dataset.goatcounter).toBe('https://jerotsv-portfolio.goatcounter.com/count')
    expect(counterScript()?.src).toBe('https://gc.zgo.at/count.js')
  })

  it('sin código, no carga nada', async () => {
    const { loadAnalytics } = await load(undefined)
    loadAnalytics()
    expect(counterScript()).toBeNull()
  })

  it('en local (npm run dev) no cuenta', async () => {
    const { loadAnalytics } = await load('jerotsv-portfolio', 'localhost')
    loadAnalytics()
    expect(counterScript()).toBeNull()
  })

  it('registra la descarga del CV como evento', async () => {
    const { track } = await load('jerotsv-portfolio')
    const count = vi.fn()
    window.goatcounter = { count }
    track('cv-download-es')
    expect(count).toHaveBeenCalledWith({ path: 'cv-download-es', title: 'cv-download-es', event: true })
  })

  it('si el contador está bloqueado (bloqueador de anuncios), no falla', async () => {
    const { track } = await load('jerotsv-portfolio')
    expect(() => track('cv-download-es')).not.toThrow()
  })
})

describe('código de GoatCounter', () => {
  it('solo acepta un subdominio (nada que cambie la dirección del script)', async () => {
    const { validCode } = await import('./analytics')
    expect(validCode('jerotsv-portfolio')).toBe(true)
    expect(validCode('evil.com/x')).toBe(false)
    expect(validCode('a@b')).toBe(false)
    expect(validCode(undefined)).toBe(false)
  })
})
