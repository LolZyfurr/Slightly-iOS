import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type ToolbarMode = SlightlySurfaceMode;
export type ToolbarElementKind =
  | 'all'
  | 'button'
  | 'button-group'
  | 'pop-up-button'
  | 'pull-down-button'
  | 'segmented-control';

export type ToolbarSymbolName =
  | 'command'
  | 'sparkles'
  | 'plus'
  | 'share'
  | 'sliders'
  | 'layers'
  | 'star'
  | 'search';

export interface ToolbarButtonItem {
  id: string;
  label: string;
  symbol: ToolbarSymbolName;
  disabled?: boolean;
}

export interface ToolbarOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface ToolbarsConfig {
  mode: ToolbarMode;
  activeElement: ToolbarElementKind;
  buttonSymbol: ToolbarSymbolName;
  buttonGroupItems: ToolbarButtonItem[];
  popupValue: string;
  popupOptions: ToolbarOption[];
  pullDownSymbol: ToolbarSymbolName;
  pullDownOptions: ToolbarOption[];
  segmentedValue: string;
  segmentedItems: ToolbarButtonItem[];
}

export interface ToolbarGlassMaterialSpec {
  readonly cornerRadius: number;
  readonly cornerSmoothing: number;
  readonly backdropFilter: string;
  readonly fills: readonly {
    readonly color: string;
    readonly opacity: number;
    readonly blendMode: 'normal' | 'plus-lighter' | 'luminosity';
  }[];
  readonly dropShadows: readonly string[];
  readonly innerShadows: readonly {
    readonly shadow: string;
    readonly blendMode: 'plus-darker' | 'plus-lighter';
  }[];
}

/**
 * Exact Liquid Glass capsule values from Figma toolbars_e09d4249.json
 * (Fill + Shadow 4311:12241 and Glass Effect 4311:12242). Zero extra effects.
 */
export const FIGMA_TOOLBAR_GLASS_MATERIAL: Readonly<
  Record<ToolbarMode, ToolbarGlassMaterialSpec>
> = Object.freeze({
  light: Object.freeze({
    cornerRadius: 1000,
    cornerSmoothing: 0.6000000238418579,
    backdropFilter: 'blur(6px) saturate(1.735)',
    fills: Object.freeze([
      { color: 'rgb(0, 0, 0)', opacity: 0.25, blendMode: 'normal' as const },
      { color: 'rgb(255, 255, 255)', opacity: 0.25, blendMode: 'normal' as const },
      { color: '#444444', opacity: 0.6000000238418579, blendMode: 'plus-lighter' as const },
      { color: '#F8F8F8', opacity: 0.20000000298023224, blendMode: 'luminosity' as const },
    ]),
    dropShadows: Object.freeze([
      '0px 8px 15px 0px rgba(0, 0, 0, 0.02)',
      '0px 0px 0px 0.5px #E8E8E8',
      '-1.25px 0px 0px -0.75px #D0D0D0',
      '1.25px 0px 0px -0.75px #D0D0D0',
    ]),
    innerShadows: Object.freeze([
      { shadow: 'inset 0px 40px 30px -40px #E6E6E6', blendMode: 'plus-darker' as const },
      { shadow: 'inset 0px -40px 10px -40px #282828', blendMode: 'plus-lighter' as const },
      { shadow: 'inset 0px 40px 10px -40px #282828', blendMode: 'plus-lighter' as const },
    ]),
  }),
  dark: Object.freeze({
    cornerRadius: 1000,
    cornerSmoothing: 0.6000000238418579,
    backdropFilter: 'blur(6px) saturate(1.735)',
    fills: Object.freeze([
      { color: 'rgb(28, 28, 30)', opacity: 0.65, blendMode: 'normal' as const },
      { color: 'rgb(56, 56, 60)', opacity: 0.28, blendMode: 'plus-lighter' as const },
    ]),
    dropShadows: Object.freeze([
      '0px 8px 15px 0px rgba(0, 0, 0, 0.28)',
      '0px 0px 0px 0.5px rgba(255, 255, 255, 0.16)',
      '-1.25px 0px 0px -0.75px rgba(255, 255, 255, 0.12)',
      '1.25px 0px 0px -0.75px rgba(255, 255, 255, 0.12)',
    ]),
    innerShadows: Object.freeze([
      { shadow: 'inset 0px 40px 30px -40px rgba(0, 0, 0, 0.35)', blendMode: 'plus-darker' as const },
      { shadow: 'inset 0px -40px 10px -40px rgba(255, 255, 255, 0.16)', blendMode: 'plus-lighter' as const },
      { shadow: 'inset 0px 40px 10px -40px rgba(255, 255, 255, 0.2)', blendMode: 'plus-lighter' as const },
    ]),
  }),
});

