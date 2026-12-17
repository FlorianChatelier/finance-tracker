import P from '@pack';
import { LANG, CUR, t, pc, ACC_KEYS, accType } from './i18n.js';
import { DEFAULT_CUSTOM } from './config.js';

export const KEY = 'boussole.v1';
export const LKEY = 'boussole.licence';
export const CLS = { B: t('Besoins'), E: t('Envies'), S: t('Épargne') };
export const MONTHS = P.months, MS = P.monthsShort;

export const r2 = x => Math.round((x + Number.EPSILON) * 100) / 100;
/* Reads "1 234,50" as well as "1,234.50": with both marks, the last one is the decimal point. */
export const num = v => {
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  let s = String(v || '').replace(/\s|\u00a0|\u202f|'/g, '');
  const c = s.lastIndexOf(','), d = s.lastIndexOf('.');
  if (c > -1 && d > -1) s = c > d ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  else if (c > -1) s = LANG === 'en' && /^-?\d{1,3}(,\d{3})+$/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.');
  const n = parseFloat(s); return isFinite(n) ? n : 0;
};
export const uid = () => Math.random().toString(36).slice(2, 9);
export const sum = a => a.reduce((x, y) => x + y, 0);
export const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, '').trim().slice(0, n || 60);
export const f12 = v => Array(12).fill(v);
export const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
export const monthOf = d => +d.slice(5, 7) - 1, yearOf = d => +d.slice(0, 4);

/* $ rather than US$ for an English user paying in dollars. */
const ML = LANG === 'en' && CUR === 'USD' ? 'en-US' : LANG === 'en' && CUR === 'CAD' ? 'en-CA' : P.locale;
const NF = new Intl.NumberFormat(ML, { style: 'currency', currency: CUR, minimumFractionDigits: 2, maximumFractionDigits: 2 });
const NF0 = new Intl.NumberFormat(ML, { style: 'currency', currency: CUR, maximumFractionDigits: 0 });
const NFi = new Intl.NumberFormat(P.locale, { maximumFractionDigits: 2 });
export const money = v => NF.format(v || 0);
export const money0 = v => NF0.format(Math.round(v || 0));
export const pct = v => pc(Math.round((v || 0) * 100));
const NF1 = new Intl.NumberFormat(P.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const dec1 = v => NF1.format(v || 0);
export const dayMonth = d => new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)).toLocaleDateString(P.locale, { day: '2-digit', month: '2-digit' });
export const amt = v => v ? NFi.format(v) : '';

export const FIRST_YEAR = 2027;
const ZERO = Object.freeze(f12(0));
export const am = (l, y) => (l.y && l.y[y]) || ZERO;
export function blank() {
  const y = Math.max(FIRST_YEAR, new Date().getFullYear());
  return { v: 3, pack: P.code, lang: LANG, cur: CUR, name: '', year: y, years: [y], onboarded: false, theme: 'graphite', custom: { ...DEFAULT_CUSTOM }, housing: 'rent', targets: { B: 50, E: 30, S: 20 }, cats: [], tx: [], accs: [], assets: [], debts: [], snaps: {} };
}

