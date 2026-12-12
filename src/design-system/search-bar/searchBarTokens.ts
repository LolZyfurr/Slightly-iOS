import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type SearchBarMode = SlightlySurfaceMode;
export type SearchBarVariant = 'accessory' | 'sidebar' | 'toolbar-glass' | 'compact';

export interface SearchBarConfig {
  variant: SearchBarVariant;
  value: string;
  placeholder: string;
  mode: SearchBarMode;
  width: number;
  showMic: boolean;
  showDoneButton: boolean;
  disabled: boolean;
  glass: FigmaGlassTokens;
}

export interface SearchBarVariantMetrics {
  readonly id: SearchBarVariant;
  readonly figmaNodeId: string;
  readonly label: string;
  readonly subtitle: string;
  readonly defaultWidth: number;
  readonly minWidth: number;
  readonly maxWidth: number;
  readonly height: number;
  readonly cornerRadius: number;
  readonly paddingLeft: number;
  readonly paddingRight: number;
  readonly itemSpacing: number;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly letterSpacing: number;
  readonly fontWeight: number;
  readonly iconSize: number;
  readonly usesGlass: boolean;
  readonly supportsMic: boolean;
  readonly supportsDone: boolean;
  readonly doneSize: number;
  readonly doneGap: number;
}

/**
 * Exact dimensions & Figma variables extracted from Slightly iOS nodes:
 * - 63:2162: "Accessory Bar - iPhone/Search" (330x48px Liquid Glass pill + 48x48px Done orb)
 * - 63:2122: "Sidebar Search Field" (200x44px Fills/Secondary capsule, 11px padding)
 * - 63:2184: "Search" Toolbar Glass Pill XL (130x36px Liquid Glass capsule, 13/16 SF Pro 510)
 * - 63:2191: "Search Field" Compact Desktop (120x24px #FFF capsule, 8px L/R inset, 13/15 glyph)
 */
export const SEARCH_BAR_VARIANT_METRICS: Readonly<
  Record<SearchBarVariant, SearchBarVariantMetrics>
> = Object.freeze({
  accessory: Object.freeze({
    id: 'accessory',
    figmaNodeId: '63:2162',
    label: 'Accessory Bar',
    subtitle: '48px Liquid Glass pill + Done orb',
    defaultWidth: 330,
    minWidth: 180,
    maxWidth: 460,
    height: 48,
    cornerRadius: 1000,
    paddingLeft: 12,
    paddingRight: 16,
    itemSpacing: 6,
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: 400,
    iconSize: 17,
    usesGlass: true,
    supportsMic: true,
    supportsDone: true,
    doneSize: 48,
    doneGap: 8,
  }),
  sidebar: Object.freeze({
    id: 'sidebar',
    figmaNodeId: '63:2122',
    label: 'Sidebar Field',
    subtitle: '44px recessed Fills/Secondary pill',
    defaultWidth: 200,
    minWidth: 150,
    maxWidth: 360,
    height: 44,
    cornerRadius: 100,
    paddingLeft: 11,
    paddingRight: 11,
    itemSpacing: 8,
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.08,
    fontWeight: 400,
    iconSize: 17,
    usesGlass: false,
    supportsMic: true,
    supportsDone: false,
    doneSize: 0,
    doneGap: 0,
  }),
  'toolbar-glass': Object.freeze({
    id: 'toolbar-glass',
    figmaNodeId: '63:2184',
    label: 'Toolbar Glass',
    subtitle: '36px XL Liquid Glass capsule',
    defaultWidth: 130,
    minWidth: 110,
    maxWidth: 340,
    height: 36,
    cornerRadius: 1000,
    paddingLeft: 10,
    paddingRight: 10,
    itemSpacing: 6,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: 510,
    iconSize: 13,
    usesGlass: true,
    supportsMic: false,
    supportsDone: false,
    doneSize: 0,
    doneGap: 0,
  }),
  compact: Object.freeze({
    id: 'compact',
    figmaNodeId: '63:2191',
    label: 'Compact Field',
    subtitle: '24px desktop pill with 1px rim',
    defaultWidth: 120,
    minWidth: 100,
    maxWidth: 320,
    height: 24,
    cornerRadius: 100,
    paddingLeft: 8,
    paddingRight: 8,
    itemSpacing: 2,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: 510,
    iconSize: 13,
    usesGlass: false,
    supportsMic: false,
    supportsDone: false,
    doneSize: 0,
    doneGap: 0,
  }),
});

