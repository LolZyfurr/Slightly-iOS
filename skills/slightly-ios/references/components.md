# Slightly iOS — Component & API Reference

> Keep in sync with `https://raw.githubusercontent.com/LolZyfurr/Slightly-iOS/main/skills/slightly-ios/references/components.md`.

## Exports Overview

- **`slightly-ios`** (`lib/slightly-ios.js` / `.cjs`): All 26 React components & foundations + `LiquidGlassSurface` + native CSS `backdrop-filter` blur & token helpers.
- **`slightly-ios/tokens`** (`lib/tokens.js` / `.cjs`): Zero-React, Node-safe tokens, defaults, state helpers, and JSX/CSS code generators.
- **`slightly-ios/electron`** (`lib/electron.js` / `.cjs`): `createSlightlyWindowOptions`, `attachSlightlyWindowEvents`, `registerSlightlyWindowIpc`, `createSlightlyPreloadBridge`, `exposeSlightlyWindowBridge`, `getSlightlyWindowHandlers`, `SLIGHTLY_IPC_CHANNELS`, `SLIGHTLY_ELECTRON_HOST_CSS`, `getSlightlyElectronHostCss`, `SLIGHTLY_TRANSPARENT_HOST_CSS`, `getSlightlyTransparentHostCss`.
- **`slightly-ios/standalone`** (`lib/slightly-ios.standalone.js`): Self-contained browser ESM with bundled React 19, ReactDOM, Lucide icons, `renderSlightlyIOS()`, and `injectSlightlyIOSStyles()`.
- **`slightly-ios/autoload`** (`lib/autoload.js`): GitHub SHA-resolving jsDelivr loader (`loadSlightlyIOS()`, `resolveLatestRef()`).
- **`slightly-ios/styles.css`** (`lib/slightly-ios.css`): Scoped stylesheet with Tailwind utilities, `.font-sf-pro`, `--si-*` variables, and animations.

---

## 1. ActionSheet & ActionSheetModal & LiquidGlassSurface

```tsx
import { ActionSheet, ActionSheetModal, LiquidGlassSurface } from 'slightly-ios';
```

- **`ActionSheet` props**: `title?`, `message?`, `showMessage?`, `actions?` (`{ id, label, role: 'none' | 'destructive', disabled? }[]`), `onAction?`, `mode?: 'light' | 'dark'`, `width?: number` (300), `cornerRadius?: number` (34), `glass?: Partial<FigmaGlassTokens>`.
- **`ActionSheetModal` props**: All `ActionSheetProps` + `open: boolean`, `onClose: () => void`, `closeOnAction?: boolean`.
- **`LiquidGlassSurface` props**: `cornerRadius?`, `mode?`, `glass?`, `showShadow?` (true), `children` (`backdropRef` is deprecated/no-op with native CSS blur).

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

- **Props**: `orientation?: 'horizontal' | 'vertical'`, `mode?: 'light' | 'dark'`, `type?: 'default' | 'search'`, `minimized?: boolean`, `activeId?: string`, `items?: TabBarItem[]` (`{ id, label, icon?, customIcon?, badge? }`), `onSelect?: (id, item) => void`, `onSearchClick?: () => void`, `glass?`, `backdropRef?`, `ariaLabel?`.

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

- **Props**: `title?`, `subtitle?`, `showSubtitle?`, `edited?`, `showSymbol?`, `symbol?: 'document' | 'folder' | 'terminal' | 'layers' | 'sparkles'`, `mode?: 'light' | 'dark'`, `active?: boolean`, `windowType?: 'default-title' | 'sidebar' | 'toolbar' | 'frameless'`, `surface?: 'solid' | 'glass'`, `width?: number | string` (840), `height?: number | string` (400), `sizeBounds?: { minWidth?, maxWidth?, minHeight?, maxHeight? }`, `cornerRadius?: number` (16), `showScrollbar?: boolean`, `showOuterShadow?: boolean` (`!Electron`), `fitElectronViewport?: boolean` (auto `true` in Electron — stretches 100% and drops radius to 0px in fullscreen), `electronDragRegion?: boolean`, `glass?`, `sidebarContent?`, `toolbarContent?`, `onClose?` (auto-wires to Electron IPC when omitted), `onMinimize?` (auto-wires to Electron IPC when omitted), `onZoom?` (auto-wires to Electron IPC + titlebar double-click when omitted), `onTitleBarPointerDown?`, `children`.

