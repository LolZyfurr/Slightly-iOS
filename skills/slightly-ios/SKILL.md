---
name: slightly-ios
description: >-
  Build consistent Apple Liquid Glass UIs using the Slightly iOS Design System
  and Apple Human Interface Guidelines (HIG) across Standalone Web (jsDelivr),
  Node.js, and Electron. Enforces live auto-sync with Slightly-iOS, native CSS
  backdrop-filter glass surfaces, and strict anti-override rules so component
  styling never drifts across apps.
---

# Slightly iOS — AI Agent Build Skill

> **Source Repository:** `https://github.com/LolZyfurr/Slightly-iOS`  
> **Live Manifest:** `https://raw.githubusercontent.com/LolZyfurr/Slightly-iOS/main/lib/manifest.json`  
> **Live Skill:** `https://raw.githubusercontent.com/LolZyfurr/Slightly-iOS/main/skills/slightly-ios/SKILL.md`  
> **Component API Reference:** [`references/components.md`](references/components.md)  
> **Apple HIG Layout Guide:** [`references/hig-layouts.md`](references/hig-layouts.md)

---

## 0. Immutable Design System Contract (Prevent Style Drift)

**CRITICAL RULE — NEVER MODIFY OR OVERRIDE SLIGHTLY iOS STYLING IN A CONSUMER APP:**
1. **Do NOT wrap Slightly iOS controls in custom ad-hoc borders, boxes, dark cards, or CSS overrides** (for example, do not target `[data-testid^="slightly-ios-"]` or add `!important` Tailwind classes to change component radii, knobs, tracks, backgrounds, or shadows).
2. **Do NOT copy-paste or fork component source code locally** and tweak styling inline — any local edit breaks consistency and gets overwritten on sync.
3. **Always configure via official component props and Figma `--si-color-*` tokens**:
   - Colors/Surfaces: use `mode="light" | "dark"`, `accent`, `surface`, `buttonStyle`, and CSS variables from `generateColorSchemeCssVariables()` (`--si-color-bg-grouped-primary`, `--si-color-bg-grouped-secondary`, `--si-color-separators-non-opaque`, `--si-color-accents-blue`, etc.).
   - Icons & Labels: pass `customIcon` (SVG/ReactNode/text) on `Button` / `TabBar` rather than rebuilding custom button shells.
   - Layouts: compose containers around Slightly iOS components using the Apple HIG patterns in [`references/hig-layouts.md`](references/hig-layouts.md) (Grouped Inset lists with hairline dividers — never box-in-a-box outlines around sliders or toggles).
4. **NEVER fake native Electron window actions with React collapse UI**: Do NOT write custom `onMinimize` / `onZoom` / `onClose` handlers that hide or collapse workspace content inside the window (such as `"Studio Collapsed"` / `"Restore"` screens). `<Window>` automatically wires its red/yellow/green traffic lights (and titlebar double-click) directly to `window.slightlyIOS` / `window.electronAPI` inside Electron.
5. **If an underlying component has a bug (e.g. shadow clipping, blur artifact, window sizing), fix it upstream in `Slightly-iOS`**, rebuild `lib/` (`npm run build:lib`), and pull the update in the consumer app (`npx slightly-ios update`).

---

## 1. Mandatory Auto-Update Check (Run Before Building UI)

To guarantee consistency across **all apps (old and new)**, never rely solely on a stale cached local copy of this skill:

1. **Fetch the live manifest & skill from GitHub `main`** before generating or modifying Slightly iOS UI:
   - Read `https://raw.githubusercontent.com/LolZyfurr/Slightly-iOS/main/lib/manifest.json`
   - Compare its `version`, `contentHash`, and `components` list against your local `skills/slightly-ios/manifest.json` (or `node_modules/slightly-ios/lib/manifest.json`).
   - If the remote `main` copy is newer or local files are missing, fetch and follow `https://raw.githubusercontent.com/LolZyfurr/Slightly-iOS/main/skills/slightly-ios/SKILL.md`, `references/components.md`, and `references/hig-layouts.md`.
2. **If you have shell access in the target project**:
   - Refresh both the package and local skill files automatically:
     ```bash
     npx slightly-ios update --all
     ```
   - Or, in a project without `slightly-ios` installed yet, sync the skill directly from GitHub:
     ```bash
     curl -fsSL https://raw.githubusercontent.com/LolZyfurr/Slightly-iOS/main/scripts/sync-skill.mjs | node - --all
     ```
3. **Always keep consumer apps auto-updating**:
   - **Standalone Web (jsDelivr):** Prefer `autoload.js` (resolves the latest GitHub `main` commit SHA dynamically) or `@main` CDN URLs (`lib/slightly-ios.css` + `lib/slightly-ios.standalone.js` / `lib/slightly-ios.cdn.js`).
   - **Node.js & Electron:** Depend on `"slightly-ios": "github:LolZyfurr/Slightly-iOS#main"` and include `"sync:slightly-ios": "npx slightly-ios update"` (or a `"postinstall"` hook running `slightly-ios sync-skill`).

---

## 2. Environment Setup Patterns

### A. Standalone Web (No Build Step / jsDelivr)

**Option 1 — Auto-Updating Loader (Recommended for cross-app consistency):**
```html
<div id="app"></div>
<script type="module">
  import { loadSlightlyIOS } from 'https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/autoload.js';

  const { ActionSheet, renderSlightlyIOS } = await loadSlightlyIOS({
    repo: 'LolZyfurr/Slightly-iOS',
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
```

### B. Node.js (SSR & Pure Token Pipelines)

