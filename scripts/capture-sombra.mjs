// Capturas de Sombra (jerotsv.github.io/sombra) para la tarjeta del proyecto, en tamaño de móvil.
// Se ejecuta a mano cuando la app cambie: node scripts/capture-sombra.mjs
// Ruta de ejemplo: Puerta del Sol → Museo del Prado, 15 de julio a las 18:30 (cuando más se nota la sombra).
import { chromium } from 'playwright'

const URL = 'https://jerotsv.github.io/sombra/'
const SOL = [-3.7035, 40.4169]
const PRADO = [-3.6921, 40.4138]

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--lang=es-ES'] })
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'es-ES',
  timezoneId: 'Europe/Madrid',
  geolocation: { longitude: SOL[0], latitude: SOL[1] },
  permissions: ['geolocation'],
})
// Sin contar estas visitas en las estadísticas.
await context.route(/goatcounter|gc\.zgo\.at/, (r) => r.abort())
await context.addInitScript(([from, to]) => {
  localStorage.setItem('sombra.lang', 'es')
  localStorage.setItem('sombra.last', JSON.stringify({ from: { label: 'Puerta del Sol', p: from }, to: { label: 'Museo del Prado', p: to } }))
}, [SOL, PRADO])

const page = await context.newPage()
await page.goto(URL, { waitUntil: 'networkidle' })
await page.fill('input[type=datetime-local]', '2027-07-15T18:30')
await page.locator('input[type=datetime-local]').blur()
await page.getByRole('button', { name: 'Empezar ruta' }).waitFor({ timeout: 60000 })
await page.waitForTimeout(2500)

const shot = async (name) => {
  await page.screenshot({ path: `src/assets/${name}.jpg`, type: 'jpeg', quality: 82 })
  console.log(`✓ src/assets/${name}.jpg`)
}

// 1. Resultado: % de sombra, tiempo y comparación con la más corta.
await shot('sombra-ruta')
// 2. Panel plegado: el mapa entero con las sombras y la ruta (blanco = sombra, amarillo = sol).
await page.getByRole('button', { name: 'Ocultar panel' }).click()
await page.waitForTimeout(1800)
await shot('sombra-mapa')
// 3. «Cómo funciona»: cómo se calcula, fuentes y licencias.
await page.getByRole('button', { name: 'Mostrar panel' }).click()
await page.getByRole('link', { name: 'Cómo funciona' }).click()
await page.waitForTimeout(600)
await shot('sombra-como-funciona')

await browser.close()
