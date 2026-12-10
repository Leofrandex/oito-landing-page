/* Bloques de la plantilla de servicio elegidos en /preview-servicios (2026-12-09):
   respuesta "dividida", tarjetas con maqueta (Features 20) y matriz comparativa (Comparison 8). */

import type { ReactNode } from 'react';
import {
  Check,
  CheckCircle2,
  Minus,
  X,
  Mic,
  FileText,
  UserRound,
  Database,
  Search,
  Sparkles,
  FolderGit2,
  Folder,
  Globe,
  MessageCircle,
  Mail,
  Paperclip,
  MapPin,
  Wrench,
  Package,
} from 'lucide-react';
import styles from '@/components/v2-lab/lab.module.css';
import s from './service.module.css';
import v from './blocks.module.css';

export type Status = 'si' | 'parcial' | 'no';

type Section = { id: string; title: string; intro: string; cards: { title: string; desc: string; tag?: string }[] };
export type Comparison = {
  title: string;
  intro: string;
  columns: [string, string, string];
  rows: [string, string, string][];
  /** Estado de la alternativa (3.ª columna) por fila; la columna de oito siempre es "si". */
  otherStatus?: Status[];
  /** Grupos de filas: [etiqueta, cuántas filas abarca]. */
  groups?: [string, number][];
};

/* ───────────── Respuesta directa ───────────── */

export function AnswerBlock({ q, a }: { q: string; a: string }) {
  return (
    <div className={v.answer}>
      <h2 className={styles.heading}>{q}</h2>
      <p>{a}</p>
    </div>
  );
}

