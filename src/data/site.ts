// ============================================================================
//  CONTENIDO DEL PORTAFOLIO
//  Edita este archivo para cambiar textos, servicios, stack y proyectos.
//  Todo el sitio se alimenta de aquí.
// ============================================================================

export const site = {
  name: 'Esteban Chitiva',
  role: 'Arquitecto de Software',
  roles: [
    'Arquitecto de Software',
    'Desarrollador Full Stack',
    'Consultor de Transformación Digital',
    'Automatización & IA aplicada',
  ],
  tagline: 'Diseño sistemas empresariales de extremo a extremo.',
  intro:
    'Diseño, desarrollo e implemento soluciones tecnológicas completas: ERPs, automatización de procesos, integración de plataformas e inteligencia artificial aplicada a negocios reales.',
  email: 'juan981930@gmail.com',
  github: 'https://github.com/juan-est-dev',
  githubUser: 'juan-est-dev',
  linkedin: '', // agrega tu URL de LinkedIn cuando quieras
  location: 'Colombia',
};

// Métricas / highlights que aparecen bajo el hero
export const metrics = [
  { value: '10+', label: 'Módulos ERP diseñados' },
  { value: '30+', label: 'Tecnologías dominadas' },
  { value: '∞', label: 'Procesos automatizados' },
];

// ---------------------------------------------------------------------------
//  SERVICIOS
// ---------------------------------------------------------------------------
export const services = [
  {
    icon: 'architecture',
    title: 'Arquitectura de Software',
    desc: 'Diseño de sistemas robustos, escalables y mantenibles. Pienso la arquitectura antes de escribir la primera línea de código.',
  },
  {
    icon: 'stack',
    title: 'Desarrollo Full Stack',
    desc: 'Frontend y backend de extremo a extremo con React, Next.js, Node.js y NestJS. Interfaces rápidas sobre bases sólidas.',
  },
  {
    icon: 'erp',
    title: 'ERP Empresariales',
    desc: 'Sistemas modulares a medida: Gestión Humana, Tesorería, Compras y más. Software que entiende tus procesos.',
  },
  {
    icon: 'automation',
    title: 'Automatización de Procesos',
    desc: 'Reducción del trabajo manual con n8n, integraciones y flujos inteligentes que conectan todo tu ecosistema.',
  },
  {
    icon: 'ai',
    title: 'IA en Procesos Empresariales',
    desc: 'OCR, procesamiento documental y modelos de IA integrados en operaciones reales para multiplicar productividad.',
  },
  {
    icon: 'integration',
    title: 'Integración de Sistemas',
    desc: 'APIs REST, WordPress, bases de datos y servicios externos hablando entre sí dentro de un mismo ecosistema.',
  },
];

// ---------------------------------------------------------------------------
//  STACK / TECNOLOGÍAS  (agrupado por categoría)
// ---------------------------------------------------------------------------
export const stack = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'PWAs'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'NestJS', 'REST APIs', 'Socket.IO', 'PHP', 'PostgreSQL', 'MySQL'],
  },
  {
    group: 'DevOps & Infra',
    items: ['Docker', 'Docker Compose', 'Linux', 'Git', 'GitHub', 'Cloudflare', 'SiteGround', 'SMB/CIFS'],
  },
  {
    group: 'Automatización & IA',
    items: ['n8n', 'OpenAI API', 'Claude Code', 'MCP', 'OCR', 'Automatización documental'],
  },
  {
    group: 'CMS & Datos',
    items: ['WordPress', 'ACF', 'Polylang', 'Excel', 'Power BI'],
  },
];

// ---------------------------------------------------------------------------
//  PROYECTOS
// ---------------------------------------------------------------------------
export const projects = [
  {
    title: 'ERP Empresarial Modular',
    category: 'Arquitectura · Full Stack',
    desc: 'Sistema empresarial completo con frontend en React y backend en NestJS. Módulos de Gestión Humana, Tesorería, Compras y MCPO integrados sobre una arquitectura escalable.',
    tags: ['React', 'NestJS', 'PostgreSQL', 'Docker'],
    highlight: true,
  },
  {
    title: 'Reconstrucción Inteligente de Expedientes',
    category: 'IA · OCR',
    desc: 'Motor que reconstruye expedientes documentales combinando OCR e inteligencia artificial, con almacenamiento en red (SMB) y procesamiento automático.',
    tags: ['OCR', 'OpenAI API', 'SMB/CIFS', 'Node.js'],
    highlight: true,
  },
  {
    title: 'Clasificación Automática de Imágenes',
    category: 'IA · Visión',
    desc: 'Sistema de clasificación automática de imágenes para pilotos de motociclismo, procesando y organizando grandes volúmenes visuales sin intervención manual.',
    tags: ['Procesamiento de imágenes', 'IA', 'Automatización'],
    highlight: false,
  },
  {
    title: 'Integraciones WordPress + n8n',
    category: 'Automatización',
    desc: 'Flujos que conectan WordPress, bases de datos y servicios externos mediante n8n. Sitios corporativos altamente personalizados para VADEL y cooperación internacional.',
    tags: ['WordPress', 'n8n', 'ACF', 'Polylang'],
    highlight: false,
  },
  {
    title: 'PWA de Control de Gastos',
    category: 'Full Stack · PWA',
    desc: 'Aplicación web progresiva para control de gastos personales, instalable y con experiencia nativa, enfocada en usabilidad y rendimiento.',
    tags: ['PWA', 'React', 'TypeScript'],
    highlight: false,
  },
  {
    title: 'Informes & Proyecciones de Tesorería',
    category: 'Datos · Finanzas',
    desc: 'Elaboración de informes financieros y proyecciones de tesorería, uniendo conocimiento técnico con procesos administrativos reales.',
    tags: ['Excel', 'Power BI', 'Análisis'],
    highlight: false,
  },
];

// ---------------------------------------------------------------------------
//  DIFERENCIADORES (sección "Enfoque")
// ---------------------------------------------------------------------------
export const differentiators = [
  'Diseño soluciones completas de extremo a extremo.',
  'Combino lo técnico con procesos administrativos y financieros.',
  'Arquitectura primero, no solo programación.',
  'Fuerte orientación a la automatización.',
  'Integro múltiples tecnologías en un mismo ecosistema.',
  'Depuro y resuelvo sistemas complejos.',
  'Productos robustos, escalables y mantenibles.',
  'IA como herramienta real de productividad.',
];
