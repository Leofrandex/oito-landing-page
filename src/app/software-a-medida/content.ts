import type { ServicePageContent } from '@/components/service/ServicePage';

export const SOFTWARE_A_MEDIDA: ServicePageContent = {
  path: '/software-a-medida',
  breadcrumb: 'Software a medida',
  serviceName: 'Desarrollo de software a medida para empresas',
  serviceType: 'Desarrollo de software a medida',
  schemaDescription:
    'Desarrollamos sistemas internos, portales para clientes y apps móviles a medida para empresas en Venezuela, con funcionamiento sin conexión e integración con SAP, Excel y WhatsApp. El código y los datos quedan a nombre de tu empresa.',
  eyebrow: 'Software a medida · Apps · Venezuela',
  h1: { before: 'Software a medida para empresas en Venezuela, hecho para cómo', highlight: 'operas', after: ' hoy.' },
  lead:
    'Construimos sistemas internos, portales para clientes y apps móviles que reemplazan hojas de cálculo desconectadas y procesos a mano. Cada pieza se diseña alrededor de tu operación, funciona aunque falle la conexión y queda a nombre de tu empresa.',
  ctaLabel: 'Hablar de mi sistema',
  image: {
    src: '/v2/sol-3.jpg',
    alt: 'Sistema de software a medida con panel de control, app móvil y portal de clientes para una empresa en Venezuela',
    caption: ['Apps · Paneles · Portales de clientes', 'Alcance y tiempos según tu operación'],
  },
  answer: {
    question: '¿Qué es el software a medida y cuándo lo necesita mi empresa?',
    text:
      'Es un sistema o app construido según cómo opera tu empresa, en lugar de adaptarte a un programa genérico. Lo necesitas cuando tu proceso vive en hojas de cálculo desconectadas, ningún software comercial encaja o quieres controlar el código y los datos. Tu equipo trabaja en una sola herramienta.',
  },
  sections: [
    {
      id: 'servicios',
      title: 'Qué software construimos',
      intro:
        'Partimos del proceso que hoy te cuesta más tiempo o errores y construimos solo lo que tu operación necesita, en entregas claras.',
      cards: [
        {
          tag: 'Operación',
          title: 'Sistemas internos',
          desc: 'Plataformas web que centralizan lo que hoy vive en hojas de cálculo: órdenes de servicio, despachos, compras, cobranza y paneles para supervisar todo en un solo lugar.',
          bullets: ['Flujos y roles por área', 'Importación masiva desde SAP o Excel', 'Paneles y reportes en tiempo real'],
        },
        {
          tag: 'Clientes',
          title: 'Portales para clientes',
          desc: 'Un espacio donde tus clientes consultan sus pedidos, documentos y estados de cuenta sin escribirte cada vez, conectado a los datos de tu operación.',
          bullets: ['Acceso seguro por cliente', 'Seguimiento de pedidos y servicios', 'Documentos y firmas digitales'],
        },
        {
          tag: 'Campo',
          title: 'Apps móviles',
          desc: 'Apps para tu equipo en la calle o en planta: registran visitas, evidencia y datos en el sitio, incluso sin señal, y se sincronizan cuando vuelve la conexión.',
          bullets: ['Funcionamiento sin conexión', 'Fotos, GPS y firmas en el sitio', 'Sincronización con tu panel'],
        },
      ],
    },
    {
      id: 'proyectos',
      title: 'Proyectos que hemos construido',
      intro:
        'Sistemas en uso en empresas reales. Omitimos los nombres de los clientes por confidencialidad.',
      cards: [
        {
          tag: 'Distribución farmacéutica',
          title: 'App de rastreo de fuerza de campo',
          desc: 'Una distribuidora necesitaba verificar en tiempo real las visitas de sus mercaderistas, sin fotos viejas ni ajenas. Construimos una app móvil con GPS continuo, modo sin conexión y cámara que solo acepta fotos en vivo, junto a un panel web con rutas en tiempo real, mapas de calor y asignación de tareas.',
        },
        {
          tag: 'Equipos médicos',
          title: 'Plataforma de operaciones y portal de clientes',
          desc: 'Un distribuidor manejaba servicio técnico, cobranza, despacho y compras en hojas de cálculo desconectadas. Centralizamos todo en una plataforma web con órdenes de servicio y reportes de campo, importación masiva desde SAP, firmas digitales, un panel supervisor y un portal para sus clientes.',
        },
        {
          tag: 'Salud',
          title: 'PWA de trazabilidad de desechos peligrosos',
          desc: 'Una planta de tratamiento rastreaba todo a mano, con datos de la balanza en Excel y fotos pegadas en PDF. Construimos una PWA que sigue cada contenedor por puntos de control, calcula el peso neto facturable, guarda evidencia y firmas electrónicas, y genera los reportes PDF que exige la regulación.',
        },
      ],
    },
  ],
  prose: [
    {
      id: 'venezuela',
      title: 'Software pensado para cómo se trabaja en Venezuela',
      paragraphs: [
        'Las apps de campo no pueden depender de que haya internet. Por eso construimos con enfoque offline-first: la app guarda lo que se registra en el sitio y lo sincroniza cuando vuelve la conexión, sin perder datos ni obligar a repetir el trabajo.',
        'Tampoco te pedimos empezar de cero. Integramos el sistema con lo que ya usas: importamos datos desde SAP o Excel y enviamos avisos por WhatsApp, para que el equipo no tenga que aprender todo de nuevo ni migrar su historial a mano.',
        'El código, la base de datos y las cuentas quedan a nombre de tu empresa, no atadas a nosotros. Trabajamos de forma remota desde Caracas con empresas de toda Venezuela y equipos hispanohablantes en otros países.',
      ],
    },
  ],
  comparison: {
    title: 'Software a medida vs. hojas de cálculo y procesos a mano',
    intro:
      'Lo que cambia cuando la operación deja de depender de archivos sueltos y pasa a un sistema hecho para tu forma de trabajar:',
    columns: ['Criterio', 'Software a medida (oito)', 'Hojas de cálculo y procesos a mano'],
    groups: [
      ['Operación', 3],
      ['Control', 3],
    ],
    otherStatus: ['parcial', 'no', 'no', 'no', 'parcial', 'no'],
    rows: [
      ['Encaje con tu proceso', 'Se diseña alrededor de cómo trabaja tu equipo', 'Se adapta a base de parches y archivos duplicados'],
      ['Trabajo en campo', 'Apps que funcionan sin conexión y sincronizan después', 'Notas en papel o fotos por WhatsApp que se transcriben luego'],
      ['Información en tiempo real', 'Paneles actualizados con lo que ocurre en la operación', 'Se consolida a mano al final del día o la semana'],
      ['Integraciones', 'Conectado con SAP, Excel y WhatsApp', 'Copiar y pegar entre archivos y sistemas'],
      ['Accesos y permisos', 'Roles por área y registro de quién hizo qué', 'Quien tiene el archivo, tiene todo el acceso'],
      ['Propiedad del código y datos', 'Código y datos a nombre de tu empresa', 'La información depende de archivos y de las personas que los manejan'],
    ],
  },
  steps: {
    title: 'Cómo construimos tu software',
    intro: 'Primero entendemos tu operación; después construimos en entregas que puedes probar con tu equipo.',
    items: [
      {
        title: 'Diagnóstico del proceso',
        desc: 'Revisamos contigo cómo trabaja tu equipo hoy, qué herramientas usa y dónde se pierde tiempo. Definimos qué debe resolver la primera versión.',
      },
      {
        title: 'Diseño y desarrollo',
        desc: 'Construimos por etapas y te mostramos avances funcionando, para ajustar con tu equipo antes de que el sistema crezca.',
      },
      {
        title: 'Lanzamiento y soporte',
        desc: 'Ponemos el sistema en producción, capacitamos a tu equipo y seguimos dando soporte y mejoras a medida que cambia tu operación.',
      },
    ],
  },
  faqs: [
    {
      q: '¿Por qué no comprar un software ya hecho?',
      a: 'Un software comercial sirve cuando tu proceso es estándar. Si el tuyo tiene reglas propias, tendrás que adaptarte a la herramienta o pagar por funciones que no usas. A medida, el sistema se ajusta a tu operación y el código y los datos son tuyos.',
    },
    {
      q: '¿Cuánto cuesta un software a medida?',
      a: 'No manejamos precios de lista. El costo depende del alcance, de cuántas áreas y usuarios involucre y de las integraciones que necesites. Conversamos por WhatsApp, entendemos tu caso y te enviamos una propuesta con costo y tiempos antes de empezar.',
    },
    {
      q: '¿Cuánto tiempo toma construirlo?',
      a: 'Depende del alcance. Empezamos por una primera versión con lo más importante y la ampliamos por etapas, así tu equipo empieza a usarla antes de que todo esté terminado.',
    },
    {
      q: '¿Funciona si se va el internet?',
      a: 'Las apps de campo se construyen con enfoque offline-first: guardan los datos en el dispositivo y los sincronizan cuando vuelve la conexión.',
    },
    {
      q: '¿Se puede conectar con SAP, Excel o WhatsApp?',
      a: 'Sí. Importamos datos desde SAP y Excel y enviamos avisos por WhatsApp. Revisamos tus herramientas en el diagnóstico para definir qué conviene conectar.',
    },
    {
      q: '¿De quién es el código y los datos?',
      a: 'Tuyos. El código, la base de datos y las cuentas quedan a nombre de tu empresa, y te entregamos la documentación necesaria para que no dependas de nosotros.',
    },
  ],
  related: [
    {
      href: '/automatizacion-procesos',
      label: 'Automatización de procesos',
      desc: 'Conecta tus herramientas con flujos en n8n e IA, sin construir un sistema nuevo.',
    },
    {
      href: '/desarrollo-web',
      label: 'Desarrollo web',
      desc: 'Una web rápida que presenta tu empresa y envía cada lead a WhatsApp.',
    },
    {
      href: '/agentes-ia-whatsapp',
      label: 'Agentes de IA para WhatsApp',
      desc: 'Atiende, califica y vende por WhatsApp con IA conectada a tu catálogo.',
    },
  ],
};