/* ───────────── Maquetas por sección (id → una por tarjeta) ───────────── */
// ponytail: maquetas fijas en código, una por tarjeta; una sección sin entrada aquí sale sin maqueta.
const MOCKS: Record<string, ReactNode[]> = {
  'como-funciona': [
    <div key="rag" className={v.mockChat}>
      <div className={v.bubbleIn}>¿Tienen la freidora de aire de 5 litros?</div>
      <div className={v.bubbleOut}>
        Sí, la tenemos en negro y en gris. Te paso el precio en dólares y en bolívares a tasa BCV.
        <span className={v.source}>
          <FileText size={12} strokeWidth={1.75} /> Catálogo · Cocina
        </span>
      </div>
      <div className={v.typing} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>,
    <div key="audio" className={v.mockStack}>
      <div className={v.voice}>
        <Mic size={14} strokeWidth={1.75} />
        <div className={v.wave} aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <i key={i} style={{ height: `${30 + ((i * 37) % 70)}%` }} />
          ))}
        </div>
        <span>0:14</span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Transcripción</span>“Quería saber si hacen envíos a Valencia”
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Pago Móvil</span>Ref. 0187 · Banesco · <b>Leído</b>
      </div>
    </div>,
    <div key="handoff" className={v.mockStack}>
      <div className={v.mockHead}>
        <span>
          <UserRound size={14} strokeWidth={1.75} /> Traspaso a Ana
        </span>
        <span className={v.chip}>Venta lista</span>
      </div>
      <ul className={v.mockList}>
        <li>Quiere 2 unidades, retiro en tienda</li>
        <li>Preguntó por pago en divisas</li>
        <li>Ya envió sus datos de facturación</li>
      </ul>
    </div>,
    <div key="crm" className={v.mockStack}>
      <div className={v.mockHead}>
        <span>
          <Database size={14} strokeWidth={1.75} /> Contacto en CRM
        </span>
        <span className={`${v.chip} ${v.chipSynced}`}>
          <Check size={11} strokeWidth={2.5} /> Sincronizado
        </span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Interés</span>Freidora de aire 5 L
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Etapa</span>
        <span className={v.stagePill}>Calificado</span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Origen</span>WhatsApp · anuncio Instagram
      </div>
    </div>,
  ],

  /* Desarrollo web · Estándar técnico */
  estandar: [
    <div key="speed" className={v.mockStack}>
      <div className={v.scores}>
        {[
          ['98', 'Rendimiento'],
          ['100', 'Accesibilidad'],
          ['100', 'SEO'],
        ].map(([n, l]) => (
          <div key={l} className={v.score}>
            <span className={v.ring} style={{ ['--p' as string]: `${n}%` }}>
              {n}
            </span>
            <span className={v.muted}>{l}</span>
          </div>
        ))}
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Imágenes</span>WebP / AVIF · <b>optimizadas</b>
      </div>
    </div>,
    <div key="seo" className={v.mockStack}>
      <div className={v.serp}>
        <span className={v.serpUrl}>tuempresa.com › servicios</span>
        <span className={v.serpTitle}>Servicios de tu empresa en Caracas</span>
        <span className={v.serpDesc}>Lo que haces, dónde lo haces y cómo contactarte, en el resultado de búsqueda.</span>
      </div>
      <div className={v.mockHead}>
        <span className={v.chip}>
          <Search size={11} strokeWidth={2.5} /> Google
        </span>
        <span className={`${v.chip} ${v.chipSynced}`}>
          <Sparkles size={11} strokeWidth={2.5} /> Citada por IA
        </span>
      </div>
    </div>,
    <div key="repo" className={v.mockStack}>
      <div className={v.mockHead}>
        <span>
          <FolderGit2 size={14} strokeWidth={1.75} /> tu-empresa/web
        </span>
        <span className={`${v.chip} ${v.chipSynced}`}>
          <Check size={11} strokeWidth={2.5} /> En producción
        </span>
      </div>
      <ul className={v.tree}>
        <li>
          <Folder size={13} strokeWidth={1.75} /> app
        </li>
        <li>
          <Folder size={13} strokeWidth={1.75} /> components
        </li>
        <li>
          <FileText size={13} strokeWidth={1.75} /> package.json
        </li>
      </ul>
      <div className={v.mockRow}>
        <span className={v.muted}>Propietario</span>Tu empresa
      </div>
    </div>,
    <div key="ops" className={v.mockStack}>
      <div className={v.mockRow}>
        <Globe size={14} strokeWidth={1.75} color="#09bc8a" /> Visita desde un anuncio
      </div>
      <div className={v.flowLine} aria-hidden="true" />
      <div className={v.mockRow}>
        <MessageCircle size={14} strokeWidth={1.75} color="#09bc8a" /> “Hola, quiero cotizar una landing”
      </div>
      <div className={v.flowLine} aria-hidden="true" />
      <div className={v.mockHead}>
        <span>
          <Database size={14} strokeWidth={1.75} /> Lead en CRM
        </span>
        <span className={`${v.chip} ${v.chipSynced}`}>
          <Check size={11} strokeWidth={2.5} /> Registrado
        </span>
      </div>
    </div>,
  ],

  /* Automatización · Casos reales */
  casos: [
    <div key="leads" className={v.mockStack}>
      <div className={v.mockRow}>
        <Mail size={14} strokeWidth={1.75} color="#09bc8a" /> Solicitud de cotización
        <span className={v.attach}>
          <Paperclip size={11} strokeWidth={2} /> pliego.pdf
        </span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Calificación IA</span>
        <span className={v.stagePill}>82 / 100</span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Asignado a</span>Carlos · por turno
      </div>
    </div>,
    <div key="seq" className={v.mockStack}>
      <div className={v.mockHead}>
        <span>
          <Mail size={14} strokeWidth={1.75} /> Borrador personalizado
        </span>
        <span className={v.chip}>Paso 2 de 4</span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Para</span>Gerente de operaciones
      </div>
      <div className={v.lines} aria-hidden="true">
        <i style={{ width: '92%' }} />
        <i style={{ width: '78%' }} />
        <i style={{ width: '60%' }} />
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Envía</span>Buzón de María
      </div>
    </div>,
    <div key="outbound" className={v.mockStack}>
      {[
        ['Distribuidora A', 91, 'Listo'],
        ['Clínica B', 74, 'Listo'],
        ['Constructora C', 38, 'Frío'],
      ].map(([name, n, st]) => (
        <div key={name} className={v.mockRow}>
          <span className={v.prospect}>{name}</span>
          <span className={v.bar} aria-hidden="true">
            <i style={{ width: `${n}%` }} />
          </span>
          <span className={st === 'Listo' ? v.stagePill : v.chip}>{n}</span>
        </div>
      ))}
    </div>,
  ],

  /* Software a medida · Proyectos que hemos construido */
  proyectos: [
    <div key="ruta" className={v.mockStack}>
      <div className={v.mockHead}>
        <span>
          <MapPin size={14} strokeWidth={1.75} /> Ruta de hoy
        </span>
        <span className={`${v.chip} ${v.chipSynced}`}>
          <Check size={11} strokeWidth={2.5} /> En vivo
        </span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>9:00</span>Visita 1 · Farmacia Centro
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>10:30</span>Visita 2 · Farmacia Este
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Foto</span>Tomada en vivo <b>✓</b>
      </div>
    </div>,
    <div key="orden" className={v.mockStack}>
      <div className={v.mockHead}>
        <span>
          <Wrench size={14} strokeWidth={1.75} /> Orden de servicio
        </span>
        <span className={v.chip}>Preventiva</span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Equipo</span>Monitor · Sala 2
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Técnico</span>Luis
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Estado</span>
        <span className={v.stagePill}>En curso</span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Firma</span>Del cliente <b>✓</b>
      </div>
    </div>,
    <div key="contenedor" className={v.mockStack}>
      <div className={v.mockHead}>
        <span>
          <Package size={14} strokeWidth={1.75} /> Contenedor
        </span>
        <span className={v.chip}>En ruta</span>
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Peso bruto</span>18,4 kg
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Tara</span>1,2 kg
      </div>
      <div className={v.mockRow}>
        <span className={v.muted}>Peso neto</span>
        <b>17,2 kg</b>
      </div>
      <div className={v.mockRow}>
        <FileText size={14} strokeWidth={1.75} color="#09bc8a" /> Reporte PDF generado <b>✓</b>
      </div>
    </div>,
  ],
};

