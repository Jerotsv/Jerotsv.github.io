// Todo el texto de la web y del PDF vive aquí. Para cambiar algo, edita este archivo.

export type Lang = 'es' | 'en'

export const contact = {
  email: 'jeronimotsv@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jeronimotostadosanvicente',
  linkedinLabel: 'linkedin.com/in/jeronimotostadosanvicente',
  github: 'https://github.com/Jerotsv',
  githubLabel: 'github.com/Jerotsv',
  site: 'jerotsv.github.io',
}

export type Era = 'dev' | 'retail'

export interface Job {
  id: string
  era: Era
  company: string
  place: string
  when: string
  whenShort: string
  role: string
  tag?: string
  bullets: string[]
  /** Versión resumida para el PDF de una página. */
  pdfBullets: string[]
  summary?: string
}

export interface CaseStudy {
  /** Texto del botón que abre el caso de estudio. */
  open: string
  sections: { h: string; p: string[] }[]
}

export interface Project {
  id: 'sombra' | 'toma' | 'fstudio' | 'tostado'
  title: string
  description: string
  pdfDescription: string
  stack: string[]
  links: { label: string; href: string }[]
  pdfUrl: string
  /** Texto alternativo de cada captura, en el mismo orden que las imágenes (Projects.tsx). */
  shots: string[]
  caseStudy?: CaseStudy
}

export interface MiniProject {
  tag: string
  kind: 'ai' | 'internal' | 'design'
  title: string
  description: string
}

/** Una etapa del navegador de la cabecera (y de la barra del PDF). */
export interface Stage {
  id: string
  era: Era
  /** Año de inicio, para la barra del PDF. */
  year: string
  label: string
  range: string
  duration: string
  role: string
  points: string[]
  /** Ancla de la trayectoria a la que lleva "Ver detalle". */
  target: string
}

export interface EducationItem {
  kind: 'degree' | 'course'
  current?: boolean
  title: string
  /** Versión corta para el PDF. */
  short: string
  when: string
  whenShort: string
  where: string
  whereShort: string
  /** Solo en la web. */
  topics: string[]
}

export interface Content {
  meta: { title: string }
  nav: { trajectory: string; projects: string; stack: string; education: string; contact: string; download: string; downloadShort: string; langLabel: string }
  hero: { role: string; quote: string; lead: string; write: string; copied: string; copiedHint: string; email: string }
  journey: { label: string; cta: string }
  spine: Stage[]
  trajectory: { title: string; jobs: Job[]; education: { when: string; title: string; detail: string; items: string[] } }
  projects: { title: string; main: Project[]; others: MiniProject[]; othersPdf: string; gallery: string; prev: string; next: string }
  stack: { title: string; groups: { id: string; title: string; items: string[] }[] }
  education: { title: string; current: string; degrees: string; courses: string; items: EducationItem[] }
  /** privacy: aviso de privacidad (RGPD art. 13), corto: quién, qué se cuenta, base legal y derechos. */
  footer: { title: string; privacy: string }
  pdf: { experience: string; projects: string; stack: string; education: string; webVersion: string }
}