/**
 * Exact dimensions and typography from Figma toolbars_e09d4249.json (Size: XL, Active: True).
 */
export const FIGMA_TOOLBAR_METRICS = Object.freeze({
  height: 36,
  cornerRadius: 1000,
  button: Object.freeze({
    figmaNodeId: '65:1206',
    width: 36,
    height: 36,
    padding: 4,
    innerWidth: 28,
    innerHeight: 28,
    innerPaddingX: 4,
    innerRadius: 100,
    symbolWidth: 20,
    symbolHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
  }),
  buttonGroup: Object.freeze({
    figmaNodeId: '65:1290',
    defaultWidth: 100,
    height: 36,
    padding: 4,
    gap: 4,
    innerHeight: 28,
    itemWidth: 28,
    itemHeight: 28,
    itemPaddingX: 4,
    itemRadius: 100,
    symbolWidth: 20,
    symbolHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
  }),
  popupButton: Object.freeze({
    figmaNodeId: '65:1372',
    defaultWidth: 63,
    height: 36,
    paddingTop: 6.5,
    paddingBottom: 7.5,
    paddingLeft: 8,
    paddingRight: 8,
    gap: 2,
    labelHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
    indicatorWidth: 10,
    indicatorHeight: 22,
    indicatorWeight: 590,
  }),
  pullDownButton: Object.freeze({
    figmaNodeId: '65:1446',
    defaultWidth: 50,
    height: 36,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 8,
    paddingRight: 8,
    gap: 2,
    symbolWidth: 20,
    symbolHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
    indicatorWidth: 12,
    indicatorHeight: 22,
    indicatorWeight: 590,
  }),
  segmentedControl: Object.freeze({
    figmaNodeId: '65:1554',
    defaultWidth: 145,
    height: 36,
    padding: 4,
    gap: 0,
    itemWidth: 32,
    itemHeight: 28,
    itemPaddingX: 4,
    itemRadius: 100,
    symbolWidth: 24,
    symbolHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
    separatorBoxWidth: 3,
    separatorBoxHeight: 20,
    separatorPadX: 1,
    separatorLineWidth: 1,
    separatorLineHeight: 20,
  }),
});

export const FIGMA_TOOLBAR_COLORS = Object.freeze({
  light: Object.freeze({
    vibrantPrimary: '#1A1A1A',
    vibrantQuaternary: '#D9D9D9',
    selectedFill: '#E6E6E6',
    menuSolidBg: '#FFFFFF',
    menuActiveBg: '#0088FF',
    menuActiveFg: '#FFFFFF',
  }),
  dark: Object.freeze({
    vibrantPrimary: '#FFFFFF',
    vibrantQuaternary: 'rgba(255, 255, 255, 0.2)',
    selectedFill: 'rgba(255, 255, 255, 0.22)',
    menuSolidBg: '#1C1C1E',
    menuActiveBg: '#0A84FF',
    menuActiveFg: '#FFFFFF',
  }),
});

export const DEFAULT_TOOLBAR_GROUP_ITEMS: readonly ToolbarButtonItem[] = Object.freeze([
  { id: 'tb-g-1', label: 'Back', symbol: 'command' },
  { id: 'tb-g-2', label: 'Edit', symbol: 'sparkles' },
  { id: 'tb-g-3', label: 'Share', symbol: 'share' },
]);

