// Captura la portada de forestadent.studio para la tarjeta del proyecto.
// Se ejecuta a mano cuando la web cambie: node scripts/capture-fstudio.mjs
import { chromium } from 'playwright'
import { saveWebp } from './webp.mjs'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'es-ES' })
await page.goto('https://forestadent.studio/', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await saveWebp(page, await page.screenshot({ clip: { x: 0, y: 0, width: 1440, height: 900 } }), 'src/assets/fstudio.webp', 1100)
await browser.close()
console.log('✓ src/assets/fstudio.webp')
