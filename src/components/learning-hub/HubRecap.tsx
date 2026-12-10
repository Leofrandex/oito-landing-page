'use client';

import { Fragment, useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, m as motion, useReducedMotion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { Check, CheckCircle2, ArrowRight, Send } from 'lucide-react';
import RecapCover from '@/components/v2-lab/RecapCover';
import styles from '@/components/v2-lab/lab.module.css';
import h from './hub.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mismos valores que acepta /api/newsletter (y el formulario de /links).
const INTERESES = [
  { value: 'optimizar_procesos', label: 'Optimizar procesos en mi empresa' },
  { value: 'dia_a_dia', label: 'Aplicarla en mi día a día' },
  { value: 'educacion', label: 'Educación' },
  { value: 'otros', label: 'Otros' },
];

const STEPS = ['Correo', 'Nombre', 'Intereses', 'Enviar'];

// Primer párrafo del correo de muestra según el interés elegido en el paso 3.
const INTRO: Record<string, string> = {
  optimizar_procesos:
    'Esta semana te traemos ideas concretas para quitarle tareas repetitivas a tu equipo y que tu empresa rinda más con el mismo esfuerzo.',
  dia_a_dia:
    'Esta semana te traemos herramientas de IA que puedes usar hoy mismo para ganar tiempo en tu trabajo y en tu día a día.',
  educacion:
    'Esta semana te traemos recursos para aprender IA desde cero y explicarla con claridad, en un salón de clases o en tu equipo.',
  otros:
    'Esta semana te traemos lo más importante del mundo de la IA, contado sin tecnicismos para que siempre estés al día.',
};

/** Alto del contenido medido en vivo, para animar el contenedor en vez de saltar. */
function useMeasuredHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [height, setHeight] = useState<number | 'auto'>('auto');
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setHeight(entry.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, height] as const;
}

type Props = {
  /** Texto antes del wordmark en el h2. */
  lead?: string;
  description?: string;
  /** Se guarda con la suscripción para saber de qué página vino. */
  origen?: string;
};

