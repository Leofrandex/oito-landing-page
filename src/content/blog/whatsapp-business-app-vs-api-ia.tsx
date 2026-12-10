import type { PostMeta } from '@/lib/blog-types';
import Link from 'next/link';

export const meta: PostMeta = {
  slug: 'whatsapp-business-app-vs-api-ia',
  title: 'WhatsApp Business App vs API oficial para IA',
  description:
    'Diferencias entre WhatsApp Business App, la API oficial de Meta y las herramientas no oficiales para automatizar con IA, y cuándo te conviene cada una.',
  h1: 'WhatsApp Business App vs API oficial: qué necesitas para poner IA en tu WhatsApp',
  date: '2026-12-09',
  readingMinutes: 6,
  keyword: 'whatsapp business app vs api oficial ia',
  category: 'WhatsApp e IA',
  answer:
    'Si quieres un agente de IA que responda en WhatsApp de forma estable, necesitas la API oficial de WhatsApp Business (Cloud API de Meta). La app gratuita sirve para atender a mano y no ofrece acceso programático oficial. Las herramientas no oficiales que automatizan WhatsApp Web violan los términos de Meta y ponen tu número en riesgo de bloqueo.',
  toc: [
    { id: 'tres-opciones', label: 'Las tres opciones que vas a encontrar' },
    { id: 'business-app', label: 'WhatsApp Business App' },
    { id: 'api-oficial', label: 'WhatsApp Business Platform (Cloud API)' },
    { id: 'no-oficiales', label: 'Herramientas no oficiales' },
    { id: 'comparativa', label: 'Comparativa lado a lado' },
    { id: 'cuando-cada-una', label: 'Cuándo te basta la app y cuándo necesitas la API' },
    { id: 'migrar', label: 'Cómo migrar a la API sin perder tu número' },
  ],
  service: { href: '/agentes-ia-whatsapp', label: 'Ver agentes de IA para WhatsApp' },
};

