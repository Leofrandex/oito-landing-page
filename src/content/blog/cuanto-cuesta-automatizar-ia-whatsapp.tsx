import type { PostMeta } from '@/lib/blog-types';
import Link from 'next/link';

export const meta: PostMeta = {
  slug: 'cuanto-cuesta-automatizar-ia-whatsapp',
  title: 'Cuánto cuesta automatizar con IA y un chatbot de WhatsApp',
  description:
    'De qué depende el costo de automatizar procesos con IA o un chatbot de WhatsApp en tu pyme: implementación, Meta, modelo de IA, infraestructura y ROI.',
  h1: '¿Cuánto cuesta automatizar procesos con IA o un chatbot de WhatsApp?',
  date: '2026-12-09',
  readingMinutes: 8,
  keyword: 'cuanto cuesta automatizar procesos con ia o chatbot whatsapp',
  category: 'Costos y ROI',
  answer:
    'Depende de cinco componentes: la implementación (cuántos flujos e integraciones), las tarifas de WhatsApp Business Platform que cobra Meta por mensaje, el consumo del modelo de IA, la infraestructura de automatización y el mantenimiento. No hay precio único: lo sensato es estimar el retorno con tus propios números y pedir una propuesta cerrada antes de empezar.',
  toc: [
    { id: 'por-que-no-hay-precio-unico', label: 'Por qué no hay un precio único' },
    { id: 'implementacion', label: '1. Implementación' },
    { id: 'tarifas-whatsapp-meta', label: '2. Tarifas de WhatsApp (Meta)' },
    { id: 'uso-del-modelo-de-ia', label: '3. Uso del modelo de IA' },
    { id: 'infraestructura', label: '4. Infraestructura de automatización' },
    { id: 'mantenimiento', label: '5. Mantenimiento y evolución' },
    { id: 'tabla-resumen', label: 'Tabla resumen de costos' },
    { id: 'como-calcular-el-roi', label: 'Cómo calcular el ROI tú mismo' },
    { id: 'como-cotiza-oito', label: 'Cómo cotiza oito' },
  ],
  service: { href: '/agentes-ia-whatsapp', label: 'Ver agentes de IA para WhatsApp' },
};

