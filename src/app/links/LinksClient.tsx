'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Globe, Laptop, MessageCircle } from 'lucide-react';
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
        body: JSON.stringify({ nombre, correo, empresa, interes, origen: 'oitove.com/links' }),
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
    <main id="contenido" tabIndex={-1} className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.brandBar}>
          <Link href="/" className={styles.brandWordmark} aria-label="oito inicio">
            oito
          </Link>
          <span className={styles.brandSub}>Soluciones con IA · Venezuela</span>
        </header>

        <section className={styles.card}>
          <div className={styles.head}>
            <div className={styles.recapLabel}>
              <span className={styles.wordmark}>oito</span> recap
            </div>
            <h1 className={styles.title}>
              Noticias, tips prácticos y tendencias de <span className={styles.accent}>IA</span> cada semana.
            </h1>
          </div>

          {enviado ? (
            <div className={styles.successBox} role="status">
              <div className={styles.successTitle}>
                <CheckCircle2 size={18} strokeWidth={1.75} />
                <span>Listo, ya estás en oito recap</span>
              </div>
              <p className={styles.successText}>
                Recibirás la próxima edición directo en <strong>{correo}</strong>.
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
                  name="nombre"
                  type="text"
                  required
                  autoComplete="given-name"
                  className={styles.input}
                  placeholder="Tu nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="nl-correo">
                  Correo
                </label>
                <input
                  id="nl-correo"
                  name="correo"
                  type="email"
                  required
                  autoComplete="email"
                  className={styles.input}
                  placeholder="tu@empresa.com"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="nl-empresa">
                  Empresa <span className={styles.optional}>(opcional)</span>
                </label>
                <input
                  id="nl-empresa"
                  name="empresa"
                  type="text"
                  autoComplete="organization"
                  className={styles.input}
                  placeholder="Nombre de tu empresa"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="nl-interes">
                  ¿Qué es lo que más te interesa de la IA?
                </label>
                <select
                  id="nl-interes"
                  name="interes"
                  className={styles.select}
                  value={interes}
                  onChange={(e) => setInteres(e.target.value)}
                >
                  {OPCIONES_INTERES.map((op) => (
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
                {loading ? 'Registrando...' : 'Suscribirme a oito recap'}
              </button>
            </form>
          )}
        </section>

        <nav className={styles.linksGroup} aria-label="Enlaces directos de oito">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.linkCard} ${styles.linkCardPrimary}`}
          >
            <span className={styles.linkLeft}>
              <MessageCircle size={18} strokeWidth={1.75} className={styles.linkIcon} aria-hidden="true" />
              <span>Escribir directo por WhatsApp</span>
            </span>
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>

          <Link href="/" className={styles.linkCard}>
            <span className={styles.linkLeft}>
              <Globe size={18} strokeWidth={1.75} className={styles.linkIcon} aria-hidden="true" />
              <span>Sitio web principal</span>
            </span>
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <Link href="/desarrollo-web" className={styles.linkCard}>
            <span className={styles.linkLeft}>
              <Laptop size={18} strokeWidth={1.75} className={styles.linkIcon} aria-hidden="true" />
              <span>Desarrollo de páginas web</span>
            </span>
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </main>
  );
}