/* ───────────── Bloque de tarjetas sin viñetas (Features 20) ───────────── */

export function FeatureSection({ sec }: { sec: Section }) {
  const mocks = MOCKS[sec.id];
  return (
    <>
      <div style={{ maxWidth: 660, marginBottom: 34 }}>
        <h2 className={`${styles.heading} ${s.h2}`}>{sec.title}</h2>
        <p className={styles.mutedText}>{sec.intro}</p>
      </div>
      {/* 3 tarjetas → 3 columnas; 2 o 4 → 2×2. Siempre simétrico. */}
      <div className={sec.cards.length % 3 === 0 ? v.grid3 : v.grid2}>
        {sec.cards.map((card, i) => (
          <div key={card.title} className={v.card}>
            {mocks?.[i] && <div className={v.stage}>{mocks[i]}</div>}
            <div className={v.body}>
              {card.tag && <div className={s.tag}>{card.tag}</div>}
              <h3 className={styles.heading}>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ───────────── Tarjetas con viñetas (grilla simétrica) ───────────── */

type BulletCard = { title: string; desc: string; tag?: string; bullets?: string[] };

export function CardsSection({ sec }: { sec: { title: string; intro: string; cards: BulletCard[] } }) {
  return (
    <>
      <div style={{ maxWidth: 660, marginBottom: 34 }}>
        <h2 className={`${styles.heading} ${s.h2}`}>{sec.title}</h2>
        <p className={styles.mutedText}>{sec.intro}</p>
      </div>
      {/* 3 tarjetas → 3 columnas; 2 o 4 → 2×2. Siempre simétrico. */}
      <div className={sec.cards.length % 3 === 0 ? v.grid3 : v.grid2}>
        {sec.cards.map((card) => (
          <div key={card.title} className={`${styles.previewCard} ${s.card}`}>
            <div>
              {card.tag && <div className={s.tag}>{card.tag}</div>}
              <h3 className={styles.heading} style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: 10 }}>
                {card.title}
              </h3>
              <p className={styles.mutedText} style={{ fontSize: '0.93rem' }}>
                {card.desc}
              </p>
            </div>
            {card.bullets && (
              <ul className={s.bullets}>
                {card.bullets.map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={15} strokeWidth={1.75} color="#09bc8a" style={{ flexShrink: 0 }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

/* ───────────── Comparación (Comparison 8) ───────────── */

const STATUS_LABEL: Record<Status, string> = { si: 'Incluido', parcial: 'Parcial', no: 'No disponible' };

function StatusIcon({ st }: { st: Status }) {
  const Icon = st === 'si' ? Check : st === 'parcial' ? Minus : X;
  return (
    <span className={`${v.status} ${v[`status_${st}`]}`} role="img" aria-label={STATUS_LABEL[st]}>
      <Icon size={12} strokeWidth={2.5} />
    </span>
  );
}

export function ComparisonBlock({ c }: { c: Comparison }) {
  // Filas agrupadas: sin grupos, un solo grupo sin etiqueta.
  const groups: [string, [string, string, string][], number][] = [];
  let offset = 0;
  for (const [label, n] of c.groups ?? [['', c.rows.length]]) {
    groups.push([label, c.rows.slice(offset, offset + n), offset]);
    offset += n;
  }
  return (
    <>
      <div style={{ maxWidth: 660, marginBottom: 28 }}>
        <h2 className={`${styles.heading} ${s.h2}`}>{c.title}</h2>
        <p className={styles.mutedText}>{c.intro}</p>
      </div>
      <div className={v.c8Wrap}>
        <table className={v.c8}>
          <thead>
            <tr>
              <th scope="col">{c.columns[0]}</th>
              <th scope="col" className={`${v.c8Hl} ${v.c8HlHead}`}>
                {c.columns[1]}
              </th>
              <th scope="col">{c.columns[2]}</th>
            </tr>
          </thead>
          {groups.map(([label, rows, start]) => (
            <tbody key={label || 'all'}>
              {label && (
                <tr className={v.c8Group}>
                  <th scope="colgroup">{label}</th>
                  <td className={v.c8Hl} />
                  <td />
                </tr>
              )}
              {rows.map(([row, a, b], j) => {
                const st = c.otherStatus?.[start + j];
                return (
                  <tr key={row}>
                    <th scope="row">{row}</th>
                    <td className={v.c8Hl}>
                      <span className={v.c8Cell}>
                        {c.otherStatus && <StatusIcon st="si" />}
                        <span className={v.c8Strong}>{a}</span>
                      </span>
                    </td>
                    <td>
                      <span className={v.c8Cell}>
                        {st && <StatusIcon st={st} />}
                        <span>{b}</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>
      </div>
      <p className={v.c8Note}>Desliza la tabla hacia los lados para ver todas las columnas.</p>
    </>
  );
}
