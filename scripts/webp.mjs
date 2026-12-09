// Guarda una captura como WebP, reducida al ancho que de verdad se ve en la web (×2 para pantallas retina).
// Usa el propio navegador de Playwright para convertirla: no hace falta instalar nada más.
import { writeFileSync } from 'node:fs'

/** `png`: la captura (Buffer). `max`: ancho máximo en píxeles. */
export async function saveWebp(page, png, path, max, quality = 0.82) {
  const data = await page.evaluate(async ({ src, max, quality }) => {
    const img = new Image()
    img.src = src
    await img.decode()
    const w = Math.min(img.naturalWidth, max)
    const c = document.createElement('canvas')
    c.width = w
    c.height = Math.round((img.naturalHeight * w) / img.naturalWidth)
    const ctx = c.getContext('2d')
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, 0, 0, c.width, c.height)
    return c.toDataURL('image/webp', quality)
  }, { src: `data:image/png;base64,${png.toString('base64')}`, max, quality })
  writeFileSync(path, Buffer.from(data.split(',')[1], 'base64'))
}
