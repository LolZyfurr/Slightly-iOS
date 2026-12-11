# Slightly iOS — Setup & Integration Guide

This guide covers publishing **Slightly iOS** to GitHub and consuming it—with automatic cross-app updates—in **Standalone Web (jsDelivr)**, **Node.js**, **Electron**, and **AI coding agents**.

---

## 1. Bind Your GitHub Repository (One-Time Setup)

After cloning or pushing this project to GitHub, run the configuration script once with your `<owner>/<repo>`:

```bash
npm install
npm run configure:repo -- YOUR_GITHUB_USER/slightly-ios
```

This single command:
1. Updates `slightly-ios.config.json`, `package.json`, `README.md`, `SETUP.md`, `skills/slightly-ios/*`, and `lib/autoload.js` with your real GitHub repository path.
2. Rebuilds all production artifacts in `lib/` (`slightly-ios.css`, ESM, CJS, jsDelivr CDN, Standalone browser, Electron, Node tokens, `.d.ts` declarations, and `lib/manifest.json`).

Commit and push to `main`:

```bash
git add .
git commit -m "chore: configure Slightly iOS for GitHub, jsDelivr, Node, and Electron"
git push -u origin main
```

> **Note:** Keep `lib/` tracked in Git! jsDelivr serves files directly from your GitHub repository without running a build step, and `.github/workflows/build-and-purge.yml` automatically rebuilds `lib/` and purges the jsDelivr cache on every push to `main`.

---

## 2. Standalone Web (jsDelivr CDN — Zero Build Step)

### Option A: Auto-Updating Loader (Always Latest Across All Apps)

`lib/autoload.js` queries GitHub's latest `main` commit SHA (cached briefly in `sessionStorage` with automatic fallback to `@main`), injects the matching `slightly-ios.css`, and imports the standalone bundle from that exact commit. Every old and new web page immediately receives updates when you push to `main`:

```html
<!doctype html>
<html lang="en">
  <body style="margin: 0; padding: 32px; background: linear-gradient(135deg, #dbeafe, #fce7f3); min-height: 100vh;">
    <div id="app"></div>

    <script type="module">
      import { loadSlightlyIOS } from 'https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/autoload.js';

      const { ActionSheet, renderSlightlyIOS } = await loadSlightlyIOS();

      renderSlightlyIOS(
        ActionSheet,
        {
          title: 'Slightly iOS',
          message: 'Loaded directly from GitHub + jsDelivr with auto-updates.',
          actions: [
            { id: 'ok', label: 'Continue', role: 'none' },
            { id: 'delete', label: 'Remove Item', role: 'destructive' },
          ],
          onAction: (action) => console.log('Clicked:', action.label),
        },
        '#app'
      );
    </script>
  </body>
</html>
```

### Option B: Direct ESM + Import Map (Use Your Own React/JSX App)

