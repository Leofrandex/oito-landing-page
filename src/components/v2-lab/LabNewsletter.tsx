'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import RecapCover from './RecapCover';
import styles from './lab.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LabNewsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!EMAIL_RE.test(cleaned)) {
      setStatus('error');
      setErrorMsg('Ingresa un correo válido.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ correo: cleaned, origen: 'oitove.com' }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setErrorMsg(typeof data?.error === 'string' ? data.error : 'No pudimos registrar tu correo.');
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Error de conexión. Intenta nuevamente.');
    }
  };

  // news-3: signup beside letter preview addressed as you type + editorial image
  const addressedTo = email.trim() || 'tu@empresa.com';

  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <div className={styles.news3Grid}>
          <div>
            <h2 className={styles.heading} style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontWeight: 700, lineHeight: 1.06, marginBottom: 14 }}>
              Suscríbete a{' '}
              <span style={{ color: '#09bc8a' }}>
                <span className={styles.wordmark}>oito</span> recap
              </span>
              .
            </h2>
            <p className={styles.mutedText} style={{ marginBottom: 24, maxWidth: 460 }}>
              Recibe cada semana las noticias más relevantes de IA, tips prácticos y tendencias aplicables a tu empresa, directo en tu correo.
            </p>

            {status === 'success' ? (
              <div style={{ padding: '16px 20px', borderRadius: 18, background: 'rgba(9,188,138,0.14)', border: '1px solid rgba(9,188,138,0.35)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#00ffaa', marginBottom: 4 }}>
                  <CheckCircle2 size={18} />{' '}
                  ¡Listo! Ya estás en oito recap
                </div>
                <p style={{ fontSize: '0.86rem', color: 'rgba(234,255,246,0.82)' }}>
                  Confirmado para <strong>{email}</strong>. Recibirás nuestra próxima edición directo en tu bandeja.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className={styles.newsFormPill} style={{ maxWidth: 460 }}>
                  <input
                    type="email"
                    name="correo"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@empresa.com"
                    aria-label="Correo electrónico para el newsletter"
                    className={styles.newsInput}
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className={styles.btnPrimaryPill}
                    style={{ padding: '10px 20px', fontSize: '0.88rem' }}
                  >
                    {status === 'loading' ? 'Enviando...' : 'Suscribirme'}
                  </button>
                </div>
                {status === 'error' ? (
                  <p style={{ color: '#ff8a8a', fontSize: '0.82rem', marginTop: 8 }}>{errorMsg}</p>
                ) : (
                  <p style={{ fontSize: '0.8rem', color: 'rgba(234,255,246,0.5)', marginTop: 10 }}>
                    Edición semanal · Te das de baja en un clic.
                  </p>
                )}
              </form>
            )}
          </div>

          <div
            className={styles.previewCard}
            style={{ padding: '18px 16px', width: '100%', maxWidth: 420, marginLeft: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'rgba(234,255,246,0.65)', marginBottom: 12 }}>
              <strong style={{ color: '#09bc8a', fontSize: '0.96rem' }}>
                <span className={styles.wordmark}>oito</span> recap
              </strong>
              <span>Newsletter semanal de IA</span>
            </div>
            <div style={{ padding: '8px 0 14px', borderBottom: '1px solid rgba(255,255,255,0.08)', fontSize: '0.84rem', marginBottom: 16 }}>
              <span style={{ color: 'rgba(234,255,246,0.48)', marginRight: 10 }}>Para</span>
              <span style={{ color: email.trim() ? '#00ffaa' : 'rgba(234,255,246,0.72)', fontWeight: 600 }}>
                {addressedTo}
              </span>
            </div>

            <RecapCover />
          </div>
        </div>
      </div>
    </div>
  );
}
