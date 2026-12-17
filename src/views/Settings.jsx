import { useState, useRef } from 'react';
import P from '@pack';
import { validate, blank, today, clean, LKEY, num, CLS } from '../store.js';
import { t, pc, LANG, LANGS, CUR, CURRENCIES, savePrefs } from '../i18n.js';
import { LICENCE, THEMES } from '../config.js';
import { ThemePicker, Tip, CustomColors } from '../ui.jsx';

export function Lock({ what }) {
  return <div className="lock"><div><b>{what}</b> {t('fait partie de la version complète.')}</div><div className="row">
    {LICENCE.buyUrl && <a className="btn pri" href={LICENCE.buyUrl} target="_blank" rel="noopener noreferrer">{t('Obtenir la version complète')}</a>}
    <a className="btn" href="#reglages">{t('J’ai une clé')}</a></div></div>;
}

async function verify(key) {
  key = clean(key, 80); if (!key) throw new Error(t('Saisis ta clé.'));
  let ok = false;
  if (LICENCE.provider === 'gumroad') {
    const r = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', body: new URLSearchParams({ product_id: LICENCE.productId, license_key: key }) });
    const j = await r.json(); ok = !!(j && j.success && !(j.purchase && (j.purchase.refunded || j.purchase.chargebacked)));
  } else {
    const r = await fetch('https://api.lemonsqueezy.com/v1/licenses/activate', { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams({ license_key: key, instance_name: 'Finance Tracker' }) });
    const j = await r.json(); ok = !!(j && (j.activated || (j.license_key && j.license_key.status === 'active')));
  }
  if (!ok) throw new Error(t('Clé non reconnue. Vérifie-la dans le mail de ton achat.'));
  return key;
}

