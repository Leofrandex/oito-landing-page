'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, SlidersHorizontal, Copy, Check, RotateCcw } from 'lucide-react';
import Threads from '@/components/Threads';
import { OITO_WHATSAPP } from './oitoV2Data';
import styles from './lab.module.css';

export type HeroVariantId = 'hero-34-hilos' | 'hero-34' | 'hero-33' | 'hero-21';

function KnotCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let rotY = 0.4;
    let rotX = 0.25;
    let velY = 0.004;
    let velX = 0.001;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const drawFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w > 760 ? w * 0.69 : w * 0.52;
      const cy = w > 760 ? h * 0.52 : h * 0.38;
      const scale = Math.min(w, h) * 0.26;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const steps = 220;
      const points: { x: number; y: number }[] = [];

      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const r = 2 + Math.cos(3 * t);
        const px = r * Math.cos(2 * t) * 0.42;
        const py = r * Math.sin(2 * t) * 0.42;
        const pz = Math.sin(3 * t) * 0.58;

        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const perspective = 3.2 / (3.2 - z2 * 0.55);
        points.push({
          x: cx + x1 * scale * perspective,
          y: cy + y2 * scale * perspective,
        });
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const layers = [
        { width: 22, alpha: 0.08, color: '#09bc8a' },
        { width: 10, alpha: 0.22, color: '#09bc8a' },
        { width: 3.5, alpha: 0.72, color: '#00ffaa' },
      ];

      for (const layer of layers) {
        ctx.lineWidth = layer.width;
        ctx.strokeStyle = layer.color;
        ctx.globalAlpha = layer.alpha;
        ctx.beginPath();
        for (let i = 0; i < points.length; i++) {
          if (i === 0) ctx.moveTo(points[i].x, points[i].y);
          else ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (!dragging) {
        rotY += velY;
        rotX += velX;
        velY = velY * 0.96 + 0.0045 * 0.04;
        velX = velX * 0.96 + 0.0012 * 0.04;
      }
    };

    const tick = () => {
      if (!isVisible) return;
      drawFrame();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !reducedMotion) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.008;
      rotX += dy * 0.008;
      velY = dx * 0.004;
      velX = dy * 0.004;
      if (reducedMotion) drawFrame();
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', resize);

    drawFrame();
    if (!reducedMotion) rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.heroCanvas} style={{ cursor: 'grab' }} />;
}

function ParticleOceanCanvas({ mode }: { mode: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef(mode);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let time = 0;

    const cols = 58;
    const rows = 24;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const m = modeRef.current;
      const freq = m === 0 ? 0.16 : m === 1 ? 0.24 : 0.11;
      const amp = m === 0 ? 18 : m === 1 ? 26 : 14;
      const speed = m === 0 ? 0.025 : m === 1 ? 0.036 : 0.018;

      for (let r = 0; r < rows; r++) {
        const depth = r / rows;
        const baseY = h * 0.56 + depth * h * 0.42;
        for (let c = 0; c < cols; c++) {
          const xNorm = c / (cols - 1);
          const x = xNorm * w;
          const wave =
            Math.sin(c * freq + time + r * 0.35) * amp * (0.4 + depth) +
            Math.cos(c * freq * 0.6 - time * 0.8) * (amp * 0.45);
          const y = baseY + wave;
          const glint = Math.max(0, Math.sin(c * 0.45 + time * 1.4 + r));
          const alpha = (0.14 + depth * 0.48) * (0.5 + glint * 0.5);
          const size = 1.2 + depth * 1.6;

          ctx.fillStyle = glint > 0.72 ? '#00ffaa' : '#09bc8a';
          ctx.globalAlpha = alpha;
          ctx.fillRect(x, y, size, size);
        }
      }
      ctx.globalAlpha = 1;
      time += speed;
    };

    const tick = () => {
      if (!isVisible) return;
      draw();
      if (!reducedMotion) rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !reducedMotion) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);
    window.addEventListener('resize', resize);

    draw();
    if (!reducedMotion) rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.heroCanvas} style={{ pointerEvents: 'none' }} />;
}