export const DEFAULT_TOOLBAR_POPUP_OPTIONS: readonly ToolbarOption[] = Object.freeze([
  { id: 'label', label: 'Label' },
  { id: 'icons-only', label: 'Icons Only' },
  { id: 'icons-and-text', label: 'Icons and Text' },
]);

export const DEFAULT_TOOLBAR_PULLDOWN_OPTIONS: readonly ToolbarOption[] = Object.freeze([
  { id: 'new-tab', label: 'New Item' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'export', label: 'Export PDF' },
]);

export const DEFAULT_TOOLBAR_SEGMENTED_ITEMS: readonly ToolbarButtonItem[] = Object.freeze([
  { id: 'seg-1', label: 'View 1', symbol: 'command' },
  { id: 'seg-2', label: 'View 2', symbol: 'sparkles' },
  { id: 'seg-3', label: 'View 3', symbol: 'layers' },
  { id: 'seg-4', label: 'View 4', symbol: 'sliders' },
]);

export const FIGMA_TOOLBARS_DEFAULTS: Readonly<ToolbarsConfig> = Object.freeze<ToolbarsConfig>({
  mode: 'light',
  activeElement: 'all',
  buttonSymbol: 'command',
  buttonGroupItems: DEFAULT_TOOLBAR_GROUP_ITEMS.map((item) => ({ ...item })),
  popupValue: 'label',
  popupOptions: DEFAULT_TOOLBAR_POPUP_OPTIONS.map((opt) => ({ ...opt })),
  pullDownSymbol: 'command',
  pullDownOptions: DEFAULT_TOOLBAR_PULLDOWN_OPTIONS.map((opt) => ({ ...opt })),
  segmentedValue: 'seg-3',
  segmentedItems: DEFAULT_TOOLBAR_SEGMENTED_ITEMS.map((item) => ({ ...item })),
});

/**
 * Resolves whether a separator between index `sepIndex` (between `sepIndex` and `sepIndex + 1`)
 * should be visible. Matches Figma "Next to Selected = True" hiding both adjacent dividers.
 */
export function isToolbarSeparatorVisible(sepIndex: number, selectedIndex: number): boolean {
  if (selectedIndex < 0) return true;
  return sepIndex !== selectedIndex - 1 && sepIndex !== selectedIndex;
}

export function resolveToolbarButtonGroupWidth(count: number): number {
  const safeCount = Math.max(1, count);
  const m = FIGMA_TOOLBAR_METRICS.buttonGroup;
  return m.padding * 2 + safeCount * m.itemWidth + (safeCount - 1) * m.gap;
}

export function resolveToolbarSegmentedWidth(count: number): number {
  const safeCount = Math.max(1, count);
  const m = FIGMA_TOOLBAR_METRICS.segmentedControl;
  return m.padding * 2 + safeCount * m.itemWidth + (safeCount - 1) * m.separatorBoxWidth;
}

