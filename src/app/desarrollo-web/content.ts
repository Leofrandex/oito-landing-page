import type { ServicePageContent } from '@/components/service/ServicePage';

export const DESARROLLO_WEB: ServicePageContent = {
  path: '/desarrollo-web',
  breadcrumb: 'Desarrollo web',
  serviceName: 'Desarrollo de páginas web a medida',
  serviceType: 'Desarrollo web',
  schemaDescription:
    'Diseñamos y desarrollamos páginas web profesionales en Venezuela con Next.js: rápidas, preparadas para SEO y conectadas a WhatsApp para convertir visitas en clientes.',
  eyebrow: 'Desarrollo web · Venezuela',
  h1: { before: 'Páginas web rápidas, a medida y hechas para', highlight: 'convertir', after: '.' },
  lead:
    'Diseñamos y desarrollamos páginas web profesionales en Venezuela con Next.js, pensadas para cargar al instante en el teléfono, posicionar en Google y convertir visitas en conversaciones por WhatsApp.',
  ctaLabel: 'Cotizar mi página por WhatsApp',
  image: {
    src: '/v2/sol-4.jpg',
    alt: 'Desarrollo de páginas web responsivas en escritorio y móvil por oito',
    caption: ['Next.js · SEO técnico · Responsive', 'Entrega en 1–4 semanas'],
  },
  answer: {
    question: '¿Qué incluye una página web hecha por oito?',
    text:
      'Diseño a medida de tu marca, desarrollo en Next.js, versión móvil, SEO técnico (metadata, sitemap y datos estructurados), botón de WhatsApp con contexto, analítica y publicación en tu dominio con SSL. Una landing sale en 1 a 2 semanas; un sitio corporativo, en 2 a 4. El código y el dominio quedan a tu nombre.',
  },
  sections: [
    {
      id: 'formatos',
      title: 'Qué tipo de web construimos',
      intro:
        'Elegimos la arquitectura justa para tu etapa comercial: sin inflar alcances ni entregarte una plantilla genérica.',
      cards: [
        {
          tag: 'Conversión',
          title: 'Landing page de alto impacto',
          desc: 'Una sola página enfocada en explicar tu propuesta en segundos y convertir visitas en conversaciones directas por WhatsApp.',
          bullets: ['Estructura persuasiva orientada a ventas', 'Carga rápida en móvil y en anuncios', 'Lista en 1 a 2 semanas'],
        },
        {
          tag: 'Presencia sólida',
          title: 'Sitio web corporativo a medida',
          desc: 'Arquitectura multipágina diseñada desde cero para proyectar autoridad, posicionar en Google y acompañar el crecimiento de tu empresa.',
          bullets: ['Diseño único alineado a tu marca', 'SEO técnico, sitemap y datos estructurados', 'Sin plantillas lentas ni plugins frágiles'],
        },
        {
          tag: 'Producto digital',
          title: 'Web app y portales con IA',
          desc: 'Interfaces rápidas conectadas a tus datos, CRM, formularios inteligentes o asistentes de IA entrenados con tu negocio.',
          bullets: ['Integración nativa con WhatsApp y n8n', 'Paneles limpios para tu equipo o clientes', 'Código 100% tuyo, listo para escalar'],
        },
      ],
    },
    {
      id: 'estandar',
      title: 'Estándar técnico en cada entrega',
      intro:
        'Tu página web es tu vendedor 24/7. Cuidamos diseño, velocidad y posicionamiento desde el primer día.',
      cards: [
        {
          title: 'Velocidad real desde el primer segundo',
          desc: 'Construimos sobre Next.js y React con arquitectura ligera e imágenes optimizadas (WebP/AVIF) para que tu web abra rápido incluso con datos móviles lentos.',
        },
        {
          title: 'Preparada para Google e IA (SEO + GEO)',
          desc: 'HTML semántico, metadata completa, Open Graph, sitemap y datos estructurados pensados tanto para buscadores como para motores de respuesta con IA como ChatGPT o Perplexity.',
        },
        {
          title: 'Diseño a medida, código 100% tuyo',
          desc: 'Nada de plataformas cerradas que te cobren alquiler eterno. Entregamos el repositorio limpio y el sitio desplegado en producción, a tu nombre.',
        },
        {
          title: 'Conectada a tu operación comercial',
          desc: 'Botones de WhatsApp con mensaje prellenado, captura de leads hacia tu CRM o newsletter y métricas de visitas sin fricción.',
        },
      ],
    },
  ],
  prose: [
    {
      id: 'venezuela',
      title: 'Desarrollo web para empresas en Venezuela',
      paragraphs: [
        'Trabajamos de forma remota desde Caracas con empresas de toda Venezuela. La mayoría de tus clientes te va a encontrar desde el teléfono, muchas veces con una conexión inestable, y va a querer escribirte por WhatsApp antes que llenar un formulario. Por eso diseñamos primero para móvil, cuidamos el peso de cada página y ponemos el contacto por WhatsApp a un toque de distancia.',
        'Tampoco te atamos a nosotros: el dominio, el hosting y el código quedan a tu nombre. Desplegamos en infraestructura moderna con certificado SSL incluido, y si mañana quieres que otro equipo continúe el proyecto, puede hacerlo sin pedirnos permiso.',
        'Y si más adelante quieres ir más allá de la presencia digital, la misma base sirve para conectar agentes de IA en WhatsApp, automatizar el seguimiento de los leads que llegan desde la web o construir un portal para tus clientes.',
      ],
    },
  ],
  comparison: {
    title: 'Next.js a medida vs. WordPress con plantilla',
    intro:
      'WordPress funciona para muchos sitios, pero cuando la velocidad, la seguridad y la integración con IA importan, una web a medida en Next.js rinde mejor. Así se comparan en lo que más pesa para una empresa:',
    columns: ['Criterio', 'Next.js a medida (oito)', 'WordPress con plantilla'],
    groups: [
      ['Rendimiento', 2],
      ['Producto', 2],
      ['Operación', 2],
    ],
    otherStatus: ['parcial', 'parcial', 'parcial', 'parcial', 'no', 'parcial'],
    rows: [
      ['Velocidad en móvil', 'Páginas pre-renderizadas e imágenes optimizadas por defecto', 'Depende del tema y de cuántos plugins se acumulen'],
      ['Seguridad', 'Sin plugins de terceros ni panel de administración expuesto', 'Requiere actualizar núcleo y plugins para cerrar vulnerabilidades'],
      ['Diseño', 'Hecho desde cero para tu marca', 'Limitado por la plantilla elegida'],
      ['Integración con IA, WhatsApp y n8n', 'Nativa, en el mismo código', 'Vía plugins o servicios externos'],
      ['Mantenimiento', 'Mínimo: no hay plugins que actualizar', 'Continuo: actualizaciones y compatibilidad entre plugins'],
      ['Propiedad', 'Código y despliegue a tu nombre', 'Código abierto, pero atado a temas y plugins de terceros'],
    ],
  },
  steps: {
    title: 'De la idea a tu web publicada en tres pasos',
    intro: 'Sin burocracia ni meses de espera. Ves tu sitio funcionando desde la primera semana.',
    items: [
      {
        title: 'Estructura y propuesta',
        desc: 'Definimos objetivo comercial, mapa de secciones y mensajes clave para que tu visitante entienda qué vendes en 5 segundos.',
      },
      {
        title: 'Diseño y desarrollo vivo',
        desc: 'Construimos la web con avances navegables cada semana para ajustar cada detalle antes de publicar.',
      },
      {
        title: 'Publicación y SEO técnico',
        desc: 'Conectamos tu dominio, SSL, analítica e indexación en Google, y dejamos tu sitio listo para recibir clientes.',
      },
    ],
  },
  faqs: [
    {
      q: '¿En cuánto tiempo entregan una página web?',
      a: 'Una landing page suele estar lista entre 1 y 2 semanas. Un sitio corporativo multipágina o integrado con automatizaciones toma entre 2 y 4 semanas, con avances visibles cada semana.',
    },
    {
      q: '¿Cuánto cuesta una página web?',
      a: 'Depende del formato (landing, sitio corporativo o web app) y de las integraciones que necesites. No manejamos precios de lista: conversamos por WhatsApp, entendemos tu caso y te enviamos una propuesta clara con costo y tiempos antes de empezar.',
    },
    {
      q: '¿Incluye dominio, hosting y correo corporativo?',
      a: 'Te ayudamos a configurar tu dominio y desplegamos en infraestructura moderna (como Vercel) con SSL incluido y costos mínimos o cero en planes iniciales, siempre a tu nombre.',
    },
    {
      q: '¿Trabajan con WordPress o código a medida?',
      a: 'Desarrollamos a medida con Next.js y React. Eso elimina vulnerabilidades de plugins, mejora la velocidad en móvil y nos permite integrar IA o flujos con n8n sin límites.',
    },
    {
      q: '¿Puedo empezar con una página web y luego sumar automatizaciones?',
      a: 'Sí. Es el camino más común: dejamos tu presencia digital sólida y sobre esa misma base conectamos agentes de WhatsApp, CRM y reportes automáticos.',
    },
    {
      q: '¿Trabajan con empresas fuera de Caracas?',
      a: 'Sí. Trabajamos de forma remota con empresas de toda Venezuela y con equipos hispanohablantes en otros países. Todo el proceso se coordina por WhatsApp y videollamada.',
    },
  ],
  guides: ['guia-ia-pymes-venezuela', 'whatsapp-business-app-vs-api-ia'],
  related: [
    {
      href: '/agentes-ia-whatsapp',
      label: 'Agentes de IA para WhatsApp',
      desc: 'Atiende y califica a los clientes que llegan desde tu web, 24/7.',
    },
    {
      href: '/automatizacion-procesos',
      label: 'Automatización de procesos',
      desc: 'Lleva cada lead de tu web directo al CRM, sin copiar y pegar.',
    },
    {
      href: '/learning-hub',
      label: 'oito learning hub',
      desc: 'Guías prácticas para empresas en Venezuela.',
    },
  ],
};
