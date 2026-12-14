import { formatCustomIconJsxExpression } from '../shared/customIconSpec';
import {
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type TabBarMode = SlightlySurfaceMode;
export type TabBarOrientation = 'horizontal' | 'vertical';
export type TabBarType = 'default' | 'search';
export type TabBarIconSource = 'preset' | 'custom';
export type TabBarIconName =
  | 'sparkles'
  | 'home'
  | 'compass'
  | 'layers'
  | 'bell'
  | 'bookmark'
  | 'folder'
  | 'user'
  | 'settings'
  | 'star';

export interface TabBarItem<TCustomIcon = string> {
  id: string;
  label: string;
  icon?: TabBarIconName;
  iconSource?: TabBarIconSource;
  customIcon?: TCustomIcon;
  badge?: string;
}

export interface TabBarConfig {
  mode: TabBarMode;
  orientation: TabBarOrientation;
  type: TabBarType;
  minimized: boolean;
  activeId: string;
  items: TabBarItem[];
  glass: FigmaGlassTokens;
}

/**
 * Exact Liquid Glass - Regular tokens from Slightly iOS Tab Bar Figma nodes
 * (50:1447 Horizontal & 50:1672 Vertical): Frost = 6 (crisper than Medium = 16).
 */
export const FIGMA_TAB_BAR_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.52,
});

/**
 * Exact default values extracted from Slightly iOS Figma nodes 50:1447 & 50:1672.
 */
export const FIGMA_TAB_BAR_DEFAULTS: Readonly<TabBarConfig> = Object.freeze<TabBarConfig>({
  mode: 'light',
  orientation: 'horizontal',
  type: 'default',
  minimized: false,
  activeId: 'tab-1',
  items: [
    { id: 'tab-1', label: 'Tab 1', icon: 'sparkles' },
    { id: 'tab-2', label: 'Tab 2', icon: 'home' },
  ],
  glass: { ...FIGMA_TAB_BAR_GLASS_DEFAULTS },
});

const EXTRA_TAB_TEMPLATES: readonly Omit<TabBarItem, 'id'>[] = [
  { label: 'Explore', icon: 'compass' },
  { label: 'Library', icon: 'layers' },
  { label: 'Profile', icon: 'user' },
];

export interface TabBarTokenReference {
  figmaVariable: string;
  figmaValue: string;
  propOrCss: string;
  category: 'Liquid Glass' | 'Horizontal (50:1447)' | 'Vertical (50:1672)' | 'Color';
  notes: string;
}

export const TAB_BAR_TOKEN_CATALOG: readonly TabBarTokenReference[] = [
  {
    figmaVariable: 'Liquid Glass/Frost - Regular',
    figmaValue: '6px (radius)',
    propOrCss: 'glass.frost / --si-tab-glass-frost',
    category: 'Liquid Glass',
    notes: 'Crisper optical clarity than Medium (16px) so floating navigation refracts scrolling content.',
  },
  {
    figmaVariable: 'Liquid Glass/Refraction & Depth - Regular',
    figmaValue: 'Refraction 0.7 · Depth 30 · Dispersion 0.2 · Splay 0.2',
    propOrCss: 'glass.*',
    category: 'Liquid Glass',
    notes: 'Shared native CSS backdrop-filter blur and specular rim parameters mapped to a 1000px capsule.',
  },
  {
    figmaVariable: 'Tab Bar - iPhone Capsule (50:1447)',
    figmaValue: 'Height 62px (54px buttons + 4px inset) · r: 1000px',
    propOrCss: '--si-tab-h-height / orientation="horizontal"',
    category: 'Horizontal (50:1447)',
    notes: 'Floating bottom pill; 188px wide for 2 tabs (92px per tab), scales smoothly for 2–5 tabs.',
  },
  {
    figmaVariable: 'Horizontal Tab Label Typography',
    figmaValue: 'SF Pro 590 · 10px / 12px · -0.1px tracking',
    propOrCss: '--si-tab-label-size',
    category: 'Horizontal (50:1447)',
    notes: 'Centered directly below the 28px icon slot with 1px vertical spacing.',
  },
  {
    figmaVariable: 'Tab Bar - iPhone Duo Capsule (50:1672)',
    figmaValue: '48px × 110px (2 tabs: 6px py + 2×48px + 2px gap)',
    propOrCss: '--si-tab-v-width / orientation="vertical"',
    category: 'Vertical (50:1672)',
    notes: 'Icon-only vertical floating pill rail with 44×52px vibrant selection capsule.',
  },
  {
    figmaVariable: 'Accents/Blue (Selected Tab)',
    figmaValue: '#0088FF (Light) / #0A84FF (Dark)',
    propOrCss: '--si-tab-selected-color',
    category: 'Color',
    notes: 'Applied to the active tab symbol and label (exact Figma rgb(0, 136, 255)).',
  },
  {
    figmaVariable: 'Labels - Vibrant/Primary (Idle Tab)',
    figmaValue: '#1A1A1A (Light) / #FFFFFF (Dark)',
    propOrCss: '--si-tab-idle-color',
    category: 'Color',
    notes: 'Unselected tab icon and label color with linear-burn contrast in Light mode.',
  },
  {
    figmaVariable: 'Fills - Vibrant/Tertiary (Selection)',
    figmaValue: '#EDEDED (linear-burn) / rgba(255,255,255,0.16)',
    propOrCss: '--si-tab-selection-bg',
    category: 'Color',
    notes: 'Full-radius (100px) sliding selection capsule gliding beneath the active tab.',
  },
];

