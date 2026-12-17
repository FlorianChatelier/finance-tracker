/* Monétisation.
   mode 'free'    : tout est débloqué (aperçu).
   mode 'licence' : version démo limitée, déblocage par clé (Gumroad ou Lemon Squeezy),
                    vérifiée une fois en ligne puis gardée sur l'appareil. */
export const LICENCE = {
  mode: import.meta.env.VITE_LICENCE_MODE || 'free',
  provider: 'gumroad',
  productId: 'Pw0XVy_fPjfq6PVKbED30A==',
  buyUrl: 'https://fchatelier2.gumroad.com/l/finance-tracker',
  supportUrl: '',
  demo: { maxLines: 25, wealth: false, spending: false, backup: false }
};

/* Styles proposés : même app, même prix. */
export const THEMES = [
  { id: 'graphite', name: 'Graphite', desc: 'Clair et net', sw: ['#f2f1ec', '#17181a', '#c6f36b'] },
  { id: 'nuit', name: 'Nuit', desc: 'Sombre, accent citron', sw: ['#0f1012', '#1d1f22', '#c6f36b'] },
  { id: 'poudre', name: 'Poudre', desc: 'Doux et pastel', sw: ['#fbf4f1', '#c9b6f2', '#f5c6b3'] },
  { id: 'custom', name: 'Personnaliser', desc: 'Tes couleurs' }
];

/* Retours utilisateurs : une adresse mail dédiée et/ou un formulaire en ligne (Tally, Google Forms…). */
export const FEEDBACK = { email: '', formUrl: '' };

/* Grille de couleurs pour « Personnaliser ». */
export const SWATCHES = ['#17181a', '#3d4048', '#1f3a5f', '#2563eb', '#0ea5e9', '#0f766e', '#16a34a', '#84cc16', '#c6f36b', '#facc15', '#f59e0b', '#f97316', '#ef4444', '#e11d48', '#ec4899', '#f4a9bd', '#a855f7', '#cdb8f4', '#8b5e3c', '#e8d5b5'];
export const DEFAULT_CUSTOM = { hero: '#2563eb', acc: '#facc15', dark: false };
