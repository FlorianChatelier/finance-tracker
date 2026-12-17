import { useState } from 'react';
import { year, money0, MONTHS, MS, CLS, sum, uid, f12, findLine, am } from '../store.js';
import { LICENCE } from '../config.js';
import { Amount, Name, MonthPicker, Icon, Tip, YearPicker } from '../ui.jsx';
import { Lock } from './Settings.jsx';
import { t } from '../i18n.js';

const KIND = { inc: t('Revenus'), exp: t('Dépenses'), sav: t('Épargne') };

export default function Budget({ ctx }) {
  const { S, update, withUndo, m, setM, canAddLine, say } = ctx;
  const [mode, setMode] = useState(() => innerWidth < 760 ? 'm' : 'y');
  const [fresh, setFresh] = useState(null);
  const { M, Y } = year(S), ym = mode === 'y', months = ym ? [...Array(12).keys()] : [m];

  const setAmt = (lid, i, v) => update(d => { const { l } = findLine(d, lid), a = l.y[d.year] || (l.y[d.year] = f12(0)), old = a[i]; a[i] = v; for (let k = i + 1; k < 12 && a[k] === old; k++) a[k] = v; });
  const addLine = c => { if (!canAddLine) return say(t('Limite de la version démo atteinte.')); const id = uid(); update(d => d.cats.find(x => x.id === c.id).lines.push({ id, name: t('Nouvelle ligne'), cls: c.kind === 'sav' ? 'S' : 'B', y: { [S.year]: f12(0) }, acc: '' })); setFresh(id); };
  const addCat = kind => { const id = uid(); update(d => d.cats.push({ id, name: kind === 'exp' ? t('Nouvelle catégorie') : KIND[kind], kind, lines: [] })); setFresh(id); };
  const tot = (label, f, neg) => <tr className="tot"><th scope="row">{label}</th>{months.map(i => <td key={i} className={neg && f(M[i]) < 0 ? 'neg' : ''}>{money0(f(M[i]))}</td>)}<td className={'yr' + (neg && f(Y) < 0 ? ' neg' : '')}>{money0(f(Y))}</td><td /></tr>;

  return <>
    <div className="head"><div><p className="eyebrow">{t('Budget')}</p><h1>{t('Tes lignes')}<Tip>{t('Touche un nom ou un montant pour le modifier. Un montant se recopie sur les mois suivants qui avaient le même. B, E, S : besoin, envie ou épargne, touche pour changer.')}</Tip></h1></div>
      <div className="row"><YearPicker ctx={ctx} /><div className="seg" role="group" aria-label={t('Affichage')}><button aria-pressed={!ym} onClick={() => setMode('m')}>{t('Mois')}</button><button aria-pressed={ym} onClick={() => setMode('y')}>{t('Année')}</button></div>{!ym && <MonthPicker m={m} setM={setM} year={S.year} />}</div></div>
    {!canAddLine && <Lock what={t('Plus de {a} lignes', { a: LICENCE.demo.maxLines })} />}
    <section className="card flush"><div className="scroll"><table className="btab">
      <thead><tr><th>{t('Ligne')}</th>{months.map(i => <th key={i}>{ym ? MS[i] : MONTHS[i]}</th>)}<th className="yr">{t('Année')}</th><th><span className="sr">{t('Actions')}</span></th></tr></thead>
      <tbody>
        {S.cats.map(c => [
          <tr className="cat" key={c.id}><th scope="row"><Name className="name catn" value={c.name} fallback={t('Catégorie')} label={t('Nom de la catégorie')} autoFocus={fresh === c.id} onCommit={v => update(d => { d.cats.find(x => x.id === c.id).name = v; })} /></th>
            {months.map(i => <td key={i}>{money0(M[i].cat[c.id])}</td>)}<td className="yr">{money0(Y.cat[c.id])}</td>
            <td><button className="x" aria-label={t('Supprimer la catégorie') + ' ' + c.name} onClick={() => withUndo(t('« {a} » supprimée', { a: c.name }), d => { d.cats = d.cats.filter(x => x.id !== c.id); })}>{Icon.x}</button></td></tr>,
          ...c.lines.map(l => <tr key={l.id}><th scope="row"><div className="lcell">
            {c.kind === 'exp' && <button className="cls" data-c={l.cls} title={CLS[l.cls] + ' : ' + t('cliquer pour changer')} aria-label={t('Classe') + ' ' + CLS[l.cls]} onClick={() => update(d => { const f = findLine(d, l.id).l; f.cls = { B: 'E', E: 'S', S: 'B' }[f.cls]; })}>{l.cls}</button>}
            {c.kind === 'sav' && <span className="cls" data-c="S">S</span>}
            <Name value={l.name} label={t('Nom de la ligne')} autoFocus={fresh === l.id} onCommit={v => update(d => { findLine(d, l.id).l.name = v; })} /></div></th>
            {months.map(i => <td key={i}><Amount value={am(l, S.year)[i]} label={l.name + ', ' + MONTHS[i]} onCommit={v => setAmt(l.id, i, v)} /></td>)}
            <td className="yr">{money0(sum(am(l, S.year)))}</td>
            <td><button className="x" aria-label={t('Supprimer') + ' ' + l.name} onClick={() => withUndo(t('« {a} » supprimée', { a: l.name }), d => { const f = findLine(d, l.id); f.c.lines = f.c.lines.filter(x => x.id !== l.id); })}>{Icon.x}</button></td></tr>),
          <tr key={c.id + 'add'} className="addl"><th scope="row" colSpan={1}><button onClick={() => addLine(c)}>{t('+ Ajouter une ligne')}</button></th><td colSpan={months.length + 2} /></tr>
        ])}
        {tot(t('Revenus'), x => x.inc)}{tot(t('Dépenses'), x => x.exp)}{tot(t('Épargne'), x => x.sav)}{tot(t('Reste'), x => x.rest, true)}
      </tbody></table></div>
      <div className="row pad"><span className="mut small">{t('Nouvelle catégorie')}</span><button className="btn" onClick={() => addCat('exp')}>+ {t('Dépenses')}</button><button className="btn" onClick={() => addCat('sav')}>+ {t('Épargne')}</button><button className="btn" onClick={() => addCat('inc')}>+ {t('Revenus')}</button></div>
    </section>
  </>;
}