const es: Content = {
  meta: { title: 'Jerónimo Tostado · Full Stack Developer Junior' },
  nav: {
    trajectory: 'Trayectoria',
    projects: 'Proyectos',
    stack: 'Stack',
    education: 'Formación',
    contact: 'Contacto',
    download: 'Descargar CV',
    downloadShort: 'CV',
    langLabel: 'Cambiar idioma',
  },
  hero: {
    role: 'Full Stack Developer Junior · UX/UI',
    quote:
      '15 años liderando equipos, gestionando recursos y optimizando procesos en retail y comercial. Hoy aplico esa experiencia a diseñar y desarrollar productos web centrados en el usuario.',
    lead: 'Desarrollador full stack junior especializado en UX/UI. Diseño y desarrollo productos web trabajando con IA en todo el ciclo: diseño, código, tests y revisión.',
    write: 'Contacto',
    copied: 'Email copiado',
    copiedHint: 'pégalo en tu correo si no se ha abierto solo.',
    email: 'Mi correo',
  },
  journey: { label: 'Etapas de mi trayectoria', cta: 'Ver detalle' },
  spine: [
    {
      id: 'kat', era: 'retail', year: '2006', label: 'Grupo KAT',
      range: '2006 – 2016', duration: '10 años', role: 'Agente comercial · Montador-conductor',
      points: ['Captación de pymes y grandes cuentas', 'Proyectos llave en mano para oficinas', 'Montaje y reparto a nivel nacional'],
      target: 'tl-kat',
    },
    {
      id: 'mercadona', era: 'retail', year: '2016', label: 'Mercadona',
      range: '2016 – 2024', duration: '8 años', role: 'Gerente de tienda (A y B)',
      points: ['Equipo de 25 personas a cargo', 'Planificación, stock y pedidos', 'Optimización de procesos'],
      target: 'tl-mercadona',
    },
    {
      id: 'formacion', era: 'dev', year: '2024', label: 'Formación',
      range: '2024 – Actualidad', duration: 'DAW en curso', role: 'Desarrollo web y UX/UI',
      points: ['Grado Superior DAW (en curso)', 'Certificado IFCD0210', 'Curso de UX/UI', 'Google AI Essentials', 'Elements of AI'],
      target: 'tl-formacion',
    },
    {
      id: 'forestadent', era: 'dev', year: '2026', label: 'Forestadent',
      range: 'Oct. – Dic. 2026', duration: 'Prácticas', role: 'Desarrollador full stack',
      points: ['Laravel, Livewire, React y Filament', 'Equipo de 6 personas', 'Plataforma de ortodoncia en producción', 'Rediseño completo de forestadent.studio'],
      target: 'tl-forestadent',
    },
  ],
  trajectory: {
    title: 'Trayectoria',
    education: {
      when: 'Ago. 2024 – Actualidad · Madrid',
      title: 'Formación en desarrollo',
      detail: 'Desarrollo web y UX/UI',
      items: [
        '**Grado Superior en Desarrollo de Aplicaciones Web (DAW)** · Sep. 2025 – Actualidad, en curso',
        '**Cert. Profesional IFCD0210 Desarrollo de Aplicaciones con Tecnología Web** · Nov. 2024 – Jun. 2025',
        '**Interfaces y Experiencia de Usuario (UX/UI)** · Ago. 2024 – Oct. 2024',
      ],
    },
    jobs: [
      {
        id: 'forestadent',
        era: 'dev',
        company: 'Forestadent',
        place: 'Madrid',
        when: 'Oct. 2026 – Dic. 2026',
        whenShort: 'Oct. – Dic. 2026',
        role: 'Desarrollador full stack',
        tag: 'prácticas',
        bullets: [
          'Desarrollo full stack en **Laravel, Livewire, React/Inertia y Filament** sobre una plataforma de ortodoncia en producción, dentro de un **equipo de 6 personas**.',
          'Desarrollo de nuevas funcionalidades para una herramienta interna de gestión de proyectos basada en agentes de IA y para el sistema de planta de fabricación, incluido el acceso de operarios mediante QR.',
          '**Rediseño completo de forestadent.studio**, de la identidad visual al código: web bilingüe con registro de clínicas.',
          'Uso diario de herramientas de IA en todo el ciclo de desarrollo: diseño, código, tests automatizados y revisión de PRs.',
        ],
        pdfBullets: [
          'Desarrollo full stack en **Laravel, Livewire, React y Filament** sobre una plataforma de ortodoncia en producción, en un **equipo de 6 personas**.',
          'Desarrollo de funcionalidades para una herramienta interna de gestión de proyectos basada en agentes de IA y para el sistema de planta, con acceso de operarios mediante QR.',
          'Uso diario de herramientas de IA en todo el ciclo de desarrollo: diseño, código, tests y revisión de PRs.',
        ],
      },
      {
        id: 'mercadona',
        era: 'retail',
        company: 'Mercadona',
        place: 'Madrid',
        when: 'Dic. 2016 – Ago. 2024',
        whenShort: 'Dic. 2016 – Ago. 2024',
        role: 'Gerente B (2021 – 2024) · Gerente A (2016 – 2021)',
        bullets: [
          'Responsable de tienda con un equipo de **25 personas**: apertura, cierre, planificación de tareas y optimización de procesos.',
          'Gestión de stock, pedidos e inventario para garantizar la disponibilidad de producto.',
          'Formación y motivación del equipo, con altos estándares de eficiencia y servicio.',
        ],
        pdfBullets: [
          'Responsable de tienda con un equipo de **25 personas**: apertura, cierre, planificación y optimización de procesos.',
          'Gestión de stock, pedidos e inventario. Formación y motivación del equipo.',
        ],
      },
      {
        id: 'kat',
        era: 'retail',
        company: 'Grupo KAT',
        place: 'Madrid',
        when: 'Jun. 2006 – Oct. 2016',
        whenShort: 'Jun. 2006 – Oct. 2016',
        role: 'Agente comercial · Montador-conductor',
        bullets: [],
        pdfBullets: [],
        summary:
          'Venta de mobiliario y proyectos llave en mano para oficinas, captación de pymes y grandes cuentas. Antes, montaje y reparto a nivel nacional.',
      },
    ],
  },
  projects: {
    title: 'Proyectos',
    gallery: 'Capturas',
    prev: 'Captura anterior',
    next: 'Captura siguiente',
    main: [
      {
        id: 'sombra',
        title: 'Sombra',
        description:
          'App web para ir andando por la sombra: eliges destino y hora, y calcula el camino con más sombra y la mejor hora para salir. En Madrid usa la altura de los edificios del Catastro y el arbolado municipal; en el resto de España, OpenStreetMap (beta). Te guía en el móvil y está en español e inglés.',
        pdfDescription: 'App web de rutas a pie por la sombra en España. React, TypeScript, MapLibre y datos abiertos.',
        stack: ['React', 'TypeScript', 'MapLibre', 'Tailwind', 'Vite', 'PWA', 'Vitest'],
        links: [
          { label: 'Abrir la app', href: 'https://jerotsv.github.io/sombra/' },
          { label: 'Ver código', href: 'https://github.com/Jerotsv/sombra' },
        ],
        pdfUrl: 'jerotsv.github.io/sombra',
        shots: ['Sombra: ruta de Sol al Prado con el 45 % a la sombra y la sugerencia de salir más tarde para ir más a la sombra', 'Sombra: navegando en 3D, con el mapa girado hacia donde miras', 'Sombra: ruta en Sevilla con datos de OpenStreetMap (beta) y las fuentes de agua cercanas'],
        caseStudy: {
          open: 'Caso de estudio',
          sections: [
            { h: 'El problema', p: ['En verano, en Madrid, ir andando a las seis de la tarde por la acera del sol se nota. Los navegadores te dan el camino más corto, no el más fresco, y no saben qué acera está a la sombra a esa hora.'] },
            { h: 'Qué hice', p: ['La diseñé y desarrollé de principio a fin: búsqueda de datos abiertos, diseño de la interfaz pensado para el móvil, el motor que calcula sombras y rutas, y la publicación como app instalable.'] },
            { h: 'Cómo funciona', p: ['Con la fecha y la hora calcula la posición del sol. Cada edificio del Catastro proyecta su sombra según su número de plantas, y cada árbol del inventario municipal, la de su copa. Revisa cada calle por las dos aceras y busca el camino que menos sol te da, sin alargarlo más de un 30 %.', 'También te dice cuándo salir: calcula la misma ruta cada media hora y, si esperar compensa, te lo sugiere («Si sales a las 21:00, irás un 85 % a la sombra»). Más tarde no siempre es mejor: al cambiar el sol de lado, la sombra cae en otras aceras.', 'Fuera de Madrid descarga los edificios y árboles de OpenStreetMap solo para la zona de tu ruta. Cuando un edificio no tiene altura, la estima con la de los de alrededor, y la app avisa de que son datos estimados.'] },
            {
              h: 'Decisiones',
              p: [
                'Todo se calcula en el navegador, en segundo plano: sin servidor, sin coste de mantenimiento y sin enviar tu ubicación a nadie.',
                'Los datos de Madrid se preparan cada mes con GitHub Actions y se sirven en teselas pequeñas: solo se descarga la zona de tu ruta.',
                'La interfaz va directa a lo que importa: qué parte del camino va a la sombra y cuánto tiempo más cuesta frente a la ruta más corta. También marca las fuentes de agua cercanas.',
                'Probé a medir los edificios del Catastro de toda España en directo, pero cada manzana tardaba segundos y una zona de un kilómetro no terminaba nunca. Por eso fuera de Madrid uso OpenStreetMap y lo presento como beta.',
              ],
            },
            { h: 'Guiarte por la calle', p: ['Al empezar la ruta, el mapa gira hacia donde miras y tu posición lleva un haz, como en los navegadores. Si te sales del camino te lo dice y recalcula desde donde estás; al llegar te resume el tiempo y la sombra, y mientras tanto la pantalla no se apaga. La vista 3D de los edificios es opcional.'] },
            { h: 'Probarla en la calle', p: ['Al usarla en el móvil aparecieron fallos que en el ordenador no se veían: el GPS que tarda dentro de casa, un buscador que no respondía, un encuadre que tapaba la ruta y una sombra que en modo oscuro parecía un bloque negro. Cada uno se reprodujo primero con un test y después se arregló. Tiene más de 200 tests, que se ejecutan antes de cada publicación.'] },
          ],
        },
      },
      {
        id: 'toma',
        title: 'Toma a toma',
        description:
          'App para cuidar entre varios a quien toma medicinas (niños, mayores y también mascotas): quién le dio qué, a qué hora y cuándo toca la siguiente. Grupos privados por invitación, al momento en todos los móviles y también sin conexión.',
        pdfDescription: 'App de medicación familiar compartida en tiempo real. React, TypeScript, Supabase y PostgreSQL.',
        stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind', 'PWA', 'Vitest'],
        links: [
          { label: 'Abrir la app', href: 'https://jerotsv.github.io/toma-a-toma/' },
          { label: 'Ver código', href: 'https://github.com/Jerotsv/toma-a-toma' },
        ],
        pdfUrl: 'jerotsv.github.io/toma-a-toma',
        shots: [
          'Toma a toma: la vista «Ahora», con lo que se puede dar ya y las próximas tomas de toda la familia',
          'Toma a toma: el pastillero de «Casa», con lo que ya se dio por la mañana, «Dar ahora» y la hora de la próxima',
          'Toma a toma: el pastillero de «Papás» en modo noche',
        ],
        caseStudy: {
          open: 'Caso de estudio',
          sections: [
            { h: 'El problema', p: ['Cuando varios cuidan de la misma persona (un niño con fiebre, el abuelo con su anticoagulante o el perro con su tratamiento), nadie sabe seguro si ya se le dio la medicina ni cuándo toca la siguiente. Se acaba preguntando por el grupo de mensajes o, peor, dando dos veces la misma toma.'] },
            { h: 'Qué hice', p: ['La diseñé y desarrollé de principio a fin: las preguntas a la familia sobre cómo se organizan, cinco propuestas de pantalla, la paleta y el logotipo, la app y la base de datos con sus reglas de seguridad.'] },
            {
              h: 'Diseño',
              p: [
                'Probé cinco formas de enseñar el día (una conversación, un reloj de 24 horas, un pastillero, una línea del día y cifras grandes) y elegí el pastillero: una fila por medicina y tres compartimentos, mañana, tarde y noche, como el de casa.',
                'Se usa con prisa, con un niño en brazos o a oscuras: botones grandes, un color suave para cada persona o mascota y un modo noche que no deslumbra.',
                'Avisa pero no bloquea: si es antes de tiempo o si otra persona la acaba de dar, lo dice y deja decidir. Y deja claro que no recomienda dosis.',
              ],
            },
            {
              h: 'Cómo funciona',
              p: [
                'Grupos privados como los de mensajería («Casa», «Papás»): se entra sin registro con un enlace que vale 48 horas y que un administrador puede anular.',
                'Lo que da cada uno llega al momento a los demás móviles. Sin conexión, la toma se ve igual y se envía sola al volver, sin duplicarse.',
                'Avisa en el móvil cuando toca una toma y, si a los 15 minutos nadie la ha apuntado, otra vez. Cada persona elige en cada grupo qué avisos quiere y puede poner horas de silencio.',
                'Antes de crear un grupo se puede probar con una familia de ejemplo que solo se guarda en el móvil.',
              ],
            },
            { h: 'Datos de salud', p: ['Las reglas de quién ve y cambia qué están en la propia base de datos (PostgreSQL en la Unión Europea), no en la app: quien no es del grupo no ve nada, una toma solo la apunta quien la da, el tiempo real va por un canal privado de cada grupo y el historial se borra solo a los 12 meses. Solo apodos: ni edad ni peso.'] },
            { h: 'Probarla con dos móviles', p: ['Usándola en dos móviles a la vez aparecieron fallos que con uno no se ven, como relojes que no coinciden o una conexión que vuelve a mitad de un envío. Cada uno se reprodujo primero con un test y después se arregló. Tiene 250 tests (139 de la app y 111 de las reglas de la base de datos), que se ejecutan antes de cada publicación.'] },
          ],
        },
      },
      {
        id: 'fstudio',
        title: 'F·STUDIO by Forestadent',
        description:
          'Rediseño completo, de la identidad visual al código, de la web del servicio de fabricación de alineadores: bilingüe y con registro de clínicas.',
        pdfDescription: 'Rediseño completo, de la identidad visual al código. Laravel, Livewire y Tailwind.',
        stack: ['Laravel', 'Livewire', 'Tailwind', 'Vite'],
        links: [{ label: 'Ver web', href: 'https://forestadent.studio/' }],
        pdfUrl: 'forestadent.studio',
        shots: ['F·STUDIO: portada de la web'],
      },
      {
        id: 'tostado',
        title: 'Tostado Sánchez',
        description:
          'Álbum familiar privado con login: fotos, vídeos, cartas e historias, con buscador y visor a pantalla completa. Lo diseñé y desarrollé como regalo.',
        pdfDescription: 'Álbum familiar privado con login. Vue 3, Supabase, Cloudinary y Netlify.',
        stack: ['Vue 3', 'Supabase', 'Cloudinary', 'Tailwind', 'Netlify'],
        links: [{ label: 'Ver código', href: 'https://github.com/Jerotsv/tostado-sanchez' }],
        pdfUrl: 'github.com/Jerotsv/tostado-sanchez',
        shots: ['Tostado Sánchez: portada del libro de historias', 'Tostado Sánchez: pantalla de acceso', 'Tostado Sánchez: formulario para escribir una historia'],
      },
    ],
    others: [
      { tag: 'IA', kind: 'ai', title: 'Asistente con LLMs', description: 'Motor de herramientas con permisos, MCP y privacidad de datos.' },
      { tag: 'interno', kind: 'internal', title: 'Pantallas de fabricación', description: 'Acceso de operarios mediante QR en planta.' },
      { tag: 'diseño', kind: 'design', title: 'Banners de producto', description: 'Piezas para el lanzamiento de novedades.' },
    ],
    othersPdf: 'Además, en Forestadent: asistente con LLMs, pantallas de fabricación con login por QR y banners de producto.',
  },
  stack: {
    title: 'Stack',
    groups: [
      { id: 'ux', title: 'UX/UI', items: ['Figma', 'Diseño de interfaces', 'Wireframes', 'Prototipado', 'Investigación de usuarios', 'Usabilidad', 'Accesibilidad', 'Diseño responsive', 'Design systems'] },
      { id: 'front', title: 'Frontend', items: ['TypeScript', 'JavaScript', 'React', 'Angular', 'Vue', 'Tailwind', 'HTML', 'CSS'] },
      { id: 'back', title: 'Backend', items: ['PHP', 'Laravel', 'Livewire', 'Filament', 'Node', 'Express', 'MySQL', 'MongoDB', 'Prisma'] },
      { id: 'ai', title: 'IA', items: ['LLMs', 'Asistentes de código con IA', 'MCP', 'Agentes'] },
      { id: 'tools', title: 'Herramientas', items: ['Git', 'GitHub', 'Docker', 'Pest', 'Postman'] },
    ],
  },
  education: {
    title: 'Formación',
    current: 'en curso',
    degrees: 'Formación reglada',
    courses: 'Cursos',
    items: [
      {
        kind: 'degree', current: true,
        title: 'Grado Superior en Desarrollo de Aplicaciones Web', short: 'Grado Superior DAW',
        when: 'Sep. 2025 – Actualidad', whenShort: '2025 – Act.',
        where: 'Instituto FP Superior José Martínez', whereShort: 'FP José Martínez',
        topics: ['Desarrollo en entorno cliente', 'Desarrollo en entorno servidor', 'Bases de datos', 'Despliegue de aplicaciones', 'Diseño de interfaces web'],
      },
      {
        kind: 'degree',
        title: 'Certificado Profesional IFCD0210 Desarrollo de Aplicaciones con Tecnología Web', short: 'Cert. IFCD0210 Aplicaciones Web',
        when: 'Nov. 2024 – Jun. 2025', whenShort: '2024 – 2025',
        where: 'Centro de Formación Digital de San Blas', whereShort: 'CFD San Blas',
        topics: ['TypeScript', 'Angular', 'Node y Express', 'MySQL y MongoDB', 'Prisma', 'Git y GitHub'],
      },
      {
        kind: 'course',
        title: 'Interfaces y Experiencia de Usuario (UX/UI)', short: 'Interfaces y Experiencia de Usuario',
        when: 'Ago. 2024 – Oct. 2024', whenShort: '2024',
        where: 'Centro de Formación Digital de San Blas', whereShort: 'CFD San Blas',
        topics: ['Figma', 'Investigación de usuarios', 'Prototipado', 'Usabilidad'],
      },
      {
        kind: 'course',
        title: 'Google AI Essentials', short: 'Google AI Essentials',
        when: 'Ene. 2025', whenShort: '2025',
        where: 'Coursera', whereShort: 'Coursera',
        topics: ['Prompting', 'IA en el trabajo diario', 'Uso responsable de la IA'],
      },
      {
        kind: 'course',
        title: 'Elements of AI', short: 'Elements of AI',
        when: 'Ago. 2024', whenShort: '2024',
        where: 'Universidad de Helsinki y Reaktor', whereShort: 'Univ. de Helsinki',
        topics: ['Fundamentos de IA', 'Machine learning', 'Redes neuronales'],
      },
    ],
  },
  footer: {
    title: 'Hablemos',
    privacy: 'Privacidad: web personal de Jerónimo Tostado (jeronimotsv@gmail.com). Las visitas y las descargas del CV se cuentan con GoatCounter, sin cookies y sin identificarte (interés legítimo, art. 6.1.f RGPD). GitHub aloja la web y registra direcciones IP. Si me escribes, uso tu correo solo para responderte. Puedes ejercer tus derechos escribiéndome y reclamar ante la Agencia Española de Protección de Datos (aepd.es).',
  },
  pdf: { experience: 'Experiencia', projects: 'Proyectos', stack: 'Stack', education: 'Formación', webVersion: 'Versión web con más detalle en' },
}