export function hasCustomTabBarGlass(glass: FigmaGlassTokens): boolean {
  return (
    glass.frost !== FIGMA_TAB_BAR_GLASS_DEFAULTS.frost ||
    glass.refraction !== FIGMA_TAB_BAR_GLASS_DEFAULTS.refraction ||
    glass.depth !== FIGMA_TAB_BAR_GLASS_DEFAULTS.depth ||
    glass.dispersion !== FIGMA_TAB_BAR_GLASS_DEFAULTS.dispersion ||
    glass.lightAngle !== FIGMA_TAB_BAR_GLASS_DEFAULTS.lightAngle ||
    glass.lightIntensity !== FIGMA_TAB_BAR_GLASS_DEFAULTS.lightIntensity ||
    glass.splay !== FIGMA_TAB_BAR_GLASS_DEFAULTS.splay ||
    glass.surfaceOpacity !== FIGMA_TAB_BAR_GLASS_DEFAULTS.surfaceOpacity
  );
}

export function setTabBarCount(
  items: TabBarItem[],
  targetCount: number,
  currentActiveId: string
): { items: TabBarItem[]; activeId: string } {
  const count = Math.max(2, Math.min(5, Math.round(targetCount)));
  let nextItems = items.slice(0, count);

  while (nextItems.length < count) {
    const idx = nextItems.length;
    const template = EXTRA_TAB_TEMPLATES[(idx - 2) % EXTRA_TAB_TEMPLATES.length] ?? {
      label: `Tab ${idx + 1}`,
      icon: 'star' as TabBarIconName,
    };
    nextItems = [
      ...nextItems,
      {
        id: `tab-${idx + 1}`,
        label: idx < 2 ? `Tab ${idx + 1}` : template.label,
        icon: template.icon,
      },
    ];
  }

  const stillExists = nextItems.some((item) => item.id === currentActiveId);
  return {
    items: nextItems,
    activeId: stillExists ? currentActiveId : nextItems[0].id,
  };
}

export function updateTabItem(
  items: TabBarItem[],
  id: string,
  patch: Partial<Omit<TabBarItem, 'id'>>
): TabBarItem[] {
  return items.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

export function addTabItem(items: TabBarItem[]): TabBarItem[] {
  if (items.length >= 5) return items;
  const idx = items.length;
  const template = EXTRA_TAB_TEMPLATES[(idx - 2 + EXTRA_TAB_TEMPLATES.length) % EXTRA_TAB_TEMPLATES.length];
  return [
    ...items,
    {
      id: `tab-${Date.now()}-${idx + 1}`,
      label: template?.label ?? `Tab ${idx + 1}`,
      icon: template?.icon ?? 'star',
    },
  ];
}

export function removeTabItem(
  items: TabBarItem[],
  id: string,
  activeId: string
): { items: TabBarItem[]; activeId: string } {
  if (items.length <= 2) return { items, activeId };
  const next = items.filter((item) => item.id !== id);
  const nextActive = next.some((item) => item.id === activeId) ? activeId : next[0].id;
  return { items: next, activeId: nextActive };
}

export function moveTabItem(
  items: TabBarItem[],
  id: string,
  direction: 'up' | 'down'
): TabBarItem[] {
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) return items;
  const target = direction === 'up' ? idx - 1 : idx + 1;
  if (target < 0 || target >= items.length) return items;
  const copy = [...items];
  const [moved] = copy.splice(idx, 1);
  copy.splice(target, 0, moved);
  return copy;
}

