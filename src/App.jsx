import { useState, useEffect, useCallback } from 'react';
import { load, persist, withSnapshot, curMonth, LKEY, lineCount, addYear } from './store.js';
import { LICENCE } from './config.js';
import { Icon, Logo, Toast, Confirm } from './ui.jsx';
import { applyIcon } from './icon.js';
import { t } from './i18n.js';
import Wizard from './views/Wizard.jsx';
import Overview from './views/Overview.jsx';
import Budget from './views/Budget.jsx';
import Spending from './views/Spending.jsx';
import Wealth from './views/Wealth.jsx';
import Settings from './views/Settings.jsx';
import Help from './views/Help.jsx';

const TABS = [['apercu', t('Aperçu'), 'home'], ['budget', t('Budget'), 'budget'], ['depenses', t('Dépenses'), 'plus'], ['patrimoine', t('Patrimoine'), 'wealth'], ['reglages', t('Réglages'), 'set']];
const THEME_COLOR = { graphite: '#f2f1ec', nuit: '#0f1012', poudre: '#fbf4f1' };
const tabFromHash = () => { const h = location.hash.slice(1); return h === 'aide' || TABS.some(t => t[0] === h) ? h : 'apercu'; };
const initial = load();
const CUSTOM_VARS = ['--hero', '--on-hero', '--pri', '--on-pri', '--acc', '--c1', '--B', '--on-B'];
const onColor = h => { const n = parseInt(h.slice(1), 16), l = (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; return l > 0.6 ? '#121314' : '#ffffff'; };
function applyLook(theme, c) {
  const r = document.documentElement, st = r.style;
  CUSTOM_VARS.forEach(v => st.removeProperty(v));
  if (theme === 'custom' && c) {
    r.dataset.style = c.dark ? 'nuit' : 'graphite'; r.dataset.custom = '1';
    const oh = onColor(c.hero), oa = onColor(c.acc);
    [['--hero', c.hero], ['--on-hero', oh], ['--pri', c.hero], ['--on-pri', oh], ['--B', c.hero], ['--on-B', oh], ['--acc', c.acc], ['--c1', c.acc]].forEach(([k, v]) => st.setProperty(k, v));
    if (c.dark && oh === '#121314') { st.setProperty('--pri', c.hero); }
  } else { r.dataset.style = theme; delete r.dataset.custom; }
  const bg = theme === 'custom' ? (c.dark ? '#0f1012' : '#f2f1ec') : THEME_COLOR[theme];
  const meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = bg;
  applyIcon(bg);
}

export default function App() {
  const [S, setS] = useState(initial.S);
  const [mem, setMem] = useState(initial.mem);
  const [tab, setTab] = useState(tabFromHash);
  const [m, setM] = useState(() => curMonth(initial.S));
  const [toast, setToast] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [lic, setLic] = useState(() => { try { return JSON.parse(localStorage.getItem(LKEY) || 'null') || { ok: false }; } catch (e) { return { ok: false }; } });
  const [preview, setPreview] = useState(null); /* style essayé dans l'assistant */

  useEffect(() => { const f = () => { setTab(tabFromHash()); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const look = preview || { theme: S.theme, custom: S.custom };
  useEffect(() => applyLook(look.theme, look.custom), [look.theme, JSON.stringify(look.custom)]);

  const commit = useCallback(next => { const n = withSnapshot(next); setMem(!persist(n)); setS(n); }, []);
  const update = useCallback(fn => setS(prev => { const d = structuredClone(prev); fn(d); const n = withSnapshot(d); setMem(!persist(n)); return n; }), []);
  const say = (msg, undo) => setToast({ msg, undo, k: Math.random() });
  const withUndo = (msg, fn) => { const before = S; update(fn); say(msg, () => commit(before)); };
  const full = LICENCE.mode === 'free' || lic.ok;
  const canAddLine = full || lineCount(S) < LICENCE.demo.maxLines;

  const monthFor = y => { const d = new Date(); return d.getFullYear() === y ? d.getMonth() : 0; };
  const ctx = { monthFor, addYear: () => { update(d => { addYear(d); }); setM(0); }, S, update, commit, m, setM, say, withUndo, ask: setConfirm, full, canAddLine, lic, setLic, mem, go: t => { location.hash = t; } };

  if (!S.onboarded) return <>
    <Wizard ctx={ctx} setPreview={setPreview} done={(s, msg) => { setPreview(null); commit(s); setM(curMonth(s)); location.hash = 'apercu'; say(msg); }} />
    <Toast t={toast} onClose={() => setToast(null)} />
  </>;

  const View = { apercu: Overview, budget: Budget, depenses: Spending, patrimoine: Wealth, reglages: Settings, aide: Help }[tab];
  return <>
    <header className="top"><div className="topin">
      <a className="brand" href="#apercu"><Logo /><span>{S.name ? 'Hello ' + S.name : 'Finance Tracker'}</span></a>
      <nav className="tabs" aria-label={t('Navigation')}>
        {TABS.map(t => <a key={t[0]} href={'#' + t[0]} className={t[0] === 'depenses' ? 'fab' : ''} aria-current={tab === t[0] ? 'page' : undefined}>{Icon[t[2]]}<span>{t[1]}</span></a>)}
      </nav>
      <a className="helpbtn" href="#aide" aria-label={t('Aide')} aria-current={tab === 'aide' ? 'page' : undefined}>?</a>
    </div></header>
    <main><View ctx={ctx} /></main>
    <Toast t={toast} onClose={() => setToast(null)} />
    <Confirm c={confirm} onClose={() => setConfirm(null)} />
  </>;
}