## 9. Button

```tsx
import { Button } from 'slightly-ios';
```

- **Props**: `label?` ('Label'), `ariaLabel?`, `symbol?: 'check' | 'play' | 'plus' | 'sparkles' | 'share' | 'heart' | 'download' | 'trash' | 'arrow-right'`, `customIcon?: ReactNode`, `buttonStyle?: 'glass-prominent' | 'glass' | 'bordered-prominent' | 'bordered' | 'plain'`, `size?: 'large' | 'medium' | 'small'`, `labelStyle?: 'title-only' | 'icon-only' | 'title-and-icon'`, `mode?: 'light' | 'dark'`, `accent?: 'blue' | 'green' | 'indigo' | 'orange' | 'pink'`, `destructive?: boolean`, `disabled?: boolean`, `fullWidth?: boolean`, `glass?`, `backdropRef?`, `onClick?`.

## 10. Scrollbar

```tsx
import { Scrollbar } from 'slightly-ios';
```

- **Props**: `orientation?: 'vertical' | 'horizontal'` ('vertical'), `mode?: 'light' | 'dark'`, `length?: number` (64), `pageScale?: number` (2), `progress?: number` (0), `onProgressChange?: (next: number) => void`, `appearance?: 'overlay' | 'track'`, `expandOnHover?: boolean`, `interactive?: boolean`, `targetRef?: RefObject<HTMLElement | null>`, `ariaLabel?`.

## 11. ComboBox

```tsx
import { ComboBox } from 'slightly-ios';
```

- **Props**: `value?: string`, `onChange?: (nextValue: string) => void`, `options?: { id: string; label: string; disabled?: boolean }[]`, `placeholder?: string` ('Select...'), `showText?: boolean` (true), `mode?: 'light' | 'dark'`, `width?: number` (100), `menuSurface?: 'glass' | 'solid'`, `filterable?: boolean`, `allowCustomValue?: boolean`, `disabled?: boolean`, `glass?`, `backdropRef?`, `backdropRevision?`, `ariaLabel?`.

## 12. SearchBar

```tsx
import { SearchBar } from 'slightly-ios';
```

- **Props**: `variant?: 'accessory' | 'sidebar' | 'toolbar-glass' | 'compact'` ('accessory'), `value?: string`, `defaultValue?: string`, `onChange?: (next: string) => void`, `onSubmit?: (query: string) => void`, `onClear?: () => void`, `onMicClick?: () => void`, `onDoneClick?: () => void`, `placeholder?: string` ('Search'), `mode?: 'light' | 'dark'`, `width?: number | string`, `showMic?: boolean` (true), `showDoneButton?: boolean` (true), `disabled?: boolean`, `glass?`, `backdropRef?`, `backdropRevision?`, `ariaLabel?`.

## 13. Stepper

```tsx
import { Stepper } from 'slightly-ios';
```

- **Props**: `variant?: 'pill' | 'inside-field' | 'outside-field' | 'no-field'` ('inside-field'), `value?: number`, `defaultValue?: number` (67), `onChange?: (next: number) => void`, `min?: number` (0), `max?: number` (100), `step?: number` (1), `wraps?: boolean` (false), `editable?: boolean` (true), `mode?: 'light' | 'dark'`, `surface?: 'standard' | 'glass'`, `width?: number`, `disabled?: boolean`, `glass?`, `backdropRef?`, `backdropRevision?`, `ariaLabel?`.

## 14. PopupButton

```tsx
import { PopupButton } from 'slightly-ios';
```

