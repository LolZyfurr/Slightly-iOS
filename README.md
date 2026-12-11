<div align="center">
  <h1>Slightly iOS Design System</h1>
  <p>
    Figma-faithful Apple Liquid Glass React components, SF Pro typography, and real-time optical refraction — packaged for <strong>Standalone Web (jsDelivr)</strong>, <strong>Node.js</strong>, <strong>Electron</strong>, and <strong>AI Agents</strong>.
  </p>
</div>

## What's Included

- **8 Components:** `ActionSheet` (+ `ActionSheetModal`), `ContextMenu` (+ `ContextMenuOverlay`), `Slider`, `ToggleSwitch`, `TabBar`, `Typography` (32 SF Pro styles), `SegmentedControl`, and `Window` (Electron-ready).
- **Optical Liquid Glass Engine:** Cross-browser SVG displacement & chromatic dispersion (`LiquidGlassSurface`, `createGlass`, `createSpring`).
- **Multi-Environment Bundles (`lib/`):**
  - **Standalone Web (jsDelivr):** Auto-updating `autoload.js`, zero-config `slightly-ios.standalone.js`, importmap `slightly-ios.cdn.js`, classic UMD `slightly-ios.umd.js`, and scoped `slightly-ios.css`.
  - **Node.js:** ESM (`slightly-ios.js`) & CommonJS (`slightly-ios.cjs`) SSR-safe React exports + pure zero-React `slightly-ios/tokens`.
  - **Electron:** Main, Preload, IPC, and Renderer helpers via `slightly-ios/electron`.
- **Auto-Updating AI Agent Skill:** `skills/slightly-ios/SKILL.md` + `npx slightly-ios sync-skill` / `npx slightly-ios update`.

## Quick Start

See **[SETUP.md](./SETUP.md)** for full step-by-step instructions across every environment:

1. **Bind your GitHub repo & rebuild `lib/`:**
   ```bash
   npm install
   npm run configure:repo -- YOUR_GITHUB_USER/slightly-ios
   ```
2. **Use in Standalone Web (jsDelivr Auto-Updater):**
   ```html
   <div id="app"></div>
   <script type="module">
     import { loadSlightlyIOS } from 'https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/autoload.js';
     const { ActionSheet, renderSlightlyIOS } = await loadSlightlyIOS();
     renderSlightlyIOS(ActionSheet, { title: 'Hello Slightly iOS' }, '#app');
   </script>
   ```
3. **Use in Node.js or Electron:**
   ```bash
   npm install github:YOUR_GITHUB_USER/slightly-ios#main
   ```
4. **Install / Sync AI Agent Skill:**
   ```bash
   npx slightly-ios sync-skill --all
   ```

## Local Component Playground

Run the interactive Playground, Documentation, and Token Spec Explorer locally:

```bash
npm install
npm run dev
```

Run tests & rebuild distributable library bundles:

```bash
npm test
npm run build:lib
```