export default function Post() {
  return (
    <>
      <p>
        Es la primera pregunta que hace cualquier dueño de pyme, y con razón: antes de meterle
        dinero a la IA quieres saber cuánto te va a costar y cuándo lo recuperas. El problema es
        que la mayoría de las respuestas que encuentras son un número suelto sin contexto o un
        &laquo;depende&raquo; que no te dice nada.
      </p>
      <p>
        Aquí vamos a hacer lo contrario: desarmar el costo en sus piezas reales para que entiendas
        de qué depende cada una y cómo controlarla. No vas a encontrar precios inventados, porque
        varían según el alcance y porque algunos (como las tarifas de Meta) cambian con el tiempo.
        Lo que sí te llevas es un método para estimar si te conviene. Si todavía estás ubicándote
        en el tema, empieza por la{' '}
        <Link href="/learning-hub/guia-ia-pymes-venezuela">guía de IA para pymes en Venezuela</Link>.
      </p>

      <h2 id="por-que-no-hay-precio-unico">Por qué no hay un precio único</h2>
      <p>
        Automatizar no es comprar un software empaquetado. Un chatbot que solo responde horarios y
        ubicación no se parece en nada a un agente que cotiza, toma pedidos, revisa inventario y
        registra la venta en tu CRM. Ambos &laquo;son un chatbot de WhatsApp&raquo;, pero el
        trabajo detrás es muy distinto.
      </p>
      <p>
        Además, el costo total tiene dos naturalezas: una parte es <strong>única</strong> (diseñar
        y construir la solución) y otra es <strong>recurrente</strong> (mensajes, consumo de IA,
        servidores, ajustes). Confundirlas es el error más común al comparar propuestas. Veamos
        cada componente.
      </p>

      <h2 id="implementacion">1. Implementación</h2>
      <p>
        Es el costo de diseñar, construir, probar y poner en producción la solución. Normalmente es
        el componente más grande al inicio, y depende de cuatro cosas:
      </p>
      <ul>
        <li>
          <strong>Alcance:</strong> qué problema resuelve exactamente. &laquo;Responder
          preguntas frecuentes&raquo; es un alcance acotado; &laquo;atender todo el ciclo de
          venta&raquo; es otro proyecto.
        </li>
        <li>
          <strong>Número de flujos:</strong> cada proceso distinto (cotizar, agendar, cobrar,
          hacer seguimiento) es un flujo con su lógica, sus excepciones y sus pruebas.
        </li>
        <li>
          <strong>Integraciones:</strong> conectar con Google Sheets es sencillo; conectar con un
          sistema administrativo local sin API documentada puede requerir bastante más trabajo.
          Herramientas como HubSpot o Zoho tienen integraciones más directas.
        </li>
        <li>
          <strong>Limpieza de datos:</strong> si tu lista de precios vive en tres Excel distintos
          y en la cabeza del vendedor, hay que ordenarla antes de que una IA pueda usarla. Este
          punto se subestima casi siempre.
        </li>
      </ul>
      <p>
        <strong>Cómo controlarlo:</strong> empieza por un solo proceso de alto impacto, no por
        &laquo;automatizar todo&raquo;. Una primera solución bien acotada sale más rápido, cuesta
        menos y te enseña qué automatizar después. Si quieres ver qué procesos suelen tener mejor
        retorno, revisa la página de{' '}
        <Link href="/automatizacion-procesos">automatización de procesos</Link>.
      </p>

      <h2 id="tarifas-whatsapp-meta">2. Tarifas de WhatsApp Business Platform (Meta)</h2>
      <p>
        Si tu automatización usa la API oficial de WhatsApp (lo recomendable para cualquier
        operación seria), Meta cobra por los mensajes que envía tu negocio. Este cobro es de Meta,
        no del proveedor que te implementa, y se paga aparte.
      </p>
      <p>A grandes rasgos, el modelo funciona así:</p>
      <ul>
        <li>
          <strong>Los mensajes se clasifican por categoría</strong>: marketing (promociones,
          ofertas), utilidad (confirmaciones de pedido, actualizaciones de envío) y autenticación
          (códigos de verificación). Cada categoría tiene su propia tarifa.
        </li>
        <li>
          <strong>Las conversaciones que inicia el cliente se tratan distinto</strong>: cuando un
          cliente te escribe y respondes dentro de la ventana de atención, el costo es diferente
          al de los mensajes que tu negocio inicia con plantillas.
        </li>
        <li>
          <strong>El precio varía por país</strong> del número del destinatario, y Meta ajusta su
          modelo de precios periódicamente.
        </li>
      </ul>
      <p>
        Por eso no tiene sentido darte una cifra aquí: consulta siempre la{' '}
        <a
          href="https://developers.facebook.com/docs/whatsapp/pricing"
          target="_blank"
          rel="noopener noreferrer"
        >
          página oficial de precios de WhatsApp Business Platform
        </a>{' '}
        antes de proyectar. Si aún no tienes claro si necesitas la API o te basta la app, lee{' '}
        <Link href="/learning-hub/whatsapp-business-app-vs-api-ia">
          WhatsApp Business App vs API para usar IA
        </Link>
        .
      </p>
      <p>
        <strong>Cómo controlarlo:</strong> la mayor parte del costo recurrente suele venir de los
        mensajes que inicias tú (campañas, recordatorios masivos). Un agente que principalmente
        responde a clientes que te escriben tiene un perfil de costo muy distinto al de una
        operación basada en envíos masivos. Define bien qué mensajes salen por plantilla y cuáles
        no.
      </p>

      <h2 id="uso-del-modelo-de-ia">3. Uso del modelo de IA</h2>
      <p>
        Los modelos de lenguaje (como los de OpenAI o Claude de Anthropic) cobran por
        <em> tokens</em>, que son fragmentos de texto procesados: lo que entra (la pregunta del
        cliente, el contexto, tu catálogo) y lo que sale (la respuesta). Este costo depende de:
      </p>
      <ul>
        <li>
          <strong>El modelo elegido:</strong> los modelos más capaces cuestan más por token que
          los modelos ligeros.
        </li>
        <li>
          <strong>El volumen:</strong> cuántas conversaciones procesas al mes y qué tan largas son.
        </li>
        <li>
          <strong>Cuánto contexto envías en cada consulta:</strong> mandar el catálogo completo en
          cada mensaje es más caro que buscar solo los productos relevantes.
        </li>
      </ul>
      <p>
        <strong>Cómo controlarlo:</strong> no todas las tareas necesitan el modelo más potente.
        Clasificar un mensaje (&iquest;es una consulta de precio, un reclamo o un pedido?) se puede
        hacer con un modelo más económico, y reservar el modelo grande para las respuestas que lo
        requieren. También ayuda limitar el historial que se envía y ponerle topes de gasto a la
        cuenta del proveedor.
      </p>

      <h2 id="infraestructura">4. Infraestructura de automatización</h2>
      <p>
        La IA no trabaja sola: alguien tiene que recibir el mensaje de WhatsApp, llamar al modelo,
        consultar tu hoja de cálculo o CRM y devolver la respuesta. Ese &laquo;alguien&raquo; es
        una plataforma de automatización como n8n o Make, más el hosting donde corre.
      </p>
      <ul>
        <li>
          <strong>n8n en la nube (versión gestionada):</strong> pagas una suscripción y te olvidas
          de servidores. Más simple, menos control.
        </li>
        <li>
          <strong>n8n autoalojado (self-hosted):</strong> corre en un servidor propio. Suele salir
          más económico a volumen, pero requiere mantener el servidor, respaldos y actualizaciones.
        </li>
        <li>
          <strong>Make:</strong> se cobra por operaciones ejecutadas; cómodo para flujos sencillos,
          conviene vigilar el consumo cuando el volumen crece.
        </li>
        <li>
          <strong>Base de datos y hosting adicional:</strong> si la solución necesita guardar
          historial o tener un panel propio, se suma algo como Supabase o una app en Next.js.
        </li>
      </ul>
      <p>
        <strong>Cómo controlarlo:</strong> elige la infraestructura según tu volumen real, no el que
        imaginas en tres años. Y asegúrate de que las cuentas queden a nombre de tu empresa: en oito
        el código y las cuentas son del cliente, para que no dependas de nadie.
      </p>

      <h2 id="mantenimiento">5. Mantenimiento y evolución</h2>
      <p>
        Una automatización no es &laquo;instalar y olvidar&raquo;. Cambian tus precios, Meta
        actualiza su API, sale un modelo mejor o más barato, aparece una pregunta que el agente no
        sabía responder. Hay que prever:
      </p>
      <ul>
        <li>Monitoreo de errores y de conversaciones que el agente no resolvió bien.</li>
        <li>Ajustes al conocimiento del agente cuando cambia tu oferta.</li>
        <li>Actualizaciones técnicas de integraciones y plataformas.</li>
        <li>Nuevos flujos cuando el primero ya funciona y quieres crecer.</li>
      </ul>
      <p>
        <strong>Cómo controlarlo:</strong> pide que el alcance del mantenimiento quede escrito: qué
        incluye, qué se cotiza aparte y cuál es el tiempo de respuesta. Y exige documentación,
        para que cualquier persona técnica pueda entender la solución si algún día cambias de
        proveedor.
      </p>

      <h2 id="tabla-resumen">Tabla resumen de costos</h2>
      <table>
        <thead>
          <tr>
            <th>Componente</th>
            <th>De qué depende</th>
            <th>Cómo controlarlo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Implementación (pago único)</td>
            <td>Alcance, número de flujos, integraciones, estado de tus datos</td>
            <td>Empezar por un proceso de alto impacto; ordenar los datos antes</td>
          </tr>
          <tr>
            <td>Tarifas de WhatsApp (Meta)</td>
            <td>Categoría del mensaje, quién inicia la conversación, país, cambios de Meta</td>
            <td>Usar plantillas solo cuando aportan; revisar la tarifa oficial vigente</td>
          </tr>
          <tr>
            <td>Modelo de IA</td>
            <td>Modelo elegido, volumen de conversaciones, contexto enviado</td>
            <td>Modelos ligeros para clasificar; limitar contexto; topes de gasto</td>
          </tr>
          <tr>
            <td>Infraestructura</td>
            <td>n8n nube vs autoalojado, Make, base de datos, hosting</td>
            <td>Dimensionar según volumen real; cuentas a nombre de tu empresa</td>
          </tr>
          <tr>
            <td>Mantenimiento</td>
            <td>Frecuencia de cambios en tu negocio, nuevas funciones, actualizaciones</td>
            <td>Alcance por escrito; documentación; monitoreo de errores</td>
          </tr>
        </tbody>
      </table>

      <h2 id="como-calcular-el-roi">Cómo calcular el ROI tú mismo</h2>
      <p>
        Saber cuánto cuesta solo es la mitad de la pregunta. La otra mitad es cuánto te devuelve.
        Puedes estimarlo con tres fuentes de valor:
      </p>
      <ol>
        <li>
          <strong>Horas ahorradas:</strong> horas al mes que tu equipo deja de dedicar a tareas
          repetitivas, multiplicadas por lo que te cuesta esa hora (sueldo más cargas, dividido
          entre horas trabajadas).
        </li>
        <li>
          <strong>Ventas recuperadas fuera de horario:</strong> clientes que escriben de noche o
          el fin de semana y hoy se enfrían porque nadie responde.
        </li>
        <li>
          <strong>Errores evitados:</strong> pedidos mal anotados, precios desactualizados,
          cobros que se escapan.
        </li>
      </ol>
      <p>La fórmula básica queda así:</p>
      <blockquote>
        <p>
          Beneficio mensual = (horas ahorradas × costo por hora) + (ventas extra fuera de horario
          × margen por venta) + costo de errores evitados
        </p>
        <p>Meses para recuperar la inversión = costo de implementación ÷ (beneficio mensual − costos recurrentes)</p>
      </blockquote>
      <h3>Ejemplo hipotético</h3>
      <p>
        <em>
          Los números siguientes son un ejemplo hipotético para ilustrar el cálculo; no son
          precios de oito ni resultados de un cliente.
        </em>
      </p>
      <ul>
        <li>
          Una persona dedica 60 horas al mes a responder WhatsApp con preguntas repetidas. Su hora
          cuesta 4 USD. Si el agente absorbe la mitad: 30 h × 4 USD = 120 USD al mes.
        </li>
        <li>
          Fuera de horario llegan consultas que hoy se pierden. Si se cierran 5 ventas extra al mes
          con un margen de 15 USD cada una: 75 USD al mes.
        </li>
        <li>Se evitan errores de pedidos que hoy cuestan unos 25 USD al mes.</li>
        <li>Beneficio mensual del ejemplo: 120 + 75 + 25 = 220 USD.</li>
        <li>
          Si los costos recurrentes (Meta, IA, infraestructura, mantenimiento) fueran 70 USD al
          mes, el beneficio neto sería 150 USD.
        </li>
        <li>
          Con una implementación hipotética de 900 USD: 900 ÷ 150 = 6 meses para recuperar la
          inversión.
        </li>
      </ul>
      <p>
        Haz el ejercicio con tus propios números. Si el resultado da un plazo que no te convence,
        es señal de que conviene empezar por otro proceso o reducir el alcance inicial, no de que
        la automatización &laquo;no sirve&raquo;.
      </p>

      <h2 id="como-cotiza-oito">Cómo cotiza oito</h2>
      <p>
        En oito trabajamos de forma remota desde Caracas para pymes de toda Venezuela, y el proceso
        para cotizar es simple:
      </p>
      <ol>
        <li>
          <strong>Primera conversación gratis por WhatsApp:</strong> nos cuentas cómo trabajas hoy
          y qué te quita más tiempo. Sin compromiso.
        </li>
        <li>
          <strong>Propuesta cerrada antes de empezar:</strong> recibes por escrito el alcance, el
          costo de implementación, los costos recurrentes estimados (Meta, IA, infraestructura) y
          el cronograma. Sin sorpresas a mitad de camino.
        </li>
        <li>
          <strong>Primeras soluciones en producción en 2 a 4 semanas</strong>, normalmente
          empezando por el flujo con mejor retorno.
        </li>
      </ol>
      <p>
        Trabajamos con herramientas como OpenAI, Claude, n8n, Make, la API oficial de WhatsApp,
        Google Sheets, HubSpot, Zoho y Supabase, y todo queda a nombre de tu empresa: el código y
        las cuentas son tuyos. Si quieres ver cómo se ve un agente en la práctica, revisa los{' '}
        <Link href="/agentes-ia-whatsapp">agentes de IA para WhatsApp</Link> o las soluciones de{' '}
        <Link href="/automatizacion-procesos">automatización de procesos</Link>.
      </p>
    </>
  );
}
