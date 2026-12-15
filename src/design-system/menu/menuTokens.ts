/**
 * Slightly iOS — Menu Component Tokens (Zero-React / Node-safe)
 *
 * Exact specification extracted from Figma menu_ea4a38ef.json:
 * - Menu Instance (65:723): 244 × 284px (FIXED × HUG), padding 5px 12px, itemSpacing 0
 * - BG (488:1829, Mode: Light), cornerRadius 12px, cornerSmoothing 0.6
 *   - Fill + Shadow: #D9D9D9 @ 0.55 luminosity, #D9D9D9 @ 0.40 normal
 *   - Drop shadows: 0 8px 48px rgba(0,0,0,0.25) + 3 #DBDBDB linear-burn rim shadows
 *   - Glass Effect: blur(25px) saturate(1.735), 3 visible plus-lighter inner shadows
 *     (hidden visible:false inner shadow is strictly excluded)
 * - Items (220px wide, 0px gap): Action items (24px), Separators (11px, 222.666px rule),
 *   Headers (25px), Item with Symbol (12×24px symbol), Disabled state (#BFBFBF),
 *   Submenu Hover BG (234×24px, left -7px, r: 8px, #E6E6E6 plus-darker)
 */

import type { CSSProperties } from 'react';

export type MenuMode = 'light' | 'dark';
export type MenuRowState = 'idle' | 'hover' | 'disabled';
export type MenuSymbolName = 'command' | 'copy' | 'scissors' | 'clipboard' | 'sparkles' | 'folder';

export interface MenuSubmenuItem {
  id: string;
  label: string;
  shortcut?: string;
  disabled?: boolean;
}

export interface MenuActionEntry {
  type: 'item';
  id: string;
  label: string;
  shortcut?: string;
  showShortcut?: boolean;
  symbol?: MenuSymbolName;
  showSymbol?: boolean;
  preserveSymbolSpace?: boolean;
  state?: MenuRowState;
  checked?: boolean;
}

export interface MenuSeparatorEntry {
  type: 'separator';
  id: string;
}

export interface MenuHeaderEntry {
  type: 'header';
  id: string;
  label: string;
  inset?: boolean;
}

export interface MenuSubmenuEntry {
  type: 'submenu';
  id: string;
  label: string;
  symbol?: MenuSymbolName;
  showSymbol?: boolean;
  preserveSymbolSpace?: boolean;
  state?: MenuRowState;
  items: MenuSubmenuItem[];
}

export type MenuEntry =
  | MenuActionEntry
  | MenuSeparatorEntry
  | MenuHeaderEntry
  | MenuSubmenuEntry;

export interface MenuConfig {
  mode: MenuMode;
  width: number;
  entries: MenuEntry[];
}

export interface MenuTokenSpecItem {
  figmaVariable: string;
  category: 'Glass' | 'Layout' | 'Typography' | 'Color' | 'Items';
  figmaValue: string;
  propOrCss: string;
  notes: string;
}

export const FIGMA_MENU_METRICS = Object.freeze({
  width: 244,
  defaultHeight: 284,
  paddingTop: 5,
  paddingRight: 12,
  paddingBottom: 5,
  paddingLeft: 12,
  gap: 0,
  cornerRadius: 12,
  innerWidth: 220,
  itemHeight: 24,
  itemGap: 8,
  symbolBoxWidth: 12,
  symbolBoxHeight: 24,
  shortcutKeyWidth: 12,
  shortcutKeyHeight: 16,
  shortcutGap: 1,
  separatorHeight: 11,
  separatorLineWidth: 222.666,
  separatorLineOffsetX: -1.333,
  separatorLineTop: 5,
  headerHeight: 25,
  headerTop: 5,
  hoverBgWidth: 234,
  hoverBgOffsetX: -7,
  hoverBgRadius: 8,
  chevronBoxWidth: 12,
  chevronBoxHeight: 24,
  fontSize: 13,
  lineHeight: 16,
  itemFontWeight: 510,
  headerFontWeight: 700,
  chevronFontWeight: 700,
} as const);