function escapeStr(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

export function generateTabBarJsx(config: TabBarConfig): string {
  const lines: string[] = [
    `import { useState } from 'react';`,
    `import { TabBar } from 'slightly-ios';`,
    ``,
    `export function ExampleTabBar() {`,
    `  const [activeId, setActiveId] = useState("${escapeStr(config.activeId)}");`,
    ``,
    `  return (`,
    `    <TabBar`,
  ];

  if (config.orientation !== FIGMA_TAB_BAR_DEFAULTS.orientation) {
    lines.push(`      orientation="${config.orientation}"`);
  }
  if (config.mode !== FIGMA_TAB_BAR_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (config.type !== FIGMA_TAB_BAR_DEFAULTS.type) {
    lines.push(`      type="${config.type}"`);
  }
  if (config.minimized) {
    lines.push(`      minimized`);
  }
  if (hasCustomTabBarGlass(config.glass)) {
    const g = config.glass;
    lines.push(`      glass={{`);
    lines.push(`        frost: ${g.frost},`);
    lines.push(`        refraction: ${g.refraction},`);
    lines.push(`        depth: ${g.depth},`);
    lines.push(`        dispersion: ${g.dispersion},`);
    lines.push(`        lightAngle: ${g.lightAngle},`);
    lines.push(`        lightIntensity: ${g.lightIntensity},`);
    lines.push(`        splay: ${g.splay},`);
    lines.push(`        surfaceOpacity: ${g.surfaceOpacity},`);
    lines.push(`      }}`);
  }

  lines.push(`      activeId={activeId}`);
  lines.push(`      onSelect={setActiveId}`);
  lines.push(`      items={[`);
  for (const item of config.items) {
    const customIcon = typeof item.customIcon === 'string' ? item.customIcon.trim() : '';
    const useCustomIcon =
      item.iconSource === 'custom'
        ? customIcon.length > 0
        : item.iconSource !== 'preset' && customIcon.length > 0;
    const parts = [
      `id: "${escapeStr(item.id)}"`,
      `label: "${escapeStr(item.label)}"`,
      useCustomIcon
        ? `customIcon: ${formatCustomIconJsxExpression(customIcon)}`
        : `icon: "${item.icon ?? 'sparkles'}"`,
    ];
    if (item.badge) parts.push(`badge: "${escapeStr(item.badge)}"`);
    lines.push(`        { ${parts.join(', ')} },`);
  }
  lines.push(`      ]}`);
  if (config.type === 'search') {
    lines.push(`      onSearchClick={() => console.log('Open search')}`);
  }
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);

  return lines.join('\n');
}

export function generateTabBarCssTokens(config: TabBarConfig): string {
  const isDark = config.mode === 'dark';
  return [
    `:root {`,
    `  /* Slightly iOS Tab Bar — Geometry (Nodes 50:1447 & 50:1672) */`,
    `  --si-tab-radius: 1000px;`,
    `  --si-tab-h-height: 62px;`,
    `  --si-tab-h-button-h: 54px;`,
    `  --si-tab-v-width: 48px;`,
    `  --si-tab-v-button-size: 48px;`,
    `  --si-tab-v-gap: 2px;`,
    `  --si-tab-label-size: 10px;`,
    `  --si-tab-label-lh: 12px;`,
    ``,
    `  /* Slightly iOS Tab Bar — ${isDark ? 'Dark' : 'Light'} Liquid Glass Regular */`,
    `  --si-tab-selected-color: ${isDark ? '#0A84FF' : '#0088FF'};`,
    `  --si-tab-idle-color: ${isDark ? '#FFFFFF' : '#1A1A1A'};`,
    `  --si-tab-selection-bg: ${isDark ? 'rgba(255, 255, 255, 0.16)' : '#EDEDED'};`,
    `  --si-tab-glass-frost: ${config.glass.frost}px;`,
    `  --si-tab-glass-refraction: ${config.glass.refraction};`,
    `  --si-tab-glass-depth: ${config.glass.depth}px;`,
    `  --si-tab-glass-dispersion: ${config.glass.dispersion};`,
    `}`,
  ].join('\n');
}
