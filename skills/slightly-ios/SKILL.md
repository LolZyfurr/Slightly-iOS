---
name: slightly-ios
description: >-
  Build consistent Apple Liquid Glass UIs using the Slightly iOS Design System
  across Standalone Web (jsDelivr), Node.js, and Electron. Enforces live
  auto-sync with the Slightly iOS GitHub repository so every app—old and new—uses
  the exact latest components, tokens, and optical refraction engine.
---

# Slightly iOS — AI Agent Build Skill

> **Source Repository:** `https://github.com/YOUR_GITHUB_USER/slightly-ios`  
> **Live Manifest:** `https://raw.githubusercontent.com/YOUR_GITHUB_USER/slightly-ios/main/lib/manifest.json`  
> **Live Skill:** `https://raw.githubusercontent.com/YOUR_GITHUB_USER/slightly-ios/main/skills/slightly-ios/SKILL.md`  
> **Component API Reference:** [`references/components.md`](references/components.md)

---

## 1. Mandatory Auto-Update Check (Run Before Building UI)

To guarantee consistency across **all apps (old and new)**, never rely solely on a stale cached local copy of this skill:

1. **Fetch the live manifest & skill from GitHub `main`** before generating or modifying Slightly iOS UI:
   - Read `https://raw.githubusercontent.com/YOUR_GITHUB_USER/slightly-ios/main/lib/manifest.json`
   - Compare its `version`, `builtAt`, and `components` list against your local `skills/slightly-ios/manifest.json` (or `node_modules/slightly-ios/lib/manifest.json`).
   - If the remote `main` copy is newer or local files are missing, fetch and follow `https://raw.githubusercontent.com/YOUR_GITHUB_USER/slightly-ios/main/skills/slightly-ios/SKILL.md` and `references/components.md`.
2. **If you have shell access in the target project**:
   - Refresh both the package and local skill files automatically:
     ```bash
     npx slightly-ios update --all
     ```
   - Or, in a project without `slightly-ios` installed yet, sync the skill directly from GitHub:
     ```bash
     curl -fsSL https://raw.githubusercontent.com/YOUR_GITHUB_USER/slightly-ios/main/scripts/sync-skill.mjs | node - --all
     ```
3. **Always keep consumer apps auto-updating**:
   - **Standalone Web (jsDelivr):** Prefer `autoload.js` (resolves the latest GitHub `main` commit SHA dynamically) or `@main` CDN URLs (`lib/slightly-ios.css` + `lib/slightly-ios.standalone.js` / `lib/slightly-ios.cdn.js`).
   - **Node.js & Electron:** Depend on `"slightly-ios": "github:YOUR_GITHUB_USER/slightly-ios#main"` and include `"sync:slightly-ios": "npx slightly-ios update"` (or a `"postinstall"` hook running `slightly-ios sync-skill`).

---

## 2. Environment Setup Patterns

### A. Standalone Web (No Build Step / jsDelivr)

**Option 1 — Auto-Updating Loader (Recommended for cross-app consistency):**
```html
<div id="app"></div>
<script type="module">
  import { loadSlightlyIOS } from 'https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/autoload.js';

  const { ActionSheet, renderSlightlyIOS } = await loadSlightlyIOS({
    repo: 'YOUR_GITHUB_USER/slightly-ios',
    branch: 'main',
  });

  renderSlightlyIOS(
    ActionSheet,
    {
      title: 'Save Changes?',
      message: 'Your edits will sync across all devices.',
      actions: [
        { id: 'save', label: 'Save Changes', role: 'none' },
        { id: 'discard', label: 'Discard Draft', role: 'destructive' },
      ],
      onAction: (action) => console.log(action.label),
    },
    '#app'
  );
</script>
```

**Option 2 — Direct jsDelivr + React Importmap (when using your own React 19 app/JSX):**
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
```

### B. Node.js (SSR & Pure Token Pipelines)

Install from GitHub:
```bash
npm install github:YOUR_GITHUB_USER/slightly-ios#main
```

- **React SSR (`renderToString` / Next.js / Express):**
  ```ts
  import { renderToString } from 'react-dom/server';
  import { Window, ActionSheet } from 'slightly-ios';
  // Import 'slightly-ios/styles.css' in your client bundle or serve node_modules/slightly-ios/lib/slightly-ios.css
  ```
- **Pure Node.js (Zero React — Token & CSS generation):**
  ```ts
  import {
    FIGMA_WINDOW_DEFAULTS,
    generateWindowCssTokens,
    generateActionSheetCssTokens,
  } from 'slightly-ios/tokens';
  ```

### C. Electron (Main + Preload + Renderer)

**1. `main.ts`:**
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
      surface: 'glass', // enables transparent + macOS vibrancy
      preload: path.join(__dirname, 'preload.js'),
    })
  );

  registerSlightlyWindowIpc(ipcMain, (event) =>
    BrowserWindow.fromWebContents(event.sender)
  );
});
```

**2. `preload.ts`:**
```ts
import { contextBridge, ipcRenderer } from 'electron';
import { exposeSlightlyWindowBridge } from 'slightly-ios/electron';

exposeSlightlyWindowBridge(contextBridge, ipcRenderer);
```

**3. Renderer `App.tsx`:**
```tsx
import 'slightly-ios/styles.css';
import { Window } from 'slightly-ios';
import { getSlightlyWindowHandlers } from 'slightly-ios/electron';

export function App() {
  return (
    <Window
      title="My App"
      windowType="sidebar"
      surface="glass"
      {...getSlightlyWindowHandlers()}
    >
      <div>Desktop workspace content</div>
    </Window>
  );
}
```

---

## 3. UI Composition Rules for Slightly iOS

1. **Always import `slightly-ios/styles.css`** (or load `lib/slightly-ios.css` via jsDelivr) in every web/Electron renderer app so Tailwind utilities, `.font-sf-pro`, scoped `box-sizing`, and `@keyframes siSheetIn` resolve properly.
2. **Use `backdropRef` for cross-browser Liquid Glass optics**: When placing `ActionSheet`, `ContextMenu`, `TabBar`, `Slider`, `ToggleSwitch`, `SegmentedControl` (`surface="glass"`), `Window` (`surface="glass"`), or `LiquidGlassSurface` over rich wallpaper or scrollable artwork, pass a `backdropRef` pointing to the underlying backdrop container and a `backdropRevision` key when the backdrop theme changes. This enables full SVG chromatic dispersion and rim refraction across Chrome, Safari, and Firefox.
3. **Stick to Figma-faithful props & defaults**: Never hand-code duplicate iOS glass CSS when a Slightly iOS component or token helper (`FIGMA_*_DEFAULTS`, `generate*CssTokens`) already provides it.
4. **Use `<Typography>` for all iOS text hierarchy**: Choose from the 10 calibrated SF Pro scales (`large-title`, `title-1`..`title-3`, `headline`, `body`, `callout`, `subheadline`, `footnote`, `caption-1`, `caption-2`) and semantic colors (`primary`, `secondary`, `tertiary`, `accent`, `destructive`).
5. **Preserve accessibility & reduced motion**: Provide meaningful `ariaLabel` props on `Slider`, `ToggleSwitch`, `TabBar`, and `SegmentedControl`, and never override `prefers-reduced-motion`.