export const FIGMA_SEARCH_BAR_COLORS = Object.freeze({
  light: Object.freeze({
    sidebarFill: 'rgba(120, 120, 128, 0.16)',
    sidebarFillFocus: 'rgba(120, 120, 128, 0.22)',
    compactFill: '#FFFFFF',
    compactBorderShadow: '0 0 0 1px rgba(0, 0, 0, 0.08)',
    compactFocusShadow: '0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.26)',
    glassFocusShadow: '0 0 0 1.5px rgba(0, 136, 255, 0.72), 0 0 0 4px rgba(0, 136, 255, 0.18)',
    vibrantPrimary: '#1A1A1A',
    vibrantSecondary: '#727272',
    vibrantTertiary: '#8E8E93',
    labelPrimary: 'rgba(0, 0, 0, 0.85)',
    labelSecondary: 'rgba(0, 0, 0, 0.5)',
    clearPillBg: 'rgba(0, 0, 0, 0.22)',
    clearPillFg: '#FFFFFF',
    accent: '#0088FF',
  }),
  dark: Object.freeze({
    sidebarFill: 'rgba(120, 120, 128, 0.3)',
    sidebarFillFocus: 'rgba(120, 120, 128, 0.38)',
    compactFill: '#23252C',
    compactBorderShadow: '0 0 0 1px rgba(255, 255, 255, 0.14)',
    compactFocusShadow: '0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.32)',
    glassFocusShadow: '0 0 0 1.5px rgba(10, 132, 255, 0.8), 0 0 0 4px rgba(10, 132, 255, 0.22)',
    vibrantPrimary: 'rgba(255, 255, 255, 0.92)',
    vibrantSecondary: 'rgba(255, 255, 255, 0.64)',
    vibrantTertiary: 'rgba(255, 255, 255, 0.42)',
    labelPrimary: 'rgba(255, 255, 255, 0.88)',
    labelSecondary: 'rgba(255, 255, 255, 0.52)',
    clearPillBg: 'rgba(255, 255, 255, 0.28)',
    clearPillFg: '#16181E',
    accent: '#0A84FF',
  }),
});

/**
 * Exact Figma Liquid Glass - Regular tokens read from nodes 63:2162 & 63:2184:
 * frost: 6, refraction: 0.7, depth: 30, dispersion: 0.2, splay: 0.2, lightIntensity: 0.25.
 */
export const FIGMA_SEARCH_BAR_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.7,
});

export const FIGMA_SEARCH_BAR_DEFAULTS: Readonly<SearchBarConfig> = Object.freeze<SearchBarConfig>({
  variant: 'accessory',
  value: '',
  placeholder: 'Search',
  mode: 'light',
  width: 330,
  showMic: true,
  showDoneButton: true,
  disabled: false,
  glass: { ...FIGMA_SEARCH_BAR_GLASS_DEFAULTS },
});

export type SearchBarArchetypePresetId = SearchBarVariant;

export interface SearchBarArchetypePreset {
  readonly id: SearchBarArchetypePresetId;
  readonly figmaNodeId: string;
  readonly label: string;
  readonly description: string;
  readonly patch: Pick<SearchBarConfig, 'variant' | 'width' | 'showMic' | 'showDoneButton'>;
}

export const FIGMA_SEARCH_BAR_ARCHETYPES: Readonly<
  Record<SearchBarArchetypePresetId, SearchBarArchetypePreset>