export default function HubRecap({
  lead = 'Lo mejor de la semana, en',
  description = 'Cada semana, las noticias de IA que importan, tips prácticos y lo nuevo del learning hub, directo en tu correo. Te das de baja en un clic.',
  origen = 'oitove.com/learning-hub',
}: Props = {}) {
  const reduce = useReducedMotion() ?? false;
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [correo, setCorreo] = useState('');
  const [nombre, setNombre] = useState('');
  const [interes, setInteres] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const bodyRef = useRef<HTMLDivElement>(null);
  const [measureRef, boxHeight] = useMeasuredHeight<HTMLDivElement>();
  const touched = useRef(false);

  const go = (to: number) => {
    touched.current = true;
    setDir(to > step ? 1 : -1);
    setError('');
    setStep(to);
  };

  const validate = () => {
    if (step === 0 && !EMAIL_RE.test(correo.trim())) return 'Ingresa un correo válido.';
    if (step === 1 && nombre.trim().length < 2) return 'Ingresa tu nombre.';
    if (step === 2 && !interes) return 'Elige una opción.';
    return '';
  };

  const submit = async () => {
    setStatus('loading');
    setError('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          correo: correo.trim().toLowerCase(),
          nombre: nombre.trim(),
          interes,
          origen,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('idle');
        setError(typeof data?.error === 'string' ? data.error : 'No pudimos registrar tu suscripción.');
        return;
      }
      setStatus('success');
    } catch {
      setStatus('idle');
      setError('Error de conexión. Intenta nuevamente.');
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = validate();
    if (msg) return setError(msg);
    if (step < 3) return go(step + 1);
    void submit();
  };

  const interesLabel = INTERESES.find((i) => i.value === interes)?.label ?? '';
  const offset = reduce ? 0 : 40;

  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <div className={h.recapGrid}>
          <div>
            <h2
              className={styles.heading}
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontWeight: 700, lineHeight: 1.06, marginBottom: 14 }}
            >
              {lead}{' '}
              <span style={{ color: '#09bc8a' }}>
                <span className={styles.wordmark}>oito</span> recap
              </span>
              .
            </h2>
            <p className={styles.mutedText} style={{ marginBottom: 28, maxWidth: 480 }}>
              {description}
            </p>

            <motion.div
              animate={{ height: typeof boxHeight === 'number' ? boxHeight + 80 : 'auto' }}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 32 }}
              style={{ overflow: 'hidden', margin: -40, padding: 40 }}
            >
            <div ref={measureRef}>
            {status === 'success' ? (
              <div className={h.stepper} role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#00ffaa', marginBottom: 6 }}>
                  <CheckCircle2 size={20} /> ¡Listo, {nombre.trim().split(' ')[0]}!
                </div>
                <p className={styles.mutedText}>
                  Ya estás en oito recap. La próxima edición llega a <strong style={{ color: '#f4fcf9' }}>{correo}</strong>.
                </p>
              </div>
            ) : (
              <form className={h.stepper} onSubmit={onSubmit} noValidate aria-label="Suscripción a oito recap">
                <ol className={h.stepDots} aria-label={`Paso ${step + 1} de ${STEPS.length}`} style={{ listStyle: 'none', padding: 0 }}>
                  {STEPS.map((label, i) => (
                    <Fragment key={label}>
                      <li
                        className={`${h.stepDot} ${i === step ? h.stepDotActive : i < step ? h.stepDotDone : ''}`}
                        aria-current={i === step ? 'step' : undefined}
                        title={label}
                      >
                        {i < step ? <Check size={15} strokeWidth={2.5} /> : i + 1}
                      </li>
                      {i < STEPS.length - 1 && (
                        <li className={h.stepLine} aria-hidden="true">
                          <div className={h.stepLineFill} style={{ transform: `scaleX(${i < step ? 1 : 0})` }} />
                        </li>
                      )}
                    </Fragment>
                  ))}
                </ol>

                <div ref={bodyRef} className={h.stepBody} style={{ overflow: 'hidden' }}>
                  <AnimatePresence mode="wait" initial={false} custom={dir}>
                    <motion.div
                      key={step}
                      custom={dir}
                      initial={{ opacity: 0, x: dir * offset }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -dir * offset }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      onAnimationComplete={(def) => {
                        // Tras cambiar de paso, el foco va al campo del paso nuevo (no en la carga inicial).
                        if (def === 'exit' || !touched.current) return;
                        bodyRef.current?.querySelector<HTMLElement>('input, [role=radio]')?.focus();
                      }}
                    >
                      {step === 0 && (
                        <>
                          <h3 className={styles.heading}>¿A qué correo te lo enviamos?</h3>
                          <p className={styles.mutedText}>Solo eso para empezar.</p>
                          <input
                            className={h.stepInput}
                            type="email"
                            autoComplete="email"
                            placeholder="tu@empresa.com"
                            aria-label="Correo electrónico"
                            aria-invalid={!!error}
                            aria-describedby={error ? 'recap-error' : undefined}
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                          />
                        </>
                      )}
                      {step === 1 && (
                        <>
                          <h3 className={styles.heading}>¿Cómo te llamas?</h3>
                          <p className={styles.mutedText}>Para saludarte por tu nombre en cada edición.</p>
                          <input
                            className={h.stepInput}
                            type="text"
                            autoComplete="name"
                            placeholder="Tu nombre"
                            aria-label="Nombre"
                            aria-invalid={!!error}
                            aria-describedby={error ? 'recap-error' : undefined}
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                          />
                        </>
                      )}
                      {step === 2 && (
                        <>
                          <h3 className={styles.heading}>¿Qué te interesa de la IA?</h3>
                          <p className={styles.mutedText}>Así elegimos qué contarte primero.</p>
                          <div className={h.stepOptions} role="radiogroup" aria-label="Interés">
                            {INTERESES.map((o) => (
                              <button
                                key={o.value}
                                type="button"
                                role="radio"
                                aria-checked={interes === o.value}
                                className={h.stepOption}
                                onClick={() => {
                                  setInteres(o.value);
                                  setError('');
                                }}
                              >
                                {o.label}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                      {step === 3 && (
                        <>
                          <h3 className={styles.heading}>Todo listo</h3>
                          <p className={styles.mutedText}>Revisa tus datos y confirma.</p>
                          <div className={h.stepSummary}>
                            <div>
                              <span>Correo</span> {correo.trim()}
                            </div>
                            <div>
                              <span>Nombre</span> {nombre.trim()}
                            </div>
                            <div>
                              <span>Interés</span> {interesLabel}
                            </div>
                          </div>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                  {error && (
                    <p id="recap-error" className={h.stepError} role="alert">
                      {error}
                    </p>
                  )}
                </div>

                <div className={h.stepActions}>
                  {step > 0 ? (
                    <button type="button" className={h.stepBack} onClick={() => go(step - 1)}>
                      Atrás
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: 'rgba(234,255,246,0.45)' }}>Paso 1 de 4</span>
                  )}
                  <button type="submit" className={styles.btnMintPill} disabled={status === 'loading'}>
                    {step < 3 ? 'Continuar' : status === 'loading' ? 'Enviando…' : 'Suscribirme'}
                    <ArrowRight size={16} strokeWidth={1.75} />
                  </button>
                </div>
              </form>
            )}
            </div>
            </motion.div>
          </div>

          <MailPreview
            correo={step > 0 ? correo.trim() : ''}
            nombre={step > 1 ? nombre.trim().split(' ')[0] : ''}
            intro={step > 2 ? INTRO[interes] ?? '' : ''}
            state={status === 'success' ? 'sent' : status === 'loading' ? 'sending' : step === 3 ? 'ready' : 'draft'}
          />
        </div>
      </div>
    </div>
  );
}


const STATE_LABEL = {
  draft: 'Borrador',
  ready: 'Listo para enviar',
  sending: 'Enviando…',
  sent: 'Entregado',
} as const;

function Field({ value, fallback }: { value: string; fallback: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={value || 'empty'}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.25 }}
        className={value ? h.mailFilled : h.mailEmpty}
      >
        {value || fallback}
      </motion.span>
    </AnimatePresence>
  );
}

/** Correo de muestra que se completa con lo que la persona va confirmando en cada paso. */
function MailPreview(props: { correo: string; nombre: string; intro: string; state: keyof typeof STATE_LABEL }) {
  const sent = props.state === 'sent';

  return (
    <div className={`${styles.previewCard} ${h.mail}`} aria-label="Vista previa de tu correo">
      <div className={h.mailTop}>
        <strong style={{ color: '#09bc8a' }}>
          <span className={styles.wordmark}>oito</span> recap
        </strong>
        <span className={`${h.mailState} ${sent ? h.mailStateSent : ''}`}>
          {sent ? <Check size={13} strokeWidth={2.5} /> : props.state === 'sending' ? <Send size={12} /> : null}
          {STATE_LABEL[props.state]}
        </span>
      </div>
      <div className={h.mailRow}>
        <span>Para</span> <Field value={props.correo} fallback="tu@empresa.com" />
      </div>
      <div className={h.mailRow}>
        <span>Asunto</span> <span className={h.mailFilled}>Tu oito recap de esta semana</span>
      </div>
      <motion.div
        className={h.mailBody}
        animate={sent ? { y: [0, -6, 0] } : { y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p>
          Hola <Field value={props.nombre} fallback="…" />,
        </p>
        {props.intro ? (
          <p style={{ margin: '6px 0 16px' }}>
            <Field value={props.intro} fallback="" />
          </p>
        ) : (
          <div className={h.mailSkeleton} aria-hidden="true">
            <span style={{ width: '90%' }} />
            <span style={{ width: '62%' }} />
          </div>
        )}
        <RecapCover />
      </motion.div>
    </div>
  );
}