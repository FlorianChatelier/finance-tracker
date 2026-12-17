import { LANG } from './i18n.js';
/* Icône de l'app aux couleurs choisies : favicon, icône d'écran d'accueil (iOS/macOS) et manifeste.
   iOS et macOS figent l'icône au moment de l'installation : pour une nouvelle couleur, on réinstalle. */
const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
const lum = h => { const [r, g, b] = hex(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
/* Boussole : fond en dégradé, anneau gradué, aiguille en relief (pointe = accent, queue = contraste). */
export const iconSvg = (hero, on, acc, round) => {
  const tip = Math.abs(lum(acc) - lum(hero)) < 0.18 ? on : acc;
  const top = mix(hero, '#ffffff', 0.12), bottom = mix(hero, '#000000', 0.22);
  const tipD = mix(tip, '#000000', 0.18), tail = on, tailD = mix(on, hero, 0.35);
  const ticks = [0, 90, 180, 270].map(a => `<rect x="31" y="9.5" width="2" height="5" rx="1" fill="${on}" opacity=".55" transform="rotate(${a} 32 32)"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient><filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.4" flood-color="#000" flood-opacity=".28"/></filter></defs>`
    + `<rect width="64" height="64" rx="${round ? 15 : 0}" fill="url(#g)"/>`
    + `<circle cx="32" cy="32" r="20" fill="none" stroke="${on}" stroke-width="1.6" opacity=".35"/>${ticks}`
    + `<g filter="url(#s)" transform="rotate(35 32 32)"><path d="M32 12 37 32H27Z" fill="${tip}"/><path d="M32 12 37 32H32Z" fill="${tipD}"/><path d="M27 32H37L32 52Z" fill="${tail}"/><path d="M32 32H37L32 52Z" fill="${tailD}"/></g>`
    + `<circle cx="32" cy="32" r="2.6" fill="${hero}" stroke="${on}" stroke-width="1.2"/></svg>`;
};
const svg = iconSvg;
const png = (s, size) => new Promise(res => {
  const img = new Image();
  img.onload = () => { const c = document.createElement('canvas'); c.width = c.height = size; c.getContext('2d').drawImage(img, 0, 0, size, size); res(c.toDataURL('image/png')); };
  img.onerror = () => res(null);
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
});
const link = (rel, extra = {}) => { let l = document.querySelector(`link[rel="${rel}"]`); if (!l) { l = document.createElement('link'); l.rel = rel; document.head.appendChild(l); } Object.assign(l, extra); return l; };
let last = '', blobUrl = null;
export async function applyIcon(bg) {
  const cs = getComputedStyle(document.documentElement);
  const v = k => cs.getPropertyValue(k).trim();
  const hero = v('--hero'), on = v('--on-hero'), acc = v('--acc');
  if (!hero || !on || !acc) return;
  const key = [hero, on, acc, bg].join('|'); if (key === last) return; last = key;
  const round = svg(hero, on, acc, true), square = svg(hero, on, acc, false);
  link('icon', { href: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(round), type: 'image/svg+xml' });
  const [p180, p192, p512] = await Promise.all([png(square, 180), png(round, 192), png(square, 512)]);
  if (key !== last || !p180) return;
  link('apple-touch-icon', { href: p180 });
  const base = new URL('./', location.href).href;
  const man = { name: 'Finance Tracker', short_name: 'Finance Tracker', lang: LANG, start_url: base + '#apercu', scope: base, display: 'standalone', background_color: bg, theme_color: bg,
    icons: [{ src: p192, sizes: '192x192', type: 'image/png' }, { src: p512, sizes: '512x512', type: 'image/png' }, { src: p512, sizes: '512x512', type: 'image/png', purpose: 'maskable' }] };
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  blobUrl = URL.createObjectURL(new Blob([JSON.stringify(man)], { type: 'application/manifest+json' }));
  link('manifest', { href: blobUrl });
}
