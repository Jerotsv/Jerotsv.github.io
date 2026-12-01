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
    const overflow = await page.evaluate(() => {
      const body = document.querySelector('.body')
      if (!body) return 'no se encontró .body'
      const over = [...body.children].find((c) => c.scrollHeight > body.clientHeight)
      return over ? `${over.scrollHeight}px > ${body.clientHeight}px` : null
    })
    if (overflow) throw new Error(`El CV (${lang}) no cabe en una página A4: ${overflow}`)

    await page.pdf({
      path: `dist/cv-${lang}.pdf`,
      format: 'A4',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      pageRanges: '1',
    })
    console.log(`✓ dist/cv-${lang}.pdf`)
    await page.close()
  }
} finally {
  await browser.close()
  await new Promise((resolve) => server.httpServer.close(resolve))
}