export function validate(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.cats)) return null;
  const o = blank();
  o.name = clean(d.name, 40);
  const yr = v => { const n = Math.round(num(v)); return n >= 2000 && n <= 2100 ? n : null; };
  const legacyYear = yr(d.year) || o.year;
  o.years = [...new Set((Array.isArray(d.years) ? d.years : [legacyYear]).map(yr).filter(Boolean))].sort().slice(0, 60);
  if (!o.years.length) o.years = [legacyYear];
  o.year = o.years.includes(yr(d.year)) ? yr(d.year) : o.years[o.years.length - 1];
  const arr = a => Array.from({ length: 12 }, (_, i) => r2(num((a || [])[i])));
  o.onboarded = !!d.onboarded;
  o.lang = ['fr', 'en'].includes(d.lang) ? d.lang : LANG;
  o.cur = /^[A-Z]{3}$/.test(d.cur) ? d.cur : CUR;
  o.theme = ['graphite', 'nuit', 'poudre', 'custom'].includes(d.theme) ? d.theme : 'graphite';
  const hex = v => /^#[0-9a-f]{6}$/i.test(v) ? v : null;
  if (d.custom) o.custom = { hero: hex(d.custom.hero) || DEFAULT_CUSTOM.hero, acc: hex(d.custom.acc) || DEFAULT_CUSTOM.acc, dark: !!d.custom.dark };
  o.housing = P.housing[d.housing] ? d.housing : 'rent';
  if (d.targets) ['B', 'E', 'S'].forEach(k => o.targets[k] = Math.min(100, Math.max(0, Math.round(num(d.targets[k])))));
  const kinds = ['inc', 'exp', 'sav'];
  o.cats = d.cats.slice(0, 40).map(c => ({
    id: clean(c.id, 12) || uid(), name: clean(c.name) || t('Catégorie'), kind: kinds.includes(c.kind) ? c.kind : 'exp',
    lines: (Array.isArray(c.lines) ? c.lines : []).slice(0, 60).map(l => ({
      id: clean(l.id, 12) || uid(), name: clean(l.name) || t('Ligne'), cls: ['B', 'E', 'S'].includes(l.cls) ? l.cls : 'B',
      y: (() => { const out = {}; if (l.y && typeof l.y === 'object') o.years.forEach(k => { if (l.y[k]) out[k] = arr(l.y[k]); }); else if (Array.isArray(l.m)) out[legacyYear] = arr(l.m); return out; })(),
      acc: l.acc ? clean(l.acc, 12) : ''
    }))
  }));
  o.tx = (Array.isArray(d.tx) ? d.tx : []).slice(0, 20000).filter(t => t && /^\d{4}-\d{2}-\d{2}$/.test(t.d)).map(t => ({ id: clean(t.id, 12) || uid(), d: t.d, line: clean(t.line, 12), a: r2(num(t.a)), n: clean(t.n, 80) }));
  o.accs = (Array.isArray(d.accs) ? d.accs : []).slice(0, 60).map(a => ({ id: clean(a.id, 12) || uid(), type: ACC_KEYS.has(a.type) ? a.type : 'autre', name: clean(a.name) || t('Compte'), bal: r2(num(a.bal)) }));
  o.assets = (Array.isArray(d.assets) ? d.assets : []).slice(0, 60).map(a => ({ id: clean(a.id, 12) || uid(), kind: P.assetKinds[a.kind] ? a.kind : 'other', name: clean(a.name) || t('Bien'), val: r2(num(a.val)) }));
  o.debts = (Array.isArray(d.debts) ? d.debts : []).slice(0, 30).map(a => ({ id: clean(a.id, 12) || uid(), name: clean(a.name) || t('Crédit'), crd: r2(num(a.crd)), pay: r2(num(a.pay)), rate: r2(num(a.rate)) }));
  if (d.snaps && typeof d.snaps === 'object') Object.keys(d.snaps).slice(-240).forEach(k => { if (/^\d{4}-\d{2}$/.test(k)) o.snaps[k] = r2(num(d.snaps[k])); });
  return o;
}

export function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) return { S: validate(JSON.parse(raw)) || blank(), mem: false }; return { S: blank(), mem: false }; }
  catch (e) { return { S: blank(), mem: true }; }
}
export function persist(S) {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { return false; }
}

/* ---------- calculs ---------- */
export const allLines = (S, kind) => S.cats.filter(c => !kind || c.kind === kind).flatMap(c => c.lines.map(l => ({ ...l, cat: c })));
export const findLine = (S, id) => { for (const c of S.cats) for (const l of c.lines) if (l.id === id) return { c, l }; return null; };
export const lineCount = S => sum(S.cats.map(c => c.lines.length));

export function month(S, m) {
  const o = { inc: 0, exp: 0, sav: 0, cat: {}, cls: { B: 0, E: 0, S: 0 } };
  S.cats.forEach(c => {
    const t = sum(c.lines.map(l => am(l, S.year)[m] || 0));
    o.cat[c.id] = t;
    if (c.kind === 'inc') o.inc += t;
    else {
      if (c.kind === 'sav') o.sav += t; else o.exp += t;
      c.lines.forEach(l => { o.cls[c.kind === 'sav' ? 'S' : l.cls] += am(l, S.year)[m] || 0; });
    }
  });
  o.rest = o.inc - o.exp - o.sav;
  o.rate = o.inc ? o.sav / o.inc : 0;
  return o;
}
export function year(S) {
  const M = Array.from({ length: 12 }, (_, i) => month(S, i));
  const Y = { inc: 0, exp: 0, sav: 0, rest: 0, cat: {}, cls: { B: 0, E: 0, S: 0 } };
  M.forEach(o => { ['inc', 'exp', 'sav', 'rest'].forEach(k => Y[k] += o[k]); Object.keys(o.cat).forEach(k => Y.cat[k] = (Y.cat[k] || 0) + o.cat[k]); ['B', 'E', 'S'].forEach(k => Y.cls[k] += o.cls[k]); });
  Y.rate = Y.inc ? Y.sav / Y.inc : 0;
  return { M, Y };
}
export const actual = (S, lineId, m) => sum(S.tx.filter(t => t.line === lineId && monthOf(t.d) === m && yearOf(t.d) === S.year).map(t => t.a));
export const accPlanned = (S, accId, fromM) => sum(allLines(S, 'sav').filter(l => l.acc === accId).map(l => sum(am(l, S.year).slice(fromM))));
export function wealth(S) {
  const g = {}; Object.keys(P.groups).forEach(k => g[k] = 0);
  S.accs.forEach(a => { g[accType(a.type).g] += a.bal; });
  S.assets.forEach(a => { g[a.kind === 'immo' ? 'immo' : 'other'] += a.val; });
  const assets = sum(Object.values(g)), debt = sum(S.debts.map(d => d.crd));
  return { g, assets, debt, net: assets - debt };
}
export function withSnapshot(S) {
  if (!S.onboarded) return S;
  const d = new Date(), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'), v = r2(wealth(S).net);
  return S.snaps[k] === v ? S : { ...S, snaps: { ...S.snaps, [k]: v } };
}
export function loanEnd(d) {
  const r = d.rate / 100 / 12;
  if (!d.pay || !d.crd) return null;
  let n;
  if (!r) n = Math.ceil(d.crd / d.pay);
  else { const x = 1 - r * d.crd / d.pay; if (x <= 0) return null; n = Math.ceil(-Math.log(x) / Math.log(1 + r)); }
  const t = new Date(); t.setMonth(t.getMonth() + n);
  return { n, label: MS[t.getMonth()] + ' ' + t.getFullYear() };
}
export const curMonth = S => { const d = new Date(); return d.getFullYear() === S.year ? d.getMonth() : (d.getFullYear() < S.year ? 0 : 11); };
/* Nouvelle année : reprend les montants de la précédente, modifiables ensuite. */
export function addYear(d) {
  const last = Math.max(...d.years), ny = last + 1;
  d.cats.forEach(c => c.lines.forEach(l => { l.y[ny] = [...am(l, last)]; }));
  d.years.push(ny); d.year = ny; return ny;
}