export default function Settings({ ctx }) {
  const { S, update, commit, say, ask, full, lic, setLic, mem } = ctx;
  const [key, setKey] = useState(''), [msg, setMsg] = useState('');
  const file = useRef(null);
  const tsum = S.targets.B + S.targets.E + S.targets.S;
  const data = () => JSON.stringify({ app: 'boussole', v: 2, pack: P.code, exported: today(), data: S }, null, 1);

  const exportData = async () => {
    const name = t('finance-tracker-sauvegarde-') + today() + '.json';
    try { const c = window.claude && await window.claude.use('downloads'); if (c) { await c.save({ filename: name, data: data() }); return say(t('Sauvegarde enregistrée.')); } } catch (e) { /* suite */ }
    try { const u = URL.createObjectURL(new Blob([data()], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); say(t('Sauvegarde téléchargée.')); }
    catch (e) { say(t('Téléchargement impossible ici : utilise « Copier ».')); }
  };
  const importText = txt => {
    let d; try { d = JSON.parse(txt); } catch (e) { return say(t('Fichier illisible.')); }
    const v = validate(d && d.data ? d.data : d); if (!v) return say(t('Ce fichier n’est pas une sauvegarde Finance Tracker.'));
    ask({ title: t('Importer cette sauvegarde ?'), text: t('Elle remplace toutes les données de cet appareil.'), okLabel: t('Importer'), ok: () => { v.onboarded = true; v.lang = LANG; v.cur = S.cur; commit(v); say(t('Sauvegarde importée.')); } });
  };
  const unlock = async e => {
    e.preventDefault(); setMsg(t('Vérification…'));
    try { const k = await verify(key); const l = { key: k, ok: true }; try { localStorage.setItem(LKEY, JSON.stringify(l)); } catch (x) { } setLic(l); setMsg(''); say(t('Version complète débloquée.')); }
    catch (err) { setMsg(/clé|key/i.test(err.message) ? err.message : t('Vérification impossible : connecte-toi à internet et réessaie.')); }
  };

  return <>
    <div className="head"><div><p className="eyebrow">{t('Réglages')}</p><h1>{t('Ton app')}</h1></div></div>
    <div className="grid g2">
      <section className="card"><h2>{t('Style')}</h2>
        <ThemePicker themes={THEMES} value={S.theme} onChange={t => update(d => { d.theme = t; })} />{S.theme === 'custom' && <CustomColors value={S.custom} onChange={c => update(d => { d.custom = c; })} />}</section>
      <section className="card"><h2>{t('Langue et devise')}</h2><div className="fields">
        <div className="fl">{t('Langue')}<div className="seg" role="radiogroup" aria-label={t('Langue')}>{LANGS.map(([k, n]) => <button key={k} role="radio" aria-checked={LANG === k} onClick={() => LANG !== k && savePrefs({ lang: k })}>{n}</button>)}</div></div>
        <label className="fl">{t('Devise')}<select className="f" value={CUR} onChange={e => savePrefs({ cur: e.target.value })}>{CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}</select></label>
      </div></section>
      <section className="card"><h2>{t('Toi')}</h2><div className="fields">
        <label className="fl">{t('Prénom')}<input className="f" defaultValue={S.name} maxLength={40} autoComplete="given-name" onBlur={e => update(d => { d.name = clean(e.target.value, 40); })} /></label>
      </div></section>
      <section className="card"><h2>{t('Objectifs 50/30/20')}<Tip>{t('Part de tes revenus pour les besoins, les envies et l’épargne. Le total doit faire 100 %. En zone chère, 60/20/20 est plus réaliste.')}</Tip></h2>
        <div className="grid three">{[['B', CLS.B], ['E', CLS.E], ['S', CLS.S]].map(([k, n]) => <label className="fl" key={k}>{n} %<input className="f" inputMode="numeric" defaultValue={S.targets[k]} onBlur={e => update(d => { d.targets[k] = Math.min(100, Math.max(0, Math.round(num(e.target.value)))); })} /></label>)}</div>
        {tsum !== 100 && <p className="hint neg">{t('Total actuel : {a}.', { a: pc(tsum) })}</p>}</section>
      <section className="card"><h2>{t('Sauvegarde')}<Tip>{t('Tes données ne quittent pas cet appareil. Exporte un fichier de temps en temps, et importe-le pour passer sur un autre appareil.')}</Tip></h2>
        {!full && !LICENCE.demo.backup ? <Lock what={t('La sauvegarde')} /> : <>
          
          <div className="row"><button className="btn pri" onClick={exportData}>{t('Exporter')}</button>
            <button className="btn" onClick={() => navigator.clipboard.writeText(data()).then(() => say(t('Données copiées.')), () => say(t('Copie refusée par le navigateur.')))}>{t('Copier')}</button>
            <button className="btn" onClick={() => file.current.click()}>{t('Importer')}</button>
            <input ref={file} type="file" accept="application/json,.json" hidden onChange={e => { const f = e.target.files[0]; if (f) f.text().then(importText); e.target.value = ''; }} /></div></>}
        {mem && <p className="hint neg">{t('Ce navigateur n’enregistre pas : exporte avant de fermer.')}</p>}</section>
      {LICENCE.mode === 'licence' && <section className="card"><h2>{t('Version complète')}</h2>
        {lic.ok ? <p>{t('Débloquée. Merci pour ton soutien.')}</p> : <form onSubmit={unlock}>
          <div className="row"><input className="f grow" value={key} onChange={e => setKey(e.target.value)} placeholder="XXXX-XXXX-XXXX-XXXX" autoComplete="off" aria-label={t('Clé de licence')} /><button className="btn pri">{t('Débloquer')}</button></div>
          {msg && <p className="hint">{msg}</p>}{LICENCE.buyUrl && <a className="link" href={LICENCE.buyUrl} target="_blank" rel="noopener noreferrer">{t('Acheter une licence')}</a>}</form>}</section>}
      {LICENCE.supportUrl && <section className="card"><h2>{t('Soutenir')}</h2><a className="btn" href={LICENCE.supportUrl} target="_blank" rel="noopener noreferrer">{t('Offrir un café')}</a></section>}
      <section className="card"><h2>{t('Recommencer')}</h2><div className="row">
        <button className="btn" onClick={() => ask({ title: t('Relancer l’assistant ?'), text: t('Ton budget actuel sera remplacé par le nouveau. Exporte-le d’abord pour le garder.'), okLabel: t('Relancer'), ok: () => commit({ ...S, onboarded: false }) })}>{t('Relancer l’assistant')}</button>
        <button className="btn danger" onClick={() => ask({ title: t('Tout effacer ?'), text: t('Budget, dépenses et patrimoine seront supprimés de cet appareil. C’est définitif sans sauvegarde.'), okLabel: t('Tout effacer'), ok: () => commit({ ...blank(), theme: S.theme }) })}>{t('Tout effacer')}</button></div></section>
    </div>
    <p className="hint foot">Finance Tracker · {P.label} · <a className="link" href="#aide">{t('Aide')}</a> · {t('par Florian Chatelier')}</p>
  </>;
}
