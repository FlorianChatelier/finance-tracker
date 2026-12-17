/* French pack: French accounts (Livret A, PEA…), French wording and months. */
export default {
  code: 'FR',
  label: 'Français',
  locale: 'fr-FR',
  currency: 'EUR',
  months: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
  monthsShort: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  salaryLabel: 'Salaire net (après impôt)',
  incomeCat: 'Revenus', housingCat: 'Logement', savingsCat: 'Épargne',
  incomeLines: [['Salaire net', 'sal'], ['Autres rentrées', 'other']],

  /* Logement : les lignes changent selon la situation, au strict minimum. */
  housing: {
    rent: { label: 'Locataire', lines: [['Loyer', 'B'], ['Assurance habitation', 'B'], ['Énergie', 'B'], ['Internet', 'B']] },
    owner: { label: 'Propriétaire', lines: [['Crédit immobilier', 'B'], ['Charges de copropriété', 'B'], ['Taxe foncière', 'B'], ['Assurance habitation', 'B'], ['Énergie', 'B'], ['Internet', 'B']] },
    hosted: { label: 'Hébergé', lines: [['Participation au logement', 'B']] }
  },
  /* Le reste du budget de départ : générique, chacun ajoute ses lignes ensuite. */
  expenseCats: [
    { name: 'Vie quotidienne', lines: [['Courses', 'B'], ['Transports', 'B'], ['Santé', 'B']] },
    { name: 'Abonnements', lines: [['Téléphone', 'B'], ['Abonnements', 'E']] },
    { name: 'Plaisirs', fun: true, lines: [['Sorties et restaurants', 'E'], ['Shopping', 'E'], ['Voyages', 'E']] }
  ],

  groups: { liq: 'Liquidités', reg: 'Épargne réglementée', inv: 'Placements', immo: 'Immobilier', other: 'Autres biens' },
  accTypes: {
    cc: { name: 'Compte courant', g: 'liq' },
    livretA: { name: 'Livret A', g: 'reg', cap: 22950 },
    ldds: { name: 'LDDS', g: 'reg', cap: 12000 },
    lep: { name: 'LEP', g: 'reg', cap: 10000 },
    pel: { name: 'PEL', g: 'reg', cap: 61200 },
    lj: { name: 'Livret Jeune', g: 'reg', cap: 1600 },
    av: { name: 'Assurance-vie', g: 'inv' },
    pea: { name: 'PEA', g: 'inv', cap: 150000, capNote: 'versements' },
    cto: { name: 'Compte-titres', g: 'inv' },
    per: { name: 'PER', g: 'inv' },
    pee: { name: 'Épargne salariale', g: 'inv' },
    crypto: { name: 'Crypto', g: 'inv' },
    autre: { name: 'Autre placement', g: 'inv' }
  },
  wizardAccs: ['cc', 'livretA', 'ldds', 'lep', 'av', 'pea', 'per'],
  assetKinds: { immo: 'Immobilier', vehicule: 'Véhicule', other: 'Autre bien' },
  capNote: 'Plafonds fin 2026, à vérifier sur service-public.fr.',

  example() {
    return {
      name: 'Camille', housing: 'rent',
      income: { sal: 2450, other: 40 },
      lines: { Loyer: 820, 'Assurance habitation': 14, 'Énergie': 55, Internet: 30, Courses: 280, Transports: 45, 'Santé': 25, 'Téléphone': 13, Abonnements: 35, 'Sorties et restaurants': 160, Shopping: 90, Voyages: 120 },
      accs: [['cc', 1450, 0], ['livretA', 6200, 150], ['lep', 3100, 100], ['pea', 4800, 200], ['av', 2300, 50]],
      debts: [{ name: 'Prêt étudiant', crd: 4200, pay: 180, rate: 1.2 }],
      assets: [{ kind: 'vehicule', name: 'Voiture', val: 6500 }],
      tx: [[3, 62.4, 'Supermarché', 'Courses'], [5, 18.5, 'Boulangerie', 'Courses'], [8, 41.2, 'Supermarché', 'Courses'], [11, 27, 'Restaurant', 'Sorties et restaurants'], [14, 54.9, 'Supermarché', 'Courses'], [15, 39, 'Pull', 'Shopping']]
    };
  }
};
