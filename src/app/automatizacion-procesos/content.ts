import type { ServicePageContent } from '@/components/service/ServicePage';

export const AUTOMATIZACION_PROCESOS: ServicePageContent = {
  path: '/automatizacion-procesos',
  breadcrumb: 'Automatización de procesos',
  serviceName: 'Automatización de procesos empresariales con IA',
  serviceType: 'Automatización de procesos',
  schemaDescription:
    'Automatizamos procesos operativos de empresas en Venezuela con n8n e IA: cotizaciones, cobranza, lectura de facturas, sincronización de CRM, reportes y prospección B2B, conectando las herramientas que ya usas.',
  eyebrow: 'Automatización con IA · n8n · Venezuela',
  h1: { before: 'Automatización de procesos con IA, sin cambiar las', highlight: 'herramientas', after: ' que ya usas.' },
  lead:
    'Diseñamos flujos con n8n e IA que eliminan el trabajo manual en cotizaciones, cobranza, facturas, CRM y reportes. Conectamos tu WhatsApp, tus hojas de cálculo, tu correo y tu CRM para que la información se mueva sola entre áreas.',
  ctaLabel: 'Automatizar un proceso de mi empresa',
  image: {
    src: '/v2/sol-2.jpg',
    alt: 'Flujo de automatización con n8n e IA conectando correo, WhatsApp, CRM y hojas de cálculo de una empresa',
    caption: ['n8n · IA · HubSpot · Zoho · Google Sheets', 'Primeros flujos en 2–4 semanas'],
  },
  answer: {
    question: '¿Qué es la automatización de procesos empresariales con IA?',
    text:
      'Es conectar las herramientas que tu empresa ya usa (correo, WhatsApp, hojas de cálculo, CRM) mediante flujos que mueven la información solos y usan IA para leer documentos, clasificar solicitudes y redactar respuestas. Tu equipo deja de copiar y pegar datos y dedica su tiempo a decidir, vender y atender.',
  },
  sections: [
    {
      id: 'servicios',
      title: 'Qué procesos automatizamos',
      intro:
        'Empezamos por el proceso que más horas manuales consume y que más errores genera. Cada flujo se entrega funcionando y documentado.',
      cards: [
        {
          tag: 'Ventas',
          title: 'Cotizaciones y gestión de leads',
          desc: 'Las solicitudes que llegan por correo, WhatsApp o tu web se leen, se clasifican con IA, se registran en el CRM sin duplicados y se asignan al vendedor correcto.',
          bullets: ['Lectura de adjuntos PDF, Excel e imágenes', 'Deduplicación y enriquecimiento en el CRM', 'Asignación por turnos o por reglas'],
        },
        {
          tag: 'Finanzas',
          title: 'Cobranza y facturación',
          desc: 'Recordatorios de cobro según el vencimiento, lectura automática de facturas y soportes, y conciliación con tus registros para que nadie persiga pagos a mano.',
          bullets: ['Recordatorios por WhatsApp o correo', 'Extracción de datos de facturas PDF', 'Estado de cuentas por cobrar actualizado'],
        },
        {
          tag: 'Operación',
          title: 'Reportes y coordinación entre áreas',
          desc: 'Reportes que se arman solos a partir de tus datos y avisos que llegan al área correcta cuando algo cambia, sin depender de que alguien se acuerde de enviarlos.',
          bullets: ['Reportes periódicos en Sheets o correo', 'Alertas a ventas, operaciones o finanzas', 'Sincronización entre CRM y hojas de cálculo'],
        },
        {
          tag: 'Crecimiento',
          title: 'Prospección y secuencias B2B',
          desc: 'Agentes de IA que investigan empresas, priorizan prospectos y redactan correos personalizados, para que tu equipo comercial hable con quien tiene más probabilidad de comprar.',
          bullets: ['Investigación de prospectos con IA', 'Puntuación según criterios definidos contigo', 'Correos enviados desde el buzón del vendedor'],
        },
      ],
    },
    {
      id: 'casos',
      title: 'Casos reales que hemos implementado',
      intro:
        'Flujos en producción en empresas B2B. Omitimos los nombres de los clientes por confidencialidad.',
      cards: [
        {
          tag: 'Ciberseguridad',
          title: 'Calificación y enrutamiento de leads con IA',
          desc: 'Las solicitudes de cotización llegaban por correo, WhatsApp y chat web, y se gestionaban a mano. Un flujo en n8n lee los mensajes y sus adjuntos (PDF, Excel, imágenes), califica el lead con IA, lo deduplica en el CRM, lo asigna por turnos al equipo y responde pidiendo la información que falta.',
        },
        {
          tag: 'Logística B2B',
          title: 'Secuencias de venta personalizadas',
          desc: 'Agentes de IA con RAG sobre la guía comercial de la empresa toman el contexto de cada cuenta desde el CRM y generan correos de venta personalizados, que se envían automáticamente desde el buzón del vendedor asignado.',
        },
        {
          tag: 'Ciberseguridad',
          title: 'Prospección outbound B2B',
          desc: 'El flujo encuentra prospectos, los investiga con agentes de IA (búsqueda web y modelos de razonamiento), los puntúa de 0 a 100 según nivel de decisión, riesgo del sector y urgencia, y redacta correos en frío diferenciados, separando los leads listos de los que aún están fríos.',
        },
      ],
    },
  ],
  prose: [
    {
      id: 'sin-cambiar-herramientas',
      title: 'No tienes que cambiar tus herramientas',
      paragraphs: [
        'La mayoría de las empresas no necesita un sistema nuevo: necesita que los sistemas que ya tiene se hablen entre sí. Si tu equipo trabaja con WhatsApp, Google Sheets, correo y HubSpot o Zoho, construimos los flujos alrededor de eso. Nadie tiene que aprender una plataforma distinta ni migrar años de información.',
        'La IA entra en los puntos donde antes hacía falta una persona leyendo: interpretar un correo, extraer los datos de una factura en PDF, clasificar una solicitud o redactar una primera respuesta. El resto del flujo son reglas claras que tú defines y que puedes revisar cuando quieras.',
        'Tampoco hace falta tener todo digitalizado para empezar. Si hoy parte del proceso vive en una hoja de cálculo o en un grupo de WhatsApp, partimos de ahí y ordenamos la información a medida que el flujo la va capturando.',
      ],
    },
    {
      id: 'por-que-n8n',
      title: 'Por qué trabajamos con n8n',
      paragraphs: [
        'n8n es una plataforma de automatización que se puede instalar en un servidor propio. Eso significa que tus datos de clientes, facturas y ventas pasan por infraestructura que controlas, y que el costo no crece con cada tarea ejecutada como ocurre en las herramientas que cobran por operación.',
        'Los flujos son visuales: tu equipo puede abrirlos, ver qué pasa en cada paso y revisar el historial de cada ejecución. No es una caja negra. Cuando una solución encaja mejor en Make, también lo usamos; elegimos la herramienta según tu caso, no al revés.',
        'Los flujos, las credenciales y la plataforma quedan a nombre de tu empresa. Al entregar documentamos cada proceso y seguimos dando soporte, para que la automatización siga funcionando cuando cambien tus reglas de negocio. Trabajamos de forma remota desde Caracas con empresas de toda Venezuela y equipos hispanohablantes en otros países.',
      ],
    },
  ],
  comparison: {
    title: 'Proceso manual vs. automatizado con n8n + IA',
    intro:
      'Lo que cambia en el día a día cuando un proceso repetitivo pasa de depender de personas copiando datos a un flujo automatizado:',
    columns: ['Criterio', 'Automatizado con n8n + IA (oito)', 'Proceso manual'],
    groups: [
      ['Entrada de datos', 3],
      ['Seguimiento', 3],
    ],
    otherStatus: ['parcial', 'parcial', 'parcial', 'parcial', 'parcial', 'no'],
    rows: [
      ['Captura de solicitudes', 'Se leen y registran solas, vengan por correo, WhatsApp o web', 'Alguien revisa cada canal y copia los datos'],
      ['Documentos y adjuntos', 'La IA extrae los datos de PDF, Excel e imágenes', 'Se transcriben a mano, con riesgo de errores'],
      ['Datos en el CRM', 'Registros sin duplicados y siempre actualizados', 'Duplicados y campos vacíos según quién cargue'],
      ['Cobranza', 'Recordatorios enviados a tiempo según el vencimiento', 'Depende de que alguien se acuerde de escribir'],
      ['Reportes', 'Se generan solos con la periodicidad que definas', 'Se arman a mano al final de la semana o del mes'],
      ['Trazabilidad', 'Historial de cada ejecución, visible para el equipo', 'La información queda en correos y chats dispersos'],
    ],
  },
  steps: {
    title: 'Cómo automatizamos un proceso',
    intro: 'Primero entendemos cómo trabaja tu equipo hoy; después automatizamos lo que más pesa.',
    items: [
      {
        title: 'Mapeo del proceso',
        desc: 'Revisamos contigo cada paso, las herramientas involucradas y dónde se pierde tiempo o se cometen errores. Definimos qué automatizar primero.',
      },
      {
        title: 'Construcción del flujo',
        desc: 'Diseñamos el flujo en n8n, conectamos tus herramientas, sumamos la IA donde aporta y lo probamos con datos reales de tu operación.',
      },
      {
        title: 'Entrega y soporte',
        desc: 'Ponemos el flujo en producción, documentamos cómo funciona y lo acompañamos con soporte para ajustarlo cuando cambien tus reglas.',
      },
    ],
  },
  faqs: [
    {
      q: '¿Tengo que cambiar mi CRM o mis hojas de cálculo?',
      a: 'No. Conectamos las herramientas que ya usas, como HubSpot, Zoho, Google Sheets, correo y WhatsApp. La automatización se adapta a tu operación, no al revés.',
    },
    {
      q: '¿Por qué n8n y no otra herramienta?',
      a: 'n8n se puede instalar en un servidor propio, lo que te da control sobre tus datos y un costo predecible que no crece por cada tarea ejecutada. Además, los flujos son visuales y tu equipo puede revisarlos. Cuando Make encaja mejor en tu caso, también lo usamos.',
    },
    {
      q: '¿Necesito tener todo digitalizado para empezar?',
      a: 'No. Muchas empresas empiezan con parte del proceso en hojas de cálculo, correos o grupos de WhatsApp. Partimos de lo que tienes y el flujo va ordenando la información a medida que la captura.',
    },
    {
      q: '¿Cuánto cuesta automatizar un proceso?',
      a: 'No manejamos precios de lista. El costo depende de cuántos procesos y herramientas haya que conectar, del volumen de datos y del uso de modelos de IA. Conversamos por WhatsApp, entendemos tu caso y te enviamos una propuesta con costo y tiempos antes de empezar.',
    },
    {
      q: '¿Cuánto tiempo toma tener los primeros flujos funcionando?',
      a: 'Los primeros flujos suelen estar en producción entre 2 y 4 semanas, según la complejidad del proceso y las integraciones. Desde las primeras semanas ves el flujo trabajando con tus datos.',
    },
    {
      q: '¿Qué pasa si el flujo falla o cambia mi proceso?',
      a: 'Los flujos registran cada ejecución y avisan cuando algo no sale como debe. Después de la entrega seguimos dando soporte para corregir y ajustar el flujo cuando cambien tus reglas de negocio.',
    },
  ],
  guides: ['ia-sin-cambiar-crm-n8n', 'n8n-vs-make-zapier-pymes', 'guia-ia-pymes-venezuela'],
  related: [
    {
      href: '/agentes-ia-whatsapp',
      label: 'Agentes de IA para WhatsApp',
      desc: 'Atiende, califica y vende por WhatsApp con IA conectada a tu catálogo.',
    },
    {
      href: '/desarrollo-web',
      label: 'Desarrollo web',
      desc: 'Una web rápida que envía cada lead directo a tus flujos.',
    },
    {
      href: '/learning-hub/ia-sin-cambiar-crm-n8n',
      label: 'Guía: IA sin cambiar tu CRM',
      desc: 'Cómo sumar IA a tu operación con n8n y las herramientas que ya tienes.',
    },
  ],
};
