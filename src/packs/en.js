/* English pack: generic accounts, no country-specific savings schemes. */
export default {
  code: 'EN',
  label: 'English',
  locale: 'en-GB',
  currency: 'EUR',
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  salaryLabel: 'Net salary (after tax)',
  incomeCat: 'Income', housingCat: 'Housing', savingsCat: 'Savings',
  incomeLines: [['Net salary', 'sal'], ['Other income', 'other']],

  housing: {
    rent: { label: 'Renting', lines: [['Rent', 'B'], ['Renters insurance', 'B'], ['Utilities', 'B'], ['Internet', 'B']] },
    owner: { label: 'Owner', lines: [['Mortgage', 'B'], ['Service charges', 'B'], ['Property tax', 'B'], ['Home insurance', 'B'], ['Utilities', 'B'], ['Internet', 'B']] },
    hosted: { label: 'Living with others', lines: [['Housing contribution', 'B']] }
  },
  expenseCats: [
    { name: 'Everyday', lines: [['Groceries', 'B'], ['Transport', 'B'], ['Health', 'B']] },
    { name: 'Subscriptions', lines: [['Phone', 'B'], ['Subscriptions', 'E']] },
    { name: 'Fun', fun: true, lines: [['Eating out', 'E'], ['Shopping', 'E'], ['Travel', 'E']] }
  ],

  groups: { liq: 'Cash', reg: 'Savings accounts', inv: 'Investments', immo: 'Real estate', other: 'Other assets' },
  accTypes: {
    cc: { name: 'Current account', g: 'liq' },
    savings: { name: 'Savings account', g: 'reg' },
    emergency: { name: 'Emergency fund', g: 'reg' },
    retire: { name: 'Retirement', g: 'inv' },
    broker: { name: 'Brokerage account', g: 'inv' },
    crypto: { name: 'Crypto', g: 'inv' },
    autre: { name: 'Other investment', g: 'inv' }
  },
  wizardAccs: ['cc', 'savings', 'emergency', 'retire', 'broker'],
  assetKinds: { immo: 'Real estate', vehicule: 'Vehicle', other: 'Other asset' },
  capNote: '',

  example() {
    return {
      name: 'Alex', housing: 'rent',
      income: { sal: 2800, other: 60 },
      lines: { Rent: 950, 'Renters insurance': 15, Utilities: 70, Internet: 35, Groceries: 320, Transport: 60, Health: 30, Phone: 20, Subscriptions: 40, 'Eating out': 180, Shopping: 100, Travel: 150 },
      accs: [['cc', 1800, 0], ['savings', 5200, 200], ['emergency', 4000, 100], ['retire', 7300, 250], ['broker', 2600, 100]],
      debts: [{ name: 'Student loan', crd: 6800, pay: 210, rate: 3.5 }],
      assets: [{ kind: 'vehicule', name: 'Car', val: 7000 }],
      tx: [[3, 68.4, 'Supermarket', 'Groceries'], [5, 12.5, 'Bakery', 'Groceries'], [8, 47.2, 'Supermarket', 'Groceries'], [11, 32, 'Restaurant', 'Eating out'], [14, 58.9, 'Supermarket', 'Groceries'], [15, 45, 'Jumper', 'Shopping']]
    };
  }
};