export default function LabHero({
  variant,
  production = false,
}: {
  variant: HeroVariantId;
  production?: boolean;
}) {
  const [heroNote, setHeroNote] = useState('');
  const [oceanMode, setOceanMode] = useState(0);

  // Parámetros live fijados para Threads en hero-34-hilos
  const [amplitude, setAmplitude] = useState(2.0);
  const [distance, setDistance] = useState(0.0);
  const [speed, setSpeed] = useState(1.0);
  const [canvasOpacity, setCanvasOpacity] = useState(1.0);
  const [lineCount, setLineCount] = useState(31);
  const [dprScale, setDprScale] = useState(0.85);
  const [leftVeil, setLeftVeil] = useState(true);
  const [rightVeil, setRightVeil] = useState(true);
  const [bottomVeil, setBottomVeil] = useState(true);
  const [useMask, setUseMask] = useState(false);
  const [liveFps, setLiveFps] = useState<number>(0);
  const [editorOpen, setEditorOpen] = useState(false);
  const [copiedThreads, setCopiedThreads] = useState(false);

  useEffect(() => {
    if (variant !== 'hero-34-hilos' || production) return;
    let raf = 0;
    let frames = 0;
    let last = performance.now();
    const tick = (now: number) => {
      frames += 1;
      if (now - last >= 500) {
        setLiveFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [variant]);

  const resetThreads = () => {
    setAmplitude(2.0);
    setDistance(0.0);
    setSpeed(1.0);
    setCanvasOpacity(1.0);
    setLineCount(31);
    setDprScale(0.85);
    setLeftVeil(true);
    setRightVeil(true);
    setBottomVeil(true);
    setUseMask(false);
  };

  const copyThreadsParams = async () => {
    const text = `amplitude=${amplitude.toFixed(2)}, distance=${distance.toFixed(2)}, speed=${speed.toFixed(1)}, opacity=${canvasOpacity.toFixed(2)}, lineCount=${lineCount}, dpr=${dprScale.toFixed(2)}, mask=${useMask}, veils={left:${leftVeil}, right:${rightVeil}, bottom:${bottomVeil}}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedThreads(true);
      setTimeout(() => setCopiedThreads(false), 1800);
    } catch {
      setCopiedThreads(false);
    }
  };

  if (variant === 'hero-34-hilos') {
    const veilLayers = [
      leftVeil ? 'linear-gradient(to right, rgba(0, 20, 22, 0.78) 0%, rgba(0, 20, 22, 0.32) 45%, transparent 72%)' : null,
      rightVeil ? 'linear-gradient(to left, rgba(0, 20, 22, 0.75) 0%, transparent 25%)' : null,
      bottomVeil ? 'linear-gradient(to bottom, transparent 80%, #001416 100%)' : null,
    ].filter(Boolean);

    return (
      <div
        className={styles.heroStage}
        style={{
          minHeight: production ? '100svh' : undefined,
          background:
            'radial-gradient(60% 60% at 75% 45%, rgba(9, 188, 138, 0.12), transparent 65%), #001416',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
            opacity: 1,
          }}
        >
          <Threads
            amplitude={amplitude}
            distance={distance}
            speed={speed}
            canvasOpacity={canvasOpacity}
            lineCount={lineCount}
            dprScale={dprScale}
            useMask={useMask}
            enableMouseInteraction={false}
            isLoaded={true}
            contained={true}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: veilLayers.length > 0 ? veilLayers.join(', ') : 'none',
            }}
          />
        </div>

        <div className={styles.container} style={{ position: 'relative', zIndex: 2 }}>
          <div className={styles.hero34Content} style={{ paddingBottom: 0 }}>
            <h1 className={styles.heroTitle}>
              Tu empresa opera con{' '}
              <span style={{ color: '#09bc8a' }}>inteligencia real.</span>
              {/* Línea keyword SEO dentro del H1 (decisión 2026-07-19, híbrido B). */}
              <span className={styles.heroKeyword}>Automatización con IA para empresas en Venezuela</span>
            </h1>
            <p className={styles.heroLead}>
              Somos el partner tecnológico de empresas en Venezuela que integran Inteligencia Artificial, automatización y software a medida en su operación diaria.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
              <a
                href={OITO_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimaryPill}
              >
                Conversemos por WhatsApp
              </a>
              <a
                href="#soluciones"
                className={styles.navSecondaryLink}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}
              >
                Ver soluciones <ArrowRight size={16} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        {/* Editor live de parámetros de hilos (solo en /preview-v2) */}
        {!production && (
        <div
          style={{
            position: 'absolute',
            right: 20,
            bottom: 20,
            zIndex: 5,
            maxWidth: 276,
            width: editorOpen ? 'calc(100% - 40px)' : 'auto',
          }}
        >
          {editorOpen ? (
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 16,
                background: 'rgba(0, 20, 22, 0.88)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(9, 188, 138, 0.35)',
                boxShadow: '0 14px 34px rgba(0, 0, 0, 0.45)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#09bc8a' }}>
                    Editor live
                  </span>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.08)',
                      color: liveFps >= 50 ? '#00ffaa' : liveFps >= 30 ? '#fbbf24' : '#f87171',
                    }}
                  >
                    {liveFps} FPS
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'rgba(234,255,246,0.68)',
                    fontSize: '0.74rem',
                    cursor: 'pointer',
                  }}
                >
                  Ocultar
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', color: '#eafff6' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Cantidad de hilos</span>
                    <strong style={{ color: '#00ffaa' }}>{lineCount}</strong>
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={40}
                    step={1}
                    value={lineCount}
                    onChange={(e) => setLineCount(parseInt(e.target.value, 10))}
                    style={{ accentColor: '#09bc8a' }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', color: '#eafff6' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Calidad / DPR</span>
                    <strong style={{ color: '#00ffaa' }}>{dprScale.toFixed(2)}x</strong>
                  </span>
                  <input
                    type="range"
                    min={0.6}
                    max={1.25}
                    step={0.05}
                    value={dprScale}
                    onChange={(e) => setDprScale(parseFloat(e.target.value))}
                    style={{ accentColor: '#09bc8a' }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', color: '#eafff6' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Amplitud</span>
                    <strong style={{ color: '#00ffaa' }}>{amplitude.toFixed(2)}</strong>
                  </span>
                  <input
                    type="range"
                    min={0.2}
                    max={3.5}
                    step={0.05}
                    value={amplitude}
                    onChange={(e) => setAmplitude(parseFloat(e.target.value))}
                    style={{ accentColor: '#09bc8a' }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', color: '#eafff6' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Separación (distance)</span>
                    <strong style={{ color: '#00ffaa' }}>{distance.toFixed(2)}</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1.2}
                    step={0.02}
                    value={distance}
                    onChange={(e) => setDistance(parseFloat(e.target.value))}
                    style={{ accentColor: '#09bc8a' }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', color: '#eafff6' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Velocidad</span>
                    <strong style={{ color: '#00ffaa' }}>{speed.toFixed(1)}x</strong>
                  </span>
                  <input
                    type="range"
                    min={0.2}
                    max={2.5}
                    step={0.1}
                    value={speed}
                    onChange={(e) => setSpeed(parseFloat(e.target.value))}
                    style={{ accentColor: '#09bc8a' }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', color: '#eafff6' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Opacidad</span>
                    <strong style={{ color: '#00ffaa' }}>{Math.round(canvasOpacity * 100)}%</strong>
                  </span>
                  <input
                    type="range"
                    min={0.2}
                    max={1.0}
                    step={0.05}
                    value={canvasOpacity}
                    onChange={(e) => setCanvasOpacity(parseFloat(e.target.value))}
                    style={{ accentColor: '#09bc8a' }}
                  />
                </label>

                <div style={{ paddingTop: 4 }}>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(234,255,246,0.72)', marginBottom: 6 }}>
                    Velos de degradado
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {[
                      { label: 'Velo izq', active: leftVeil, toggle: () => setLeftVeil((v) => !v) },
                      { label: 'Velo der', active: rightVeil, toggle: () => setRightVeil((v) => !v) },
                      { label: 'Velo inf', active: bottomVeil, toggle: () => setBottomVeil((v) => !v) },
                      { label: 'Mask', active: useMask, toggle: () => setUseMask((v) => !v) },
                    ].map((v) => (
                      <button
                        key={v.label}
                        type="button"
                        onClick={v.toggle}
                        aria-pressed={v.active}
                        className={`${styles.selectorPill} ${v.active ? styles.selectorPillActive : ''}`}
                        style={{
                          padding: '4px 10px',
                          fontSize: '0.72rem',
                          border: v.active ? '1px solid transparent' : '1px solid rgba(255,255,255,0.16)',
                        }}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button
                  type="button"
                  onClick={copyThreadsParams}
                  className={`${styles.labDockBtn} ${styles.labDockBtnPrimary}`}
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  {copiedThreads ? <Check size={13} /> : <Copy size={13} />}
                  {copiedThreads ? 'Copiado' : 'Copiar valores'}
                </button>
                <button
                  type="button"
                  onClick={resetThreads}
                  className={styles.labDockBtn}
                  title="Restablecer valores"
                  aria-label="Restablecer valores"
                >
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className={styles.labDockBtn}
              style={{ background: 'rgba(0, 26, 28, 0.88)', borderColor: 'rgba(9, 188, 138, 0.4)' }}
            >
              <SlidersHorizontal size={14} color="#09bc8a" />
              Ajustar hilos
            </button>
          )}
        </div>
        )}
      </div>
    );
  }

  if (variant === 'hero-34') {
    const modeLabels = ['Agentes IA', 'Automatización', 'Software a medida'];
    return (
      <div className={styles.heroStage} style={{ background: '#001416' }}>
        <ParticleOceanCanvas mode={oceanMode} />
        <div className={styles.container} style={{ position: 'relative', zIndex: 2 }}>
          <div className={styles.hero34Content}>
            <h1 className={styles.heroTitle}>
              Tu empresa opera con{' '}
              <span style={{ color: '#09bc8a' }}>inteligencia real.</span>
            </h1>
            <p className={styles.heroLead}>
              Somos el partner tecnológico de empresas en Venezuela que integran Inteligencia Artificial, automatización y software a medida en su operación diaria.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
              <a
                href={OITO_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimaryPill}
              >
                Conversemos por WhatsApp
              </a>
              <a
                href="#soluciones"
                className={styles.navSecondaryLink}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}
              >
                Ver soluciones <ArrowRight size={16} strokeWidth={1.75} />
              </a>
            </div>

            <div className={styles.hero34Modes} role="group" aria-label="Modo de partículas">
              {modeLabels.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setOceanMode(idx)}
                  className={`${styles.hero34ModeBtn} ${oceanMode === idx ? styles.hero34ModeBtnActive : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'hero-21') {
    return (
      <div className={styles.hero21Stage}>
        <div style={{ maxWidth: 740, margin: '0 auto' }}>
          <div className={styles.hero21OrbWrap} aria-hidden="true">
            <div className={styles.hero21OrbHalo} />
            <div className={styles.hero21OrbCore}>
              <span className={styles.hero21OrbDot} />
            </div>
          </div>

          <h1 className={styles.heroTitle} style={{ marginBottom: 18 }}>
            <span style={{ display: 'block' }}>Una inteligencia serena</span>
            <span style={{ display: 'block', color: 'rgba(234, 255, 246, 0.56)' }}>
              para toda tu operación.
            </span>
          </h1>

          <p className={styles.heroLead} style={{ margin: '0 auto 30px', maxWidth: 540 }}>
            Partner tecnológico en soluciones de IA para empresas. Conectamos tus ventas, procesos y datos sin ruido visual ni complejidad innecesaria.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
            <a
              href={OITO_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimaryPill}
            >
              Hablar con <span className={styles.wordmark}>oito</span> <ArrowRight size={16} strokeWidth={1.75} />
            </a>
            <a href="#soluciones" className={styles.btnGhostPill}>
              <Play size={14} strokeWidth={1.75} /> Ver cómo funciona
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Default: hero-33
  const whatsappWithTopic = heroNote.trim()
    ? `${OITO_WHATSAPP}?text=${encodeURIComponent(`Hola Oito, quiero explorar una solución de IA para: ${heroNote.trim()}`)}`
    : OITO_WHATSAPP;

  return (
    <div className={styles.heroStage} style={{ background: 'radial-gradient(circle at 75% 45%, rgba(9,188,138,0.08), transparent 55%), #001416' }}>
      <KnotCanvas />
      <div className={styles.container} style={{ position: 'relative', zIndex: 2, pointerEvents: 'none' }}>
        <div className={styles.hero33Content} style={{ pointerEvents: 'auto' }}>
          <h1 className={styles.heroTitle}>
            Tu operación entera, unida en un solo flujo.
          </h1>
          <p className={styles.heroLead}>
            Partner tecnológico de empresas en soluciones de IA. Integramos agentes, automatización y software a medida sin frenar tu negocio.
          </p>
          <div className={styles.hero33InputBar}>
            <input
              type="text"
              value={heroNote}
              onChange={(e) => setHeroNote(e.target.value)}
              placeholder="¿Qué proceso quieres optimizar?"
              aria-label="Proceso a optimizar"
              className={styles.hero33Input}
            />
            <a
              href={whatsappWithTopic}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimaryPill}
              style={{ padding: '10px 18px', fontSize: '0.88rem' }}
            >
              Conversemos <ArrowRight size={15} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
      <span className={styles.hero33DragHint}>Arrastra el nudo de luz</span>
    </div>
  );
}