export interface ToolbarsTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Liquid Glass' | 'Typography' | 'Color';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const TOOLBARS_TOKEN_CATALOG: readonly ToolbarsTokenSpecItem[] = Object.freeze([
  {
    id: 'tb-button',
    category: 'Geometry',
    figmaProperty: 'Toolbar Button (65:1206)',
    cssVar: '--si-tb-button-size',
    lightValue: '36×36px · pad:4px · inner 28×28px r:100',
    darkValue: '36×36px · pad:4px · inner 28×28px r:100',
    note: 'Single icon toolbar orb with 20×22px SF Pro 510 symbol.',
  },
  {
    id: 'tb-button-group',
    category: 'Geometry',
    figmaProperty: 'Toolbar Button Group (65:1290)',
    cssVar: '--si-tb-group-gap',
    lightValue: '100×36px (3×28px + 4px gap + 4px pad)',
    darkValue: '100×36px (3×28px + 4px gap + 4px pad)',
    note: 'Horizontal slot of 28×28px action buttons inside 36px Liquid Glass capsule.',
  },
  {
    id: 'tb-popup-button',
    category: 'Geometry',
    figmaProperty: 'Toolbar Pop-Up Button (65:1372)',
    cssVar: '--si-tb-popup-pad',
    lightValue: '63×36px · pad 6.5px 8px 7.5px 8px · gap 2px',
    darkValue: '63×36px · pad 6.5px 8px 7.5px 8px · gap 2px',
    note: 'Label (13/22px SF Pro 510) + 10×22px chevron indicator (SF Pro 590).',
  },
  {
    id: 'tb-pulldown-button',
    category: 'Geometry',
    figmaProperty: 'Toolbar Pull Down Button (65:1446)',
    cssVar: '--si-tb-pulldown-pad',
    lightValue: '50×36px · pad 0 8px · gap 2px',
    darkValue: '50×36px · pad 0 8px · gap 2px',
    note: '20×22px symbol (SF Pro 510) + 12×22px down chevron (SF Pro 590).',
  },
  {
    id: 'tb-segmented',
    category: 'Geometry',
    figmaProperty: 'Toolbar Segmented Control (65:1554)',
    cssVar: '--si-tb-seg-width',
    lightValue: '145×36px · 32×28px items · 3×20px (1px) sep',
    darkValue: '145×36px · 32×28px items · 3×20px (1px) sep',
    note: 'Hides adjacent 1×20px dividers when Next to Selected = True; active pill #E6E6E6.',
  },
  {
    id: 'tb-glass-blur',
    category: 'Liquid Glass',
    figmaProperty: 'Liquid Glass / Frost - Regular',
    cssVar: '--si-tb-glass-filter',
    lightValue: 'blur(6px) · refract 0.7 · depth 30 · disp 0.2 · splay 0.2',
    darkValue: 'blur(6px) · refract 0.7 · depth 30 · disp 0.2 · splay 0.2',
    note: 'Exact 4-fill stack (0.25 black, 0.25 white, 0.6 #444444 dodge, 0.2 #F8F8F8 luminosity) + 3 inner shadows.',
  },
  {
    id: 'tb-drop-shadows',
    category: 'Liquid Glass',
    figmaProperty: 'Fill + Shadow (4311:12241)',
    cssVar: '--si-tb-shadow',
    lightValue: '0 8 15 rgba(0,0,0,0.02), 0 0 0 0.5 #E8E8E8, ±1.25 0 0 -0.75 #D0D0D0',
    darkValue: 'Calibrated dark shadow + hairline rim',
    note: 'Exact four drop shadow vectors from Figma without extra glow.',
  },
  {
    id: 'tb-colors',
    category: 'Color',
    figmaProperty: 'Labels - Vibrant & Fills - Vibrant',
    cssVar: '--si-tb-fg / --si-tb-selected / --si-tb-sep',
    lightValue: 'Primary #1A1A1A · Selected #E6E6E6 · Sep #D9D9D9',
    darkValue: 'Primary #FFFFFF · Selected 22% · Sep 20%',
    note: 'Uses plus-darker (LINEAR_BURN) compositing in Light mode.',
  },
  {
    id: 'tb-typography',
    category: 'Typography',
    figmaProperty: 'SF Pro 13px / 22px',
    cssVar: '--si-tb-font-size',
    lightValue: '13px / 22px · 510 (Label/Symbol) · 590 (Indicator)',
    darkValue: '13px / 22px · 510 (Label/Symbol) · 590 (Indicator)',
    note: '0px tracking across all XL toolbar controls.',
  },
]);

