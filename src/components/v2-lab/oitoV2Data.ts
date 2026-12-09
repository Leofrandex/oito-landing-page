import { WHATSAPP_URL } from '@/lib/constants';

export type SocialCategory = 'Todos' | 'IA & Agentes' | 'Automatización' | 'Cloud & Web';

export interface SocialTechItem {
  name: string;
  category: Exclude<SocialCategory, 'Todos'>;
  tag: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  category: string;
  impact: string;
  summary: string;
  image: string;
  highlights: string[];
  /** Página propia del servicio, si existe. */
  href?: string;
  hrefLabel?: string;
}

export interface MethodologyStep {
  step: string;
  title: string;
  shortDesc: string;
  detail: string;
  badge: string;
  image: string;
}

export interface AboutValue {
  id: string;
  label: string;
  role: string;
  headline: string;
  description: string;
  metric: string;
  metricLabel: string;
  visualTag: string;
  highlights: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const OITO_WHATSAPP = WHATSAPP_URL;

export type NavIconName = 'layers' | 'workflow' | 'users' | 'help' | 'laptop';

export const NAV_LINKS: Array<{ href: string; label: string; icon: NavIconName }> = [
  { href: '/#soluciones', label: 'Soluciones', icon: 'layers' },
  { href: '/#metodologia', label: 'Metodología', icon: 'workflow' },
  { href: '/desarrollo-web', label: 'Desarrollo web', icon: 'laptop' },
  // { href: '#nosotros', label: 'Nosotros', icon: 'users' }, // Oculto hasta tener material del equipo
  { href: '#faq', label: 'FAQ', icon: 'help' },
];

export const SOCIAL_PROOF_ITEMS: SocialTechItem[] = [
  { name: 'OpenAI', category: 'IA & Agentes', tag: 'Modelos LLM' },
  { name: 'Claude', category: 'IA & Agentes', tag: 'Razonamiento' },
  { name: 'n8n', category: 'Automatización', tag: 'Orquestación' },
  { name: 'WhatsApp API', category: 'IA & Agentes', tag: 'Canal directo' },
  { name: 'Next.js', category: 'Cloud & Web', tag: 'Producto web' },
  { name: 'Supabase', category: 'Cloud & Web', tag: 'Datos y Auth' },
  { name: 'Python', category: 'IA & Agentes', tag: 'Microservicios' },
  { name: 'Make', category: 'Automatización', tag: 'Integraciones' },
  { name: 'Vercel', category: 'Cloud & Web', tag: 'Edge Deploy' },
  { name: 'Postgres', category: 'Cloud & Web', tag: 'Base relacional' },
  { name: 'HubSpot', category: 'Automatización', tag: 'CRM & Pipeline' },
  { name: 'Notion', category: 'Automatización', tag: 'Operación' },
];

export const SOLUTIONS_ITEMS: SolutionItem[] = [
  {
    id: 'agentes-ia',
    title: 'Agentes de IA para ventas y atención',
    category: 'Atención al cliente',
    impact: 'Respuesta inmediata 24/7',
    summary:
      'Asistentes entrenados con tu catálogo y reglas de negocio que responden por WhatsApp, califican prospectos y agendan reuniones con tu equipo.',
    image: '/v2/sol-1.jpg',
    href: '/agentes-ia-whatsapp',
    hrefLabel: 'Ver agentes de IA para WhatsApp',
    highlights: [
      'Responde al instante sin perder el tono humano de tu marca',
      'Deriva a una persona de tu equipo cuando el caso lo requiere',
      'Registra cada conversación ordenada para tu seguimiento comercial',
    ],
  },
  {
    id: 'automatizacion',
    title: 'Automatización de procesos operativos',
    category: 'Operación diaria',
    impact: 'Menos trabajo manual',
    summary:
      'Conectamos tus herramientas actuales para eliminar tareas repetitivas en cotizaciones, cobranza, reportes y coordinación entre áreas.',
    image: '/v2/sol-2.jpg',
    href: '/automatizacion-procesos',
    hrefLabel: 'Ver automatización de procesos',
    highlights: [
      'Cero copiado y pegado manual entre planillas y sistemas',
      'Menos errores humanos en pedidos, facturas y seguimientos',
      'Tu equipo recupera horas semanales para tareas de valor',
    ],
  },
  {
    id: 'software-ia',
    title: 'Plataformas y software a medida con IA',
    category: 'Producto digital',
    impact: 'Hecho para tu negocio',
    summary:
      'Construimos herramientas internas, portales para clientes y aplicaciones web rápidas adaptadas a cómo opera realmente tu empresa.',
    image: '/v2/sol-3.jpg',
    highlights: [
      'Interfaces limpias y fáciles de usar para todo tu equipo',
      'Inteligencia Artificial integrada para buscar y resumir información',
      'Código y plataforma 100% tuyos, listos para crecer contigo',
    ],
  },
  {
    id: 'desarrollo-web',
    title: 'Desarrollo de páginas web',
    category: 'Presencia digital',
    impact: 'Rápida y orientada a conversión',
    summary:
      'Diseñamos y desarrollamos páginas web profesionales, rápidas y preparadas para SEO que proyectan confianza y convierten visitas en clientes.',
    image: '/v2/sol-4.jpg',
    href: '/desarrollo-web',
    hrefLabel: 'Ir a desarrollo web',
    highlights: [
      'Diseño limpio a medida de tu marca, sin plantillas genéricas',
      'Carga fluida en teléfono y computadora desde el primer segundo',
      'Estructura optimizada para Google y contacto directo por WhatsApp',
    ],
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: '01',
    title: 'Entendemos tu operación',
    shortDesc: 'Revisamos cómo trabaja tu equipo hoy y detectamos dónde la IA aporta valor inmediato.',
    detail:
      'Conversamos contigo y observamos el proceso real para definir una solución práctica, sin vueltas técnicas innecesarias.',
    badge: 'Paso 01',
    image: '/v2/method-1.jpg',
  },
  {
    step: '02',
    title: 'Construimos e integramos',
    shortDesc: 'Diseñamos la solución conectada a tus herramientas actuales con avances semanales.',
    detail:
      'Desarrollamos e integramos la herramienta paso a paso junto a tu equipo para validar que sea cómoda y útil desde el primer día.',
    badge: 'Paso 02',
    image: '/v2/method-2.jpg',
  },
  {
    step: '03',
    title: 'Acompañamos tu crecimiento',
    shortDesc: 'Medimos resultados, ajustamos detalles y evolucionamos el sistema como tu socio técnico.',
    detail:
      'No desaparecemos al entregar. Seguimos cerca para afinar, dar soporte y sumar nuevas capacidades cuando tu empresa lo pida.',
    badge: 'Paso 03',
    image: '/v2/method-3.jpg',
  },
];

export const ABOUT_VALUES: AboutValue[] = [
  {
    id: 'criterio',
    label: 'Criterio',
    role: 'Partner tecnológico',
    headline: 'Tecnología con propósito, no moda vacía.',
    description:
      'Recomendamos solo las soluciones que realmente simplifican tu operación y generan retorno tangible.',
    metric: '100%',
    metricLabel: 'Soluciones a medida del negocio',
    visualTag: 'Arquitectura clara',
    highlights: ['Sin sobrecarga técnica', 'Decisiones basadas en ROI', 'Diseño limpio'],
  },
  {
    id: 'velocidad',
    label: 'Velocidad',
    role: 'Entrega pragmática',
    headline: 'De la idea a producción en semanas.',
    description:
      'Iteramos en ciclos cortos para que veas avances reales cada semana en lugar de esperar meses.',
    metric: '2 a 4',
    metricLabel: 'Semanas hacia primera versión',
    visualTag: 'Iteración rápida',
    highlights: ['Prototipos validados rápido', 'Sin frenar al equipo', 'Entrega continua'],
  },
  {
    id: 'cercania',
    label: 'Cercanía',
    role: 'Equipo en español',
    headline: 'Hablamos tu mismo idioma de negocio.',
    description:
      'Trabajamos directo contigo desde Venezuela para empresas que buscan un aliado técnico cercano y honesto.',
    metric: '< 2h',
    metricLabel: 'Respuesta directa por WhatsApp',
    visualTag: 'Trato directo',
    highlights: ['Sin tecnicismos innecesarios', 'Capacitación al equipo', 'Soporte cercano'],
  },
  {
    id: 'impacto',
    label: 'Impacto',
    role: 'Foco en resultados',
    headline: 'Menos fricción diaria, más capacidad.',
    description:
      'Cada solución busca devolver horas valiosas a tu equipo para enfocarse en vender, atender mejor y crecer.',
    metric: '24/7',
    metricLabel: 'Operación asistida por IA',
    visualTag: 'Escala real',
    highlights: ['Procesos medibles', 'Menos errores manuales', 'Crecimiento sostenible'],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Sebastián Castro',
    role: 'Co-fundador · Estrategia e IA',
    image: '/v2/team-1.jpg',
    bio: 'Lidera el diseño de soluciones con Inteligencia Artificial y acompaña directamente a cada empresa desde el diagnóstico inicial hasta ver resultados reales en su operación.',
  },
  {
    name: 'Equipo Técnico oito',
    role: 'Co-fundador · Ingeniería y Producto',
    image: '/v2/team-2.jpg',
    bio: 'Encargado de convertir cada idea en sistemas rápidos, estables y fáciles de usar para tu equipo, cuidando el rendimiento y la integración con tu negocio.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: '¿Qué hace exactamente oito como partner tecnológico?',
    a: 'Diseñamos, construimos e integramos soluciones con Inteligencia Artificial, automatizaciones y software a medida conectadas a la operación real de tu empresa.',
  },
  {
    q: '¿Necesito tener todo digitalizado para empezar?',
    a: 'No. Muchos clientes llegan usando WhatsApp y hojas de cálculo. Parte de nuestro trabajo inicial es ordenar el flujo mínimo necesario para que la tecnología funcione sin fricción.',
  },
  {
    q: '¿Cuánto tiempo toma ver una primera solución funcionando?',
    a: 'Los primeros flujos y asistentes operativos suelen estar en producción entre 2 y 4 semanas, dependiendo de las integraciones con tus herramientas actuales.',
  },
  {
    q: '¿Cuánto cuesta implementar una automatización o un agente de IA?',
    a: 'Cada proyecto se cotiza según el flujo y las integraciones necesarias (WhatsApp Business API, CRM, facturación). Empezamos con una conversación por WhatsApp para definir el alcance y te enviamos una propuesta con costo y tiempos antes de iniciar.',
  },
  {
    q: '¿Trabajan solo en Venezuela o también con otros países?',
    a: 'Nuestro foco principal está en pymes y empresas en Venezuela, aunque operamos de forma remota con equipos hispanohablantes en cualquier zona horaria.',
  },
  {
    q: '¿Qué pasa después de entregar el proyecto?',
    a: 'Nos quedamos como socio tecnológico: monitoreamos estabilidad, capacitamos a tu equipo y evolucionamos la solución a medida que crece tu negocio.',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Soluciones',
    links: [
      { label: 'Agentes de IA', href: '/agentes-ia-whatsapp' },
      { label: 'Automatización', href: '/automatizacion-procesos' },
      { label: 'Software a medida', href: '/#soluciones' },
      { label: 'Páginas web', href: '/desarrollo-web' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Metodología', href: '/#metodologia' },
      // { label: 'Quiénes somos', href: '#nosotros' }, // Oculto hasta tener material del equipo
      { label: 'Preguntas frecuentes', href: '/#faq' },
      { label: 'Blog', href: '/blog' },
      { label: 'Hub de enlaces', href: '/links' },
    ],
  },
  {
    title: 'Contacto',
    links: [
      { label: 'WhatsApp directo', href: OITO_WHATSAPP, external: true },
      { label: 'info@oitove.com', href: 'mailto:info@oitove.com', external: true },
      { label: 'oito recap', href: '/#newsletter' },
    ],
  },
];
