import P from '@pack';
import { t, LANG } from '../i18n.js';

const FAQ_FR = [
  ['Bien démarrer', <><p>L’assistant crée un budget minimal. Ensuite, tout se règle dans <b>Budget</b> :</p><ul>
    <li>touche un nom pour le renommer, un montant pour le changer ;</li>
    <li><b>+ Ajouter une ligne</b> sous chaque catégorie ;</li>
    <li>la croix supprime (avec <b>Annuler</b> pendant 5 secondes).</li></ul></>],
  ['Quels montants mettre ?', <><ul>
    <li><b>Revenus</b> : ce qui arrive vraiment sur ton compte, en net après impôt.</li>
    <li><b>Charges annuelles</b> (assurance, taxe foncière) : divise par 12 et mets le montant chaque mois. Tu mets ainsi l’argent de côté au fil de l’année.</li>
    <li><b>Courses, sorties</b> : une moyenne suffit. Ajuste après un ou deux mois de dépenses saisies.</li></ul></>],
  ['Ajouter une année', <p>Le sélecteur d’année (en haut de l’Aperçu, du Budget et des Dépenses) propose <b>+ Ajouter</b> l’année suivante. Elle reprend tes lignes et les montants de l’année précédente : tu n’ajustes que ce qui change.</p>],
  ['Le report sur les mois suivants', <p>Un montant saisi en janvier se recopie sur les mois suivants qui avaient le même montant. Tape une fois pour l’année, puis change juste le mois qui diffère (une prime en juin, un voyage en août).</p>],
  ['Besoins, envies, épargne (B, E, S)', <><p>La pastille devant chaque ligne la classe pour la règle 50/30/20. Touche-la pour changer.</p><ul>
    <li><b>B</b>esoins : ce que tu ne peux pas éviter (logement, courses, transport).</li>
    <li><b>E</b>nvies : ce qui se réduit (sorties, shopping, abonnements).</li>
    <li><b>S</b> : épargne et investissements.</li></ul><p>Les objectifs se changent dans Réglages.</p></>],
  ['Reste à vivre', <p>Revenus moins dépenses et épargne prévues. S’il est positif, tu peux le garder pour les imprévus ou l’ajouter à ton épargne. S’il est rouge, ton mois dépasse.</p>],
  ['Saisir ses dépenses', <p>Le bouton <b>+</b> ouvre la saisie : montant, ligne, c’est tout. L’écran compare ensuite le réel au prévu, ligne par ligne.</p>],
  ['Patrimoine', <><ul>
    <li>Mets à jour les soldes de tes comptes quand tu veux (une fois par mois suffit). Un point par mois est gardé pour la courbe.</li>
    <li>Une ligne d’épargne du budget liée à un compte affiche les versements prévus d’ici décembre.</li>
    <li>Le <b>matelas de sécurité</b> compte combien de mois de dépenses tes liquidités couvrent. On conseille 3 à 6 mois.</li>
    {P.capNote && <li>{P.capNote}</li>}</ul></>],
  ['Sauvegarde et changement d’appareil', <p>Tes données restent sur cet appareil, rien n’est envoyé en ligne. Dans Réglages, <b>Exporter</b> crée un fichier ; sur l’autre appareil, <b>Importer</b> ce fichier. Fais un export de temps en temps.</p>],
  ['Installer l’app', <><ul>
    <li><b>iPhone, iPad</b> : Safari → Partager → Sur l’écran d’accueil.</li>
    <li><b>Mac</b> : Safari → Fichier → Ajouter au Dock. Chrome ou Edge : icône Installer dans la barre d’adresse.</li>
    <li><b>Android</b> : Chrome → menu → Installer l’application.</li></ul><p>Une fois installée, l’app marche hors ligne.</p></>]
];

const FAQ_EN = [
  ['Getting started', <><p>The setup creates a minimal budget. Then everything happens in <b>Budget</b>:</p><ul>
    <li>tap a name to rename it, an amount to change it;</li>
    <li><b>+ Add a line</b> under each category;</li>
    <li>the cross deletes (with <b>Undo</b> for 5 seconds).</li></ul></>],
  ['Which amounts should I enter?', <><ul>
    <li><b>Income</b>: what actually reaches your account, net after tax.</li>
    <li><b>Yearly bills</b> (insurance, property tax): divide by 12 and enter that amount every month. You set the money aside over the year.</li>
    <li><b>Groceries, going out</b>: an average is enough. Adjust after a month or two of tracked spending.</li></ul></>],
  ['Adding a year', <p>The year picker (at the top of Overview, Budget and Spending) offers <b>+ Add</b> for the next year. It copies your lines and last year's amounts: you only change what differs.</p>],
  ['Amounts carry forward', <p>An amount typed in January is copied to the following months that had the same amount. Type it once for the year, then change only the month that differs (a bonus in June, a trip in August).</p>],
  ['Needs, wants, savings (B, E, S)', <><p>The badge in front of each line sorts it for the 50/30/20 rule. Tap it to change.</p><ul>
    <li><b>B</b>, needs: what you can't avoid (housing, groceries, transport).</li>
    <li><b>E</b>, wants: what you can cut (going out, shopping, subscriptions).</li>
    <li><b>S</b>: savings and investments.</li></ul><p>Targets can be changed in Settings.</p></>],
  ['Left to live on', <p>Income minus planned spending and savings. If it's positive, keep it for the unexpected or add it to your savings. If it's red, your month is over budget.</p>],
  ['Tracking spending', <p>The <b>+</b> button opens the entry form: amount, line, done. The screen then compares actual against planned, line by line.</p>],
  ['Net worth', <><ul>
    <li>Update your account balances whenever you like (once a month is enough). One point per month is kept for the chart.</li>
    <li>A savings line in the budget linked to an account shows the deposits planned until December.</li>
    <li>The <b>safety cushion</b> counts how many months of spending your cash covers. 3 to 6 months is the usual advice.</li></ul></>],
  ['Backup and switching devices', <p>Your data stays on this device; nothing is sent online. In Settings, <b>Export</b> creates a file; on the other device, <b>Import</b> that file. Export from time to time.</p>],
  ['Install the app', <><ul>
    <li><b>iPhone, iPad</b>: Safari → Share → Add to Home Screen.</li>
    <li><b>Mac</b>: Safari → File → Add to Dock. Chrome or Edge: the Install icon in the address bar.</li>
    <li><b>Android</b>: Chrome → menu → Install app.</li></ul><p>Once installed, the app works offline.</p></>]
];
const FAQ = LANG === 'fr' ? FAQ_FR : FAQ_EN;

export default function Help() {
  return <>
    <div className="head"><div><p className="eyebrow">{t('Aide')}</p><h1>{t('Comment ça marche')}</h1></div></div>
    <div className="faq">{FAQ.map(([q, a], i) => <details key={i} open={i === 0}><summary>{q}</summary><div className="ans">{a}</div></details>)}</div>
    <p className="sign">Finance Tracker · {t('par Florian Chatelier')}</p>
  </>;
}
