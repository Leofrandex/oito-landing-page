import type { ServicePageContent } from '@/components/service/ServicePage';

export const AGENTES_IA_WHATSAPP: ServicePageContent = {
  path: '/agentes-ia-whatsapp',
  breadcrumb: 'Agentes de IA para WhatsApp',
  serviceName: 'Agentes de IA para WhatsApp Business',
  serviceType: 'Agentes conversacionales con IA',
  schemaDescription:
    'Diseñamos agentes de IA para WhatsApp para empresas en Venezuela: atienden ventas y soporte 24/7, responden con base en tu catálogo y políticas, califican prospectos, agendan reuniones y pasan la conversación a una persona cuando hace falta.',
  eyebrow: 'Agentes de IA · WhatsApp · Venezuela',
  h1: { before: 'Agentes de IA para WhatsApp que atienden, califican y', highlight: 'venden', after: ' por ti.' },
  lead:
    'Configuramos agentes de IA para WhatsApp en empresas de Venezuela: responden con la información real de tu catálogo y tus políticas, entienden audios e imágenes, registran cada conversación en tu CRM y le pasan el cliente a tu equipo cuando la venta lo necesita.',
  ctaLabel: 'Quiero un agente para mi WhatsApp',
  image: {
    src: '/v2/sol-1.jpg',
    alt: 'Agente de IA atendiendo conversaciones de clientes en WhatsApp Business para una empresa en Venezuela',
    caption: ['WhatsApp Business Platform · IA · CRM', 'Primeros agentes en 2–4 semanas'],
  },
  answer: {
    question: '¿Qué es un agente de IA para WhatsApp y qué puede hacer por mi empresa?',
    text:
      'Es un asistente conectado a tu número de WhatsApp Business que conversa en lenguaje natural con tus clientes. Responde solo con la información de tu catálogo, precios y políticas, entiende audios e imágenes, califica prospectos, agenda reuniones, registra todo en tu CRM y transfiere la conversación a una persona con el contexto completo.',
  },
  sections: [
    {
      id: 'servicios',
      title: 'Qué agentes configuramos',
      intro:
        'Cada agente se diseña alrededor de una tarea concreta de tu negocio. Empezamos por la que más tiempo le quita hoy a tu equipo y crecemos desde ahí.',
      cards: [
        {
          tag: 'Ventas',
          title: 'Agente de ventas por WhatsApp',
          desc: 'Atiende consultas de productos y precios a cualquier hora, recomienda opciones según lo que pide el cliente y lo lleva hasta el pedido o la cotización.',
          bullets: ['Respuestas con base en tu catálogo y lista de precios', 'Precios en dólares y bolívares a tasa BCV', 'Pedido o cotización lista para tu equipo'],
        },
        {
          tag: 'Prospectos',
          title: 'Calificación de prospectos y agenda',
          desc: 'Hace las preguntas que haría tu mejor vendedor, identifica a quién vale la pena atender primero y agenda la reunión directamente en el calendario del responsable.',
          bullets: ['Preguntas de calificación definidas contigo', 'Agenda en Google Calendar u otra agenda', 'Ficha del prospecto registrada en el CRM'],
        },
        {
          tag: 'Soporte',
          title: 'Atención al cliente y postventa',
          desc: 'Resuelve las preguntas repetidas sobre envíos, garantías, horarios o estado de pedidos, y escala a una persona los casos que requieren criterio humano.',
          bullets: ['Respuestas según tus políticas escritas', 'Lectura de audios, fotos y capturas', 'Traspaso a humano con historial completo'],
        },
      ],
    },
    {
      id: 'como-funciona',
      title: 'Cómo trabaja un agente bien hecho',
      intro:
        'La diferencia entre un agente útil y uno que te hace quedar mal está en cómo se conecta a tus datos y en qué hace cuando no sabe algo.',
      cards: [
        {
          title: 'Responde solo con tu información',
          desc: 'Usamos recuperación de información (RAG) sobre tu catálogo, lista de precios, preguntas frecuentes y políticas. Si la respuesta no está en tus datos, el agente lo dice y ofrece pasar con una persona en lugar de inventar.',
        },
        {
          title: 'Entiende audios e imágenes',
          desc: 'En Venezuela buena parte de los clientes escribe con notas de voz y fotos. El agente transcribe los audios, reconoce el producto de una foto y lee capturas de pago para extraer los datos clave.',
        },
        {
          title: 'Pasa a una persona sin perder el hilo',
          desc: 'Cuando el cliente lo pide, cuando hay una queja o cuando la venta lo amerita, la conversación pasa a tu equipo con un resumen de lo hablado, para que nadie tenga que preguntar todo de nuevo.',
        },
        {
          title: 'Deja registro en tu CRM',
          desc: 'Cada contacto, interés y etapa queda guardado en HubSpot, Zoho o Google Sheets. Tu equipo ve qué pasó en cada conversación y puede medir qué se está vendiendo y qué no.',
        },
      ],
    },
  ],
  prose: [
    {
      id: 'api-oficial',
      title: 'Por qué trabajamos con la API oficial de WhatsApp',
      paragraphs: [
        'Los agentes que configuramos se conectan a través de WhatsApp Business Platform, la API oficial de Meta (Cloud API). Es la vía que Meta contempla para automatizar conversaciones de empresas: tu número queda verificado, puedes tener varias personas atendiendo el mismo número y las integraciones no dependen de un teléfono encendido.',
        'Las aplicaciones informales que automatizan WhatsApp simulando un teléfono o usando versiones modificadas violan los términos de servicio de WhatsApp. Funcionan un tiempo, pero ponen en riesgo tu número: si Meta detecta el uso, la cuenta puede ser bloqueada y con ella pierdes el canal donde están tus clientes. Si hoy usas la app en el teléfono, te acompañamos en la migración del número a la plataforma oficial.',
      ],
    },
    {
      id: 'venezuela',
      title: 'Pensado para cómo se vende en Venezuela',
      paragraphs: [
        'Vender por WhatsApp en Venezuela tiene particularidades que un bot genérico no contempla. La más evidente es el precio: tus clientes preguntan en dólares, pagan en bolívares o en divisas, y la conversión depende de la tasa oficial del día. Podemos configurar el agente para que tome la tasa que publica el Banco Central de Venezuela en bcv.org.ve y muestre el monto en ambas monedas, sin que nadie tenga que actualizar una tabla a mano.',
        'La segunda es el pago. Cuando el cliente envía la captura de un Pago Móvil o de una transferencia Zelle, el agente puede leer la imagen y extraer la referencia, el monto, la fecha y el banco. Con esos datos el flujo los cruza contra el estado de cuenta o la notificación bancaria antes de dar el pago por bueno, y marca las diferencias para revisión.',
        'La confirmación final puede seguir siendo humana. Es la configuración que recomendamos al arrancar: el agente hace el trabajo de leer, ordenar y comparar, y una persona de tu equipo aprueba con un clic. Así reduces el trabajo repetitivo sin entregarle a la IA una decisión que toca tu dinero.',
        'Trabajamos de forma remota desde Caracas con empresas de toda Venezuela y equipos hispanohablantes en otros países.',
      ],
    },
  ],
  comparison: {
    title: 'Agente de IA a medida vs. bot conversacional',
    intro:
      'Un bot conversacional de reglas sirve para dirigir consultas simples, pero se queda corto cuando el cliente escribe como habla. Así se comparan:',
    columns: ['Criterio', 'Agente de IA a medida (oito)', 'Bot conversacional'],
    groups: [
      ['Conversación', 3],
      ['Operación', 3],
    ],
    otherStatus: ['no', 'parcial', 'no', 'parcial', 'parcial', 'no'],
    rows: [
      ['Texto libre y audios', 'Entiende mensajes escritos a su manera y notas de voz', 'Solo reconoce opciones numeradas o palabras exactas'],
      ['Respuestas sobre tu catálogo', 'Consulta tu catálogo, precios y políticas en cada respuesta', 'Respuestas fijas que hay que reescribir con cada cambio'],
      ['Imágenes y capturas de pago', 'Lee fotos de productos y comprobantes de pago', 'No procesa imágenes'],
      ['Traspaso a una persona', 'Transfiere con resumen e historial de la conversación', 'Transfiere sin contexto o con el historial crudo'],
      ['Integración con CRM', 'Registra contactos, etapas e intereses automáticamente', 'Limitada o manual, según la herramienta'],
      ['Mantenimiento', 'Actualizas tus documentos y el agente usa la información nueva', 'Hay que rediseñar el árbol de menús en cada cambio'],
    ],
  },
  steps: {
    title: 'De tu WhatsApp actual a un agente en producción',
    intro: 'Un proceso corto y con pruebas reales antes de que el agente hable con tus clientes.',
    items: [
      {
        title: 'Diagnóstico de conversaciones',
        desc: 'Revisamos qué te preguntan, cómo responde hoy tu equipo y dónde se pierden ventas. De ahí salen las tareas del agente y la información que necesita.',
      },
      {
        title: 'Configuración y pruebas',
        desc: 'Conectamos el número a la API oficial, cargamos tu catálogo y políticas, integramos el CRM y probamos con conversaciones reales antes de salir.',
      },
      {
        title: 'Salida a producción y ajuste',
        desc: 'El agente empieza a atender, revisamos las conversaciones juntos y ajustamos respuestas y reglas de traspaso. El soporte continúa después de la entrega.',
      },
    ],
  },
  faqs: [
    {
      q: '¿Puede validar pagos por Pago Móvil y la tasa BCV?',
      a: 'Sí. Podemos configurar el agente para que lea la captura del Pago Móvil o Zelle, extraiga referencia, monto, fecha y banco, y los compare con tu estado de cuenta o notificación bancaria. Los precios pueden calcularse con la tasa oficial que publica el BCV. La confirmación final puede quedar en manos de tu equipo.',
    },
    {
      q: '¿Necesito la API oficial de WhatsApp?',
      a: 'Sí, es lo que recomendamos siempre. WhatsApp Business Platform es la vía oficial de Meta para automatizar conversaciones; las apps informales violan sus términos y pueden terminar en el bloqueo de tu número. Te acompañamos en la migración y la verificación de tu empresa.',
    },
    {
      q: '¿Qué pasa si el cliente quiere hablar con una persona?',
      a: 'El agente transfiere la conversación a tu equipo en cuanto el cliente lo pide, o cuando detecta una queja o una venta que requiere criterio humano. La persona recibe un resumen de lo conversado para continuar sin repetir preguntas.',
    },
    {
      q: '¿Puede inventar precios o información?',
      a: 'Lo diseñamos para evitarlo: el agente responde solo con la información que cargamos de tu catálogo, precios y políticas. Si algo no está en tus datos, lo reconoce y ofrece pasar con una persona.',
    },
    {
      q: '¿Cuánto cuesta un agente de IA para WhatsApp?',
      a: 'No manejamos precios de lista. El costo depende del volumen de conversaciones y de las integraciones que necesites. Además, Meta cobra por mensaje según la tarifa de WhatsApp Business Platform y el modelo de IA tiene un costo por uso. Antes de empezar te enviamos una propuesta con costo y tiempos.',
    },
    {
      q: '¿En cuánto tiempo puedo tener el agente funcionando?',
      a: 'Los primeros agentes suelen estar en producción entre 2 y 4 semanas, según la cantidad de información a cargar y las integraciones. Desde la primera semana pruebas conversaciones reales.',
    },
  ],
  guides: ['cuanto-cuesta-automatizar-ia-whatsapp', 'automatizar-whatsapp-pago-movil-bcv', 'whatsapp-business-app-vs-api-ia'],
  related: [
    {
      href: '/automatizacion-procesos',
      label: 'Automatización de procesos',
      desc: 'Conecta lo que pasa en WhatsApp con cobranza, cotizaciones y reportes.',
    },
    {
      href: '/desarrollo-web',
      label: 'Desarrollo web',
      desc: 'Una web rápida que lleva a tus visitantes directo a tu agente.',
    },
    {
      href: '/learning-hub/automatizar-whatsapp-pago-movil-bcv',
      label: 'Guía: WhatsApp, Pago Móvil y tasa BCV',
      desc: 'Cómo automatizar la venta por WhatsApp con pagos locales.',
    },
  ],
};
