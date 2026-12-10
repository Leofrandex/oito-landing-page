// Réplica en SVG de la propuesta NB 2: "oito learning hub" en una línea, con los puntos de las dos "i"
// en mint y unidos por un arco fino. Texto trazado: "oito" en Varela Round; "learning hub" en Outfit 500
// (o todo en Varela Round en la variante -varela).
// Uso: npm i --no-save opentype.js@1 @fontsource/outfit @fontsource/varela-round
//      node scripts/learning-hub-logo.mjs public/learning-hub/logos
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import opentype from 'opentype.js';

const require = createRequire(import.meta.url);

const load = (f) => opentype.loadSync(require.resolve(`@fontsource/${f}`));
const FONTS = {
  outfit: load('outfit/files/outfit-latin-500-normal.woff'),
  varela: load('varela-round/files/varela-round-latin-400-normal.woff'),
};
const INK = '#eafff6';
const MINT = '#09bc8a';
const BG = '#001416';

/** Separa un path en subpaths (cada 'M' abre uno) y devuelve su caja. */
function subpathBoxes(p) {
  const boxes = [];
  let cur = null;
  for (const c of p.commands) {
    if (c.type === 'M') boxes.push((cur = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity }));
    for (const [kx, ky] of [['x', 'y'], ['x1', 'y1'], ['x2', 'y2']]) {
      if (c[kx] === undefined) continue;
      cur.x1 = Math.min(cur.x1, c[kx]);
      cur.x2 = Math.max(cur.x2, c[kx]);
      cur.y1 = Math.min(cur.y1, c[ky]);
      cur.y2 = Math.max(cur.y2, c[ky]);
    }
  }
  return boxes;
}

/** Altura de la "x" de una fuente a un tamaño dado. */
const xHeight = (font, size) => font.getPath('x', 0, 0, size).getBoundingBox().y2 - font.getPath('x', 0, 0, size).getBoundingBox().y1;

// "oito" siempre en Varela Round (el wordmark de la marca); "learning hub" en la fuente que se pida.
// El tamaño de "oito" se ajusta para que su altura de x coincida con la del resto.
function build({ bg, ink, font }) {
  const size = 120;
  const pad = 70;
  const baseline = 230;
  const oitoSize = (size * xHeight(font, size)) / xHeight(FONTS.varela, size);
  const oitoPaths = FONTS.varela.getPaths('oito', pad, baseline, oitoSize);
  const restX = pad + FONTS.varela.getAdvanceWidth('oito ', oitoSize);
  const str = 'oitolearning hub';
  const glyphPaths = [...oitoPaths, ...font.getPaths('learning hub', restX, baseline, size, { letterSpacing: -0.01 })];

  // Puntos de las "i": el subpath más alto de cada glifo "i".
  const dots = [];
  let d = '';
  glyphPaths.forEach((p, i) => {
    if (str[i] === 'i') {
      const boxes = subpathBoxes(p);
      const top = boxes.reduce((a, b) => (b.y1 < a.y1 ? b : a));
      dots.push({ cx: (top.x1 + top.x2) / 2, cy: (top.y1 + top.y2) / 2, r: (top.x2 - top.x1) / 2 });
    }
    d += p.toPathData(2);
  });

  const box = glyphPaths.reduce(
    (a, p) => {
      const b = p.getBoundingBox();
      return { x2: Math.max(a.x2, b.x2), y1: Math.min(a.y1, b.y1), y2: Math.max(a.y2, b.y2) };
    },
    { x2: -Infinity, y1: Infinity, y2: -Infinity },
  );

  // Solo las "i" de "oito" y de "learning" (las dos primeras).
  const [a, b] = dots;
  const r = Math.max(a.r, b.r) * 1.15; // el punto mint tapa el punto original del glifo
  const lift = 44; // altura del arco sobre los puntos
  const arc = `M${a.cx.toFixed(1)} ${a.cy.toFixed(1)} Q${((a.cx + b.cx) / 2).toFixed(1)} ${(a.cy - lift * 2).toFixed(1)} ${b.cx.toFixed(1)} ${b.cy.toFixed(1)}`;

  const w = Math.ceil(box.x2 + pad);
  const h = Math.ceil(box.y2 + pad - 10);
  const top = Math.floor(a.cy - lift - 30);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${w} ${h - top}" width="${w}" height="${h - top}" role="img" aria-label="oito learning hub">${
    bg ? `<rect y="${top}" width="${w}" height="${h - top}" rx="24" fill="${BG}"/>` : ''
  }<path d="${d}" fill="${ink}"/><path d="${arc}" fill="none" stroke="${MINT}" stroke-width="4" stroke-linecap="round"/><circle cx="${a.cx.toFixed(1)}" cy="${a.cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${MINT}"/><circle cx="${b.cx.toFixed(1)}" cy="${b.cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${MINT}"/></svg>`;
}

const dir = process.argv[2];
for (const [suffix, font] of [['', FONTS.outfit], ['-varela', FONTS.varela]]) {
  fs.writeFileSync(path.join(dir, `logo-svg-4-arco${suffix}.svg`), build({ bg: true, ink: INK, font }));
  // Versiones de uso sin fondo: para fondo oscuro y para fondo claro.
  fs.writeFileSync(path.join(dir, `logo-svg-4-arco${suffix}-transparente.svg`), build({ bg: false, ink: INK, font }));
  fs.writeFileSync(path.join(dir, `logo-svg-4-arco${suffix}-claro.svg`), build({ bg: false, ink: BG, font }));
}
console.log('ok');