/* Language and currency, decided once at startup.
   Changing either saves the choice and reloads the page, so every formatter is rebuilt. */
import fr from './packs/fr.js';
import en from './packs/en.js';
import EN from './locales/en.js';

export const LANGS = [['fr', 'Français'], ['en', 'English']];
export const CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF', 'CAD'];
const PACKS = { fr, en };
const KEY = 'boussole.v1';

function stored() { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } }
const S0 = stored();
const nav = (typeof navigator !== 'undefined' && (navigator.language || '')).toLowerCase();
export const LANG = PACKS[S0.lang] ? S0.lang : nav.startsWith('fr') ? 'fr' : 'en';
export const P = PACKS[LANG];
export const CUR = CURRENCIES.includes(S0.cur) ? S0.cur : P.currency;
if (typeof document !== 'undefined') document.documentElement.lang = LANG;

/* t('French text', {vars}) : English when the app is in English, French otherwise. */
export function t(s, v) {
  let o = LANG === 'fr' ? s : (EN[s] != null ? EN[s] : s);
  if (v) Object.keys(v).forEach(k => { o = o.split('{' + k + '}').join(v[k]); });
  return o;
}
export const pc = n => n + (LANG === 'fr' ? ' %' : '%');

/* Account types of every language stay readable, so switching language never loses data. */
export const ACC_KEYS = new Set([...Object.keys(fr.accTypes), ...Object.keys(en.accTypes)]);
export const accType = k => P.accTypes[k] || fr.accTypes[k] || en.accTypes[k] || P.accTypes.autre;

export function savePrefs(patch) {
  const d = stored();
  try { localStorage.setItem(KEY, JSON.stringify({ ...d, cats: d.cats || [], ...patch })); } catch (e) { /* private mode */ }
  location.reload();
}
