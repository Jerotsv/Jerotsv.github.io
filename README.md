# jerotsv.github.io

Portfolio personal de Jerónimo Tostado: una sola página en español e inglés, con CV descargable en PDF (A4, una página).

React · TypeScript · Tailwind CSS 4 · Vite · Playwright (PDF) · GitHub Pages

## Cómo se edita

- **Textos (ES/EN):** `src/content.ts`. La web y el PDF leen de aquí.
- **Web:** `src/components/`
- **PDF:** `src/cv/` (hoja A4 en `cv.html`)

## Comandos

```bash
npm install
npx playwright install chromium   # solo la primera vez
npm run dev                        # desarrollo en http://localhost:5173
npm run check                      # tipos + ESLint + tests
npm run build:all                  # web + dist/cv-es.pdf + dist/cv-en.pdf
node scripts/capture-sombra.mjs    # actualiza las capturas de Sombra
node scripts/capture-toma.mjs      # actualiza las capturas de Toma a toma
node scripts/capture-fstudio.mjs   # actualiza la captura de forestadent.studio
```

`npm run pdf` falla si el CV no cabe en una página A4.

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: compila, genera los PDF y publica en GitHub Pages.

Analítica (opcional): crea una variable de repositorio `GOATCOUNTER_CODE` con el código de tu cuenta de GoatCounter.

La web no es indexable: `noindex, nofollow` en el HTML y los PDF bloqueados en `robots.txt`.

## Licencia

Todos los derechos reservados: código, textos, foto, CV y capturas © Jerónimo Tostado. F·STUDIO y Forestadent son marcas de su titular; las capturas se muestran con su permiso. Las fuentes (Bricolage Grotesque, JetBrains Mono, Newsreader) son de licencia SIL Open Font License.
