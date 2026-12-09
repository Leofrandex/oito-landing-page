import { NextResponse } from 'next/server';

const INTERESES_VALIDOS = new Set([
  'optimizar_procesos',
  'dia_a_dia',
  'educacion',
  'otros',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida' }, { status: 400 });
  }

  const nombre = String(body.nombre ?? '').trim();
  const correo = String(body.correo ?? '').trim().toLowerCase();
  const empresa = String(body.empresa ?? '').trim();
  const interes = String(body.interes ?? '').trim();
  const origen = String(body.origen ?? 'oitove.com/links').trim() || 'oitove.com/links';
  const isHomeQuickSignup = origen === 'oitove.com';

  if (!isHomeQuickSignup && (!nombre || nombre.length < 2)) {
    return NextResponse.json({ error: 'Ingresa tu nombre.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(correo)) {
    return NextResponse.json({ error: 'Ingresa un correo válido.' }, { status: 400 });
  }
  if (!isHomeQuickSignup && !INTERESES_VALIDOS.has(interes)) {
    return NextResponse.json({ error: 'Selecciona qué te interesa de la IA.' }, { status: 400 });
  }

  const resolvedInteres = INTERESES_VALIDOS.has(interes) ? interes : 'optimizar_procesos';
  const payload = {
    nombre,
    correo,
    empresa,
    interes: resolvedInteres,
    segmento: isHomeQuickSignup
      ? 'home'
      : resolvedInteres === 'optimizar_procesos'
        ? 'icp'
        : 'general',
    origen,
    fecha: new Date().toISOString(),
  };

  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: 'No pudimos registrar tu suscripción en este momento.' },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        { error: 'Error de conexión al registrar tu suscripción.' },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({ ok: true, segmento: payload.segmento });
}
