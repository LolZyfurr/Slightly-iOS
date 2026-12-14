# Slightly iOS — Setup & Integration Guide

Everything you need to use **Slightly iOS** in **Standalone Web pages (jsDelivr)**, **Node.js / React apps**, **Electron desktop apps**, and **AI coding agents** — plus maintainer instructions for connecting the GitHub repository, GitHub Pages (`/docs`), and pushing updates.

---

## 1. Standalone Web (jsDelivr CDN — Zero Build Step)

### Option A: Auto-Updating Loader (Recommended)

`lib/autoload.js` looks up the latest `main` commit SHA on GitHub (cached briefly in `sessionStorage` with fallback to `@main`), injects `lib/slightly-ios.css`, and loads the standalone browser bundle from that exact commit. Any page using it stays consistent whenever updates ship to `main`:

```html
<!doctype html>
<html lang="en">
  <body style="margin: 0; padding: 32px; background: linear-gradient(135deg, #dbeafe, #fce7f3); min-height: 100vh;">
    <div id="app"></div>

    <script type="module">
      import { loadSlightlyIOS } from 'https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/autoload.js';

      const { ActionSheet, renderSlightlyIOS } = await loadSlightlyIOS();

      renderSlightlyIOS(
        ActionSheet,
        {
          title: 'Slightly iOS',
          message: 'Loaded directly from jsDelivr with automatic updates.',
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

### Option B: Direct ESM + Import Map (Share Your Own React 19 Instance)

If your site already loads React via an import map, use `slightly-ios.cdn.js`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/slightly-ios.css" />

<script type="importmap">
  {
    "imports": {
      "react": "https://esm.sh/react@19",
      "react-dom": "https://esm.sh/react-dom@19",
      "react/jsx-runtime": "https://esm.sh/react@19/jsx-runtime",
      "slightly-ios": "https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/slightly-ios.cdn.js"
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

### Option C: Classic `<script>` Tag (`window.SlightlyIOS`)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/slightly-ios.css" />
<script src="https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/slightly-ios.umd.js"></script>
<script>
  SlightlyIOS.renderSlightlyIOS(SlightlyIOS.ActionSheet, { title: 'Hello World' }, '#app');
</script>
```

---

## 2. React & Node.js Environments

Install directly from GitHub:

```bash
npm install github:LolZyfurr/Slightly-iOS#main
```

### A. React / Vite / Next.js Components

```tsx
import 'slightly-ios/styles.css';
import { ActionSheet, ContextMenu, SegmentedControl, Slider, TabBar, ToggleSwitch, Typography, Window } from 'slightly-ios';
```

### B. Pure Node.js Tokens & CSS Generation (Zero React Required)

Use the `slightly-ios/tokens` entry in Node scripts, build pipelines, or backend CSS generators:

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

CommonJS (`require`) is also supported:

```js
const { generateWindowCssTokens, FIGMA_WINDOW_DEFAULTS } = require('slightly-ios/tokens');
```

### C. Node.js Server-Side Rendering (SSR)

All components use isomorphic layout effects so they render cleanly in Node.js:

```js
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionSheet, Window } from 'slightly-ios';

const html = renderToString(
  React.createElement(Window, { title: 'SSR App' }, React.createElement(ActionSheet, { title: 'Confirm' }))
);
```

---

## 3. Electron Environment

Install in your Electron project:

```bash
npm install github:LolZyfurr/Slightly-iOS#main
```

### Main Process (`electron/main.ts`)

```ts
import path from 'node:path';
import { app, BrowserWindow, ipcMain } from 'electron';
import {
  attachSlightlyWindowEvents,
  createSlightlyWindowOptions,
  registerSlightlyWindowIpc,
} from 'slightly-ios/electron';

app.whenReady().then(() => {
  const win = new BrowserWindow(
    createSlightlyWindowOptions({
      width: 1120,
      height: 720,
      mode: 'light',
      surface: 'solid', // native OS shadow (hasShadow: true) with zero CSS clipping
      preload: path.join(__dirname, 'preload.js'),
    })
  );

  attachSlightlyWindowEvents(win);
  registerSlightlyWindowIpc(ipcMain, (event) =>
    BrowserWindow.fromWebContents(event.sender)
  );

  win.loadURL('http://localhost:5173'); // or win.loadFile('dist/index.html')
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
      surface="solid"
      {...getSlightlyWindowHandlers()}
      sidebarContent={<div>Navigation</div>}
    >
      <p>Ready for macOS, Windows, and Linux.</p>
    </Window>
  );
}
```