export interface MenuGlassMaterialSpec {
  cornerRadius: number;
  backdropFilter: string;
  fills: readonly { color: string; opacity: number; blendMode: CSSProperties['mixBlendMode'] }[];
  dropShadows: readonly string[];
  innerShadows: readonly { shadow: string; blendMode: CSSProperties['mixBlendMode'] }[];
}

export const FIGMA_MENU_GLASS_MATERIAL: Record<MenuMode, MenuGlassMaterialSpec> = {
  light: {
    cornerRadius: 12,
    backdropFilter: 'blur(25px) saturate(1.735)',
    fills: [
      { color: 'rgb(217, 217, 217)', opacity: 0.55, blendMode: 'luminosity' },
      { color: 'rgb(217, 217, 217)', opacity: 0.4, blendMode: 'normal' },
    ],
    dropShadows: [
      '0 8px 48px 0 rgba(0, 0, 0, 0.25)',
      '0 0 0 0.5px rgb(219, 219, 219)',
      '-1.25px 0 0 -0.75px rgb(219, 219, 219)',
      '1.25px 0 0 -0.75px rgb(219, 219, 219)',
    ],
    innerShadows: [
      { shadow: 'inset 0 0 0 0.5px rgb(38, 38, 38)', blendMode: 'plus-lighter' },
      { shadow: 'inset 0 -40px 10px -40px rgb(13, 13, 13)', blendMode: 'plus-lighter' },
      { shadow: 'inset 0 40px 10px -40px rgb(13, 13, 13)', blendMode: 'plus-lighter' },
    ],
  },
  dark: {
    cornerRadius: 12,
    backdropFilter: 'blur(25px) saturate(1.735)',
    fills: [
      { color: 'rgb(44, 44, 46)', opacity: 0.62, blendMode: 'luminosity' },
      { color: 'rgb(34, 34, 36)', opacity: 0.54, blendMode: 'normal' },
    ],
    dropShadows: [
      '0 10px 48px 0 rgba(0, 0, 0, 0.52)',
      '0 0 0 0.5px rgba(255, 255, 255, 0.14)',
    ],
    innerShadows: [
      { shadow: 'inset 0 0 0 0.5px rgba(255, 255, 255, 0.18)', blendMode: 'plus-lighter' },
      { shadow: 'inset 0 40px 10px -40px rgba(255, 255, 255, 0.12)', blendMode: 'plus-lighter' },
    ],
  },
};

export const FIGMA_MENU_COLORS = {
  light: {
    vibrantPrimary: '#1A1A1A',
    vibrantSecondary: '#727272',
    vibrantTertiary: '#BFBFBF',
    separatorFill: '#E6E6E6',
    hoverBgFill: '#E6E6E6',
    submenuPanelBg: 'rgba(235, 235, 235, 0.94)',
  },
  dark: {
    vibrantPrimary: '#FFFFFF',
    vibrantSecondary: 'rgba(235, 235, 245, 0.62)',
    vibrantTertiary: 'rgba(235, 235, 245, 0.34)',
    separatorFill: 'rgba(255, 255, 255, 0.14)',
    hoverBgFill: 'rgba(255, 255, 255, 0.14)',
    submenuPanelBg: 'rgba(42, 42, 44, 0.94)',
  },
} as const;

