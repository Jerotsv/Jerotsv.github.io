// Capturas de Sombra (jerotsv.github.io/sombra) para la tarjeta del proyecto, en tamaño de móvil.
// Se ejecuta a mano cuando la app cambie: node scripts/capture-sombra.mjs
// Rutas de ejemplo el 15 de julio a las 18:30 (cuando más se nota la sombra):
// Puerta del Sol → Museo del Prado (Madrid) y Catedral → Plaza de España (Sevilla, beta).
import { chromium } from 'playwright'
import { saveWebp } from './webp.mjs'

const URL = 'https://jerotsv.github.io/sombra/'
const SOL = [-3.7035, 40.4169]
const PRADO = [-3.6921, 40.4138]
const CATEDRAL = [-5.9931, 37.3858]
const PLAZA_ESPANA = [-5.9869, 37.3772]

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--lang=es-ES'] })

/** Abre la app con una ruta ya elegida, a las 18:30 del 15 de julio, y espera al resultado. */
async function open({ from, to, here = from.p, threeD = false }) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'es-ES',
    timezoneId: 'Europe/Madrid',
    geolocation: { longitude: here[0], latitude: here[1], accuracy: 5 },
    permissions: ['geolocation'],
  })
  // Sin contar estas visitas en las estadísticas.
  await context.route(/goatcounter|gc\.zgo\.at/, (r) => r.abort())
  await context.addInitScript(([f, t, d3]) => {
    localStorage.setItem('sombra.lang', 'es')
    localStorage.setItem('sombra.3d', d3 ? '1' : '0')
    localStorage.setItem('sombra.last', JSON.stringify({ from: f, to: t }))
  }, [from, to, threeD])
  const page = await context.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.fill('input[type=datetime-local]', '2027-07-15T18:30')
  await page.locator('input[type=datetime-local]').blur()
  // Fuera de Madrid se descargan los edificios de OpenStreetMap: puede tardar.
  await page.getByRole('button', { name: 'Empezar ruta' }).waitFor({ timeout: 120000 })
  await page.waitForTimeout(2500)
  return { page, context }
}

const shot = async (page, name) => {
  // En la web se ven a unos 160 px de ancho: 360 px basta también en pantallas retina.
  await saveWebp(page, await page.screenshot(), `src/assets/${name}.webp`, 360)
  console.log(`✓ src/assets/${name}.webp`)
}

const madrid = { from: { label: 'Puerta del Sol', p: SOL }, to: { label: 'Museo del Prado', p: PRADO } }

// 1. Resultado: % de sombra, tiempo, comparación con la más corta, «¿A qué hora salgo?» y fuentes cerca.
{
  const { page, context } = await open(madrid)
  await page.getByText(/Si sales a las/).waitFor({ timeout: 60000 })
  await page.waitForTimeout(500)
  await shot(page, 'sombra-ruta')
  await context.close()
}

// 2. Navegando en 3D: el mapa gira hacia donde miras (brújula simulada mirando al este) y el haz.
{
  const { page, context } = await open({ ...madrid, threeD: true })
  await page.getByRole('button', { name: 'Empezar ruta' }).click()
  for (let i = 0; i < 12; i++) {
    await page.evaluate(() => window.dispatchEvent(Object.assign(new Event('deviceorientationabsolute'), { alpha: 265, absolute: true })))
    await page.waitForTimeout(150)
  }
  await page.waitForTimeout(2500)
  await shot(page, 'sombra-navegacion')
  await context.close()
}

// 3. Resto de España (beta): Sevilla, con datos de OpenStreetMap y las fuentes de agua.
{
  const { page, context } = await open({ from: { label: 'Catedral de Sevilla', p: CATEDRAL }, to: { label: 'Plaza de España', p: PLAZA_ESPANA } })
  await shot(page, 'sombra-sevilla')
  await context.close()
}

await browser.close()
