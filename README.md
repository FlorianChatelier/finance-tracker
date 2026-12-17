# Finance Tracker

A simple, good-looking yearly budget app for Mac, iPhone and iPad. Free and open source.

Finance Tracker is an installable web app (PWA): add it to your home screen or Dock and it opens like a native app. Everything stays on your device (browser storage). No account, no server, no tracking.

Available in **French** and **English**, chosen on the first screen and changeable in Settings. French mode uses French accounts (Livret A, LDDS, LEP, PEL, PEA, assurance vie, with their caps); English mode uses generic accounts (savings, emergency fund, retirement, brokerage). Currency: EUR, USD, GBP, CHF or CAD.

**New here? Read the [installation guide](INSTALL.md)**: free hosting on GitHub Pages in 5 minutes, then install on iPhone, iPad or Mac.

## Features
- Guided setup in 5 minutes: language, income, housing (renting / owner / living with others), daily spending, savings
- Month-by-month budget with lines and categories you rename, add or delete (with undo)
- Left to live on, savings rate, where your salary goes, the 50/30/20 rule
- Expense entry, planned vs actual
- Net worth tab: accounts (with French caps in French mode), assets, debts, net worth over time
- Several years (2027, 2028…): a new year copies the previous one
- 3 styles (Graphite, Nuit, Poudre) or your own colours; the app icon follows your colours
- JSON backup and restore
- Help page with tips

## Use it
The `docs/` folder is a ready-to-host build. Serve it from GitHub Pages (Settings → Pages → branch `main`, folder `/docs`), Netlify, Cloudflare Pages or any static HTTPS host. Step by step: [INSTALL.md](INSTALL.md).

Install: Safari on iPhone/iPad → Share → "Add to Home Screen". Safari on Mac → File → "Add to Dock".

## Build
```
npm install
npm run dev          # development server
npm run build:docs   # rebuild docs/ (the hosted app)
npm run build        # build to dist-fr/
```
Optional paid/demo mode (licence key via Gumroad or Lemon Squeezy): `VITE_LICENCE_MODE=licence`, settings in `src/config.js`. Open source builds use the default `free` mode (everything unlocked).

## Structure
- `src/i18n.js`: language and currency, picked at startup; `t()` translates UI text.
- `src/locales/en.js`: English UI text, keyed by the French source text.
- `src/packs/fr.js`, `src/packs/en.js`: everything language-specific (accounts, caps, housing lines, default lines, example data). Copy one to add a language.
- `src/config.js`: styles, colour palette, optional licence mode.
- `src/store.js`: data model, validation, calculations, setup wizard.
- `src/icon.js`: app icon generated from the chosen colours.
- `src/views/`: Wizard, Overview, Budget, Spending, Wealth, Settings, Help.
- `src/styles.css`: one variable set per style.
- `public/`: manifest, icons, service worker.

## Privacy
Data lives in `localStorage` on the device only. Use Settings → Backup to export a JSON file.

## Contributing
Issues and pull requests are welcome: new languages (see INSTALL.md, "Add a language"), fixes.

## License
MIT © Florian Chatelier
