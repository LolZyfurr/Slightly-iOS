<div align="center">
  <h1>Slightly iOS Design System</h1>
  <p>
    Figma-faithful Apple Liquid Glass React components, SF Pro typography, Apple HIG layouts, and native hardware-accelerated CSS blur — ready to drop into <strong>Standalone Web (jsDelivr)</strong>, <strong>Node.js</strong>, <strong>Electron</strong>, and <strong>AI Coding Agents</strong>.
  </p>
  <p>
    <a href="https://lolzyfurr.github.io/Slightly-iOS/"><strong>Live Playground & Docs</strong></a> ·
    <a href="./SETUP.md"><strong>Full Setup & Integration Guide</strong></a> ·
    <a href="./skills/slightly-ios/SKILL.md"><strong>AI Agent Skill</strong></a>
  </p>
</div>

## What's Included

- **26 Slightly iOS Components & Foundations:** Including `ActionSheet`, `ContextMenu`, `Menu`, `Toolbar`, `Slider`, `ToggleSwitch`, `TabBar`, `Typography`, `SegmentedControl`, `Window` (Electron-ready), `ColorScheme`, `TextField`, `Button`, `Sheet`, `Alert`, `Popover`, and more.
- **Native CSS Blur Glass Surface:** Reliable, zero-dependency hardware-accelerated `backdrop-filter` blur, saturation vibrancy, and specular edge highlights (`LiquidGlassSurface`).
- **Prebuilt Multi-Environment Bundles (`lib/`):**
  - **Standalone Web (jsDelivr):** Auto-updating `autoload.js`, zero-config `slightly-ios.standalone.js`, import-map `slightly-ios.cdn.js`, classic UMD `slightly-ios.umd.js`, and scoped `slightly-ios.css`.
  - **Node.js & SSR:** ESM (`slightly-ios.js`) and CommonJS (`slightly-ios.cjs`) React exports, plus zero-React `slightly-ios/tokens`.
  - **Electron:** Main, Preload, IPC, and Renderer window helpers via `slightly-ios/electron`.
- **Auto-Updating AI Agent Skill & Apple HIG Guide:** `skills/slightly-ios/SKILL.md` + `references/hig-layouts.md` keep AI coding assistants aligned with the latest components and Apple Human Interface Guidelines across every project.

---

## Quick Start

### 1. Standalone Web (No Build Step — jsDelivr CDN)

Use `autoload.js` to load Slightly iOS directly in any HTML page and stay automatically up to date with `main`:

```html
<div id="app"></div>
<script type="module">
  import { loadSlightlyIOS } from 'https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/autoload.js';

  const { ActionSheet, renderSlightlyIOS } = await loadSlightlyIOS();

  renderSlightlyIOS(
    ActionSheet,
    {
      title: 'Save Changes?',
      actions: [
        { id: 'save', label: 'Save', role: 'none' },
        { id: 'discard', label: 'Discard', role: 'destructive' },
      ],
    },
    '#app'
  );
</script>
```

### 2. React, Node.js, or Electron App

Install directly from GitHub:

```bash
npm install github:LolZyfurr/Slightly-iOS#main
```

```tsx
import 'slightly-ios/styles.css';
import { ActionSheet, ToggleSwitch, Window } from 'slightly-ios';
```

Pure Node.js (zero React required for design tokens & CSS generation):

```js
import { FIGMA_WINDOW_DEFAULTS, generateWindowCssTokens } from 'slightly-ios/tokens';
```

### 3. Add the Slightly iOS Skill to Your AI Coding Agent

Keep Cursor, Claude Code, AI Studio, and other coding agents building with the exact latest components:

```bash
npx slightly-ios sync-skill --all
```

Or without installing the package first:

```bash
curl -fsSL https://raw.githubusercontent.com/LolZyfurr/Slightly-iOS/main/scripts/sync-skill.mjs | node - --all
```

See **[SETUP.md](./SETUP.md)** for full instructions covering jsDelivr import maps, UMD scripts, Node SSR, Electron main/preload wiring, cross-app auto-updating, GitHub Pages, and repository maintenance.

---

## Contributing & Running Locally

Clone the repository and start the interactive Playground, Documentation, and Token Explorer:

```bash
git clone https://github.com/LolZyfurr/Slightly-iOS.git
cd Slightly-iOS
npm install
npm run dev
```

Verify tests and rebuild `lib/` and the GitHub Pages `/docs` site:

```bash
npm test
npm run build:lib
npm run build:pages
```

For step-by-step instructions on connecting a local folder to GitHub, deploying GitHub Pages from `/docs`, or pushing updates via drag-and-drop ZIP (`update-from-zip.bat` / `update-from-zip.sh`), see **[Connecting to GitHub & Pushing Updates](./SETUP.md#6-connecting-to-the-github-repo-github-pages--pushing-updates)** in `SETUP.md`.