> = Object.freeze({
  accessory: Object.freeze<SearchBarArchetypePreset>({
    id: 'accessory',
    figmaNodeId: '63:2162',
    label: 'Accessory Bar',
    description: '48px Liquid Glass bar + Done orb',
    patch: { variant: 'accessory', width: 330, showMic: true, showDoneButton: true },
  }),
  sidebar: Object.freeze<SearchBarArchetypePreset>({
    id: 'sidebar',
    figmaNodeId: '63:2122',
    label: 'Sidebar Field',
    description: '44px Fills/Secondary capsule',
    patch: { variant: 'sidebar', width: 200, showMic: true, showDoneButton: false },
  }),
  'toolbar-glass': Object.freeze<SearchBarArchetypePreset>({
    id: 'toolbar-glass',
    figmaNodeId: '63:2184',
    label: 'Toolbar Glass',
    description: '36px XL Liquid Glass capsule',
    patch: { variant: 'toolbar-glass', width: 130, showMic: false, showDoneButton: false },
  }),
  compact: Object.freeze<SearchBarArchetypePreset>({
    id: 'compact',
    figmaNodeId: '63:2191',
    label: 'Compact Field',
    description: '24px desktop field + 1px rim',
    patch: { variant: 'compact', width: 120, showMic: false, showDoneButton: false },
  }),
});

export function clampSearchBarWidth(width: number, variant: SearchBarVariant): number {
  const metrics = SEARCH_BAR_VARIANT_METRICS[variant];
  if (!Number.isFinite(width)) return metrics.defaultWidth;
  return Math.round(Math.min(metrics.maxWidth, Math.max(metrics.minWidth, width)));
}

export function resolveSearchBarTotalWidth(
  width: number,
  variant: SearchBarVariant,
  showDoneButton: boolean
): number {
  const fieldWidth = clampSearchBarWidth(width, variant);
  const metrics = SEARCH_BAR_VARIANT_METRICS[variant];
  if (metrics.supportsDone && showDoneButton) {
    return fieldWidth + metrics.doneGap + metrics.doneSize;
  }
  return fieldWidth;
}

export function generateSearchBarJsx(config: SearchBarConfig): string {
  const metrics = SEARCH_BAR_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampSearchBarWidth(config.width, config.variant);
  const props: string[] = [
    `value={query}`,
    `onChange={setQuery}`,
    `variant="${config.variant}"`,
  ];

  if (config.placeholder !== 'Search') {
    props.push(`placeholder=${JSON.stringify(config.placeholder)}`);
  }
  if (config.mode !== 'light') {
    props.push(`mode="${config.mode}"`);
  }
  if (resolvedWidth !== metrics.defaultWidth) {
    props.push(`width={${resolvedWidth}}`);
  }
  if (metrics.supportsMic && !config.showMic) {
    props.push(`showMic={false}`);
  }
  if (metrics.supportsDone && !config.showDoneButton) {
    props.push(`showDoneButton={false}`);
  }
  if (config.disabled) {
    props.push(`disabled`);
  }

  return `import { useState } from 'react';
import { SearchBar } from 'slightly-ios';

export function SearchBarExample() {
  const [query, setQuery] = useState(${JSON.stringify(config.value)});

  return (
    <SearchBar
      ${props.join('\n      ')}
    />
  );
}`;
}