- **Props**: `variant?: 'glass' | 'content-area' | 'inline'` ('glass'), `value?: string`, `defaultValue?: string`, `onChange?: (nextValue: string, option?: PopupButtonOption) => void`, `options?: { id: string; label: string; disabled?: boolean }[]`, `mode?: 'light' | 'dark'`, `width?: number | string`, `menuSurface?: 'glass' | 'solid'` ('glass'), `disabled?: boolean`, `glass?`, `backdropRef?`, `backdropRevision?`, `ariaLabel?`.

## 15. Checkbox, RadioButton & RadioGroup

```tsx
import { Checkbox, RadioButton, RadioGroup } from 'slightly-ios';
```

- **`Checkbox` props**: `checked?: boolean`, `defaultChecked?: boolean`, `indeterminate?: boolean`, `onChange?: (next: boolean) => void`, `label?: string`, `mode?: 'light' | 'dark'`, `accent?: 'blue' | 'green' | 'indigo' | 'orange' | 'pink'`, `active?: boolean` (true), `spacing?: number` (3), `disabled?: boolean`, `ariaLabel?`.
- **`RadioButton` props**: `checked?: boolean`, `onSelect?: () => void`, `label?: string`, `mode?: 'light' | 'dark'`, `accent?`, `active?: boolean`, `spacing?: number` (3), `disabled?: boolean`, `ariaLabel?`.
- **`RadioGroup` props**: `value?: string`, `defaultValue?: string`, `onChange?: (nextId: string, option?) => void`, `options?: { id: string; label: string; disabled?: boolean }[]`, `orientation?: 'vertical' | 'horizontal'`, `mode?: 'light' | 'dark'`, `accent?`, `active?: boolean`, `spacing?: number` (3), `disabled?: boolean`, `ariaLabel?`.


## 16. Notification

```tsx
import { Notification } from 'slightly-ios';
```

- **Props**: `title?` ('Messages'), `message?`, `time?` ('9:41 AM'), `iconPreset?: 'bell' | 'message' | 'calendar' | 'mail' | 'sparkles'`, `customIcon?`, `showImage?`, `imageSrc?`, `imageAlt?`, `stack?: 1 | 2 | 3`, `mode?: 'light' | 'dark'`, `width?: number` (386), `cornerRadius?: number` (24), `dismissible?: boolean`, `glass?`, `backdropRef?`, `onClick?`, `onDismiss?`.

## 17. Spinner

```tsx
import { Spinner } from 'slightly-ios';
```

- **Props**: `size?: 'small' | 'medium' | 'large'` ('large'), `showLabel?: boolean`, `label?: string` ('Status...'), `mode?: 'light' | 'dark'`, `paused?: boolean`, `color?: string`, `ariaLabel?`.

## 18. ProgressBar

```tsx
import { ProgressBar } from 'slightly-ios';
```

- **Props**: `value?: number` (58), `max?: number` (100), `indeterminate?: boolean`, `showLabel?: boolean`, `label?: string` ('Loading...'), `showPercent?: boolean`, `accent?: 'blue' | 'green' | 'indigo' | 'orange' | 'pink'`, `mode?: 'light' | 'dark'`, `width?: number | string` (402), `ariaLabel?`.

## 19. Tooltip

```tsx
import { Tooltip } from 'slightly-ios';
```

- **Props**: `label: string`, `shortcut?: string`, `placement?: 'top' | 'bottom' | 'left' | 'right'`, `mode?: 'light' | 'dark'`, `delayMs?: number` (250), `open?: boolean`, `children?: ReactNode`.

## 20. Popover

```tsx
import { Popover } from 'slightly-ios';
```

- **Props**: `open?: boolean`, `onOpenChange?: (nextOpen: boolean) => void`, `edge?: 'leading' | 'trailing' | 'top' | 'bottom'`, `arrowPosition?: 'start' | 'center' | 'end'`, `showArrow?: boolean` (true), `mode?: 'light' | 'dark'`, `width?: number` (200), `height?: number` (200), `cornerRadius?: number` (38), `anchor?: ReactNode`, `children?: ReactNode`.

## 21. Sheet & SheetModal

