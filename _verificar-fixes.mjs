/* Verifica los tres arreglos contra una URL dada (por defecto :3001).
 * Usa Playwright porque necesita dos cosas que la extensión de Chrome no da:
 * foco real de ventana (para :focus) y emulación de prefers-reduced-motion.
 *   node _verificar-fixes.mjs http://localhost:3000
 */
import { chromium } from 'playwright';
import { createHash } from 'node:crypto';

const URL = process.argv[2] || 'http://localhost:3001';
const hash = (buf) => createHash('sha1').update(buf).digest('hex').slice(0, 12);
const resultados = [];
const check = (nombre, cond, detalle) => {
  resultados.push({ nombre, pasa: !!cond });
  console.log(`  [${cond ? 'PASA' : 'FALLA'}] ${nombre}${detalle ? ` — ${detalle}` : ''}`);
};

console.log(`objetivo: ${URL}`);
const browser = await chromium.launch();

console.log('\n=== prefers-reduced-motion: no-preference ===');
{
  const ctx = await browser.newContext({ reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  /* 'load' y no 'networkidle': en dev el websocket de HMR mantiene la conexión abierta y
   * networkidle no llega nunca. Se espera al canvas, que es lo último en aparecer. */
  await page.goto(URL, { waitUntil: 'load', timeout: 90000 });
  await page.waitForSelector('canvas', { timeout: 30000 }).catch(() => {});

  const glass = await page.evaluate(() => {
    const els = [...document.querySelectorAll('.glass, .glass-light')];
    return {
      total: els.length,
      activos: els.filter((el) => getComputedStyle(el).backdropFilter !== 'none').length,
      valor: els[0] ? getComputedStyle(els[0]).backdropFilter : null,
    };
  });
  check('backdrop-filter activo en todo .glass/.glass-light', glass.total > 0 && glass.activos === glass.total,
    `${glass.activos}/${glass.total} · ${glass.valor}`);

  await page.waitForTimeout(800);
  await page.keyboard.press('Tab');
  /* Espera a la condición, no a un reloj: el shader satura los frames y con una espera
   * fija getComputedStyle devuelve el transform anterior al repintado (test flaky). */
  await page
    .waitForFunction(() => document.querySelector('.skip-link').getBoundingClientRect().top >= 0, null, { timeout: 5000 })
    .catch(() => {});
  const skip = await page.evaluate(() => {
    const a = document.querySelector('.skip-link');
    const r = a.getBoundingClientRect();
    return { enfocado: document.activeElement === a, top: Math.round(r.top), visible: r.top >= 0 };
  });
  check('skip link es el primer Tab y se revela', skip.enfocado && skip.visible, `top=${skip.top}px`);

  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  const salto = await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName);
  check('activar el skip link mueve el foco a #contenido', salto === 'contenido', `foco en: ${salto}`);

  const a1 = await page.screenshot();
  await page.waitForTimeout(1200);
  const a2 = await page.screenshot();
  check('CONTROL: con movimiento normal la página cambia entre frames', hash(a1) !== hash(a2), `${hash(a1)} vs ${hash(a2)}`);

  await ctx.close();
}

console.log('\n=== prefers-reduced-motion: reduce ===');
{
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  /* 'load' y no 'networkidle': en dev el websocket de HMR mantiene la conexión abierta y
   * networkidle no llega nunca. Se espera al canvas, que es lo último en aparecer. */
  await page.goto(URL, { waitUntil: 'load', timeout: 90000 });
  await page.waitForSelector('canvas', { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1500);

  const texto = await page.evaluate(() => document.querySelector('.text-type__content')?.textContent ?? null);
  check('TextType muestra la primera frase completa', texto === 'tu prospección', `"${texto}"`);

  const heroOpacidad = await page.evaluate(() =>
    getComputedStyle(document.querySelector('h1 [data-letter]')).opacity);
  check('el hero arranca ya visible', Number(heroOpacidad) === 1, `opacity=${heroOpacidad}`);

  const hilos = await page.evaluate(() => {
    const c = document.querySelector('canvas');
    if (!c) return { hay: false };
    return { hay: true, ancho: c.width, alto: c.height, op: getComputedStyle(c.parentElement).opacity };
  });
  check('el canvas de hilos sigue presente y visible', hilos.hay && Number(hilos.op) === 1,
    `${hilos.ancho}x${hilos.alto}, opacity=${hilos.op}`);

  const b1 = await page.screenshot();
  await page.waitForTimeout(1500);
  const b2 = await page.screenshot();
  check('nada se mueve: dos capturas separadas 1.5s son idénticas', hash(b1) === hash(b2), `${hash(b1)} vs ${hash(b2)}`);

  await ctx.close();
}

await browser.close();

const fallos = resultados.filter((r) => !r.pasa);
console.log(`\n${resultados.length - fallos.length}/${resultados.length} comprobaciones pasan`);
if (fallos.length) {
  console.log('FALLAN: ' + fallos.map((f) => f.nombre).join(' | '));
  process.exit(1);
}