> **Tip (Live Styling Updates in Electron):** To let installed desktop builds pick up visual updates without shipping a new binary, add `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/slightly-ios.css">` to your renderer `index.html`.

---

## 4. AI Coding Agents (Auto-Updating Skill & Apple HIG Guide)

Slightly iOS ships with an AI agent skill at `skills/slightly-ios/SKILL.md`, component prop references in `skills/slightly-ios/references/components.md`, and Apple Human Interface Guidelines layout architecture in `skills/slightly-ios/references/hig-layouts.md`.

If `slightly-ios` is installed in your project:

```bash
npx slightly-ios sync-skill --all
```

Or install it into any repo without adding `slightly-ios` to `package.json`:

```bash
curl -fsSL https://raw.githubusercontent.com/LolZyfurr/Slightly-iOS/main/scripts/sync-skill.mjs | node - --all
```

This writes the skill into `.skills/slightly-ios/`, `.claude/skills/slightly-ios/`, `.agents/skills/slightly-ios/`, `.aistudio/skills/slightly-ios/`, and `.cursor/rules/slightly-ios.mdc`. Whenever an AI agent uses the skill, it checks `lib/manifest.json` on GitHub `main` first so your old and new projects stay consistent.

---

## 5. Keeping Consumer Apps Updated Automatically

Add these lines to any app's `package.json` so both the library and AI agent skill refresh together:

```json
{
  "dependencies": {
    "slightly-ios": "github:LolZyfurr/Slightly-iOS#main"
  },
  "scripts": {
    "postinstall": "slightly-ios sync-skill",
    "sync:ui": "slightly-ios update"
  }
}
```

- Run `npm run sync:ui` (or `npx slightly-ios check`) in any project to pull the latest code and skill from `main`.
- Standalone web pages using `autoload.js` pick up the latest commit SHA automatically on page load.

---

## 6. Connecting to the GitHub Repo, GitHub Pages & Pushing Updates

*(For maintainers managing or forking the Slightly iOS source repository itself.)*

### A. Connect a Local Folder to GitHub

If you cloned directly from GitHub (`git clone https://github.com/LolZyfurr/Slightly-iOS.git`), your Git connection is already configured.

If you are starting from a fresh folder or ZIP without `.git`:

```bash
git init -b main
git remote add origin https://github.com/LolZyfurr/Slightly-iOS.git
npm install
npm run configure:repo -- LolZyfurr/Slightly-iOS
git add -A
git commit -m "feat: initial Slightly iOS setup"
git push -u origin main
```

> If your remote repo already has commits and this is a fresh local folder, run `git pull origin main --allow-unrelated-histories` or clone first and use the drag-and-drop updater below instead so you never have to reconnect Git again.

### B. Enable GitHub Pages (Root `/docs` Folder)

The compiled interactive Playground and Documentation site lives in the repository's root `/docs` folder (with `.nojekyll` and relative asset paths):

1. Open your repository on GitHub and go to **Settings** -> **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select **Branch: `main`** and **Folder: `/docs`**, then click **Save**.
4. Your live site will publish at `https://lolzyfurr.github.io/Slightly-iOS/`.

### C. Push Updates Later (Drag-and-Drop ZIP — No PowerShell)

Whenever you download an updated `.zip` of this project:

- **Windows (CMD + Node.js, zero PowerShell):** Drag and drop the downloaded `.zip` directly onto **`update-from-zip.bat`** in your local repo folder (or double-click `update-from-zip.bat` to auto-select the newest project `.zip` in `Downloads`).
- **macOS / Linux:** Run `./update-from-zip.sh ~/Downloads/your-download.zip` (or `./update-from-zip.sh` to auto-detect from `~/Downloads`).

The updater automatically:
1. Extracts the `.zip` and updates source files while preserving `.git/`, `node_modules/`, `.env*`, and your repo binding.
2. Runs `npm install` if dependencies changed.
3. Rebuilds `lib/` (jsDelivr/Node/Electron bundles) and `docs/` (GitHub Pages).
4. Runs `npm test` to verify all unit tests pass.
5. Offers to `git add -A`, `git commit`, and `git push` to GitHub in one keystroke.

### D. Push Manual Edits with Git

If you edit files directly inside your clone:

```bash
npm test
npm run build:lib
npm run build:pages
git add -A
git commit -m "feat: describe your update"
git push
```

Every push to `main` also triggers `.github/workflows/build-and-purge.yml`, which runs tests, ensures `lib/` and `docs/` are up to date, and purges jsDelivr's `@main` cache automatically.
