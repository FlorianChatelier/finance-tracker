import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { MONTHS, amt, num, r2, money0, pct } from './store.js';
import { t, pc } from './i18n.js';
const tr = s => t(s);
const NOW = new Date();

export const PAL = ['var(--c1)', 'var(--c3)', 'var(--c4)', 'var(--c7)', 'var(--c6)', 'var(--c5)', 'var(--c2)'];

const svg = (d, extra) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...extra}>{d}</svg>;
export const Icon = {
  home: svg(<><path d="M4 11 12 4l8 7" /><path d="M6 10v10h12V10" /></>),
  budget: svg(<><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M4 10h16M10 10v10" /></>),
  plus: svg(<path d="M12 5v14M5 12h14" />, { strokeWidth: 2.4 }),
  wealth: svg(<><path d="M4 19h16" /><path d="M7 16v-5M12 16V7M17 16v-8" /></>),
  set: svg(<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>),
  x: svg(<path d="M6 6l12 12M18 6 6 18" />),
  l: svg(<path d="m15 6-6 6 6 6" />),
  r: svg(<path d="m9 6 6 6-6 6" />),
  check: svg(<path d="m5 12 5 5L20 7" />)
};

export function Logo() {
  return <svg viewBox="0 0 64 64" aria-hidden="true" className="logo"><rect width="64" height="64" rx="18" fill="var(--hero)" /><circle cx="32" cy="32" r="20" fill="none" stroke="var(--on-hero)" strokeWidth="2" opacity=".35" />
    <g transform="rotate(35 32 32)"><path d="M32 12 37 32H27Z" fill="var(--acc)" /><path d="M32 12 37 32H32Z" fill="#000" opacity=".18" /><path d="M27 32H37L32 52Z" fill="var(--on-hero)" /><path d="M32 32H37L32 52Z" fill="var(--hero)" opacity=".35" /></g>
    <circle cx="32" cy="32" r="2.8" fill="var(--hero)" stroke="var(--on-hero)" strokeWidth="1.3" /></svg>;
}

/* Champ montant : on tape librement, la valeur part à la validation. */
export function Amount({ value, onCommit, label, className = 'cell', placeholder = '0', disabled }) {
  const [v, setV] = useState(amt(value));
  const focused = useRef(false);
  useEffect(() => { if (!focused.current) setV(amt(value)); }, [value]);
  const commit = () => { focused.current = false; const n = r2(num(v)); if (n !== (value || 0)) onCommit(n); else setV(amt(value)); };
  return <input className={className} inputMode="decimal" value={v} placeholder={placeholder} aria-label={label} disabled={disabled}
    onFocus={e => { focused.current = true; e.target.select(); }} onChange={e => setV(e.target.value)} onBlur={commit}
    onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }} />;
}
export function Name({ value, onCommit, label, className = 'name', fallback = t('Ligne'), autoFocus }) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  return <input className={className} value={v} aria-label={label} maxLength={60} autoFocus={autoFocus}
    onFocus={e => autoFocus && e.target.select()} onChange={e => setV(e.target.value)}
    onBlur={() => { const t = v.trim() || fallback; setV(t); if (t !== value) onCommit(t); }}
    onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }} />;
}

export function MonthPicker({ m, setM, year }) {
  return <div className="mpick">
    <button className="ib" onClick={() => setM((m + 11) % 12)} aria-label={t('Mois précédent')}>{Icon.l}</button>
    <select value={m} onChange={e => setM(+e.target.value)} aria-label={t('Mois')}>{(NOW.getFullYear() === year ? [...Array(12).keys()].map(i => (i + NOW.getMonth()) % 12) : [...Array(12).keys()]).map(i => <option key={i} value={i}>{MONTHS[i]}{i === NOW.getMonth() && NOW.getFullYear() === year ? t(' (ce mois-ci)') : ''}</option>)}</select>
    <button className="ib" onClick={() => setM((m + 1) % 12)} aria-label={t('Mois suivant')}>{Icon.r}</button>
  </div>;
}

export const Kpi = ({ label, value, sub, tone, children }) => <div className={'kpi ' + (tone || '')}><div className="lab">{label}</div><div className="val">{value}</div>{sub && <div className="sub">{sub}</div>}{children}</div>;

/* Anneau : parts d'un total */
export function Donut({ parts, total, center, sub }) {
  const R = 52, C = 2 * Math.PI * R, T = total || parts.reduce((a, p) => a + p.v, 0) || 1;
  let off = 0;
  return <div className="donut">
    <svg viewBox="0 0 140 140" role="img" aria-label={t('Répartition')}>
      <circle cx="70" cy="70" r={R} fill="none" stroke="var(--track)" strokeWidth="18" />
      {parts.map((p, i) => { const len = Math.max(0, p.v / T * C - (parts.length > 1 ? 3 : 0)); const el = <circle key={i} cx="70" cy="70" r={R} fill="none" stroke={p.col} strokeWidth="18" strokeDasharray={len + ' ' + (C - len)} strokeDashoffset={-off} transform="rotate(-90 70 70)" strokeLinecap="butt" />; off += p.v / T * C; return el; })}
    </svg>
    <div className="dc"><b>{center}</b><span>{sub}</span></div>
  </div>;
}

