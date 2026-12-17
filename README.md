# Finance Tracker

A simple, good-looking yearly budget app for Mac, iPhone and iPad. Free and open source.

Finance Tracker is an installable web app (PWA): add it to your home screen or Dock and it opens like a native app. Everything stays on your device (browser storage). No account, no server, no tracking.

The interface is in **French** and the default country pack is **France** (Livret A, LDDS, LEP, PEL, PEA, assurance vie, with their caps).

## Features
- Guided setup in 2 minutes: income, housing (tenant / owner / hosted), daily spending, savings
- Month-by-month budget with lines and categories you rename, add or delete (with undo)
- "Reste à vivre", savings rate, where your salary goes, the 50/30/20 rule
- Expense entry, planned vs actual
- Wealth tab: accounts with French caps, assets, debts, net worth over time
- Several years (2027, 2028…): a new year copies the previous one
- 3 styles (Graphite, Nuit, Poudre) or your own colours; the app icon follows your colours
- JSON backup and restore
- Help page with tips

## Use it
Open `demo/index.html` from any static HTTPS host (Netlify, GitHub Pages, Cloudflare Pages…). The `demo/` folder is a ready-to-host build.

Install: Safari on iPhone/iPad → Share → "Add to Home Screen". Safari on Mac → File → "Add to Dock".

## Build
```
npm install
npm run build                      # France -> dist-fr/
VITE_COUNTRY=uk npx vite build     # another country: add src/packs/uk.js first
```
Optional paid/demo mode (licence key via Gumroad or Lemon Squeezy): `VITE_LICENCE_MODE=licence`, settings in `src/config.js`. Open source builds use the default `free` mode (everything unlocked).

## Structure
- `src/packs/fr.js`: everything country-specific (accounts, caps, housing lines, default lines, example data). Copy it to add a country.
- `src/config.js`: styles, colour palette, optional licence mode.
- `src/store.js`: data model, validation, calculations, setup wizard.
- `src/icon.js`: app icon generated from the chosen colours.
- `src/views/`: Wizard, Overview, Budget, Spending, Wealth, Settings, Help.
- `src/styles.css`: one variable set per style.
- `public/`: manifest, icons, service worker.

## Privacy
Data lives in `localStorage` on the device only. Use Settings → Backup to export a JSON file.

## Contributing
Issues and pull requests are welcome: new country packs, translations, fixes.

## License
MIT © Florian Chatelier
