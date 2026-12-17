# Finance Tracker · budget personnel (React PWA)

Live demo: https://dancing-kulfi-fe505a.netlify.app

`demo/` holds the ready-to-host sale build (demo limits + licence key unlock): drag it to Netlify or any static HTTPS host.

Standalone installable budget app (PWA). One template per country: only the chosen country pack is compiled in. Data stays on the device (localStorage) with JSON export/import. No server, no Claude dependency.

## Build
```
npm install
npm run build            # France, free full mode -> dist-fr/
VITE_COUNTRY=uk npx vite build   # later: needs src/packs/uk.js
VITE_LICENCE_MODE=licence npx vite build --outDir dist-fr-vente --emptyOutDir   # sale build = demo/
```
Upload the content of `dist-fr/` to any static HTTPS host. The JS is compiled and minified (not human-friendly), but any web app's code can still be downloaded: the licence check is a deterrent, not DRM.

## Structure
- `src/packs/fr.js`: everything French (accounts PEA/LEP/LDDS…, caps, housing lines, default lines, example data).
- `src/config.js`: monetization (`LICENCE`: Gumroad product id, buy link, demo limits) and styles (`THEMES`: Graphite, Nuit, Poudre, Personnaliser).
- `src/store.js`: data model, validation, calculations, wizard build.
- `src/views/`: Wizard, Overview, Budget, Spending, Wealth, Settings.
- `src/styles.css`: one variable set per style (`[data-style=…]`).
- `public/`: manifest, icons, service worker.

## Housing (wizard step 3)
Locataire: loyer, assurance habitation, énergie, internet. Propriétaire: crédit immobilier, charges de copro, taxe foncière, assurance habitation, énergie, internet. Hébergé: participation au logement. Everything else is minimal; users add their own lines (wizard and Budget tab).

## Tests
Playwright scripts (kept in the project files, `cto/budget-app/_tests/`): `t2.py` (Playwright): wizard, housing switch, custom line, carry-forward, add/rename/delete + undo, expense entry, no overflow at 390 / 820 / 1440 px, no console errors.


---
Finance Tracker · par Florian Chatelier. All rights reserved.
