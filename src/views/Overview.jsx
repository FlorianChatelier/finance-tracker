import { year, money0, pct, MONTHS, MS, actual, findLine, monthOf, yearOf, sum, CLS } from '../store.js';
import { t, pc, LANG } from '../i18n.js';
import { Donut, Ring, MonthPicker, PAL, Bar, Tip, YearPicker } from '../ui.jsx';

export default function Overview({ ctx }) {
  const { S, m, setM } = ctx, { M, Y } = year(S), o = M[m], T = S.targets, inc = o.inc || 1;
  const cats = S.cats.filter(c => c.kind !== 'inc');
  let ci = 0;
  const parts = cats.map(c => ({ n: c.name, v: o.cat[c.id] || 0, col: c.kind === 'sav' ? 'var(--S)' : PAL[ci++ % PAL.length] })).filter(p => p.v > 0);
  if (o.rest > 0) parts.push({ n: t('Reste'), v: o.rest, col: 'var(--track2)' });
  const ok = { B: o.cls.B / inc <= T.B / 100 + .005, E: o.cls.E / inc <= T.E / 100 + .005, S: o.cls.S / inc >= T.S / 100 - .005 };
  const fix = !ok.S && o.rest > 0 ? Math.min(o.rest, T.S / 100 * inc - o.cls.S) : 0;
  const verdict = [!ok.B && t('les besoins dépassent {a}', { a: pc(T.B) }), !ok.E && t('les envies dépassent {a}', { a: pc(T.E) }), !ok.S && t('l’épargne est sous {a}', { a: pc(T.S) })].filter(Boolean).join(', ').replace(/^./, c => c.toUpperCase()) + '.' + (fix ? ' ' + t('Mettre {a} du reste en épargne corrigerait l’écart.', { a: money0(fix) }) : '');
  const mx = Math.max(1, ...M.map(x => Math.max(x.inc, x.exp + x.sav)));
  const real = S.tx.filter(t => yearOf(t.d) === S.year && monthOf(t.d) === m);
  const spent = sum(real.filter(t => { const f = findLine(S, t.line); return f && f.c.kind === 'exp'; }).map(t => t.a));

  return <>
    <div className="head"><div><p className="eyebrow">{t('Aperçu')}</p><h1>{MONTHS[m]}</h1></div><div className="row"><YearPicker ctx={ctx} /><MonthPicker m={m} setM={setM} year={S.year} /></div></div>
    <section className="herocard">
      <div className="hc-main"><span>{o.rest < 0 ? t('Dépassement prévu') : t('Reste à vivre')}<Tip>{t('Revenus moins dépenses et épargne prévues ce mois-ci. À garder pour les imprévus ou à épargner.')}</Tip></span><b className={o.rest < 0 ? 'neg' : ''}>{money0(o.rest)}</b>
        <div className="hc-chips"><span>{t('Revenus')} <b>{money0(o.inc)}</b></span><span>{t('Dépenses')} <b>{money0(o.exp)}</b></span><span>{t('Épargne')} <b>{money0(o.sav)}</b></span></div></div>
      <div className="hc-side"><span>{t('Taux d’épargne')}<Tip>{t('Part de tes revenus mise de côté chaque mois. Objectif modifiable dans Réglages.')}</Tip></span><b>{pct(o.rate)}</b><Bar p={T.S ? o.rate / (T.S / 100) : 0} color="var(--acc)" /><small>{t('objectif')} {pc(T.S)}</small></div>
    </section>
    <div className="grid g2">
      <section className="card"><h2>{t('Où va ton salaire')}</h2>
        {parts.length ? <div className="split"><Donut parts={parts} total={Math.max(o.inc, sum(parts.map(p => p.v)))} center={money0(o.inc)} sub={t('de revenus')} />
          <div className="legend">{[...parts].sort((a, b) => b.v - a.v).map(p => <div className="lg" key={p.n}><b style={{ background: p.col }} /><span>{p.n}</span><span>{money0(p.v)}</span><em>{pct(p.v / inc)}</em></div>)}</div></div>
          : <p className="empty">{t('Aucun montant pour ce mois.')}</p>}
      </section>
      <section className="card"><h2>{T.B}/{T.E}/{T.S}<Tip>{t('Besoins, envies, épargne en part de tes revenus. Le point noir marque ton objectif. Chaque ligne est classée par sa pastille B, E ou S dans Budget.')}</Tip></h2>
        <div className="rings">{['B', 'E', 'S'].map(k => <Ring key={k} k={k} label={CLS[k]} value={o.cls[k]} p={o.cls[k] / inc} target={T[k]} ok={ok[k]} />)}</div>
        {o.inc > 0 && !(ok.B && ok.E && ok.S) && <p className="verdict">{verdict}</p>}
      </section>
    </div>
    <section className="card">
      <div className="row between"><h2>{S.year}</h2><div className="row small"><span className="dot" style={{ background: 'var(--hero)' }} />{t('Revenus')}<span className="dot" style={{ background: 'var(--c1)' }} />{t('Sorties')}</div></div>
      <div className="cols">{M.map((x, i) => <button key={i} className={'colw' + (i === m ? ' cur' : '')} onClick={() => setM(i)} aria-label={MONTHS[i] + ' : ' + t('reste') + ' ' + money0(x.rest)}>
        <span className="pair"><i style={{ height: x.inc / mx * 100 + '%', background: 'var(--hero)' }} /><i style={{ height: (x.exp + x.sav) / mx * 100 + '%', background: x.rest < 0 ? 'var(--neg)' : 'var(--c1)' }} /></span>
        <span className="cl">{MS[i].slice(0, 3)}</span></button>)}</div>
      <div className="row small mut gap"><span>{t('Épargne')} <b className="ink">{money0(Y.sav)}</b></span><span>{t('Reste')} <b className={Y.rest < 0 ? 'neg' : 'ink'}>{money0(Y.rest)}</b></span></div>
    </section>
    {real.length > 0 && <section className="card"><div className="row between"><h2>{t('Dépensé en {a}', { a: LANG === 'fr' ? MONTHS[m].toLowerCase() : MONTHS[m] })}</h2><a className="link" href="#depenses">{t('Détail')}</a></div>
      <p className="mut">{money0(spent)} / {money0(o.exp)}</p><Bar p={o.exp ? spent / o.exp : 0} over={spent > o.exp} /></section>}
  </>;
}
