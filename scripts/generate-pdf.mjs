// Genera dist/cv-es.pdf y dist/cv-en.pdf a partir de dist/cv.html.
// Se ejecuta después de `vite build` (en local y en GitHub Actions).
import { preview } from 'vite'
import { chromium } from 'playwright'

const LANGS = ['es', 'en']
const PORT = 4174

const server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'warn' })
const browser = await chromium.launch()

try {
  for (const lang of LANGS) {
    const page = await browser.newPage()
    await page.goto(`http://localhost:${PORT}/cv.html?lang=${lang}`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)

    // Si el contenido no cabe en un A4, fallamos en vez de publicar un PDF cortado.
    // Se mide el contenido visible más bajo (elementos sin hijos: textos, chips, bordes de tarjeta).
    // No vale comparar scrollHeight de la hoja: cuenta también el relleno vacío de los bloques.
    // y se exige un margen inferior mínimo de 6 mm dentro del A4.
    const overflow = await page.evaluate(() => {
      const sheet = document.querySelector('.page')
      if (!sheet) return 'no se encontró .page'
      const mm = 96 / 25.4
      const limit = sheet.getBoundingClientRect().bottom - 6 * mm
      const leaves = [...sheet.querySelectorAll('*')].filter((el) => el.children.length === 0)
      const lowest = Math.max(...leaves.map((el) => el.getBoundingClientRect().bottom), ...[...sheet.querySelectorAll('.proj > div')].map((el) => el.getBoundingClientRect().bottom))
      return lowest > limit ? `el contenido llega ${((lowest - limit) / mm).toFixed(1)} mm más abajo del margen inferior de 6 mm` : null
    })
    if (overflow) throw new Error(`El CV (${lang}) no cabe en una página A4: ${overflow}`)

    // tagged: PDF accesible (títulos, listas y orden de lectura) para lectores de pantalla y
    // para los programas de selección de personal que leen el CV.
    const pdf = await page.pdf({
      path: `dist/cv-${lang}.pdf`,
      format: 'A4',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      pageRanges: '1',
      tagged: true,
    })
    if (!pdf.includes('/StructTreeRoot')) throw new Error(`El CV (${lang}) no es un PDF accesible (sin etiquetas)`)
    console.log(`✓ dist/cv-${lang}.pdf`)
    await page.close()
  }
} finally {
  await browser.close()
  await new Promise((resolve) => server.httpServer.close(resolve))
}