If your page already uses React via import maps, load `slightly-ios.cdn.js` (which bundles icons while sharing your page's React instance):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/slightly-ios.css" />

<script type="importmap">
  {
    "imports": {
      "react": "https://esm.sh/react@19",
      "react-dom": "https://esm.sh/react-dom@19",
      "react/jsx-runtime": "https://esm.sh/react@19/jsx-runtime",
      "slightly-ios": "https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/slightly-ios.cdn.js"
    }
  }
</script>

<script type="module">
  import React from 'react';
  import { createRoot } from 'https://esm.sh/react-dom@19/client';
  import { ToggleSwitch } from 'slightly-ios';

  createRoot(document.getElementById('root')).render(
    React.createElement(ToggleSwitch, { checked: true, onChange: console.log })
  );
</script>
```

### Option C: Classic `<script>` Tag (Global `window.SlightlyIOS`)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/slightly-ios.css" />
<script src="https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/slightly-ios.umd.js"></script>
<script>
  SlightlyIOS.renderSlightlyIOS(SlightlyIOS.ActionSheet, { title: 'Hello World' }, '#app');
</script>
```

---

## 3. Node.js Environment

Install directly from your GitHub repository:

```bash
npm install github:YOUR_GITHUB_USER/slightly-ios#main
```

### A. Pure Node.js Tokens & CSS Generation (Zero React Required)

```js
import {
  FIGMA_WINDOW_DEFAULTS,
  generateWindowCssTokens,
  generateActionSheetCssTokens,
  FIGMA_ACTION_SHEET_DEFAULTS,
} from 'slightly-ios/tokens';

const css = generateWindowCssTokens({ ...FIGMA_WINDOW_DEFAULTS, mode: 'dark' });
console.log(css);
```

CommonJS (`require`) also works out of the box:

```js
const { generateWindowCssTokens, FIGMA_WINDOW_DEFAULTS } = require('slightly-ios/tokens');
```

### B. Node.js Server-Side Rendering (SSR with React)

```js
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionSheet, Window } from 'slightly-ios';

const html = renderToString(
  React.createElement(Window, { title: 'SSR App' }, React.createElement(ActionSheet, { title: 'Confirm' }))
);
```

---

## 4. Electron Environment

Install in your Electron project:

```bash
npm install github:YOUR_GITHUB_USER/slightly-ios#main
```

### Main Process (`electron/main.ts`)

```ts
import path from 'node:path';
import { app, BrowserWindow, ipcMain } from 'electron';
import { createSlightlyWindowOptions, registerSlightlyWindowIpc } from 'slightly-ios/electron';

app.whenReady().then(() => {
  const win = new BrowserWindow(
    createSlightlyWindowOptions({
      width: 840,
      height: 400,
      mode: 'light',
      surface: 'glass', // sets transparent: true + macOS vibrancy
      preload: path.join(__dirname, 'preload.js'),
    })
  );

  registerSlightlyWindowIpc(ipcMain, (event) =>
    BrowserWindow.fromWebContents(event.sender)
  );

  win.loadURL('http://localhost:5173'); // or loadFile('dist/index.html')
});
```

### Preload Script (`electron/preload.ts`)

```ts
import { contextBridge, ipcRenderer } from 'electron';
import { exposeSlightlyWindowBridge } from 'slightly-ios/electron';

exposeSlightlyWindowBridge(contextBridge, ipcRenderer);
```

### Renderer (`src/App.tsx`)

```tsx
import 'slightly-ios/styles.css';
import { Window } from 'slightly-ios';
import { getSlightlyWindowHandlers } from 'slightly-ios/electron';

export default function App() {
  return (
    <Window
      title="Slightly iOS Desktop"
      windowType="sidebar"
      surface="glass"
      {...getSlightlyWindowHandlers()}
      sidebarContent={<div>Navigation</div>}
    >
      <p>Ready for macOS, Windows, and Linux.</p>
    </Window>
  );
}
```

> **Tip (Live Auto-Updating CSS in Electron):** If you want old Electron binaries to pick up visual tweaks without rebuilding the app, load `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/slightly-ios.css">` in your Electron `index.html` (or use `loadSlightlyIOS()` in renderer).

---

## 5. AI Agent Skill & Cross-App Auto-Updating

The AI agent skill lives at `skills/slightly-ios/SKILL.md` (with full component prop specs in `skills/slightly-ios/references/components.md`).

### Install / Sync Skill into Any App (Old or New)

If `slightly-ios` is installed in the project:
```bash
npx slightly-ios sync-skill --all
```

Or pull directly from GitHub into any project (even one without Node dependencies):
```bash
curl -fsSL https://raw.githubusercontent.com/YOUR_GITHUB_USER/slightly-ios/main/scripts/sync-skill.mjs | node - --all
```

This syncs the latest skill into `.skills/slightly-ios/`, `.claude/skills/slightly-ios/`, `.agents/skills/slightly-ios/`, `.aistudio/skills/slightly-ios/`, and `.cursor/rules/slightly-ios.mdc`.

### Keep All Apps Auto-Synced Automatically

Add these scripts to any consuming app's `package.json`:

```json
{
  "dependencies": {
    "slightly-ios": "github:YOUR_GITHUB_USER/slightly-ios#main"
  },
  "scripts": {
    "postinstall": "slightly-ios sync-skill",
    "sync:ui": "slightly-ios update"
  }
}
```

- Whenever someone runs `npm install` or `npm run sync:ui`, both the library (`#main`) and the AI agent skill stay synchronized with GitHub `main`.
- Whenever an AI agent reads `SKILL.md`, its first instruction is to check GitHub `main`'s `lib/manifest.json` and live `SKILL.md` so even older repos build with the newest components and tokens.
- Whenever you push to `main`, `.github/workflows/build-and-purge.yml` automatically rebuilds `lib/` and purges jsDelivr's cache so standalone web apps stay consistent right away.
