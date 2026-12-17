/* Icône de l'app aux couleurs choisies : favicon, icône d'écran d'accueil (iOS/macOS) et manifeste.
   iOS et macOS figent l'icône au moment de l'installation : pour une nouvelle couleur, on réinstalle. */
const svg = (hero, on, acc, round) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${round ? 15 : 0}" fill="${hero}"/><circle cx="32" cy="32" r="19" fill="none" stroke="${on}" stroke-width="3" opacity=".4"/><path d="M32 12 38 32 32 52 26 32Z" fill="${on}"/><path d="M32 12 38 32H26Z" fill="${acc}"/></svg>`;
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
  const man = { name: 'Finance Tracker', short_name: 'Finance Tracker', lang: 'fr', start_url: base + '#apercu', scope: base, display: 'standalone', background_color: bg, theme_color: bg,
    icons: [{ src: p192, sizes: '192x192', type: 'image/png' }, { src: p512, sizes: '512x512', type: 'image/png' }, { src: p512, sizes: '512x512', type: 'image/png', purpose: 'maskable' }] };
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  blobUrl = URL.createObjectURL(new Blob([JSON.stringify(man)], { type: 'application/manifest+json' }));
  link('manifest', { href: blobUrl });
}
