# Portfolio de Jerónimo Tostado

Web de una sola página en https://jerotsv.github.io (repositorio `Jerotsv/Jerotsv.github.io`), con CV en PDF de una página generado automáticamente con el mismo estilo.

## Stack y comandos

- Vite 6 con dos entradas (`index.html` = la web, `cv.html` = la hoja A4 del CV), React 18, TypeScript, Tailwind v4 (tokens en `@theme` de `src/index.css`), fuentes de fontsource (Bricolage Grotesque, JetBrains Mono, Newsreader cursiva).
- `npm run dev` · `npm run build` · `npm run pdf` (Playwright imprime `dist/cv-es.pdf` y `dist/cv-en.pdf` y falla si algo se sale del A4 con menos de 6 mm de margen) · `npm run build:all`.
- Publicación: `.github/workflows/deploy.yml` construye, genera los PDF y publica en GitHub Pages en cada push a `main`. Estadísticas opcionales con GoatCounter (variable de repositorio `GOATCOUNTER_CODE`; inactivas si no existe).

## Dónde está cada cosa

- `src/content.ts`: **todo el texto ES/EN** y los datos de contacto. Los cambios de contenido van aquí.
- `src/components/`: secciones de la web (Nav con scrollspy, Hero, Journey = línea del tiempo interactiva arrastrable, Trajectory, Projects con galerías, Stack, Education, Footer).
- `src/cv/`: la hoja A4 del CV (`CvPage.tsx`, `cv.css`).
- `scripts/generate-pdf.mjs`: genera los PDF. El archivo descargado se llama "Jeronimo Tostado CV.pdf".

## Reglas de contenido

- **Sin teléfono** en ningún sitio (también se borró del historial de git). Contacto solo por correo, LinkedIn y GitHub.
- Sin la línea "Disponible para incorporación", sin la línea del tiempo en el PDF y sin nombres de herramientas concretas de IA en los textos.
- Prácticas en Forestadent (oct.–dic. 2026): Forestadent confirmó que el contenido puede quedarse. Sin nombres internos.
- La web **no se indexa** (`meta robots noindex,nofollow`; `robots.txt` bloquea los PDF y `cv.html`).
- Titular: "Full Stack Developer Junior · UX/UI". El foco es UX/UI.
- "Actualidad" con mayúscula. Fechas tomadas del CV original del autor.

## Próximo cambio previsto

Añadir **Sombra** (https://github.com/Jerotsv/sombra, rutas a pie por la sombra) como **primer** proyecto destacado, con su caso de estudio, cuando esté terminada.

## Commits

Identidad de git: "Jerónimo Tostado" <187495925+Jerotsv@users.noreply.github.com>. Mensajes en español. El autor habla español y tiene perfil UX/UI: explica las decisiones técnicas en lenguaje claro.
