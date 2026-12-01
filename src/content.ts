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

export interface Project {
  id: 'fstudio' | 'tostado'
  title: string
  description: string
  pdfDescription: string
  stack: string[]
  links: { label: string; href: string }[]
  pdfUrl: string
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
  meta: { title: string; htmlLang: string }
  nav: { trajectory: string; projects: string; stack: string; education: string; contact: string; download: string; downloadShort: string; langLabel: string }
  hero: { role: string; quote: string; lead: string; write: string; copied: string; copiedHint: string }
  journey: { label: string; cta: string }
  spine: Stage[]
  trajectory: { title: string; jobs: Job[]; education: { when: string; title: string; detail: string; items: string[] } }
  projects: { title: string; main: Project[]; others: MiniProject[]; othersPdf: string; gallery: string; prev: string; next: string }
  stack: { title: string; groups: { id: string; title: string; items: string[] }[] }
  education: { title: string; current: string; degrees: string; courses: string; items: EducationItem[] }
  footer: { title: string }
  pdf: { experience: string; projects: string; stack: string; education: string; webVersion: string }
}

const es: Content = {
  meta: { title: 'Jerónimo Tostado · Full Stack Developer Junior', htmlLang: 'es' },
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
  },
  journey: { label: 'Etapas de mi trayectoria', cta: 'Ver detalle' },
  spine: [
    {
      id: 'kat', era: 'retail', year: '2006', label: 'Grupo KAT',
      range: '2006 – 2016', duration: '10 años', role: 'Agente comercial · Montador-conductor',
      points: ['Captación de PYMES y grandes cuentas', 'Proyectos llave en mano para oficinas', 'Montaje y reparto a nivel nacional'],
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
          'Venta de mobiliario y proyectos llave en mano para oficinas, captación de PYMES y grandes cuentas. Antes, montaje y reparto a nivel nacional.',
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
        id: 'fstudio',
        title: 'F·STUDIO by Forestadent',
        description:
          'Rediseño completo, de la identidad visual al código, de la web del servicio de fabricación de alineadores: bilingüe y con registro de clínicas.',
        pdfDescription: 'Rediseño completo, de la identidad visual al código. Laravel, Livewire y Tailwind.',
        stack: ['Laravel', 'Livewire', 'Tailwind', 'Vite'],
        links: [{ label: 'Ver web', href: 'https://forestadent.studio/' }],
        pdfUrl: 'forestadent.studio',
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
  footer: { title: 'Hablemos' },
  pdf: { experience: 'Experiencia', projects: 'Proyectos', stack: 'Stack', education: 'Formación', webVersion: 'Versión web con más detalle en' },
}

const en: Content = {
  meta: { title: 'Jerónimo Tostado · Junior Full Stack Developer', htmlLang: 'en' },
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
      range: '2016 – 2024', duration: '8 years', role: 'Store manager (A and B)',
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
        id: 'fstudio',
        title: 'F·STUDIO by Forestadent',
        description:
          'Full redesign, from visual identity to code, of the website for an aligner manufacturing service: bilingual, with clinic sign-up.',
        pdfDescription: 'Full redesign, from visual identity to code. Laravel, Livewire and Tailwind.',
        stack: ['Laravel', 'Livewire', 'Tailwind', 'Vite'],
        links: [{ label: 'Visit site', href: 'https://forestadent.studio/' }],
        pdfUrl: 'forestadent.studio',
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
  footer: { title: "Let's talk" },
  pdf: { experience: 'Experience', projects: 'Projects', stack: 'Stack', education: 'Education', webVersion: 'More detail on the web version at' },
}

export const content: Record<Lang, Content> = { es, en }

export const pdfHref = (lang: Lang) => `/cv-${lang}.pdf`

/** Nombre con el que se guarda el PDF al descargarlo. */
export const pdfFileName = 'Jeronimo Tostado CV.pdf'
