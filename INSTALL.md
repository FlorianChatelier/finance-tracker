# Installation guide

Finance Tracker is a web app you install from a web page. There are two ways to get it:

1. **Use a copy someone already hosts**: skip to [Install the app on your devices](#2-install-the-app-on-your-devices).
2. **Host your own copy for free** (about 5 minutes, no code needed): start with [Host it for free](#1-host-it-for-free).

Your budget is never sent anywhere. It is stored in the browser of each device, whoever hosts the page.

---

## 1. Host it for free

The ready-to-use app is the `docs/` folder of this repository. Any static host can serve it. Pick one option.

### Option A: GitHub Pages (recommended)

You need a free GitHub account.

1. Open this repository on GitHub and click **Fork** (top right), then **Create fork**. You now have your own copy.
   - Only public repositories get free GitHub Pages. A fork of a public repository is public.
2. In your fork, open **Settings** → **Pages** (left menu).
3. Under **Build and deployment**:
   - **Source**: *Deploy from a branch*
   - **Branch**: `main`, folder `/docs`
   - Click **Save**.
4. Wait one or two minutes, then refresh the page. GitHub shows the address of your app, for example:
   `https://YOUR-USERNAME.github.io/finance-tracker/`
5. Open that address. That's your app.

To get updates later: on your fork's main page, click **Sync fork** → **Update branch**. GitHub Pages republishes by itself.

### Option B: Netlify Drop (no GitHub account)

1. Download this repository: green **Code** button → **Download ZIP**, then unzip it.
2. Go to <https://app.netlify.com/drop> and create a free account if asked.
3. Drag the **`docs`** folder (not the whole project) onto the page.
4. Netlify gives you an address like `https://something.netlify.app`. Open it.

To update, drag the new `docs` folder onto your site's **Deploys** page.

### Option C: any other static host

Cloudflare Pages, Vercel, your own server… Upload the content of `docs/` as-is. The app must be served over **HTTPS** to be installable and to work offline.

---

## 2. Install the app on your devices

Open your app's address, then:

| Device | Steps |
| --- | --- |
| **iPhone / iPad** | In **Safari**: Share button → **Add to Home Screen** → Add. |
| **Mac** | In **Safari**: **File** → **Add to Dock**. In Chrome or Edge: the **Install** icon at the right of the address bar. |
| **Android** | In **Chrome**: menu ⋮ → **Install app**. |
| **Windows / Linux** | In Chrome or Edge: the **Install** icon in the address bar. |

Once installed, the app opens in its own window and works offline.

### First launch

- Pick your **language** (Français or English) at the top of the first screen. You can change it later in **Settings → Language and currency**, along with the currency (EUR, USD, GBP, CHF, CAD).
- Pick a style or your own colours. The app icon follows your colours.
  - iPhone, iPad and Mac keep the icon from the moment of installation. After changing colours, remove the app from the home screen or Dock and add it again to see the new icon.
- Follow the 5-step setup, or tap **Explore with an example first**.

### Moving to another device

Each device keeps its own data. To copy your budget:

1. On the first device: **Settings → Backup → Export**. You get a `.json` file.
2. Send the file to the other device (AirDrop, email, cloud drive).
3. On the other device: **Settings → Backup → Import** and pick the file.

Export a backup from time to time: clearing your browser data also erases the app's data.

---

## 3. Build from source (developers)

Requirements: [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/FlorianChatelier/finance-tracker.git
cd finance-tracker
npm install
npm run dev          # local development server
npm run build:docs   # rebuild the docs/ folder served by GitHub Pages
```

`npm run build` writes a build to `dist-fr/` instead, if you prefer not to touch `docs/`.

### Add a language

1. Copy `src/packs/en.js` to `src/packs/xx.js` and translate the account types, housing lines, months and example data.
2. Copy `src/locales/en.js` to `src/locales/xx.js` and translate the values (the keys are the French source text).
3. Register both in `src/i18n.js` (`LANGS`, the packs, and the dictionary used by `t()`).
