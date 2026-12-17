import { useState } from 'react';
import { MONTHS, money, money0, today, num, r2, uid, clean, findLine, allLines, actual, monthOf, yearOf, am } from '../store.js';
import { MonthPicker, Icon, Bar, YearPicker } from '../ui.jsx';
import { LICENCE } from '../config.js';
import { Lock } from './Settings.jsx';

export default function Spending({ ctx }) {
  const { S, update, withUndo, m, setM, say } = ctx;
  const firstExp = allLines(S, 'exp')[0];
  const [f, setF] = useState({ a: '', line: firstExp ? firstExp.id : '', d: today(), n: '' });
  const list = S.tx.filter(t => yearOf(t.d) === S.year && monthOf(t.d) === m).sort((a, b) => b.d.localeCompare(a.d));
  const rows = allLines(S).filter(l => l.cat.kind !== 'inc').map(l => ({ l, b: am(l, S.year)[m] || 0, a: actual(S, l.id, m) })).filter(x => x.b || x.a);
  const submit = e => {
    e.preventDefault();
    const a = r2(num(f.a)); if (!a) return;
    if (!f.line) return say('Ajoute d’abord une ligne dans le budget.');
    update(d => d.tx.push({ id: uid(), d: f.d || today(), line: f.line, a, n: clean(f.n, 80) }));
    if (+f.d.slice(0, 4) === S.year) setM(monthOf(f.d));
    setF({ ...f, a: '', n: '' }); say('Dépense ajoutée : ' + money(a));
  };
  if (!ctx.full && !LICENCE.demo.spending) return <><div className="head"><div><p className="eyebrow">Dépenses</p><h1>Ce que tu dépenses vraiment</h1></div></div><Lock what="La saisie des dépenses" /></>;
  return <>
    <div className="head"><div><p className="eyebrow">Dépenses</p><h1>{MONTHS[m]}</h1></div><div className="row"><YearPicker ctx={ctx} /><MonthPicker m={m} setM={setM} year={S.year} /></div></div>
    <div className="grid g2">
      <section className="card">
        <form className="txf" onSubmit={submit}>
          <label className="fl">Montant<input className="f big" inputMode="decimal" required placeholder="0,00" value={f.a} onChange={e => setF({ ...f, a: e.target.value })} autoComplete="off" /></label>
          <label className="fl">Ligne du budget<select className="f" value={f.line} onChange={e => setF({ ...f, line: e.target.value })}>
            {S.cats.map(c => <optgroup key={c.id} label={c.name}>{c.lines.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</optgroup>)}</select></label>
          <div className="grid two"><label className="fl">Date<input className="f" type="date" value={f.d} onChange={e => setF({ ...f, d: e.target.value })} /></label>
            <label className="fl">Note<input className="f" placeholder="" maxLength={80} value={f.n} onChange={e => setF({ ...f, n: e.target.value })} autoComplete="off" /></label></div>
          <button className="btn pri">Ajouter la dépense</button>
        </form>
        <h3>{list.length} opération{list.length > 1 ? 's' : ''}</h3>
        {list.length ? <div className="txl">{list.slice(0, 300).map(t => { const fl = findLine(S, t.line); return <div className="tx" key={t.id}>
          <div><div className="n">{t.n || (fl ? fl.l.name : 'Ligne supprimée')}</div><div className="d">{t.d.slice(8, 10)}/{t.d.slice(5, 7)} · {fl ? fl.l.name : '—'}</div></div>
          <b>{money(t.a)}</b><button className="x" aria-label="Supprimer" onClick={() => withUndo('Dépense supprimée', d => { d.tx = d.tx.filter(x => x.id !== t.id); })}>{Icon.x}</button></div>; })}</div>
          : <p className="empty">Aucune dépense.</p>}
      </section>
      <section className="card"><h2>Réel / prévu</h2>
        <div className="cmp">{rows.length ? rows.map(x => { const over = x.a > x.b + .005; return <div key={x.l.id}><div className="ct"><span>{x.l.name}</span><span><b className={over ? 'neg' : ''}>{money0(x.a)}</b> / {money0(x.b)}</span></div><Bar p={x.b ? x.a / x.b : 1} over={over} /></div>; }) : <p className="empty">Rien de prévu.</p>}</div>
      </section>
    </div>
  </>;
}
