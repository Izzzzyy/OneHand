/**
 * Configuración centralizada de Oh! One Hand.
 * Actualiza aquí los datos de contacto, enlaces sociales y textos globales.
 */

export const SITE_CONFIG = {
  brand: {
    prefix: 'Oh!',
    subName: 'One Hand',
    fullName: 'Oh! One Hand',
    tagline: 'Automatiza. Escala. Crece.',
    subtitle: 'Tu aliado en IA, automatizaciones y páginas web.',
    domain: 'ohonehand.ai',
    websiteUrl: 'https://ohonehand.ai',
  },
  contact: {
    // Reemplazar con el correo corporativo real antes de publicar
    email: 'hola@ohonehand.ai',
    // Formato internacional sin "+" ni espacios para enlaces wa.me
    whatsappNumber: '5210000000000',
    whatsappDisplay: 'Chat de WhatsApp · Habla con nuestra IA',
    whatsappPrefill:
      'Hola, equipo de Oh! One Hand. Me gustaría agendar una demo para mi negocio.',
    // Opcional: URL de webhook (Make, n8n, Zapier o API propia) para recibir envíos del formulario
    formWebhookUrl: '',
  },
  social: {
    instagram: {
      label: 'Instagram',
      handle: '@oh.onehand',
      url: 'https://instagram.com/oh.onehand',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'Oh! One Hand',
      url: 'https://linkedin.com/company/ohonehand',
    },
    x: {
      label: 'X',
      handle: '@ohonehand',
      url: 'https://x.com/ohonehand',
    },
  },
} as const;

export function getWhatsAppUrl(customText?: string): string {
  const message = encodeURIComponent(
    customText ?? SITE_CONFIG.contact.whatsappPrefill
  );
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${message}`;
}

export const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const MARQUEE_ITEMS = [
  'Automatizaciones',
  'Páginas Web',
  'Agentes de IA',
  'Integraciones',
  'Flujos Inteligentes',
] as const;

export interface ServiceItem {
  id: 'automatizaciones' | 'web' | 'ia';
  title: string;
  description: string;
  highlight: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'automatizaciones',
    title: 'Automatizaciones',
    description:
      'Eliminamos tareas repetitivas conectando tus herramientas (CRM, correos, formularios, facturación y WhatsApp) en flujos que trabajan solos.',
    highlight: 'Flujos conectados sin fricción',
  },
  {
    id: 'web',
    title: 'Páginas Web',
    description:
      'Diseñamos y desarrollamos sitios rápidos, responsivos y orientados a conversión, con una estética limpia pensada para generar confianza.',
    highlight: 'Velocidad, claridad y conversión',
  },
  {
    id: 'ia',
    title: 'Agentes de IA',
    description:
      'Implementamos asistentes inteligentes que atienden clientes, responden dudas frecuentes y califican oportunidades las 24 horas.',
    highlight: 'Atención continua y calificada',
  },
];

export interface SolutionItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  surface: 'dark' | 'light';
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'whatsapp-reservas',
    tag: '01 · Atención',
    title: 'Atención y reservas automatizadas por WhatsApp',
    description:
      'Respuestas inmediatas, consulta de disponibilidad y confirmación de citas sin intervención manual.',
    surface: 'dark',
  },
  {
    id: 'leads-calificacion',
    tag: '02 · Crecimiento',
    title: 'Captación, seguimiento y calificación automática de leads',
    description:
      'Cada contacto se registra en tu CRM, recibe seguimiento oportuno y se prioriza según su intención real.',
    surface: 'light',
  },
  {
    id: 'web-conversion',
    tag: '03 · Presencia Digital',
    title: 'Sitios web corporativos, landing pages y catálogos optimizados',
    description:
      'Arquitectura clara, carga instantánea y diseño editorial adaptado a móvil y escritorio.',
    surface: 'light',
  },
  {
    id: 'sistemas-reportes',
    tag: '04 · Operación',
    title: 'Conexión de sistemas internos, agendas y reportes sin trabajo manual',
    description:
      'Sincronizamos hojas de cálculo, facturación, correo y paneles para que tu equipo decida con datos al día.',
    surface: 'dark',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Entendemos cómo opera tu negocio y detectamos dónde pierdes tiempo u oportunidades.',
  },
  {
    number: '02',
    title: 'Diseño e implementación',
    description:
      'Construimos tus automatizaciones, tu sitio web o tu agente de IA a medida.',
  },
  {
    number: '03',
    title: 'Lanzamiento y acompañamiento',
    description:
      'Probamos todo en condiciones reales, capacitamos a tu equipo y te acompañamos al escalar.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: '¿Qué procesos de mi negocio se pueden automatizar?',
    answer:
      'Cualquier flujo repetitivo que dependa de mover datos o responder mensajes: atención inicial por WhatsApp o web, registro de leads en CRM, envío de cotizaciones, recordatorios de citas, seguimiento por correo, facturación y generación de reportes internos.',
  },
  {
    question: '¿Cuánto tarda implementar una automatización o una página web?',
    answer:
      'Depende del alcance y de las integraciones que necesite tu operación. Tras la sesión de diagnóstico definimos un plan por etapas con entregas claras para que veas avances funcionales desde el inicio.',
  },
  {
    question: '¿Se integra con las herramientas que ya utilizamos?',
    answer:
      'Sí. Trabajamos sobre tu ecosistema actual —como WhatsApp Business, Google Workspace, Notion, HubSpot, hojas de cálculo, calendarios o APIs propias— para no obligar a tu equipo a cambiar su forma de operar.',
  },
  {
    question: '¿Cómo funciona el soporte y acompañamiento después del lanzamiento?',
    answer:
      'Acompañamos la puesta en marcha junto a tu equipo, entregamos documentación clara de cada flujo y ofrecemos monitoreo y ajustes continuos conforme evolucionan tus necesidades.',
  },
];