```tsx
import { Sheet, SheetModal } from 'slightly-ios';
```

- **`Sheet` props**: `title?`, `subtitle?`, `showSubtitle?`, `showGrabber?`, `showSearch?`, `searchQuery?`, `onSearchChange?`, `searchPlaceholder?`, `dockedBottom?`, `mode?: 'light' | 'dark'`, `width?: number` (460), `height?: number` (350), `cornerRadius?: number` (32), `onClose?`, `onConfirm?`, `confirmIcon?`, `children?`.
- **`SheetModal` props**: All `SheetProps` + `open: boolean`, `onClose: () => void`.

## 22. Alert & AlertModal

```tsx
import { Alert, AlertModal } from 'slightly-ios';
```

- **`Alert` props**: `title?`, `message?`, `showMessage?`, `showTextField?: boolean` (defaults to `false`, or `true` automatically when `fields` is passed), `secondField?: boolean` (`false`), `fields?: AlertTextFieldSpec[]`, `onFieldChange?: (fieldId: string, nextValue: string) => void`, `buttonLayout?: 'stacked' | 'side-by-side'`, `actions?: AlertAction[]`, `onAction?: (action, fieldValues) => void`, `mode?: 'light' | 'dark'`, `width?: number` (300), `cornerRadius?: number` (34), `glass?`, `backdropRef?`.
- **`AlertModal` props**: All `AlertProps` + `open: boolean`, `onClose: () => void`, `closeOnAction?: boolean`.

## 23. ColorScheme & ColorSwatch

```tsx
import {
  ColorScheme,
  ColorSwatch,
  FIGMA_COLOR_SCHEME_PALETTE,
  generateColorSchemeCssVariables,
} from 'slightly-ios';
```

- **Figma Source**: Frame `63:3754` ("Color Scheme") · 15 variable groups, 59 color tokens (Accents, Backgrounds, Backgrounds - Grouped, Fills, Fills - Vibrant, Grays, Labels, Labels - Vibrant, Overlays, Separators, Miscellaneous, Miscellaneous/Buttons, Miscellaneous/Toggle, Miscellaneous/Sidebar, Kit) with paired Light and Dark modes plus `--si-color-*` CSS variables.
- **`ColorScheme` props**: `mode?: 'light' | 'dark'`, `surface?: 'standard' | 'glass'`, `group?: 'all' | ColorSchemeGroupId`, `searchQuery?: string`, `selectedTokenId?: string`, `onSelectToken?: (token: ColorSchemeTokenSpec) => void`, `format?: 'hex' | 'rgba' | 'css-var'`, `swatchSize?: number` (72), `showLabels?: boolean`, `showAlphaCheckerboard?: boolean`, `showContrastBadges?: boolean`, `glass?`, `backdropRef?`, `backdropRevision?`.
- **`ColorSwatch` props**: `token?: ColorSchemeTokenSpec`, `tokenId?: string`, `mode?: 'light' | 'dark'`, `format?: 'hex' | 'rgba' | 'css-var'`, `size?: number` (72), `selected?: boolean`, `showLabel?: boolean`, `showAlphaCheckerboard?: boolean`, `showContrastBadge?: boolean`, `onSelect?: (token: ColorSchemeTokenSpec) => void`.

## 24. TextField

```tsx
import { TextField } from 'slightly-ios';
```

- **Figma Source**: Nodes `63:3997` (Grouped Stack `272×104px`, `r:26px`, `Fills/Secondary`), `63:4009` (List Row `402×52px`, `Separators/Vibrant`), and `63:4014` (Compact Desktop `120×24px`, `r:6px`, `8px` insets).
- **Props**: `variant?: 'grouped' | 'list-row' | 'compact'` ('grouped'), `value?`, `defaultValue?`, `onChange?: (next: string) => void`, `placeholder?`, `secondField?: boolean` (true), `secondaryValue?`, `defaultSecondaryValue?`, `onSecondaryChange?: (next: string) => void`, `secondaryPlaceholder?`, `rows?: TextFieldRowSpec[]`, `onRowChange?: (rowId: string, nextValue: string) => void`, `onSubmit?: (value: string) => void`, `mode?: 'light' | 'dark'`, `width?: number | string`, `showTopSeparator?: boolean` (true), `showText?: boolean` (true), `showClearButton?: boolean` (true), `secure?: boolean`, `disabled?: boolean`, `ariaLabel?`, `secondaryAriaLabel?`.