export const DEFAULT_MENU_ENTRIES: readonly MenuEntry[] = [
  { type: 'item', id: 'cut', label: 'Cut', shortcut: '⌘X', showShortcut: true, state: 'idle' },
  { type: 'item', id: 'copy', label: 'Copy', shortcut: '⌘C', showShortcut: true, state: 'idle' },
  { type: 'item', id: 'paste', label: 'Paste', shortcut: '⌘V', showShortcut: true, state: 'idle' },
  {
    type: 'item',
    id: 'duplicate',
    label: 'Duplicate',
    shortcut: '⌘D',
    showShortcut: true,
    state: 'idle',
  },
  { type: 'separator', id: 'sep-1' },
  { type: 'header', id: 'header-1', label: 'Header' },
  {
    type: 'item',
    id: 'item-symbol',
    label: 'Item with Symbol',
    symbol: 'command',
    showSymbol: true,
    preserveSymbolSpace: true,
    showShortcut: false,
    state: 'idle',
  },
  { type: 'separator', id: 'sep-2' },
  {
    type: 'item',
    id: 'copy-style',
    label: 'Copy Style',
    shortcut: '⌘C',
    showShortcut: true,
    state: 'idle',
  },
  {
    type: 'item',
    id: 'paste-style',
    label: 'Paste Style',
    shortcut: '⌘V',
    showShortcut: true,
    state: 'disabled',
  },
  {
    type: 'item',
    id: 'all-shortcuts',
    label: 'All Shortcuts',
    shortcut: '⌘A',
    showShortcut: true,
    state: 'idle',
  },
  { type: 'separator', id: 'sep-3' },
  {
    type: 'submenu',
    id: 'cities',
    label: 'Cities',
    state: 'hover',
    items: [
      { id: 'sf', label: 'San Francisco', shortcut: '⌘1' },
      { id: 'cupertino', label: 'Cupertino', shortcut: '⌘2' },
      { id: 'tokyo', label: 'Tokyo', shortcut: '⌘3' },
      { id: 'london', label: 'London', shortcut: '⌘4' },
    ],
  },
];

export const FIGMA_MENU_DEFAULTS: MenuConfig = {
  mode: 'light',
  width: FIGMA_MENU_METRICS.width,
  entries: DEFAULT_MENU_ENTRIES.map((entry) =>
    entry.type === 'submenu'
      ? { ...entry, items: entry.items.map((item) => ({ ...item })) }
      : { ...entry }
  ),
};

export const MENU_TOKEN_CATALOG: readonly MenuTokenSpecItem[] = [
  {
    figmaVariable: 'Menu / Container',
    category: 'Layout',
    figmaValue: '244 × 284px · pad 5/12 · gap 0',
    propOrCss: 'width: 244px; padding: 5px 12px',
    notes: 'Fixed 244px width, hugs 220px wide Items slot with 5px top/bottom padding.',
  },
  {
    figmaVariable: 'BG / Fill + Shadow',
    category: 'Glass',
    figmaValue: 'r 12px · #D9D9D9 (0.55 lum / 0.40 norm)',
    propOrCss: 'border-radius: 12px; box-shadow: 0 8px 48px rgba(0,0,0,0.25)',
    notes: 'Two layered #D9D9D9 fills plus 48px drop shadow and 3 #DBDBDB rim shadows.',
  },
  {
    figmaVariable: 'BG / Glass Effect',
    category: 'Glass',
    figmaValue: 'GLASS radius 25px · 3 plus-lighter insets',
    propOrCss: 'backdrop-filter: blur(25px) saturate(1.735)',
    notes: 'Uses exact visible inner shadows (#262626 0.5px, #0D0D0D top/bottom); hidden shadow omitted.',
  },
  {
    figmaVariable: 'Menu/Height & Width - Symbol',
    category: 'Items',
    figmaValue: '24px height · 12×24px symbol · 8px gap',
    propOrCss: '--si-menu-row-height: 24px',
    notes: 'Compact macOS pull-down row rhythm with 8px gap between symbol, label, and shortcut.',
  },
  {
    figmaVariable: 'Menu/Font Size',
    category: 'Typography',
    figmaValue: '13px · SF Pro 510 (Items) / 700 (Header)',
    propOrCss: 'font-size: 13px; line-height: 16px',
    notes: 'Shortcuts use 12×16px cells with 1px gap in Tertiary #BFBFBF.',
  },
  {
    figmaVariable: 'Separators & Hover BG',
    category: 'Color',
    figmaValue: '#E6E6E6 linear-burn (222.67×1px / 234×24px r 8px)',
    propOrCss: 'background-color: #E6E6E6',
    notes: 'Separators overhang 1.333px horizontally; hover pill overhangs 7px horizontally.',
  },
];

export function clampMenuWidth(width: number): number {
  if (!Number.isFinite(width)) return FIGMA_MENU_METRICS.width;
  return Math.round(Math.max(196, Math.min(360, width)));
}

