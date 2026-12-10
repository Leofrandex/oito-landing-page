import type { PostMeta } from '@/lib/blog-types';
import Link from 'next/link';

export const meta: PostMeta = {
  slug: 'automatizar-whatsapp-pago-movil-bcv',
  title: 'Automatizar WhatsApp con IA: Pago Móvil y tasa BCV',
  description:
    'Cómo automatizar ventas por WhatsApp en Venezuela: cotizar en USD y Bs con la tasa BCV, leer capturas de Pago Móvil con IA y verificar pagos sin riesgos.',
  h1: 'Cómo automatizar las ventas por WhatsApp con IA, Pago Móvil y tasa BCV',
  date: '2026-12-09',
  readingMinutes: 7,
  keyword: 'automatizar whatsapp con ia pago movil y bcv',
  category: 'WhatsApp e IA',
  answer:
    'Se conecta la API oficial de WhatsApp a un flujo en n8n que actualiza a diario la tasa oficial del BCV, cotiza en USD y Bs, usa IA para leer la captura de Pago Móvil, Zelle o transferencia, verifica el pago contra el banco o un administrador y registra el pedido en Sheets o tu CRM.',
  toc: [
    { id: 'el-flujo-de-venta-tipico', label: 'El flujo de venta típico en Venezuela' },
    { id: 'cotizar-con-tasa-bcv', label: 'Paso 1: cotizar en USD y Bs con la tasa BCV' },
    { id: 'leer-el-comprobante', label: 'Paso 2: leer el comprobante con IA' },
    { id: 'verificar-el-pago', label: 'Paso 3: verificar el pago antes de confirmar' },
    { id: 'registro-y-despacho', label: 'Paso 4: registro, recibo y despacho' },
    { id: 'arquitectura', label: 'Arquitectura de la solución' },
    { id: 'que-no-automatizar', label: 'Qué no automatizar y precauciones' },
    { id: 'por-donde-empezar', label: 'Por dónde empezar' },
  ],
  service: { href: '/agentes-ia-whatsapp', label: 'Ver agentes de IA para WhatsApp' },
};

