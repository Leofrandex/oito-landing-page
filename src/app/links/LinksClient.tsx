'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Globe, MessageCircle } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import { WHATSAPP_URL } from '@/lib/constants';
import styles from './links.module.css';

const OPCIONES_INTERES = [
  { value: 'optimizar_procesos', label: 'Optimizar procesos en mi empresa' },
  { value: 'dia_a_dia', label: 'Aplicarla en mi día a día' },
  { value: 'educacion', label: 'Educación' },
  { value: 'otros', label: 'Otros' },
];

export default function LinksClient() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [interes, setInteres] = useState('optimizar_procesos');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ nombre, correo, empresa, interes }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'No pudimos completar tu registro. Intenta de nuevo.');
        setLoading(false);
        return;
      }
      setEnviado(true);
    } catch {
      setError('Error de conexión. Revisa tu internet e intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <GlassCard className={styles.card}>
          <div className={styles.head}>
            <span className={styles.badge}>
              <span className={styles.dot} aria-hidden="true" />
              Newsletter semanal
            </span>
            <h1 className={styles.title}>
              Lo que pasó en <span className={styles.accent}>IA</span> esta semana, explicado sin humo
            </h1>
            <p className={styles.subtitle}>
              Una edición semanal con las noticias y herramientas que sí mueven la aguja en operaciones reales.
            </p>
          </div>

          {enviado ? (
            <div className={styles.successBox} role="status">
              <div className={styles.successTitle}>Listo, ya estás dentro</div>
              <p className={styles.successText}>
                Recibirás la próxima edición de Radar IA directo en <strong>{correo}</strong>.
              </p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="nl-nombre">
                  Nombre
                </label>
                <input
                  id="nl-nombre"
                  type="text"
                  required
                  autoComplete="given-name"
                  className={styles.input}
                  placeholder="Tu nombre"
                  value={nombre}
                  onChange={e => setNombre(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="nl-correo">
                  Correo
                </label>
                <input
                  id="nl-correo"
                  type="email"
                  required
                  autoComplete="email"
                  className={styles.input}
                  placeholder="tu@empresa.com"
                  value={correo}
                  onChange={e => setCorreo(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="nl-empresa">
                  Empresa <span className={styles.optional}>(opcional)</span>
                </label>
                <input
                  id="nl-empresa"
                  type="text"
                  autoComplete="organization"
                  className={styles.input}
                  placeholder="Nombre de tu empresa"
                  value={empresa}
                  onChange={e => setEmpresa(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="nl-interes">
                  ¿Qué es lo que más te interesa de la IA?
                </label>
                <select
                  id="nl-interes"
                  className={styles.select}
                  value={interes}
                  onChange={e => setInteres(e.target.value)}
                >
                  {OPCIONES_INTERES.map(op => (
                    <option key={op.value} value={op.value}>
                      {op.label}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <div className={styles.error} role="alert">
                  {error}
                </div>
              )}

              <button type="submit" className={styles.submit} disabled={loading}>
                {loading ? 'Registrando...' : 'Suscribirme al newsletter'}
              </button>
            </form>
          )}
        </GlassCard>

        <div className={styles.linksGroup}>
          <Link href="/" className={`glass glass-hover ${styles.linkCard}`}>
            <Globe size={18} className={styles.linkIcon} aria-hidden="true" />
            <span>Sitio web</span>
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`glass glass-hover ${styles.linkCard}`}
          >
            <MessageCircle size={18} className={styles.linkIcon} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </main>
  );
}