const en: Content = {
  meta: { title: 'Jerónimo Tostado · Junior Full Stack Developer' },
  nav: {
    trajectory: 'Career',
    projects: 'Projects',
    stack: 'Stack',
    education: 'Education',
    contact: 'Contact',
    download: 'Download CV',
    downloadShort: 'CV',
    langLabel: 'Change language',
  },
  hero: {
    role: 'Junior Full Stack Developer · UX/UI',
    quote:
      '15 years leading teams, managing resources and optimising processes in retail and sales. Today I apply that experience to designing and building user-centred web products.',
    lead: 'Junior full stack developer specialised in UX/UI. I design and build web products working with AI across the whole cycle: design, code, tests and review.',
    write: 'Contact',
    copied: 'Email copied',
    copiedHint: "paste it into your email if it didn't open on its own.",
    email: 'My email',
  },
  journey: { label: 'Stages of my career', cta: 'See details' },
  spine: [
    {
      id: 'kat', era: 'retail', year: '2006', label: 'Grupo KAT',
      range: '2006 – 2016', duration: '10 years', role: 'Sales agent · Installer and driver',
      points: ['Won SMEs and key accounts', 'Turnkey office projects', 'Nationwide installation and delivery'],
      target: 'tl-kat',
    },
    {
      id: 'mercadona', era: 'retail', year: '2016', label: 'Mercadona',
      range: '2016 – 2024', duration: '8 years', role: 'Store Manager (A and B)',
      points: ['Team of 25 people', 'Planning, stock and ordering', 'Process optimisation'],
      target: 'tl-mercadona',
    },
    {
      id: 'formacion', era: 'dev', year: '2024', label: 'Training',
      range: '2024 – Present', duration: 'Degree in progress', role: 'Web development and UX/UI',
      points: ['Web Application Development degree (in progress)', 'IFCD0210 certificate', 'UX/UI course', 'Google AI Essentials', 'Elements of AI'],
      target: 'tl-formacion',
    },
    {
      id: 'forestadent', era: 'dev', year: '2026', label: 'Forestadent',
      range: 'Oct. – Dec. 2026', duration: 'Internship', role: 'Full stack developer',
      points: ['Laravel, Livewire, React and Filament', 'Team of 6 people', 'Orthodontics platform in production', 'Full redesign of forestadent.studio'],
      target: 'tl-forestadent',
    },
  ],
  trajectory: {
    title: 'Career',
    education: {
      when: 'Aug. 2024 – Present · Madrid',
      title: 'Development training',
      detail: 'Web development and UX/UI',
      items: [
        '**Higher Vocational Degree in Web Application Development (DAW)** · Sep. 2025 – Present, in progress',
        '**Professional Certificate IFCD0210 Web Application Development** · Nov. 2024 – Jun. 2025',
        '**User Interfaces and User Experience (UX/UI)** · Aug. 2024 – Oct. 2024',
      ],
    },
    jobs: [
      {
        id: 'forestadent',
        era: 'dev',
        company: 'Forestadent',
        place: 'Madrid',
        when: 'Oct. 2026 – Dec. 2026',
        whenShort: 'Oct. – Dec. 2026',
        role: 'Full stack developer',
        tag: 'internship',
        bullets: [
          'Full stack development with **Laravel, Livewire, React/Inertia and Filament** on an orthodontics platform in production, as part of a **team of 6 people**.',
          'Delivered new features for an internal project management tool powered by AI agents and for the manufacturing shop-floor system, including QR-based operator sign-in.',
          '**Full redesign of forestadent.studio**, from visual identity to code: a bilingual site with clinic sign-up.',
          'Daily use of AI tools across the full development cycle: design, coding, automated testing and PR review.',
        ],
        pdfBullets: [
          'Full stack development with **Laravel, Livewire, React and Filament** on an orthodontics platform in production, in a **team of 6 people**.',
          'Built features for an internal project management tool powered by AI agents and for the shop-floor system, including QR-based operator sign-in.',
          'Daily use of AI tools across the full development cycle: design, coding, testing and PR review.',
        ],
      },
      {
        id: 'mercadona',
        era: 'retail',
        company: 'Mercadona',
        place: 'Madrid',
        when: 'Dec. 2016 – Aug. 2024',
        whenShort: 'Dec. 2016 – Aug. 2024',
        role: 'Store Manager B (2021 – 2024) · Store Manager A (2016 – 2021)',
        bullets: [
          'Ran a store with a team of **25 people**: opening, closing, task planning and process optimisation.',
          'Stock, ordering and inventory management to keep products available.',
          'Trained and motivated the team, keeping high standards of efficiency and service.',
        ],
        pdfBullets: [
          'Ran a store with a team of **25 people**: opening, closing, planning and process optimisation.',
          'Stock, ordering and inventory management. Team training and motivation.',
        ],
      },
      {
        id: 'kat',
        era: 'retail',
        company: 'Grupo KAT',
        place: 'Madrid',
        when: 'Jun. 2006 – Oct. 2016',
        whenShort: 'Jun. 2006 – Oct. 2016',
        role: 'Sales agent · Installer and driver',
        bullets: [],
        pdfBullets: [],
        summary:
          'Sales of office furniture and turnkey fit-out projects for SMEs and corporate accounts, from prospecting to closing. Previously, office furniture installation and nationwide delivery.',
      },
    ],
  },
  projects: {
    title: 'Projects',
    gallery: 'Screenshots',
    prev: 'Previous screenshot',
    next: 'Next screenshot',
    main: [
      {
        id: 'sombra',
        title: 'Sombra',
        description:
          "Web app for walking in the shade: pick a destination and a time, and it finds the shadiest way and the best time to leave. In Madrid it uses building heights from Spain's land registry and the city's street trees; in the rest of Spain, OpenStreetMap (beta). It guides you on mobile and is in Spanish and English.",
        pdfDescription: 'Web app for shady walking routes in Spain. React, TypeScript, MapLibre and open data.',
        stack: ['React', 'TypeScript', 'MapLibre', 'Tailwind', 'Vite', 'PWA', 'Vitest'],
        links: [
          { label: 'Open the app', href: 'https://jerotsv.github.io/sombra/' },
          { label: 'View code', href: 'https://github.com/Jerotsv/sombra' },
        ],
        pdfUrl: 'jerotsv.github.io/sombra',
        shots: ['Sombra: route from Sol to the Prado with 45% in the shade and the suggestion to leave later for more shade', 'Sombra: navigating in 3D, with the map turned to face where you are looking', 'Sombra: route in Seville with OpenStreetMap data (beta) and the nearby drinking fountains'],
        caseStudy: {
          open: 'Case study',
          sections: [
            { h: 'The problem', p: ['In a Madrid summer, walking at six in the evening on the sunny side of the street is hard. Navigation apps give you the shortest way, not the coolest one, and they do not know which side is in the shade at that time.'] },
            { h: 'What I did', p: ['I designed and built it end to end: finding open data, a mobile-first interface, the engine that computes shade and routes, and publishing it as an installable app.'] },
            { h: 'How it works', p: ['From the date and time it works out where the sun is. Every building in the land registry casts a shadow based on its number of floors, and every tree in the city inventory casts the shadow of its crown. It checks both sidewalks of every street and finds the way with the least sun, never more than 30% longer.', 'It also tells you when to leave: it works out the same route every half hour and, if waiting pays off, suggests it ("If you leave at 21:00, 85% of the way will be in the shade"). Later is not always better: as the sun moves, the shade falls on other sidewalks.', 'Outside Madrid it downloads buildings and trees from OpenStreetMap, only for the area around your route. When a building has no height, it estimates one from the buildings around it, and the app says the data is estimated.'] },
            {
              h: 'Decisions',
              p: [
                'Everything runs in the browser, in the background: no server, no running costs, and your location is never sent anywhere.',
                'Madrid data is prepared every month with GitHub Actions and served in small tiles: only the area around your route is downloaded.',
                'The interface goes straight to what matters: how much of the way is in the shade and how much longer it takes than the shortest route. It also marks nearby drinking fountains.',
                'I tried measuring land-registry buildings for all of Spain live, but each block took seconds and a one-kilometre area never finished. So outside Madrid I use OpenStreetMap and label it beta.',
              ],
            },
            { h: 'Guiding you on the street', p: ['When you start the route, the map turns to face where you are looking and your position shows a beam, as in navigation apps. If you leave the way it tells you and recalculates from where you are; when you arrive it sums up the time and the shade, and the screen stays on in the meantime. A 3D view of the buildings is optional.'] },
            { h: 'Testing it on the street', p: ['Using it on mobile revealed bugs I never saw on the computer: GPS that is slow indoors, a search box that didn’t respond, a map that hid the route and a shade layer that looked like a black box in dark mode. Each one was first reproduced with a test and then fixed. It has more than 200 tests, which run before every release.'] },
          ],
        },
      },
      {
        id: 'toma',
        title: 'Toma a toma',
        description:
          'App for sharing the care of someone who takes medicine (children, older people and pets too): who gave what, at what time, and when the next dose is due. Private invite-only groups, instant on every device and offline too.',
        pdfDescription: 'Shared family medication app in real time. React, TypeScript, Supabase and PostgreSQL.',
        stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind', 'PWA', 'Vitest'],
        links: [
          { label: 'Open the app', href: 'https://jerotsv.github.io/toma-a-toma/' },
          { label: 'View code', href: 'https://github.com/Jerotsv/toma-a-toma' },
        ],
        pdfUrl: 'jerotsv.github.io/toma-a-toma',
        shots: [
          'Toma a toma: the “Now” view, with what can be given now and the family’s next doses',
          'Toma a toma: the pillbox for “Casa” (home), with this morning’s doses, “Give now” and the time of the next one',
          'Toma a toma: the pillbox for “Papás” (parents) in night mode',
        ],
        caseStudy: {
          open: 'Case study',
          sections: [
            { h: 'The problem', p: ['When several people care for the same person (a child with a fever, a grandfather on blood thinners or a dog on a course of treatment), nobody knows for sure whether the medicine was already given or when the next dose is due. People end up asking in the family chat or, worse, giving the same dose twice.'] },
            { h: 'What I did', p: ['I designed and built it end to end: asking the family how they organise themselves, five screen proposals, the palette and the logo, the app and the database with its security rules.'] },
            {
              h: 'Design',
              p: [
                'I tried five ways of showing the day (a conversation, a 24-hour clock, a pillbox, a day timeline and big numbers) and chose the pillbox: one row per medicine and three compartments, morning, afternoon and night, like the one at home.',
                'It gets used in a hurry, with a child in your arms or in the dark: big buttons, a soft colour for each person or pet and a night mode that doesn’t dazzle.',
                'It warns but never blocks: if it’s too early or someone else has just given it, it says so and lets you decide. And it makes clear it doesn’t recommend doses.',
              ],
            },
            {
              h: 'How it works',
              p: [
                'Private groups like those in messaging apps (“Home”, “Parents”): you join without signing up through a link that lasts 48 hours and that an admin can revoke.',
                'What each person gives shows up instantly on the other devices. Offline, the dose shows just the same and is sent on its own when you’re back, without duplicates.',
                'It sends a notification when a dose is due and, if nobody has logged it after 15 minutes, a second one. Each person chooses which alerts they want in each group and can set quiet hours.',
                'Before creating a group you can try it with a sample family that is only saved on your device.',
              ],
            },
            { h: 'Health data', p: ['The rules on who sees and changes what live in the database itself (PostgreSQL in the European Union), not in the app: outsiders see nothing, only the person giving a dose can log it, real-time updates go through a private channel per group and the history deletes itself after 12 months. Nicknames only: no age or weight.'] },
            { h: 'Testing it on two devices', p: ['Using it on two devices at once surfaced bugs you don’t see with one, like clocks that don’t match or a connection that comes back in the middle of sending. Each one was first reproduced with a test and then fixed. It has 250 tests (139 for the app and 111 for the database rules), which run before every release.'] },
          ],
        },
      },
      {
        id: 'fstudio',
        title: 'F·STUDIO by Forestadent',
        description:
          'Full redesign, from visual identity to code, of the website for an aligner manufacturing service: bilingual, with clinic sign-up.',
        pdfDescription: 'Full redesign, from visual identity to code. Laravel, Livewire and Tailwind.',
        stack: ['Laravel', 'Livewire', 'Tailwind', 'Vite'],
        links: [{ label: 'Visit site', href: 'https://forestadent.studio/' }],
        pdfUrl: 'forestadent.studio',
        shots: ['F·STUDIO: website home page'],
      },
      {
        id: 'tostado',
        title: 'Tostado Sánchez',
        description:
          'Private family album behind a login: photos, videos, letters and stories, with search and a full-screen viewer. I designed and built it as a gift.',
        pdfDescription: 'Private family album behind a login. Vue 3, Supabase, Cloudinary and Netlify.',
        stack: ['Vue 3', 'Supabase', 'Cloudinary', 'Tailwind', 'Netlify'],
        links: [{ label: 'View code', href: 'https://github.com/Jerotsv/tostado-sanchez' }],
        pdfUrl: 'github.com/Jerotsv/tostado-sanchez',
        shots: ['Tostado Sánchez: story book home page', 'Tostado Sánchez: sign-in screen', 'Tostado Sánchez: form to write a story'],
      },
    ],
    others: [
      { tag: 'AI', kind: 'ai', title: 'LLM assistant', description: 'Tool engine with permissions, MCP and data privacy.' },
      { tag: 'internal', kind: 'internal', title: 'Shop-floor screens', description: 'QR-based operator sign-in on the factory floor.' },
      { tag: 'design', kind: 'design', title: 'Product banners', description: 'Artwork for new product launches.' },
    ],
    othersPdf: 'Also at Forestadent: an LLM-based assistant, shop-floor screens with QR-based sign-in, and product launch banners.',
  },
  stack: {
    title: 'Stack',
    groups: [
      { id: 'ux', title: 'UX/UI', items: ['Figma', 'Interface design', 'Wireframes', 'Prototyping', 'User research', 'Usability', 'Accessibility', 'Responsive design', 'Design systems'] },
      { id: 'front', title: 'Frontend', items: ['TypeScript', 'JavaScript', 'React', 'Angular', 'Vue', 'Tailwind', 'HTML', 'CSS'] },
      { id: 'back', title: 'Backend', items: ['PHP', 'Laravel', 'Livewire', 'Filament', 'Node', 'Express', 'MySQL', 'MongoDB', 'Prisma'] },
      { id: 'ai', title: 'AI', items: ['LLMs', 'AI coding assistants', 'MCP', 'Agents'] },
      { id: 'tools', title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Pest', 'Postman'] },
    ],
  },
  education: {
    title: 'Education',
    current: 'in progress',
    degrees: 'Formal education',
    courses: 'Courses',
    items: [
      {
        kind: 'degree', current: true,
        title: 'Higher Vocational Degree in Web Application Development (DAW)', short: 'Web Application Development degree',
        when: 'Sep. 2025 – Present', whenShort: '2025 – Now',
        where: 'Instituto FP Superior José Martínez', whereShort: 'FP José Martínez',
        topics: ['Client-side development', 'Server-side development', 'Databases', 'Application deployment', 'Web interface design'],
      },
      {
        kind: 'degree',
        title: 'Professional Certificate IFCD0210 Web Application Development', short: 'IFCD0210 Web Applications cert.',
        when: 'Nov. 2024 – Jun. 2025', whenShort: '2024 – 2025',
        where: 'Centro de Formación Digital de San Blas', whereShort: 'CFD San Blas',
        topics: ['TypeScript', 'Angular', 'Node and Express', 'MySQL and MongoDB', 'Prisma', 'Git and GitHub'],
      },
      {
        kind: 'course',
        title: 'User Interfaces and User Experience (UX/UI)', short: 'UX/UI design course',
        when: 'Aug. 2024 – Oct. 2024', whenShort: '2024',
        where: 'Centro de Formación Digital de San Blas', whereShort: 'CFD San Blas',
        topics: ['Figma', 'User research', 'Prototyping', 'Usability'],
      },
      {
        kind: 'course',
        title: 'Google AI Essentials', short: 'Google AI Essentials',
        when: 'Jan. 2025', whenShort: '2025',
        where: 'Coursera', whereShort: 'Coursera',
        topics: ['Prompting', 'AI in everyday work', 'Responsible AI'],
      },
      {
        kind: 'course',
        title: 'Elements of AI', short: 'Elements of AI',
        when: 'Aug. 2024', whenShort: '2024',
        where: 'University of Helsinki and Reaktor', whereShort: 'Univ. of Helsinki',
        topics: ['AI fundamentals', 'Machine learning', 'Neural networks'],
      },
    ],
  },
  footer: {
    title: "Let's talk",
    privacy: 'Privacy: personal website of Jerónimo Tostado (jeronimotsv@gmail.com). Visits and CV downloads are counted with GoatCounter, without cookies and without identifying you (legitimate interest, GDPR art. 6.1.f). GitHub hosts the site and logs IP addresses. If you email me, I only use your address to reply. You can exercise your rights by writing to me and complain to the Spanish Data Protection Agency (aepd.es).',
  },
  pdf: { experience: 'Experience', projects: 'Projects', stack: 'Stack', education: 'Education', webVersion: 'More detail on the web version at' },
}

export const content: Record<Lang, Content> = { es, en }

export const pdfHref = (lang: Lang) => `/cv-${lang}.pdf`

/** Nombre con el que se guarda el PDF al descargarlo. */
export const pdfFileName = 'Jeronimo Tostado CV.pdf'