export default function Post() {
  return (
    <>
      <p>
        En Venezuela casi todas las ventas de una pyme pasan por WhatsApp: el cliente pregunta el
        precio, pide el monto en bolívares, paga por Pago Móvil, manda la captura y espera que
        alguien le confirme. Cada paso depende de una persona pegada al teléfono, revisando la tasa
        del día, haciendo la conversión a mano y buscando el pago en la app del banco.
      </p>
      <p>
        Ese flujo se puede automatizar casi de punta a punta con IA, sin perder control sobre lo
        más delicado: confirmar que el dinero realmente llegó. En este artículo te explicamos cómo
        se arma, paso a paso, y qué partes conviene dejar en manos humanas. Si buscas un panorama
        más general primero, revisa la{' '}
        <Link href="/learning-hub/guia-ia-pymes-venezuela">guía de IA para pymes en Venezuela</Link>.
      </p>

      <h2 id="el-flujo-de-venta-tipico">El flujo de venta típico en Venezuela</h2>
      <p>Antes de automatizar, conviene describir el proceso tal como ocurre hoy:</p>
      <ol>
        <li>El cliente escribe preguntando por un producto o servicio.</li>
        <li>Alguien responde con el precio en dólares y, si lo piden, el equivalente en bolívares.</li>
        <li>El cliente paga por Pago Móvil, transferencia o Zelle y envía la captura.</li>
        <li>Alguien revisa el banco para comprobar que el pago entró.</li>
        <li>Se anota el pedido, se emite el recibo o la factura y se avisa a despacho.</li>
      </ol>
      <p>
        Los cuellos de botella son claros: respuestas lentas fuera de horario, errores al convertir
        con una tasa vieja, capturas que se pierden en el chat y pedidos que nadie anotó. Cada uno
        de esos puntos tiene una solución concreta.
      </p>

      <h2 id="cotizar-con-tasa-bcv">Paso 1: cotizar en USD y Bs con la tasa BCV</h2>
      <p>
        El Banco Central de Venezuela publica la tasa oficial en su sitio web,{' '}
        <a href="https://www.bcv.org.ve" target="_blank" rel="noopener noreferrer">
          bcv.org.ve
        </a>
        . El flujo automatizado consulta esa tasa una vez al día (o cuando el BCV la actualiza),
        la guarda con su fecha de vigencia y la usa para todas las cotizaciones.
      </p>
      <p>Lo que configuramos en oito para este paso:</p>
      <ul>
        <li>
          <strong>Actualización diaria programada:</strong> un flujo en n8n obtiene la tasa y la
          registra en una tabla (Google Sheets o Supabase) con fecha y hora.
        </li>
        <li>
          <strong>Precios base en dólares:</strong> tu catálogo vive en USD y el agente calcula el
          monto en bolívares al momento de cotizar, así no tienes que actualizar precios a mano.
        </li>
        <li>
          <strong>El agente siempre dice la fecha de la tasa:</strong> por ejemplo, &laquo;Total:
          X USD, equivalente a Y Bs a la tasa BCV del día tal&raquo;. Eso evita discusiones cuando
          el cliente paga al día siguiente.
        </li>
        <li>
          <strong>Plan B si la tasa no se pudo obtener:</strong> si la consulta falla, el flujo
          avisa al equipo y el agente cotiza solo en dólares o usa la última tasa registrada
          dejando clara su fecha, según la regla que tú definas.
        </li>
      </ul>
      <p>
        La IA no calcula la conversión &laquo;de cabeza&raquo;: la cuenta la hace el flujo con una
        fórmula fija, y el modelo solo redacta la respuesta. Así evitas errores aritméticos.
      </p>

      <h2 id="leer-el-comprobante">Paso 2: leer el comprobante con IA</h2>
      <p>
        Cuando el cliente envía la captura del Pago Móvil, de la transferencia o de Zelle, un modelo
        de IA con visión (como los de OpenAI o Claude) lee la imagen y extrae los datos clave:
      </p>
      <ul>
        <li>Número de referencia.</li>
        <li>Monto y moneda.</li>
        <li>Fecha y hora de la operación.</li>
        <li>Banco emisor (y banco receptor, si aparece).</li>
        <li>Teléfono o cédula del pagador, cuando el comprobante lo muestra.</li>
      </ul>
      <p>
        El flujo compara esos datos con el pedido: ¿el monto coincide con lo cotizado? ¿la fecha es
        reciente? ¿el banco receptor es tu cuenta? Si algo no cuadra (monto menor, imagen
        ilegible, referencia faltante), el agente le pide al cliente que revise o pasa la
        conversación a una persona.
      </p>
      <p>
        Esto ya ahorra el trabajo más tedioso: transcribir referencias y montos desde capturas. Pero
        leer la captura no es lo mismo que confirmar el pago.
      </p>

      <h2 id="verificar-el-pago">Paso 3: verificar el pago antes de confirmar</h2>
      <p>
        Esta es la regla más importante de todo el flujo: <strong>nunca marques un pedido como
        pagado solo porque llegó una captura</strong>. Existen fraudes con comprobantes editados,
        capturas reutilizadas de pagos anteriores y montos alterados. Una IA puede leer una imagen
        falsa con la misma precisión que una real.
      </p>
      <p>La verificación se puede hacer de varias formas, según lo que permita tu banco:</p>
      <ul>
        <li>
          <strong>Cruce con notificaciones del banco:</strong> si recibes correos o mensajes de
          notificación por cada pago entrante, el flujo puede leerlos y buscar una operación con la
          misma referencia y monto.
        </li>
        <li>
          <strong>Cruce con el estado de cuenta:</strong> cargando periódicamente los movimientos
          (por ejemplo, exportados a una hoja), el flujo concilia cada comprobante con un
          movimiento real.
        </li>
        <li>
          <strong>Confirmación de un administrador:</strong> el flujo envía al equipo un resumen
          listo (cliente, monto, referencia, banco) y la persona solo tiene que verificar en el
          banco y aprobar con un clic o una respuesta.
        </li>
      </ul>
      <p>
        También conviene registrar cada referencia usada para detectar duplicados: si alguien
        envía la misma referencia dos veces, el flujo lo marca de inmediato. La confirmación final
        puede quedarse en manos humanas sin problema; lo que se automatiza es todo el trabajo de
        preparar esa decisión.
      </p>

      <h2 id="registro-y-despacho">Paso 4: registro, recibo y despacho</h2>
      <p>Una vez verificado el pago, el resto del proceso es mecánico y se automatiza bien:</p>
      <ul>
        <li>
          <strong>Registro del pedido</strong> en Google Sheets o en tu CRM (HubSpot, Zoho), con
          cliente, productos, monto en USD y Bs, tasa usada, referencia y estado.
        </li>
        <li>
          <strong>Recibo o comprobante</strong> enviado al cliente por WhatsApp. Si necesitas
          factura fiscal, el flujo puede preparar los datos para tu sistema de facturación; la
          emisión debe cumplir la normativa vigente y tu sistema homologado.
        </li>
        <li>
          <strong>Aviso a despacho</strong> con la dirección, el pedido y las notas del cliente,
          por WhatsApp interno, correo o una hoja compartida.
        </li>
        <li>
          <strong>Seguimiento al cliente</strong> cuando el pedido sale o está listo para retirar.
        </li>
      </ul>

      <h2 id="arquitectura">Arquitectura de la solución</h2>
      <p>Vista de arriba, la solución tiene cinco piezas conectadas:</p>
      <ol>
        <li>
          <strong>API oficial de WhatsApp:</strong> recibe y envía los mensajes desde tu número de
          negocio. Para automatizar con IA de forma estable se necesita la API, no la app; te lo
          explicamos en{' '}
          <Link href="/learning-hub/whatsapp-business-app-vs-api-ia">
            WhatsApp Business App vs API para usar IA
          </Link>
          .
        </li>
        <li>
          <strong>n8n (orquestador):</strong> recibe cada mensaje, decide qué hacer, consulta la
          tasa BCV guardada, llama al modelo de IA y ejecuta las acciones. Es el &laquo;cerebro
          operativo&raquo; del flujo.
        </li>
        <li>
          <strong>Modelo de IA:</strong> entiende lo que pide el cliente, redacta respuestas con tu
          tono y lee las imágenes de los comprobantes.
        </li>
        <li>
          <strong>Google Sheets o CRM:</strong> guarda catálogo, tasas, pedidos y referencias
          usadas. Es la fuente de verdad que puedes revisar en cualquier momento.
        </li>
        <li>
          <strong>Notificación al equipo:</strong> alertas cuando hay un pago por verificar, un
          caso que la IA no resolvió o un pedido listo para despachar.
        </li>
      </ol>
      <p>
        En la práctica, el recorrido de un mensaje es: WhatsApp → n8n → modelo de IA → Sheets o CRM
        → notificación al equipo, y de vuelta al cliente por WhatsApp. Todas las cuentas (Meta, el
        proveedor de IA, n8n, Google) quedan a nombre de tu empresa: en oito el código y las cuentas
        son del cliente. Si quieres conocer qué componentes generan costos recurrentes, lo
        detallamos en{' '}
        <Link href="/learning-hub/cuanto-cuesta-automatizar-ia-whatsapp">
          cuánto cuesta automatizar con IA y un chatbot de WhatsApp
        </Link>
        .
      </p>

      <h2 id="que-no-automatizar">Qué no automatizar y precauciones</h2>
      <p>Automatizar bien también es saber dónde poner límites:</p>
      <ul>
        <li>
          <strong>No confirmes pagos solo con la captura.</strong> Ya lo dijimos, pero es el error
          más caro. La verificación contra el banco o un humano no es opcional.
        </li>
        <li>
          <strong>No dejes que la IA invente precios ni tasas.</strong> Los montos salen de tu
          catálogo y de la tasa registrada; el modelo solo los comunica.
        </li>
        <li>
          <strong>No automatices reclamos delicados ni devoluciones de dinero.</strong> El agente
          puede recoger los datos y escalarlos, pero la decisión debe tomarla una persona.
        </li>
        <li>
          <strong>Deja siempre una salida a un humano.</strong> Si el cliente pide hablar con
          alguien o la IA no entiende, la conversación pasa al equipo con todo el contexto.
        </li>
        <li>
          <strong>Cuida los datos personales.</strong> Cédulas, teléfonos y comprobantes son
          información sensible: limita quién tiene acceso a las hojas y al historial.
        </li>
        <li>
          <strong>Respeta las reglas de WhatsApp.</strong> Los mensajes que inicia tu negocio deben
          usar plantillas aprobadas por Meta y enviarse a clientes que aceptaron recibirlos.
        </li>
        <li>
          <strong>Prevé fallas.</strong> Si el sitio del BCV no responde o un servicio se cae, el
          flujo debe avisar y degradar con elegancia, no cotizar con datos equivocados.
        </li>
      </ul>

      <h2 id="por-donde-empezar">Por dónde empezar</h2>
      <p>
        No hace falta montar todo de una vez. Un orden razonable es empezar por la cotización
        automática con tasa BCV (impacto inmediato y bajo riesgo), luego sumar la lectura de
        comprobantes con verificación humana y, por último, el registro automático y el aviso a
        despacho.
      </p>
      <p>
        En oito trabajamos de forma remota desde Caracas con pymes de toda Venezuela. Tras una
        primera conversación gratis por WhatsApp, recibes una propuesta cerrada con alcance, costo y
        cronograma, y las primeras soluciones suelen quedar en producción en 2 a 4 semanas.
        Puedes ver cómo funcionan nuestros{' '}
        <Link href="/agentes-ia-whatsapp">agentes de IA para WhatsApp</Link> o, si tu necesidad va
        más allá del chat, la{' '}
        <Link href="/automatizacion-procesos">automatización de procesos</Link> internos.
      </p>
    </>
  );
}