/* Jauge circulaire 50/30/20 */
export function Ring({ k, label, value, p, target, ok }) {
  const R = 30, C = 2 * Math.PI * R, len = Math.min(1, p) * C, tAng = target / 100 * 360 - 90;
  const tx = 40 + R * Math.cos(tAng * Math.PI / 180), ty = 40 + R * Math.sin(tAng * Math.PI / 180);
  return <div className="ring">
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r={R} fill="none" stroke="var(--track)" strokeWidth="9" />
      <circle cx="40" cy="40" r={R} fill="none" stroke={'var(--' + k + ')'} strokeWidth="9" strokeDasharray={len + ' ' + C} transform="rotate(-90 40 40)" strokeLinecap="round" />
      <circle cx={tx} cy={ty} r="3.5" fill="var(--ink)" />
    </svg>
    <div><div className="rl">{label}</div><div className="rv">{pct(p)} <span className={ok ? 'ok' : 'ko'}>{ok ? 'OK' : t('objectif') + ' ' + pc(target)}</span></div><div className="rs">{money0(value)}</div></div>
  </div>;
}

export function Bar({ p, color, over }) {
  return <div className="track"><i style={{ width: Math.min(100, Math.max(0, p * 100)) + '%', background: over ? 'var(--neg)' : color || 'var(--hero)' }} /></div>;
}

export function Toast({ t, onClose }) {
  useEffect(() => { if (!t) return; const id = setTimeout(onClose, 5000); return () => clearTimeout(id); }, [t]);
  if (!t) return null;
  return <div className="toast" role="status"><span>{t.msg}</span>{t.undo && <button onClick={() => { t.undo(); onClose(); }}>{tr('Annuler')}</button>}</div>;
}

export function Confirm({ c, onClose }) {
  const ref = useRef(null);
  useEffect(() => { ref.current && ref.current.focus(); }, [c]);
  if (!c) return null;
  return <div className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dlt" onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="dbox"><h2 id="dlt">{c.title}</h2><p className="mut">{c.text}</p>
      <div className="row end"><button className="btn" ref={ref} onClick={onClose}>{t('Annuler')}</button><button className="btn pri" onClick={() => { onClose(); c.ok(); }}>{c.okLabel}</button></div></div>
  </div>;
}

export function ThemePicker({ themes, value, onChange }) {
  return <div className="themes" role="radiogroup" aria-label={t('Style')}>
    {themes.map(t => <button key={t.id} role="radio" aria-checked={value === t.id} className="theme" onClick={() => onChange(t.id)}>
      <span className="tsw">{t.sw ? t.sw.map((c, i) => <i key={i} style={{ background: c }} />) : <i className="rainbow" />}</span>
      <b>{tr(t.name)}</b><span>{tr(t.desc)}</span>
    </button>)}
  </div>;
}

/* Bulle d'aide : un « i » discret, s'ouvre au toucher ou au clic. */
export function Tip({ children, label = t('Aide') }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null), pop = useRef(null);
  useLayoutEffect(() => {
    const el = pop.current; if (!el) return;
    el.style.transform = 'translateX(-50%)';
    const r = el.getBoundingClientRect(), m = 12;
    const dx = r.left < m ? m - r.left : r.right > innerWidth - m ? innerWidth - m - r.right : 0;
    if (dx) el.style.transform = 'translateX(calc(-50% + ' + dx + 'px))';
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const close = e => { if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', close);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close); };
  }, [open]);
  return <span className="tip" ref={ref}>
    <button type="button" className="tipb" aria-label={label} aria-expanded={open} onClick={e => { e.preventDefault(); e.stopPropagation(); setOpen(o => !o); }}>i</button>
    {open && <span className="tipp" role="tooltip" ref={pop}>{children}</span>}
  </span>;
}

import { SWATCHES } from './config.js';
function Grid({ label, value, onPick }) {
  return <div className="fl">{label}<div className="swg" role="radiogroup" aria-label={label}>
    {SWATCHES.map(c => <button key={c} type="button" role="radio" aria-checked={value === c} aria-label={c} className="swc" style={{ background: c }} onClick={() => onPick(c)} />)}
  </div></div>;
}
/* Personnaliser : couleur principale, accent, fond clair ou sombre */
export function CustomColors({ value, onChange }) {
  return <div className="custom">
    <Grid label={t('Couleur principale')} value={value.hero} onPick={c => onChange({ ...value, hero: c })} />
    <Grid label={t('Couleur d’accent')} value={value.acc} onPick={c => onChange({ ...value, acc: c })} />
    <div className="fl">{t('Fond')}<div className="seg" role="radiogroup" aria-label={t('Fond')}>
      <button type="button" role="radio" aria-checked={!value.dark} onClick={() => onChange({ ...value, dark: false })}>{t('Clair')}</button>
      <button type="button" role="radio" aria-checked={!!value.dark} onClick={() => onChange({ ...value, dark: true })}>{t('Sombre')}</button></div></div>
  </div>;
}

/* Années : on passe de l'une à l'autre, ou on en ajoute une. */
export function YearPicker({ ctx }) {
  const { S, update, say, setM } = ctx, next = Math.max(...S.years) + 1;
  return <select className="ypick" value={S.year} aria-label={t('Année')} onChange={e => {
    if (e.target.value === 'add') { ctx.addYear(); say(t('Année {a} ajoutée, avec les montants de {b}.', { a: next, b: next - 1 })); }
    else { const y = +e.target.value; update(d => { d.year = y; }); setM(ctx.monthFor(y)); }
  }}>{S.years.map(y => <option key={y} value={y}>{y}</option>)}<option value="add">{t('+ Ajouter')} {next}</option></select>;
}