export function generateToolbarsJsx(config: ToolbarsConfig): string {
  const modeProp = config.mode !== 'light' ? ` mode="${config.mode}"` : '';

  if (config.activeElement === 'button') {
    return `import { ToolbarButton } from 'slightly-ios';

export function ExampleToolbarButton() {
  return <ToolbarButton symbol="${config.buttonSymbol}"${modeProp} onClick={() => {}} />;
}`;
  }

  if (config.activeElement === 'button-group') {
    return `import { ToolbarButtonGroup } from 'slightly-ios';

export function ExampleToolbarButtonGroup() {
  return (
    <ToolbarButtonGroup${modeProp}
      items={${JSON.stringify(
        config.buttonGroupItems.map((i) => ({ id: i.id, label: i.label, symbol: i.symbol }))
      )}}
      onSelect={(item) => console.log('Toolbar action:', item.label)}
    />
  );
}`;
  }

  if (config.activeElement === 'pop-up-button') {
    return `import { useState } from 'react';
import { ToolbarPopupButton } from 'slightly-ios';

export function ExampleToolbarPopupButton() {
  const [value, setValue] = useState(${JSON.stringify(config.popupValue)});

  return (
    <ToolbarPopupButton${modeProp}
      value={value}
      onChange={setValue}
      options={${JSON.stringify(config.popupOptions)}}
    />
  );
}`;
  }

  if (config.activeElement === 'pull-down-button') {
    return `import { ToolbarPullDownButton } from 'slightly-ios';

export function ExampleToolbarPullDownButton() {
  return (
    <ToolbarPullDownButton${modeProp}
      symbol="${config.pullDownSymbol}"
      options={${JSON.stringify(config.pullDownOptions)}}
      onSelect={(option) => console.log('Pull down action:', option.label)}
    />
  );
}`;
  }

  if (config.activeElement === 'segmented-control') {
    return `import { useState } from 'react';
import { ToolbarSegmentedControl } from 'slightly-ios';

export function ExampleToolbarSegmentedControl() {
  const [value, setValue] = useState(${JSON.stringify(config.segmentedValue)});

  return (
    <ToolbarSegmentedControl${modeProp}
      value={value}
      onChange={setValue}
      items={${JSON.stringify(
        config.segmentedItems.map((i) => ({ id: i.id, label: i.label, symbol: i.symbol }))
      )}}
    />
  );
}`;
  }

  return `import { useState } from 'react';
import {
  ToolbarButton,
  ToolbarButtonGroup,
  ToolbarPopupButton,
  ToolbarPullDownButton,
  ToolbarSegmentedControl,
} from 'slightly-ios';

export function ExampleToolbarCluster() {
  const [popupValue, setPopupValue] = useState(${JSON.stringify(config.popupValue)});
  const [segmentValue, setSegmentValue] = useState(${JSON.stringify(config.segmentedValue)});

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToolbarButton symbol="${config.buttonSymbol}"${modeProp} />
      <ToolbarButtonGroup${modeProp} />
      <ToolbarPopupButton${modeProp} value={popupValue} onChange={setPopupValue} />
      <ToolbarPullDownButton${modeProp} symbol="${config.pullDownSymbol}" />
      <ToolbarSegmentedControl${modeProp} value={segmentValue} onChange={setSegmentValue} />
    </div>
  );
}`;
}

export function generateToolbarsCssTokens(config: ToolbarsConfig): string {
  const m = FIGMA_TOOLBAR_METRICS;
  const c = FIGMA_TOOLBAR_COLORS[config.mode];
  const glass = FIGMA_TOOLBAR_GLASS_MATERIAL[config.mode];

  return `/* Slightly iOS Toolbars — Figma 65:1206 · 65:1290 · 65:1372 · 65:1446 · 65:1554 (${config.mode}) */
:root {
  --si-tb-height: ${m.height}px;
  --si-tb-radius: ${m.cornerRadius}px;
  --si-tb-pad: ${m.button.padding}px;
  --si-tb-item-height: ${m.button.innerHeight}px;
  --si-tb-item-radius: ${m.button.innerRadius}px;
  --si-tb-font-size: ${m.button.fontSize}px;
  --si-tb-line-height: ${m.button.lineHeight}px;
  --si-tb-font-weight: ${m.button.fontWeight};
  --si-tb-fg: ${c.vibrantPrimary};
  --si-tb-selected-bg: ${c.selectedFill};
  --si-tb-separator-bg: ${c.vibrantQuaternary};
  --si-tb-glass-filter: ${glass.backdropFilter};
  --si-tb-shadow: ${glass.dropShadows.join(', ')};
}`;
}
