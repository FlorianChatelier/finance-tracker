import { useState, useRef, useEffect } from 'react';
import P from '@pack';
import { wealth, month, curMonth, accPlanned, loanEnd, money0, uid, MS } from '../store.js';
import { LICENCE } from '../config.js';
import { Amount, Name, Icon, Donut, Tip } from '../ui.jsx';
import { Lock } from './Settings.jsx';

const GC = { liq: 'var(--c6)', reg: 'var(--S)', inv: 'var(--c1)', immo: 'var(--c3)', other: 'var(--c4)' };

function NetChart({ snaps }) {
  const ref = useRef(null), [w, setW] = useState(320);
  useEffect(() => { const ro = new ResizeObserver(e => setW(Math.round(e[0].contentRect.width) || 320)); ro.observe(ref.current); return () => ro.disconnect(); }, []);
  const ks = Object.keys(snaps).sort(), vs = ks.map(k => snaps[k]), h = 190, pt = 24, pb = 26, pl = 6, pr = 6;
  const mn = Math.min(...vs), mx = Math.max(...vs), rg = mx - mn || 1;
  const x = i => pl + i * (w - pl - pr) / Math.max(1, ks.length - 1), y = v => pt + (1 - (v - mn) / rg) * (h - pt - pb);
  const pts = vs.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ');
  const step = Math.ceil(ks.length / Math.max(2, Math.floor(w / 70)));
  return <div ref={ref}><svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Évolution du patrimoine net" className="linec">
    <polygon points={`${x(0)},${h - pb} ${pts} ${x(ks.length - 1)},${h - pb}`} fill="var(--c1)" opacity=".35" />
    <polyline points={pts} fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
    {vs.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill="var(--card)" stroke="var(--ink)" strokeWidth="2"><title>{ks[i]} : {money0(v)}</title></circle>)}
    {ks.map((k, i) => (i % step === 0 || i === ks.length - 1) && <text key={k} x={x(i)} y={h - 6} fontSize="11" fill="var(--mut)" textAnchor={i === 0 ? 'start' : i === ks.length - 1 ? 'end' : 'middle'}>{MS[+k.slice(5) - 1]} {k.slice(2, 4)}</text>)}
    <text x={x(ks.length - 1)} y={y(vs[vs.length - 1]) - 10} fontSize="12" fontWeight="700" fill="var(--ink)" textAnchor="end">{money0(vs[vs.length - 1])}</text>
  </svg></div>;
}