/* ---------- construction ---------- */
export function wizardInit(S) {
  return {
    step: 0, name: S.name, theme: S.theme, custom: { ...S.custom }, housing: 'rent', sal: '', other: '',
    exp: buildExpRows('rent'),
    accs: P.wizardAccs.map((k, i) => ({ type: k, on: i < 2, bal: '', mon: '' }))
  };
}
export function buildExpRows(housing, prev) {
  const keep = {}; (prev || []).forEach(e => { keep[e.cat + '|' + e.n] = e; });
  const rows = [];
  const add = (cat, n, cls) => { const k = keep[cat + '|' + n]; rows.push(k ? { ...k } : { id: uid(), cat, n, cls, on: true, a: '' }); };
  P.housing[housing].lines.forEach(l => add(P.housingCat, l[0], l[1]));
  P.expenseCats.forEach(c => c.lines.forEach(l => add(c.name, l[0], l[1])));
  (prev || []).filter(e => e.custom).forEach(e => rows.push({ ...e }));
  return rows;
}
export function wizardBuild(W) {
  const s = blank(), f = v => ({ [s.year]: f12(r2(num(v))) });
  Object.assign(s, { name: clean(W.name, 40), theme: W.theme, custom: { ...W.custom }, housing: W.housing, onboarded: true });
  s.cats.push({ id: uid(), name: P.incomeCat, kind: 'inc', lines: P.incomeLines.map(l => ({ id: uid(), name: l[0], cls: 'B', y: f(W[l[1]]), acc: '' })) });
  const cats = [P.housingCat, ...P.expenseCats.map(c => c.name)];
  W.exp.forEach(e => { if (e.custom && !cats.includes(e.cat)) cats.push(e.cat); });
  cats.forEach(name => {
    const lines = W.exp.filter(e => e.on && e.cat === name).map(e => ({ id: uid(), name: clean(e.n) || t('Ligne'), cls: e.cls, y: f(e.a), acc: '' }));
    if (lines.length) s.cats.push({ id: uid(), name, kind: 'exp', lines });
  });
  const sav = { id: uid(), name: P.savingsCat, kind: 'sav', lines: [] };
  W.accs.filter(a => a.on).forEach(a => {
    const acc = { id: uid(), type: a.type, name: accType(a.type).name, bal: r2(num(a.bal)) };
    s.accs.push(acc);
    if (a.type !== 'cc') sav.lines.push({ id: uid(), name: acc.name, cls: 'S', y: f(a.mon), acc: acc.id });
  });
  s.cats.push(sav);
  return s;
}
export function exampleState(theme, custom) {
  const X = P.example();
  const W = { step: 0, name: X.name, theme: theme || 'graphite', custom: custom || { ...DEFAULT_CUSTOM }, housing: X.housing, sal: X.income.sal, other: X.income.other, exp: buildExpRows(X.housing), accs: [] };
  W.exp.forEach(e => { e.a = X.lines[e.n] || ''; });
  W.accs = X.accs.map(([type, bal, mon]) => ({ type, on: true, bal, mon }));
  const s = wizardBuild(W);
  s.debts = X.debts.map(d => ({ id: uid(), ...d }));
  s.assets = X.assets.map(a => ({ id: uid(), ...a }));
  const d = new Date();
  for (let i = 5; i >= 1; i--) { const t = new Date(d.getFullYear(), d.getMonth() - i, 1); s.snaps[t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0')] = 19500 + (5 - i) * 520 + (i % 2) * 180; }
  const cm = d.getFullYear() === s.year ? d.getMonth() : 0, ym = s.year + '-' + String(cm + 1).padStart(2, '0');
  X.tx.forEach(([day, a, n, ln]) => { const l = allLines(s).find(x => x.name === ln); if (l) s.tx.push({ id: uid(), d: ym + '-' + String(day).padStart(2, '0'), line: l.id, a, n }); });
  return s;
}