Install from GitHub:
```bash
npm install github:LolZyfurr/Slightly-iOS#main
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
    generateColorSchemeCssVariables,
  } from 'slightly-ios/tokens';
  ```

### C. Electron (Main + Preload + Renderer)

**1. `main.ts`:**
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
      mode: 'dark',
      surface: 'solid',   // uses native OS outer shadow (hasShadow: true) with zero CSS clipping
      preload: path.join(__dirname, 'preload.js'),
    })
  );

  // Syncs maximize & fullscreen events to <Window> so fullscreen always fills 100vw × 100vh with 0px radius
  attachSlightlyWindowEvents(win);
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

**3. Root CSS (`index.css` — Required so Electron fills 100% cleanly in normal, maximize & fullscreen):**
```css
/* Or inject SLIGHTLY_ELECTRON_HOST_CSS from 'slightly-ios/electron' */
html, body, #root {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
```

**4. Renderer `App.tsx`:**
```tsx
import 'slightly-ios/styles.css';
import { Window } from 'slightly-ios';
import { getSlightlyWindowHandlers } from 'slightly-ios/electron';

export function App() {
  return (
    <Window
      title="My App"
      mode="dark"
      windowType="sidebar"
      surface="solid"
      {...getSlightlyWindowHandlers()}
    >
      <div>Desktop workspace content</div>
    </Window>
  );
}
```

> **Electron Window Shadows, Traffic Lights, Fullscreen & Borders — Critical Rules:**
> - **Automatic Native Traffic Lights & Double-Click:** When `onClose`, `onMinimize`, or `onZoom` are omitted, `<Window>` automatically wires Close, Minimize, Zoom/Maximize, and title-bar double-click directly to `window.slightlyIOS` / `window.electronAPI`. **NEVER pass a React-state fallback** (`setCollapsed(true)`) to `onMinimize` or `onZoom` inside Electron — always let the native OS `BrowserWindow` minimize to taskbar/dock or maximize/fullscreen via `registerSlightlyWindowIpc` + `exposeSlightlyWindowBridge`.
> - **Standard Desktop Windows (`surface="solid"`, `transparent: false`):** Use native OS shadows (`hasShadow: true`) built into Windows 11 and macOS. `<Window>` automatically detects Electron (`fitElectronViewport`), disables its CSS `boxShadow` (`showOuterShadow={false}`) so shadows never clip at the `BrowserWindow` edge, stretches to `100% × 100%`, and strips `cornerRadius` to `0px` at `inset: 0` when maximized or fullscreened.
> - **Transparent Floating HUDs Only (`transparent: true`):** Only enable `transparent: true` when you specifically need a non-rectangular floating HUD over desktop wallpaper, paired with `SLIGHTLY_TRANSPARENT_HOST_CSS` (`background: transparent !important`). Note that `transparent: true` disables Windows DWM shadows (`hasShadow: false`, `thickFrame: false`) to avoid 1px frame artifacts.
> - **Never wrap `<Window>` in an outer padded `div`** in an Electron main window — outer padding leaves empty space around `<Window>` in normal and fullscreen modes.

---

## 3. Apple HIG & UI Composition Rules

1. **Always import `slightly-ios/styles.css`** (or load `lib/slightly-ios.css` via jsDelivr) in every web/Electron renderer app so Tailwind utilities, `.font-sf-pro`, `--si-color-*` tokens, scoped `box-sizing`, and animations resolve cleanly.
2. **Native CSS `backdrop-filter` Glass Surfaces:** `LiquidGlassSurface` uses hardware-accelerated native CSS `backdrop-filter: blur(...) saturate(...)` with translucent Figma fills and directional specular rim highlights (zero external engines or SVG displacement). Simply mount `ActionSheet`, `ContextMenu`, `TabBar`, `Popover`, `Alert`, `Menu`, `Toolbar*`, or `LiquidGlassSurface` over content—no `backdropRef` wiring is needed anymore (`Menu` and `Toolbar*` already embed their exact Figma blur/shadow stacks).
3. **Follow Apple HIG Layouts ([`references/hig-layouts.md`](references/hig-layouts.md)):**
   - **Grouped Inset Hierarchy (Zero Box-in-Box Borders):** Build sections with `--si-color-bg-grouped-secondary` (`#FFFFFF` light / `#1C1C1E` dark) over `--si-color-bg-grouped-primary` and separate rows with `0.5px` `--si-color-separators-non-opaque` hairlines rather than wrapping every `Slider`, `ToggleSwitch`, or `SegmentedControl` in its own bordered rectangle.
   - **Material Hierarchy:** Keep scrolling workspace cards opaque (`solid` / grouped surface); reserve `LiquidGlassSurface` (`glass`) for floating navigation, sheets, popovers, alerts, and overlays above content.
   - **Consistent Control Alignment:** Keep labels left-aligned (`Typography` `body`) and trailing controls (`ToggleSwitch`, `PopupButton`, numeric readouts with `tabularNums`) right-aligned across every section, with `min-h-[44px]` hit targets.
4. **Use `<Typography>` for all iOS text hierarchy**: Choose from the 10 calibrated SF Pro scales (`large-title`, `title-1`..`title-3`, `headline`, `body`, `callout`, `subheadline`, `footnote`, `caption-1`, `caption-2`) and semantic colors (`primary`, `secondary`, `tertiary`, `accent`, `destructive`).
5. **Preserve accessibility & reduced motion**: Provide meaningful `ariaLabel` props on `Slider`, `ToggleSwitch`, `TabBar`, `SegmentedControl`, and `TextField`, and never override `prefers-reduced-motion`.
