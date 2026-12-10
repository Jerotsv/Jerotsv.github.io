// Capturas de Toma a toma (jerotsv.github.io/toma-a-toma) para la tarjeta del proyecto, en tamaño de móvil.
// Se ejecuta a mano cuando la app cambie: node scripts/capture-toma.mjs
// Con la familia de ejemplo de la propia app, a una hora fija (martes 14 de julio de 2026, 14:40),
// para que salgan siempre las mismas tomas: «Ahora», el pastillero de «Casa» y el de «Papás» en modo noche.
import { chromium } from 'playwright'
import { saveWebp } from './webp.mjs'

const URL = process.env.TOMA_URL ?? 'https://jerotsv.github.io/toma-a-toma/'
const AT = new Date('2026-07-14T14:40:00+02:00')

const browser = await chromium.launch({ args: ['--lang=es-ES'] })

async function open(theme) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'es-ES',
    timezoneId: 'Europe/Madrid',
    colorScheme: theme,
    serviceWorkers: 'block',
  })
  await context.addInitScript((th) => {
    localStorage.setItem('toma.lang', '"es"')
    localStorage.setItem('toma.theme', JSON.stringify(th))
  }, theme)
  const page = await context.newPage()
  await page.clock.install({ time: AT })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Probar con una familia de ejemplo' }).click()
  await page.getByRole('navigation', { name: 'Grupos' }).waitFor()
  return { page, context }
}

const shot = async (page, name) => {
  await page.waitForTimeout(400)
  // En la web se ven a unos 160 px de ancho: 360 px basta también en pantallas retina.
  await saveWebp(page, await page.screenshot(), `src/assets/${name}.webp`, 360)
  console.log(`✓ src/assets/${name}.webp`)
}
const tab = (page, name) => page.getByRole('navigation', { name: 'Grupos' }).getByRole('button', { name }).click()

// 1. «Ahora»: lo que toca en todos tus grupos, lo más urgente arriba.
{
  const { page, context } = await open('light')
  await shot(page, 'toma-ahora')
  // 2. El pastillero de «Casa»: lo que ya se dio, «Dar ahora» y la hora de la próxima.
  await tab(page, 'Casa')
  await shot(page, 'toma-pastillero')
  await context.close()
}

// 3. Modo noche: el pastillero de «Papás» para dar las medicinas a oscuras.
{
  const { page, context } = await open('dark')
  await tab(page, 'Papás')
  await shot(page, 'toma-noche')
  await context.close()
}

await browser.close()
