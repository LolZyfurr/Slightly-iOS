# Slightly iOS — Component & API Reference

> Keep in sync with `https://raw.githubusercontent.com/YOUR_GITHUB_USER/slightly-ios/main/skills/slightly-ios/references/components.md`.

## Exports Overview

- **`slightly-ios`** (`lib/slightly-ios.js` / `.cjs`): All 8 React components + `LiquidGlassSurface` + optical glass engine + all token helpers.
- **`slightly-ios/tokens`** (`lib/tokens.js` / `.cjs`): Zero-React, Node-safe tokens, defaults, state helpers, and JSX/CSS code generators.
- **`slightly-ios/electron`** (`lib/electron.js` / `.cjs`): `createSlightlyWindowOptions`, `registerSlightlyWindowIpc`, `createSlightlyPreloadBridge`, `exposeSlightlyWindowBridge`, `getSlightlyWindowHandlers`, `SLIGHTLY_IPC_CHANNELS`.
- **`slightly-ios/standalone`** (`lib/slightly-ios.standalone.js`): Self-contained browser ESM with bundled React 19, ReactDOM, Lucide icons, `renderSlightlyIOS()`, and `injectSlightlyIOSStyles()`.
- **`slightly-ios/autoload`** (`lib/autoload.js`): GitHub SHA-resolving jsDelivr loader (`loadSlightlyIOS()`, `resolveLatestRef()`).
- **`slightly-ios/styles.css`** (`lib/slightly-ios.css`): Scoped stylesheet with Tailwind utilities, `.font-sf-pro`, `--si-*` variables, and animations.

---

## 1. ActionSheet & ActionSheetModal & LiquidGlassSurface

```tsx
import { ActionSheet, ActionSheetModal, LiquidGlassSurface } from 'slightly-ios';
```

- **`ActionSheet` props**: `title?`, `message?`, `showMessage?`, `actions?` (`{ id, label, role: 'none' | 'destructive', disabled? }[]`), `onAction?`, `mode?: 'light' | 'dark'`, `width?: number` (300), `cornerRadius?: number` (34), `glass?: Partial<FigmaGlassTokens>`, `backdropRef?`, `backdropRevision?`, `positionKey?`.
- **`ActionSheetModal` props**: All `ActionSheetProps` + `open: boolean`, `onClose: () => void`, `closeOnAction?: boolean`.
- **`LiquidGlassSurface` props**: `cornerRadius?`, `mode?`, `glass?`, `backdropRef?`, `backdropRevision?`, `positionKey?`, `children`.

## 2. ContextMenu & ContextMenuOverlay

```tsx
import { ContextMenu, ContextMenuOverlay } from 'slightly-ios';
```

- **`ContextMenu` props**: `mode?: 'light' | 'dark'`, `alignment?: 'vertical' | 'horizontal'`, `side?: 'leading' | 'trailing'`, `showContentArea?: boolean`, `contentLabel?`, `menuWidth?: number` (250), `cornerRadius?: number` (34), `showControlGroup?: boolean`, `menuHasSelection?: boolean`, `controlActions?`, `entries?` (`item | separator | submenu`), `glass?`, `onSelect?: (event) => void`, `backdropRef?`, `backdropRevision?`.
- **`ContextMenuOverlay` props**: All `ContextMenuProps` + `open: boolean`, `onClose: () => void`, `closeOnSelect?: boolean`.

## 3. Slider

```tsx
import { Slider } from 'slightly-ios';
```

- **Props**: `value?: number`, `onChange?: (next: number) => void`, `min?: number` (0), `max?: number` (100), `step?: number` (1), `mode?: 'light' | 'dark'`, `width?: number` (400), `state?: 'idle' | 'active'`, `showTicks?: boolean`, `tickCount?: number` (5), `snapToTicks?: boolean`, `showSymbols?: boolean`, `symbolPreset?: 'brightness' | 'volume' | 'zoom' | 'contrast'`, `minSymbol?`, `maxSymbol?`, `showSeparator?: boolean`, `accent?: 'blue' | 'green' | 'indigo' | 'orange' | 'pink'`, `disabled?`, `glass?`, `backdropRef?`, `ariaLabel?`.

## 4. ToggleSwitch

```tsx
import { ToggleSwitch } from 'slightly-ios';
```

- **Props**: `checked?: boolean`, `onChange?: (next: boolean) => void`, `disabled?: boolean`, `mode?: 'light' | 'dark'`, `state?: 'idle' | 'active'`, `showAxLabel?: boolean`, `accent?: 'green' | 'blue' | 'indigo' | 'orange' | 'pink'`, `glass?`, `backdropRef?`, `ariaLabel?`.

## 5. TabBar

```tsx
import { TabBar } from 'slightly-ios';
```

- **Props**: `orientation?: 'horizontal' | 'vertical'`, `mode?: 'light' | 'dark'`, `type?: 'default' | 'search'`, `minimized?: boolean`, `activeId?: string`, `items?: TabBarItem[]` (`{ id, label, icon, badge? }`), `onSelect?: (id, item) => void`, `onSearchClick?: () => void`, `glass?`, `backdropRef?`, `ariaLabel?`.

## 6. Typography

```tsx
import { Typography } from 'slightly-ios';
```

- **Props**: `scale?: 'large-title' | 'title-1' | 'title-2' | 'title-3' | 'headline' | 'body' | 'callout' | 'subheadline' | 'footnote' | 'caption-1' | 'caption-2'`, `variant?: 'regular' | 'emphasized' | 'italic' | 'emphasized-italic'`, `as?`, `color?: 'primary' | 'secondary' | 'tertiary' | 'accent' | 'destructive'`, `mode?: 'light' | 'dark'`, `align?`, `tabularNums?: boolean`, `truncate?: boolean`, `scaleFactor?: number` (0.75–1.5), `children`.

## 7. SegmentedControl

```tsx
import { SegmentedControl } from 'slightly-ios';
```

- **Props**: `options: { id: string; label: string; disabled?: boolean }[]`, `value: string`, `onChange: (nextValue: string) => void`, `size?: 'small' | 'medium' | 'large'`, `mode?: 'light' | 'dark'`, `surface?: 'standard' | 'glass'`, `width?: number` (370), `fullWidth?: boolean`, `disabled?: boolean`, `glass?`, `backdropRef?`, `ariaLabel?`.

## 8. Window

```tsx
import { Window } from 'slightly-ios';
```

- **Props**: `title?`, `subtitle?`, `showSubtitle?`, `edited?`, `showSymbol?`, `symbol?: 'document' | 'folder' | 'terminal' | 'layers' | 'sparkles'`, `mode?: 'light' | 'dark'`, `active?: boolean`, `windowType?: 'default-title' | 'sidebar' | 'toolbar' | 'frameless'`, `surface?: 'solid' | 'glass'`, `width?: number | string` (840), `height?: number` (400), `cornerRadius?: number` (16), `showScrollbar?: boolean`, `electronDragRegion?: boolean`, `glass?`, `backdropRef?`, `sidebarContent?`, `toolbarContent?`, `onClose?`, `onMinimize?`, `onZoom?`, `onTitleBarPointerDown?`, `children`.