export function splitMenuShortcutTokens(shortcut: string): string[] {
  if (!shortcut) return [];
  return Array.from(shortcut.trim()).filter((ch) => ch.trim().length > 0);
}

export function addMenuDemoItem(entries: MenuEntry[]): MenuEntry[] {
  const nextIndex = entries.filter((e) => e.type === 'item').length + 1;
  return [
    ...entries,
    {
      type: 'item',
      id: `menu-item-${Date.now()}-${nextIndex}`,
      label: `Action ${nextIndex}`,
      shortcut: `⌘${nextIndex <= 9 ? nextIndex : 'K'}`,
      showShortcut: true,
      state: 'idle',
    },
  ];
}

export function addMenuSeparator(entries: MenuEntry[]): MenuEntry[] {
  return [
    ...entries,
    {
      type: 'separator',
      id: `sep-${Date.now()}`,
    },
  ];
}

export function updateMenuRow(
  entries: MenuEntry[],
  id: string,
  patch: Partial<MenuActionEntry> | Partial<MenuHeaderEntry> | Partial<MenuSubmenuEntry>
): MenuEntry[] {
  return entries.map((entry) => {
    if (entry.id !== id || entry.type === 'separator') return entry;
    return { ...entry, ...patch } as MenuEntry;
  });
}

export function removeMenuRow(entries: MenuEntry[], id: string): MenuEntry[] {
  return entries.filter((entry) => entry.id !== id);
}

export function moveMenuRow(
  entries: MenuEntry[],
  id: string,
  direction: 'up' | 'down'
): MenuEntry[] {
  const idx = entries.findIndex((e) => e.id === id);
  if (idx === -1) return entries;
  const target = direction === 'up' ? idx - 1 : idx + 1;
  if (target < 0 || target >= entries.length) return entries;
  const copy = [...entries];
  const [moved] = copy.splice(idx, 1);
  copy.splice(target, 0, moved);
  return copy;
}

export function generateMenuJsx(config: MenuConfig = FIGMA_MENU_DEFAULTS): string {
  const safeWidth = clampMenuWidth(config.width);
  const props: string[] = [];
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (safeWidth !== FIGMA_MENU_METRICS.width) props.push(`width={${safeWidth}}`);

  const entriesCode = JSON.stringify(config.entries, null, 2)
    .split('\n')
    .map((line) => `      ${line}`)
    .join('\n');

  return `import { Menu } from 'slightly-ios';

export function EditorMenu() {
  return (
    <Menu${props.length ? `\n      ${props.join('\n      ')}` : ''}
      entries={
${entriesCode}
      }
      onSelect={(event) => console.log('Selected:', event.label)}
    />
  );
}`;
}

export function generateMenuCssTokens(config: MenuConfig = FIGMA_MENU_DEFAULTS): string {
  const safeWidth = clampMenuWidth(config.width);
  const colors = FIGMA_MENU_COLORS[config.mode];
  const mat = FIGMA_MENU_GLASS_MATERIAL[config.mode];

  return `:root {
  --si-menu-width: ${safeWidth}px;
  --si-menu-padding-y: ${FIGMA_MENU_METRICS.paddingTop}px;
  --si-menu-padding-x: ${FIGMA_MENU_METRICS.paddingLeft}px;
  --si-menu-radius: ${mat.cornerRadius}px;
  --si-menu-backdrop-filter: ${mat.backdropFilter};
  --si-menu-row-height: ${FIGMA_MENU_METRICS.itemHeight}px;
  --si-menu-separator-height: ${FIGMA_MENU_METRICS.separatorHeight}px;
  --si-menu-header-height: ${FIGMA_MENU_METRICS.headerHeight}px;
  --si-menu-hover-radius: ${FIGMA_MENU_METRICS.hoverBgRadius}px;
  --si-menu-text-primary: ${colors.vibrantPrimary};
  --si-menu-text-secondary: ${colors.vibrantSecondary};
  --si-menu-text-tertiary: ${colors.vibrantTertiary};
  --si-menu-separator: ${colors.separatorFill};
  --si-menu-hover-bg: ${colors.hoverBgFill};
}`;
}
