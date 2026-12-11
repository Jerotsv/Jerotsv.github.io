# Portfolio de Jerónimo Tostado

Web de una sola página en https://jerotsv.github.io (repositorio `Jerotsv/Jerotsv.github.io`), con CV en PDF de una página generado automáticamente con el mismo estilo.

## Stack y comandos

- Vite 6 con dos entradas (`index.html` = la web, `cv.html` = la hoja A4 del CV), React 18, TypeScript, Tailwind v4 (tokens en `@theme` de `src/index.css`), fuentes de fontsource (Bricolage Grotesque, JetBrains Mono, Newsreader cursiva).
- `npm run check` = tipos (`typecheck`) + revisión del código (`lint`: ESLint con reglas de accesibilidad jsx-a11y) + tests. Node 22 (`.nvmrc`).
- `npm test` (Vitest + Testing Library, en `src/**/*.test.ts(x)`) · `npm run dev` · `npm run build` · `npm run pdf` (Playwright imprime `dist/cv-es.pdf` y `dist/cv-en.pdf` y falla si algo se sale del A4 con menos de 6 mm de margen o si el PDF no sale etiquetado, es decir, accesible) · `npm run build:all`.
- Publicación: `.github/workflows/deploy.yml` construye, genera los PDF y publica en GitHub Pages en cada push a `main`. Estadísticas con GoatCounter: la variable de repositorio `GOATCOUNTER_CODE` vale `jerotsv-portfolio` (panel en jerotsv-portfolio.goatcounter.com; Sombra usa el sitio `jerots` de la misma cuenta). Sin la variable (o si no es un subdominio válido), no se carga. `comprobar.yml` repite las comprobaciones en cada petición de cambio (p. ej. las de Dependabot), también la del PDF en un A4, sin publicar. No cuenta en localhost. La descarga del CV se registra como evento `cv-download-es`/`-en`.

## Tests

Norma del autor para todos sus proyectos: **cada cambio va con sus tests y `npm test` debe pasar antes de subir**. GitHub Actions ejecuta los tests antes de publicar y, si fallan, no se publica.

- `src/content.test.ts`: ES/EN con la misma estructura, y las reglas de contenido de abajo (sin teléfono, sin «Disponible para incorporación», sin nombres de herramientas de IA, titular, «Actualidad», enlaces https).
- `src/App.test.tsx`: la web completa en los dos idiomas, anclas que existen, imágenes con `alt`, cambio de idioma, enlace al PDF correcto.
- `src/components/Journey.test.tsx` (teclado, ratón, dedo: desplazar la página no cambia de etapa) y `Nav.test.tsx` (secciones y scrollspy).
- `src/components/Projects.test.tsx` (orden de los proyectos, capturas con `alt`, casos de estudio).
- `src/cv/CvPage.test.tsx`, `src/lib/lang.test.ts`, `src/lib/analytics.test.ts` (GoatCounter), `src/seo.test.ts` (noindex y robots.txt), `src/ci.test.ts` (los dos flujos de GitHub Actions generan el PDF).
- `src/test/setup.ts`: sustitutos de APIs que jsdom no trae. Node 26 tapa el `localStorage` de jsdom; por eso se usa uno en memoria.

Si añades una regla de contenido nueva, añádela también como test.

## Dónde está cada cosa

- `src/content.ts`: **todo el texto ES/EN** (también el texto alternativo de cada captura, `shots`, en el mismo orden que las imágenes de `Projects.tsx`) y los datos de contacto. Los cambios de contenido van aquí.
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

## Sombra (proyecto destacado)

Sombra (https://jerotsv.github.io/sombra, repositorio `Jerotsv/sombra`) es el **primer** proyecto: tarjeta a todo el ancho con tres capturas de móvil (ruta en Madrid, navegación en 3D y Sevilla en beta) y un caso de estudio desplegable (`caseStudy` en `content.ts`). Las capturas son WebP reducidas al tamaño en que se ven (`scripts/webp.mjs`) y se regeneran con `node scripts/capture-sombra.mjs` desde la app publicada (Sol → Prado y Catedral de Sevilla → Plaza de España, 15 de julio a las 18:30). En el PDF los cuatro proyectos van en dos columnas para que siga cabiendo en una página (en cuatro columnas el texto se partía demasiado y no cabía).

## Toma a toma (segundo proyecto destacado)

Toma a toma (https://jerotsv.github.io/toma-a-toma, repositorio `Jerotsv/toma-a-toma`), app de medicación familiar compartida, va **segunda**, con la misma tarjeta que Sombra: tres capturas de móvil («Ahora», el pastillero de «Casa» y el de «Papás» en modo noche) y caso de estudio. Las capturas se regeneran con `node scripts/capture-toma.mjs` desde la app publicada, con la familia de ejemplo y el reloj fijo (martes 14 de julio de 2026, 14:40). En inglés se dice «device» en vez de «phone»: la regla de «sin teléfono» prohíbe esa palabra. Si cambia el número de tests de la app, actualízalo en el caso de estudio.

## Commits

Identidad de git: "Jerónimo Tostado" <187495925+Jerotsv@users.noreply.github.com>. Mensajes en español. El autor habla español y tiene perfil UX/UI: explica las decisiones técnicas en lenguaje claro.

## Proyectos del autor (todos en GitHub, cuenta Jerotsv)

Cada repositorio tiene su propio `CLAUDE.md` con sus decisiones; léelo antes de tocar nada.

- `Jerotsv/Jerotsv.github.io`: el portfolio y el CV en PDF (https://jerotsv.github.io).
- `Jerotsv/sombra`: rutas a pie por la sombra (https://jerotsv.github.io/sombra). Primer proyecto destacado.
- `Jerotsv/toma-a-toma`: medicación familiar compartida, con Supabase y avisos en el móvil (https://jerotsv.github.io/toma-a-toma). Segundo proyecto destacado.

Normas comunes: el autor habla español y tiene perfil UX/UI (explica en lenguaje claro y en español, propón opciones antes de algo grande); cada cambio va con sus tests y CI no publica si fallan; nunca datos personales (teléfono, dirección) ni claves secretas en el código o en el chat.