## 25. Toolbars (`Toolbar`, `ToolbarButton`, `ToolbarButtonGroup`, `ToolbarPopupButton`, `ToolbarPullDownButton`, `ToolbarSegmentedControl`)

```tsx
import {
  Toolbar,
  ToolbarButton,
  ToolbarButtonGroup,
  ToolbarPopupButton,
  ToolbarPullDownButton,
  ToolbarSegmentedControl,
} from 'slightly-ios';
```

- **Figma Source**: Size XL (`36px` tall, `r:1000px`, `blur(6px)`) nodes `65:1206` (`36×36px` Button), `65:1290` (`100×36px` Button Group, `4px` gap), `65:1372` (`63×36px` Pop-Up Button), `65:1446` (`50×36px` Pull Down Button), and `65:1554` (`145×36px` 4-item Segmented Control hiding adjacent `1×20px` dividers beside selection). Exact 4-fill Liquid Glass stack and 3 inner highlights with zero extra effects.
- **`ToolbarButton` props**: `symbol?: 'command' | 'sparkles' | 'plus' | 'share' | 'sliders' | 'layers' | 'star' | 'search'`, `customIcon?: ReactNode`, `mode?: 'light' | 'dark'`, `disabled?`, `onClick?`, `ariaLabel?`.
- **`ToolbarButtonGroup` props**: `items?: ToolbarButtonItem[]`, `mode?`, `disabled?`, `onSelect?: (item) => void`, `ariaLabel?`.
- **`ToolbarPopupButton` props**: `value?`, `defaultValue?`, `options?: ToolbarOption[]`, `onChange?: (nextValue, option?) => void`, `mode?`, `disabled?`, `ariaLabel?`.
- **`ToolbarPullDownButton` props**: `symbol?`, `customIcon?`, `options?: ToolbarOption[]`, `onSelect?: (option) => void`, `mode?`, `disabled?`, `ariaLabel?`.
- **`ToolbarSegmentedControl` props**: `items?: ToolbarButtonItem[]`, `value?`, `defaultValue?`, `onChange?: (nextValue, item?) => void`, `mode?`, `disabled?`, `ariaLabel?`.
- **`Toolbar` props**: `variant?: 'all' | 'button' | 'button-group' | 'pop-up-button' | 'pull-down-button' | 'segmented-control'`, `mode?`, `buttonSymbol?`, `buttonGroupItems?`, `popupValue?`, `popupOptions?`, `onPopupChange?`, `pullDownSymbol?`, `pullDownOptions?`, `segmentedValue?`, `segmentedItems?`, `onSegmentedChange?`, `onButtonClick?`, `onGroupSelect?`, `onPullDownSelect?`.

## 26. Menu

```tsx
import { Menu } from 'slightly-ios';
```

- **Figma Source**: Node `65:723` (`244×284px`, `padding: 5px 12px`, `r:12px`, `blur(25px) saturate(1.735)`, exact visible drop/inner shadow stacks), `24px` action rows (`13/16px` SF Pro `510`), `11px` overhanging `1px` separators (`222.666px`), `25px` bold `700` headers, `12×24px` symbol slot, right-aligned `12×16px` keyboard shortcut glyphs, disabled rows (`#BFBFBF`), and `234×24px` (`-7px` horizontal overhang, `r:8px`) submenu hover highlight.
- **Props**: `mode?: 'light' | 'dark'`, `width?: number` (244), `entries?: MenuEntry[]` (`item | separator | header | submenu`), `onSelect?: (event: MenuSelectionEvent) => void`, `renderSymbol?: (symbol, color) => ReactNode`, `ariaLabel?`.