export default function Post() {
  return (
    <>
      <h2 id="tres-opciones">Las tres opciones que vas a encontrar</h2>
      <p>
        En Venezuela, WhatsApp es el canal donde ocurre buena parte de la venta y la atención. Por
        eso, cuando una pyme piensa en IA, lo primero que quiere es un asistente que conteste ahí.
        El problema es que hay tres caminos muy distintos para lograrlo, y elegir mal puede
        costarte el número con el que tus clientes te conocen.
      </p>
      <ul>
        <li>
          <strong>WhatsApp Business App:</strong> la aplicación gratuita que instalas en el
          teléfono.
        </li>
        <li>
          <strong>WhatsApp Business Platform, o Cloud API:</strong> el acceso oficial de Meta para
          conectar WhatsApp con sistemas y automatizaciones.
        </li>
        <li>
          <strong>Herramientas no oficiales:</strong> servicios que automatizan WhatsApp Web
          simulando a una persona frente a la pantalla.
        </li>
      </ul>
      <p>
        Veamos qué ofrece cada una y en qué casos tiene sentido. Si todavía estás definiendo por
        dónde empezar con IA en tu empresa, la{' '}
        <Link href="/learning-hub/guia-ia-pymes-venezuela">guía de IA para pymes en Venezuela</Link> te da
        el panorama general.
      </p>

      <h2 id="business-app">WhatsApp Business App</h2>
      <p>
        Es la versión para negocios de la app que todos conocen. Es gratuita y trae funciones útiles
        para atender a mano: perfil de empresa, catálogo, etiquetas para organizar chats,
        respuestas rápidas, mensaje de bienvenida y mensaje de ausencia.
      </p>
      <p>Sus límites aparecen cuando el volumen crece o quieres automatizar en serio:</p>
      <ul>
        <li>
          <strong>Es manual.</strong> Las automatizaciones que incluye son básicas: saludos,
          ausencias y respuestas rápidas que alguien tiene que disparar.
        </li>
        <li>
          <strong>Dispositivos limitados.</strong> Puedes vincular algunos dispositivos adicionales
          al teléfono principal, pero no está pensada para un equipo grande atendiendo en paralelo
          con asignación de chats.
        </li>
        <li>
          <strong>Sin acceso programático oficial.</strong> No hay una forma oficial de conectar la
          app a un sistema externo para que lea y responda mensajes. Por eso no puedes colgarle un
          agente de IA de manera legítima.
        </li>
      </ul>

      <h2 id="api-oficial">WhatsApp Business Platform (Cloud API)</h2>
      <p>
        Es el producto oficial de Meta para empresas que necesitan integrar WhatsApp con sus
        sistemas. La versión más usada hoy es la Cloud API, alojada por Meta. La documentación
        técnica está en{' '}
        <a href="https://developers.facebook.com/docs/whatsapp" target="_blank" rel="noopener noreferrer">
          developers.facebook.com/docs/whatsapp
        </a>{' '}
        y la información comercial en{' '}
        <a href="https://business.whatsapp.com" target="_blank" rel="noopener noreferrer">
          business.whatsapp.com
        </a>
        .
      </p>
      <p>Lo que te permite:</p>
      <ul>
        <li>
          <strong>Acceso programático.</strong> Tus sistemas reciben los mensajes por webhook y
          responden por la API. Aquí es donde se conecta un agente de IA, un flujo de n8n o tu CRM.
        </li>
        <li>
          <strong>Atención multiagente.</strong> Varias personas pueden atender el mismo número
          desde una bandeja compartida, con asignación y traspaso entre la IA y un humano.
        </li>
        <li>
          <strong>Plantillas de mensaje.</strong> Para escribirle a un cliente fuera de la ventana
          de atención, usas plantillas aprobadas por Meta: confirmaciones, recordatorios,
          avisos de pago, promociones.
        </li>
      </ul>
      <p>Y lo que exige:</p>
      <ul>
        <li>
          <strong>Una cuenta de Meta Business.</strong> Para operar con normalidad y ampliar los
          límites de envío, Meta pide verificar el negocio.
        </li>
        <li>
          <strong>Un número que no esté activo en la app.</strong> Por regla general, el número que
          registras en la API no puede estar funcionando al mismo tiempo en la app de WhatsApp. Más
          abajo vemos cómo manejar esto.
        </li>
        <li>
          <strong>Pago por mensaje.</strong> Meta cobra según el tipo de mensaje (marketing,
          utilidad, autenticación, entre otros) y el país del destinatario, con reglas distintas
          para las respuestas dentro de la ventana de atención. Las tarifas y categorías cambian,
          así que revisa siempre la tabla vigente en el sitio de Meta.
        </li>
        <li>
          <strong>Cumplir las políticas de uso.</strong> Meta pide que el asistente esté enfocado
          en tu negocio y que los clientes hayan aceptado recibir tus mensajes.
        </li>
      </ul>
      <p>
        Si quieres una idea de cómo se arma el costo total, incluyendo mensajes, modelo de IA y
        desarrollo, lo explicamos en{' '}
        <Link href="/learning-hub/cuanto-cuesta-automatizar-ia-whatsapp">
          cuánto cuesta automatizar WhatsApp con IA
        </Link>
        .
      </p>

      <h2 id="no-oficiales">Herramientas no oficiales</h2>
      <p>
        Son servicios que se conectan a WhatsApp Web o simulan la app para leer y enviar mensajes
        de forma automática. Suelen ser baratos y se configuran rápido, y por eso son tentadores.
      </p>
      <p>El riesgo es concreto:</p>
      <ul>
        <li>
          <strong>Violan los términos de servicio de WhatsApp.</strong> La automatización no
          autorizada está prohibida.
        </li>
        <li>
          <strong>Tu número puede ser bloqueado.</strong> WhatsApp detecta patrones de uso
          automatizado y puede suspender el número. Si es el número que tus clientes tienen
          guardado hace años, recuperarlo no está garantizado.
        </li>
        <li>
          <strong>Son frágiles.</strong> Cualquier cambio en WhatsApp Web puede romper la
          herramienta de un día para otro, y no tienes a quién reclamar.
        </li>
      </ul>
      <p>
        Para una prueba personal pueden parecer inofensivas. Para el canal principal de ventas de
        una empresa, no vale la pena el riesgo.
      </p>

      <h2 id="comparativa">Comparativa lado a lado</h2>
      <table>
        <thead>
          <tr>
            <th>Criterio</th>
            <th>Business App</th>
            <th>Cloud API oficial</th>
            <th>No oficiales</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Costo de acceso</td>
            <td>Gratis</td>
            <td>Pago por mensaje según Meta</td>
            <td>Suscripción del proveedor</td>
          </tr>
          <tr>
            <td>Agente de IA</td>
            <td>No, de forma oficial</td>
            <td>Sí</td>
            <td>Técnicamente sí, con riesgo</td>
          </tr>
          <tr>
            <td>Varios agentes en un número</td>
            <td>Limitado</td>
            <td>Sí, con bandeja compartida</td>
            <td>Variable</td>
          </tr>
          <tr>
            <td>Mensajes iniciados por la empresa</td>
            <td>Manual, uno a uno</td>
            <td>Con plantillas aprobadas</td>
            <td>Sin control, con riesgo de bloqueo</td>
          </tr>
          <tr>
            <td>Integración con CRM</td>
            <td>No oficial</td>
            <td>Sí, por webhooks y API</td>
            <td>Inestable</td>
          </tr>
          <tr>
            <td>Cumple términos de Meta</td>
            <td>Sí</td>
            <td>Sí</td>
            <td>No</td>
          </tr>
          <tr>
            <td>Requisitos</td>
            <td>Un teléfono</td>
            <td>Meta Business y número dedicado</td>
            <td>Sesión de WhatsApp Web</td>
          </tr>
        </tbody>
      </table>

      <h2 id="cuando-cada-una">Cuándo te basta la app y cuándo necesitas la API</h2>
      <h3>La app es suficiente si</h3>
      <ul>
        <li>Recibes pocos mensajes al día y una o dos personas los atienden bien.</li>
        <li>Tus respuestas son personalizadas y no siguen un patrón repetible.</li>
        <li>No necesitas que la conversación quede registrada en un CRM.</li>
      </ul>
      <h3>Necesitas la API si</h3>
      <ul>
        <li>
          Los mismos tipos de preguntas se repiten todo el día: precios, disponibilidad, horarios,
          estado de pedidos.
        </li>
        <li>Pierdes ventas porque no alcanzas a responder rápido, sobre todo fuera de horario.</li>
        <li>Varias personas atienden el mismo número y se pisan entre ellas.</li>
        <li>
          Quieres que cada conversación termine registrada en HubSpot, Zoho o Google Sheets.
        </li>
        <li>Necesitas enviar recordatorios, confirmaciones o avisos de forma automática.</li>
      </ul>
      <h3>Qué cambia en el día a día con la API</h3>
      <p>
        Pasar a la API no significa que la IA conteste todo sola. Lo habitual es que el agente
        resuelva las preguntas repetitivas, tome los datos del cliente y le pase la conversación a
        una persona cuando hace falta criterio: una negociación, un reclamo, un caso que no encaja.
        Tu equipo deja de usar el teléfono y pasa a atender desde una bandeja compartida, donde ve
        qué respondió la IA y retoma el chat sin pedirle al cliente que repita todo.
      </p>
      <p>
        También cambia la forma de escribirle a tus clientes. En la app puedes mandar cualquier
        mensaje a cualquier contacto. En la API, fuera de la ventana de atención, solo puedes usar
        plantillas aprobadas. Al principio se siente como una restricción, pero te obliga a ordenar
        tus comunicaciones y protege la reputación de tu número.
      </p>
      <p>
        Si te identificas con la segunda lista, un{' '}
        <Link href="/agentes-ia-whatsapp">agente de IA para WhatsApp</Link> sobre la API oficial es
        el paso lógico.
      </p>

      <h2 id="migrar">Cómo migrar a la API sin perder tu número</h2>
      <p>
        La duda más común es si puedes conservar el número que ya usas. En general sí, con
        algunos cuidados.
      </p>
      <ol>
        <li>
          <strong>Decide qué número vas a usar.</strong> Si es el número actual de la app, ten
          claro que por regla general deja de funcionar en la app al registrarse en la API. Meta ha
          ido habilitando opciones para usar la app y la API con el mismo número en algunos casos;
          verifica si aplica para tu cuenta antes de decidir.
        </li>
        <li>
          <strong>Respalda lo que necesites.</strong> El historial de chats de la app no pasa a la
          API. Exporta las conversaciones importantes antes de migrar.
        </li>
        <li>
          <strong>Prepara tu cuenta de Meta Business.</strong> Datos de la empresa, documentos
          para la verificación y el nombre visible que quieres mostrar.
        </li>
        <li>
          <strong>Diseña y envía a aprobación tus plantillas.</strong> Bienvenida, recordatorios,
          confirmaciones. Meta las revisa, y una plantilla mal clasificada o con contenido
          promocional disfrazado puede ser rechazada.
        </li>
        <li>
          <strong>Cuida el consentimiento.</strong> Solo escríbele por iniciativa propia a quien
          aceptó recibir tus mensajes. Enviar masivamente a contactos que no lo pidieron baja la
          calidad de tu número y puede limitar tu cuenta.
        </li>
        <li>
          <strong>Avisa a tus clientes y a tu equipo.</strong> El número es el mismo, pero la forma
          de atender cambia. Define cuándo responde la IA y cuándo pasa a una persona.
        </li>
      </ol>
      <p>
        Trabajamos de forma remota desde Caracas con pymes de toda Venezuela, y un primer agente
        sobre la API oficial suele quedar en producción en dos a cuatro semanas. Las cuentas de
        Meta y el número quedan a nombre de tu empresa, no del proveedor.
      </p>
    </>
  );
}
