// Captura la portada de forestadent.studio para la tarjeta del proyecto.
// Se ejecuta a mano cuando la web cambie: node scripts/capture-fstudio.mjs
import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'es-ES' })
await page.goto('https://forestadent.studio/', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.screenshot({ path: 'src/assets/fstudio.jpg', type: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: 1440, height: 900 } })
await browser.close()
console.log('✓ src/assets/fstudio.jpg')
