// ============================================================================
//  CONTENIDO DEL PORTAFOLIO — "EstebanOS"
//  Edita este archivo para cambiar textos, servicios, stack y proyectos.
//  Todo el sitio se alimenta de aquí.
// ============================================================================

export const site = {
  name: 'Esteban Chitiva',
  handle: 'esteban',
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
  status: 'Disponible para proyectos',
  email: 'juan981930@gmail.com',
  github: 'https://github.com/juan-est-dev',
  githubUser: 'juan-est-dev',
  linkedin: '', // agrega tu URL de LinkedIn cuando quieras
  whatsapp: '573104190199', // formato internacional para wa.me (Colombia +57)
  whatsappDisplay: '+57 310 419 0199',
  location: 'Colombia',
};

// Widgets de métricas del "overview"
export const metrics = [
  { value: '10+', label: 'Módulos ERP diseñados', trend: 'up' },
  { value: '30+', label: 'Tecnologías dominadas', trend: 'up' },
  { value: '∞', label: 'Procesos automatizados', trend: 'flat' },
  { value: '6+', label: 'Años construyendo software', trend: 'up' },
];

// Barra de "carga del sistema" (skills principales, 0-100)
export const coreSkills = [
  { label: 'Arquitectura de Software', value: 95 },
  { label: 'Backend (Node / NestJS)', value: 92 },
  { label: 'Frontend (React / Next.js)', value: 90 },
  { label: 'Automatización (n8n / APIs)', value: 93 },
  { label: 'IA aplicada (OCR / LLMs)', value: 88 },
];

// Log de actividad (animación tipo consola en el overview)
export const activityLog = [
  'init  ▸ arquitectura del sistema',
  'build ▸ API REST + NestJS',
  'auto  ▸ flujo n8n desplegado',
  'ai    ▸ OCR procesando expedientes',
  'ship  ▸ módulo en producción',
];

// ---------------------------------------------------------------------------
//  NAVEGACIÓN (sidebar / bottom bar)
// ---------------------------------------------------------------------------
export const nav = [
  { id: 'inicio', label: 'Inicio', icon: 'home' },
  { id: 'servicios', label: 'Servicios', icon: 'grid' },
  { id: 'stack', label: 'Stack', icon: 'layers' },
  { id: 'proyectos', label: 'Proyectos', icon: 'box' },
  { id: 'enfoque', label: 'Enfoque', icon: 'target' },
  { id: 'contacto', label: 'Contacto', icon: 'mail' },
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
//  PROYECTOS  (cover: patrón + acento para el arte generado)
//  patterns: 'grid' | 'nodes' | 'scan' | 'flow' | 'device' | 'bars'
// ---------------------------------------------------------------------------
export const projects = [
  {
    title: 'ERP Empresarial Modular',
    category: 'Arquitectura · Full Stack',
    desc: 'Sistema empresarial completo con frontend en React y backend en NestJS. Módulos de Gestión Humana, Tesorería, Compras y MCPO integrados sobre una arquitectura escalable.',
    tags: ['React', 'NestJS', 'PostgreSQL', 'Docker'],
    highlight: true,
    accent: '#38e1ff',
    pattern: 'grid',
  },
  {
    title: 'Reconstrucción Inteligente de Expedientes',
    category: 'IA · OCR',
    desc: 'Motor que reconstruye expedientes documentales combinando OCR e inteligencia artificial, con almacenamiento en red (SMB) y procesamiento automático.',
    tags: ['OCR', 'OpenAI API', 'SMB/CIFS', 'Node.js'],
    highlight: true,
    accent: '#7c5cff',
    pattern: 'scan',
  },
  {
    title: 'Clasificación Automática de Imágenes',
    category: 'IA · Visión',
    desc: 'Sistema de clasificación automática de imágenes para pilotos de motociclismo, procesando y organizando grandes volúmenes visuales sin intervención manual.',
    tags: ['Procesamiento de imágenes', 'IA', 'Automatización'],
    highlight: false,
    accent: '#2bd4a0',
    pattern: 'nodes',
  },
  {
    title: 'Integraciones WordPress + n8n',
    category: 'Automatización',
    desc: 'Flujos que conectan WordPress, bases de datos y servicios externos mediante n8n. Sitios corporativos altamente personalizados para VADEL y cooperación internacional.',
    tags: ['WordPress', 'n8n', 'ACF', 'Polylang'],
    highlight: false,
    accent: '#ffb020',
    pattern: 'flow',
  },
  {
    title: 'PWA de Control de Gastos',
    category: 'Full Stack · PWA',
    desc: 'Aplicación web progresiva para control de gastos personales, instalable y con experiencia nativa, enfocada en usabilidad y rendimiento.',
    tags: ['PWA', 'React', 'TypeScript'],
    highlight: false,
    accent: '#ff5c8a',
    pattern: 'device',
  },
  {
    title: 'Informes & Proyecciones de Tesorería',
    category: 'Datos · Finanzas',
    desc: 'Elaboración de informes financieros y proyecciones de tesorería, uniendo conocimiento técnico con procesos administrativos reales.',
    tags: ['Excel', 'Power BI', 'Análisis'],
    highlight: false,
    accent: '#4d9dff',
    pattern: 'bars',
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