export default function Wealth({ ctx }) {
  const { S, update, withUndo, full } = ctx;
  const [nt, setNt] = useState('livretA');
  const head = <div className="head"><div><p className="eyebrow">Patrimoine</p><h1>Ce que tu possèdes</h1></div></div>;
  if (!full && !LICENCE.demo.wealth) return <>{head}<Lock what="L’onglet Patrimoine" /></>;
  const W = wealth(S), cm = curMonth(S), M = month(S, cm), liquid = W.g.liq + W.g.reg, cushion = liquid / (M.exp || 1);
  const gk = Object.keys(P.groups).filter(k => W.g[k] > 0), sk = Object.keys(S.snaps);
  const setAcc = (id, k, v) => update(d => { d.accs.find(a => a.id === id)[k] = v; });
  const setAss = (id, k, v) => update(d => { d.assets.find(a => a.id === id)[k] = v; });
  const setDebt = (id, k, v) => update(d => { d.debts.find(a => a.id === id)[k] = v; });
  return <>
    {head}
    <section className="herocard">
      <div className="hc-main"><span>Patrimoine net<Tip>Tout ce que tu possèdes (comptes, biens) moins ce que tu dois encore (crédits).</Tip></span><b>{money0(W.net)}</b><div className="hc-chips"><span>Biens <b>{money0(W.assets)}</b></span><span>Dettes <b>{money0(W.debt)}</b></span></div></div>
      <div className="hc-side"><span>Matelas de sécurité<Tip>Nombre de mois de dépenses que couvrent ton compte courant et tes livrets. On conseille 3 à 6 mois.</Tip></span><b>{cushion.toFixed(1).replace('.', ',')} mois</b><small>objectif 3 à 6</small></div>
    </section>
    <div className="grid g2">
      <section className="card"><h2>Répartition</h2>
        {W.assets ? <div className="split"><Donut parts={gk.map(k => ({ v: W.g[k], col: GC[k] }))} center={money0(W.assets)} sub="d’actifs" />
          <div className="legend">{gk.map(k => <div className="lg" key={k}><b style={{ background: GC[k] }} /><span>{P.groups[k]}</span><span>{money0(W.g[k])}</span><em>{Math.round(W.g[k] / W.assets * 100)} %</em></div>)}</div></div>
          : <p className="empty">Aucun compte.</p>}
      </section>
      <section className="card"><h2>Évolution<Tip>Un point par mois, enregistré dès que tu mets un solde à jour.</Tip></h2>
        {sk.length > 1 ? <NetChart snaps={S.snaps} /> : <p className="empty">Dès le 2e mois.</p>}
      </section>
    </div>
    <section className="card"><h2>Comptes<Tip>{P.capNote} Les versements prévus viennent de tes lignes d’épargne dans Budget.</Tip></h2>
      <div className="list">{S.accs.map(a => { const t = P.accTypes[a.type], plan = accPlanned(S, a.id, cm);
        const meta = [a.name === t.name ? '' : t.name, plan ? '+' + money0(plan) + ' d’ici déc.' : '', t.cap ? 'plafond ' + money0(t.cap) : ''].filter(Boolean).join(' · ');
        return <div className="acc" key={a.id}><div><Name className="name strong" value={a.name} fallback="Compte" label="Nom du compte" onCommit={v => setAcc(a.id, 'name', v)} />{meta && <div className="meta">{meta}</div>}{t.cap && <div className="capb"><i style={{ width: Math.min(100, a.bal / t.cap * 100) + '%' }} /></div>}</div>
          <Amount className="f num" value={a.bal} label={'Solde ' + a.name} onCommit={v => setAcc(a.id, 'bal', v)} />
          <button className="x" aria-label={'Supprimer ' + a.name} onClick={() => withUndo('« ' + a.name + ' » supprimé', d => { d.accs = d.accs.filter(z => z.id !== a.id); d.cats.forEach(c => c.lines.forEach(l => { if (l.acc === a.id) l.acc = ''; })); })}>{Icon.x}</button></div>; })}</div>
      <div className="row addacc"><select className="f" value={nt} onChange={e => setNt(e.target.value)} aria-label="Type de compte">{Object.keys(P.accTypes).map(k => <option key={k} value={k}>{P.accTypes[k].name}</option>)}</select>
        <button className="btn" onClick={() => update(d => d.accs.push({ id: uid(), type: nt, name: P.accTypes[nt].name, bal: 0 }))}>+ Ajouter</button></div>
    </section>
    <div className="grid g2">
      <section className="card"><h2>Biens<Tip>Valeur estimée aujourd’hui (prix de revente).</Tip></h2>
        <div className="list">{S.assets.map(a => <div className="acc" key={a.id}><div><Name className="name strong" value={a.name} fallback="Bien" label="Nom du bien" onCommit={v => setAss(a.id, 'name', v)} /><div className="meta">{P.assetKinds[a.kind]}</div></div>
          <Amount className="f num" value={a.val} label="Valeur" onCommit={v => setAss(a.id, 'val', v)} />
          <button className="x" aria-label="Supprimer" onClick={() => withUndo('Bien supprimé', d => { d.assets = d.assets.filter(z => z.id !== a.id); })}>{Icon.x}</button></div>)}</div>
        <div className="row">{Object.keys(P.assetKinds).map(k => <button key={k} className="btn" onClick={() => update(d => d.assets.push({ id: uid(), kind: k, name: P.assetKinds[k], val: 0 }))}>+ {P.assetKinds[k]}</button>)}</div>
      </section>
      <section className="card"><h2>Crédits<Tip>Restant dû, mensualité et taux : la date de fin se calcule toute seule.</Tip></h2>
        <div className="list">{S.debts.map(d => { const e = loanEnd(d); return <div className="debt" key={d.id}>
          <div className="row between"><Name className="name strong" value={d.name} fallback="Crédit" label="Nom du crédit" onCommit={v => setDebt(d.id, 'name', v)} /><button className="x" aria-label="Supprimer" onClick={() => withUndo('Crédit supprimé', s => { s.debts = s.debts.filter(z => z.id !== d.id); })}>{Icon.x}</button></div>
          <div className="grid three"><label className="fl small">Restant dû<Amount className="f num" value={d.crd} label="Restant dû" onCommit={v => setDebt(d.id, 'crd', v)} /></label><label className="fl small">Mensualité<Amount className="f num" value={d.pay} label="Mensualité" onCommit={v => setDebt(d.id, 'pay', v)} /></label><label className="fl small">Taux %<Amount className="f num" value={d.rate} label="Taux" onCommit={v => setDebt(d.id, 'rate', v)} /></label></div>
          <div className="meta">{e ? 'Fin estimée : ' + e.label + ' (' + e.n + ' mensualités)' : ''}</div></div>; })}</div>
        <button className="btn" onClick={() => update(d => d.debts.push({ id: uid(), name: 'Crédit', crd: 0, pay: 0, rate: 0 }))}>+ Ajouter un crédit</button>
      </section>
    </div>
  </>;
}