export function generateSearchBarCssTokens(config: SearchBarConfig): string {
  const metrics = SEARCH_BAR_VARIANT_METRICS[config.variant];
  const colors = FIGMA_SEARCH_BAR_COLORS[config.mode];
  const width = clampSearchBarWidth(config.width, config.variant);

  return `/* Slightly iOS Search Bar — Figma Node ${metrics.figmaNodeId} ("${metrics.label}", ${config.mode}) */
:root {
  --si-search-width: ${width}px;
  --si-search-height: ${metrics.height}px;
  --si-search-radius: ${metrics.cornerRadius}px;
  --si-search-pad-left: ${metrics.paddingLeft}px;
  --si-search-pad-right: ${metrics.paddingRight}px;
  --si-search-gap: ${metrics.itemSpacing}px;
  --si-search-font-size: ${metrics.fontSize}px;
  --si-search-line-height: ${metrics.lineHeight}px;
  --si-search-font-weight: ${metrics.fontWeight};
  --si-search-icon-size: ${metrics.iconSize}px;

  /* Mode Colors */
  --si-search-sidebar-fill: ${colors.sidebarFill};
  --si-search-compact-fill: ${colors.compactFill};
  --si-search-compact-border: ${colors.compactBorderShadow};
  --si-search-text-primary: ${colors.labelPrimary};
  --si-search-placeholder: ${metrics.usesGlass ? colors.vibrantSecondary : colors.labelSecondary};
  --si-search-accent: ${colors.accent};
}`;
}

export interface SearchBarTokenSpecItem {
  readonly id: string;
  readonly category: 'Accessory' | 'Sidebar' | 'Toolbar' | 'Compact' | 'Glass';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const SEARCH_BAR_TOKEN_CATALOG: readonly SearchBarTokenSpecItem[] = Object.freeze([
  {
    id: 'sb-accessory-bar',
    category: 'Accessory',
    figmaProperty: 'Accessory Bar - iPhone/Search (63:2162)',
    cssVar: '--si-search-height / done-size',
    lightValue: '330×48px + 48×48px Done · 8px gap',
    darkValue: '330×48px + 48×48px Done · 8px gap',
    note: 'Full Liquid Glass capsule (12/16px padding, 17/22px SF Pro) paired with Done orb',
  },
  {
    id: 'sb-sidebar-field',
    category: 'Sidebar',
    figmaProperty: 'Sidebar Search Field (63:2122)',
    cssVar: '--si-search-sidebar-fill',
    lightValue: '200×44px · Fills/Secondary (0.16)',
    darkValue: '200×44px · Fills/Secondary (0.30)',
    note: '11px inset capsule, 8px icon gap, -0.08px tracking, dictation mic/clear swap',
  },
  {
    id: 'sb-toolbar-glass',
    category: 'Toolbar',
    figmaProperty: 'Toolbar Search XL (63:2184)',
    cssVar: '--si-search-height / font-weight',
    lightValue: '130×36px · 10px pad · 13/16px (510)',
    darkValue: '130×36px · 10px pad · 13/16px (510)',
    note: 'Compact Liquid Glass capsule sized for macOS/iPadOS navigation toolbars',
  },
  {
    id: 'sb-compact-field',
    category: 'Compact',
    figmaProperty: 'Compact Search Field (63:2191)',
    cssVar: '--si-search-compact-fill / border',
    lightValue: '120×24px · #FFF · 1px 0.08 rim',
    darkValue: '120×24px · #23252C · 1px 0.14 rim',
    note: 'Fields/Inset 8px L/R, 2px gap, 13/15px glyph & clear button (16×15px)',
  },
  {
    id: 'sb-glass-regular',
    category: 'Glass',
    figmaProperty: 'Liquid Glass Regular (4311:171..183)',
    cssVar: '--si-glass-frost / depth / splay',
    lightValue: 'frost: 6px · depth: 30px · ref: 0.7',
    darkValue: 'frost: 6px · depth: 30px · ref: 0.7',
    note: 'Dispersion 0.20, Splay 0.20, Light Intensity 0.25, Angle 0°',
  },
  {
    id: 'sb-vibrant-accents',
    category: 'Glass',
    figmaProperty: 'Labels Vibrant & Accents/Blue',
    cssVar: '--si-search-placeholder / accent',
    lightValue: 'Primary #1A · Secondary #72 · #0088FF',
    darkValue: 'Primary 0.92 · Secondary 0.64 · #0A84FF',
    note: 'Vibrant contrast glyphs over refractive glass plus iOS blue focus accent',
  },
]);
