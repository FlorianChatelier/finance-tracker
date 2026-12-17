import { useState } from 'react';
import P from '@pack';
import { wizardInit, buildExpRows, wizardBuild, exampleState, num, sum, money0, pct, CLS, uid } from '../store.js';
import { THEMES } from '../config.js';
import { t, LANG, LANGS, savePrefs } from '../i18n.js';
import { CustomColors } from '../ui.jsx';
import { Kpi, Ring, Logo, ThemePicker, Tip } from '../ui.jsx';

const STEPS = 6;

export default function Wizard({ ctx, done, setPreview }) {
  const [W, setW] = useState(() => wizardInit(ctx.S));
  const [nl, setNl] = useState({ n: '', a: '', cat: P.expenseCats[0].name });
  const set = patch => setW(w => ({ ...w, ...patch }));
  const setRow = (i, patch) => setW(w => ({ ...w, exp: w.exp.map((e, j) => j === i ? { ...e, ...patch } : e) }));
  const setAcc = (i, patch) => setW(w => ({ ...w, accs: w.accs.map((e, j) => j === i ? { ...e, ...patch } : e) }));
  const go = d => { setW(w => ({ ...w, step: w.step + d })); scrollTo(0, 0); };

  const rows = (filter) => W.exp.map((e, i) => ({ e, i })).filter(({ e }) => filter(e));
  const expList = (filter, withCat) => {
    let cat = '';
    return <div className="pick">{rows(filter).map(({ e, i }) => {
      const head = withCat && e.cat !== cat ? (cat = e.cat, <div className="pkh" key={'h' + e.cat}>{e.cat}</div>) : null;
      return [head, <label className="pk" key={e.id}>
        <input type="checkbox" checked={e.on} onChange={ev => setRow(i, { on: ev.target.checked })} />
        <span>{e.n}</span>
        <input className="f" inputMode="decimal" value={e.a} placeholder="0" aria-label={t('Montant') + ' ' + e.n} onChange={ev => setRow(i, { a: ev.target.value, on: true })} />
      </label>];
    })}</div>;
  };

  let body;
  if (W.step === 0) body = <>
    <div className="langsw seg" role="radiogroup" aria-label="Langue / Language">{LANGS.map(([k, n]) => <button key={k} role="radio" aria-checked={LANG === k} onClick={() => LANG !== k && savePrefs({ lang: k })}>{n}</button>)}</div>
    <div className="wlogo"><Logo /></div>
    <h1>{t('Ton budget en 5 minutes')}</h1>
    <p className="lead">{t('Tes données restent sur ton appareil.')}</p>
    <div className="fields">
      <label className="fl">{t('Ton prénom')}<input className="f" value={W.name} maxLength={40} autoComplete="given-name" placeholder={t('Facultatif')} onChange={e => set({ name: e.target.value })} /></label>
      <div className="fl">{t('Ton style')}<ThemePicker themes={THEMES} value={W.theme} onChange={t => { set({ theme: t }); setPreview({ theme: t, custom: W.custom }); }} />{W.theme === 'custom' && <CustomColors value={W.custom} onChange={c => { set({ custom: c }); setPreview({ theme: 'custom', custom: c }); }} />}</div>
    </div>
    <button className="btn ghost exb" onClick={() => done(exampleState(W.theme, W.custom), t('Exemple chargé. Réglages → Relancer l’assistant pour créer le tien.'))}>{t('Explorer d’abord avec un exemple')}</button>
  </>;
  else if (W.step === 1) body = <>
    <h1>{t('Tes revenus')}</h1><p className="lead">{t('Par mois, en net.')}</p>
    <div className="fields">
      <label className="fl">{P.salaryLabel}<input className="f big" inputMode="decimal" autoFocus value={W.sal} placeholder="0" onChange={e => set({ sal: e.target.value })} /></label>
      <label className="fl"><span>{P.incomeLines[1][0]}<Tip>{t('Aides, prime lissée sur 12 mois, freelance, loyers perçus…')}</Tip></span><input className="f" inputMode="decimal" value={W.other} placeholder="0" onChange={e => set({ other: e.target.value })} /></label>
    </div>
  </>;
  else if (W.step === 2) body = <>
    <h1>{t('Ton logement')}</h1><p className="lead">{t('Décoche ce qui ne te concerne pas.')}</p>
    <div className="seg wide" role="radiogroup" aria-label={t('Situation')}>
      {Object.keys(P.housing).map(k => <button key={k} role="radio" aria-checked={W.housing === k} onClick={() => set({ housing: k, exp: buildExpRows(k, W.exp) })}>{P.housing[k].label}</button>)}
    </div>
    {expList(e => e.cat === P.housingCat)}
  </>;
  else if (W.step === 3) body = <>
    <h1>{t('Ton quotidien')}</h1><p className="lead">{t('Un montant approximatif suffit.')}</p>
    {expList(e => e.cat !== P.housingCat, true)}
    <div className="addrow">
      <input className="f" placeholder={t('Nouvelle ligne')} value={nl.n} maxLength={60} onChange={e => setNl({ ...nl, n: e.target.value })} aria-label={t('Nom de la ligne')} />
      <input className="f" inputMode="decimal" placeholder="0" value={nl.a} onChange={e => setNl({ ...nl, a: e.target.value })} aria-label={t('Montant')} />
      <select className="f" value={nl.cat} onChange={e => setNl({ ...nl, cat: e.target.value })} aria-label={t('Catégorie')}>{P.expenseCats.map(c => <option key={c.name}>{c.name}</option>)}</select>
      <button className="btn" disabled={!nl.n.trim()} onClick={() => { setW(w => ({ ...w, exp: [...w.exp, { id: uid(), cat: nl.cat, n: nl.n.trim(), cls: (P.expenseCats.find(c => c.name === nl.cat) || {}).fun ? 'E' : 'B', on: true, a: nl.a, custom: true }] })); setNl({ ...nl, n: '', a: '' }); }}>{t('Ajouter')}</button>
    </div>
  </>;
  else if (W.step === 4) body = <>
    <h1>{t('Ton épargne')}</h1><p className="lead">{t('Solde actuel et versement mensuel.')}</p>
    <div className="pick"><div className="pkh w3"><span /><span>{t('Compte')}</span><span>{t('Solde')}</span><span>{t('Par mois')}</span></div>
      {W.accs.map((a, i) => <label className="pk w3" key={a.type}>
        <input type="checkbox" checked={a.on} onChange={e => setAcc(i, { on: e.target.checked })} />
        <span>{P.accTypes[a.type].name}</span>
        <input className="f" inputMode="decimal" value={a.bal} placeholder="0" aria-label={t('Solde') + ' ' + P.accTypes[a.type].name} onChange={e => setAcc(i, { bal: e.target.value, on: true })} />
        {a.type === 'cc' ? <span className="mut small na">—</span> : <input className="f" inputMode="decimal" value={a.mon} placeholder="0" aria-label={t('Versement') + ' ' + P.accTypes[a.type].name} onChange={e => setAcc(i, { mon: e.target.value, on: true })} />}
      </label>)}
    </div>
  </>;
  else {
    const inc = num(W.sal) + num(W.other), on = W.exp.filter(e => e.on);
    const B = sum(on.filter(e => e.cls === 'B').map(e => num(e.a))), E = sum(on.filter(e => e.cls === 'E').map(e => num(e.a)));
    const Sv = sum(W.accs.filter(a => a.on && a.type !== 'cc').map(a => num(a.mon))), rest = inc - B - E - Sv, i1 = inc || 1;
    body = <>
      <h1>{t('Ton mois type')}</h1><p className="lead">{t('Tout reste modifiable.')}</p>
      <div className="grid g2">
        <Kpi tone="hero" label={t('Revenus du mois')} value={money0(inc)} sub="" />
        <Kpi label={rest < 0 ? t('Dépassement') : t('Reste à répartir')} value={<span className={rest < 0 ? 'neg' : ''}>{money0(rest)}</span>} sub="" />
      </div>
      <div className="card" style={{ marginTop: 16 }}><h2>{t('Règle 50/30/20')}</h2>
        <div className="rings">
          <Ring k="B" label={CLS.B} value={B} p={B / i1} target={50} ok={B / i1 <= .505} />
          <Ring k="E" label={CLS.E} value={E} p={E / i1} target={30} ok={E / i1 <= .305} />
          <Ring k="S" label={CLS.S} value={Sv} p={Sv / i1} target={20} ok={Sv / i1 >= .195} />
        </div>
      </div>
    </>;
  }
  return <div className="wz-wrap"><div className="wz">
    <div className="steps" aria-label={t('Étape {a} sur {b}', { a: W.step + 1, b: STEPS })}>{Array.from({ length: STEPS }, (_, i) => <i key={i} className={i <= W.step ? 'on' : ''} />)}</div>
    {body}
    <div className="wnav">
      {W.step ? <button className="btn" onClick={() => go(-1)}>{t('Retour')}</button> : <span />}
      {W.step < STEPS - 1 ? <button className="btn pri" onClick={() => go(1)}>{t('Continuer')}</button> : <button className="btn pri" onClick={() => done(wizardBuild(W), t('Ton budget est prêt.'))}>{t('Créer mon budget')}</button>}
    </div>
  </div></div>;
}
