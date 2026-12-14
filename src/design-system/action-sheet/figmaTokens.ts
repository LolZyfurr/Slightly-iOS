import {
  FIGMA_GLASS_DEFAULTS,
  mapFigmaGlassToLiquidGlass,
  mapFigmaGlassToNativeBlur,
  type FigmaGlassTokens,
  type NativeGlassBlurParams,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export { FIGMA_GLASS_DEFAULTS, mapFigmaGlassToLiquidGlass, mapFigmaGlassToNativeBlur };
export type { FigmaGlassTokens, NativeGlassBlurParams };

export type ActionSheetMode = SlightlySurfaceMode;
export type ActionSheetActionRole = 'none' | 'destructive';

export interface ActionSheetAction {
  id: string;
  label: string;
  role: ActionSheetActionRole;
  disabled?: boolean;
}

export interface ActionSheetConfig {
  title: string;
  message: string;
  showMessage: boolean;
  mode: ActionSheetMode;
  width: number;
  cornerRadius: number;
  actions: ActionSheetAction[];
  glass: FigmaGlassTokens;
}

export const FIGMA_ACTION_SHEET_DEFAULTS: Readonly<ActionSheetConfig> = Object.freeze<ActionSheetConfig>({
  title: 'A Short Title Is Best',
  message: 'A message should be a short, complete sentence.',
  showMessage: true,
  mode: 'light',
  width: 300,
  cornerRadius: 34,
  actions: [
    { id: 'action-1', label: 'Destructive', role: 'destructive' },
    { id: 'action-2', label: 'Action 2', role: 'none' },
    { id: 'action-3', label: 'Action 3', role: 'none' },
  ],
  glass: { ...FIGMA_GLASS_DEFAULTS },
});

export interface FigmaTokenReference {
  figmaVariable: string;
  figmaValue: string;
  propOrCss: string;
  category: 'Liquid Glass' | 'Layout' | 'Typography' | 'Color';
  notes: string;
}

export const FIGMA_TOKEN_CATALOG: readonly FigmaTokenReference[] = [
  {
    figmaVariable: 'Liquid Glass/Frost - Medium',
    figmaValue: '16',
    propOrCss: 'glass.frost',
    category: 'Liquid Glass',
    notes: 'Mapped directly to native CSS backdrop-filter blur radius (px).',
  },
  {
    figmaVariable: 'Liquid Glass/Refraction',
    figmaValue: '0.7',
    propOrCss: 'glass.refraction',
    category: 'Liquid Glass',
    notes: 'Drives backdrop-filter saturation vibrancy (1.35x–1.90x).',
  },
  {
    figmaVariable: 'Liquid Glass/Depth - Medium and Large',
    figmaValue: '30',
    propOrCss: 'glass.depth',
    category: 'Liquid Glass',
    notes: 'Controls inner rim glow depth spread inside frosted panels.',
  },
  {
    figmaVariable: 'Liquid Glass/Dispersion',
    figmaValue: '0.2',
    propOrCss: 'glass.dispersion',
    category: 'Liquid Glass',
    notes: 'Subtle crisp perimeter contrast along frosted glass edges.',
  },
  {
    figmaVariable: 'Liquid Glass/Light Angle',
    figmaValue: '0°',
    propOrCss: 'glass.lightAngle',
    category: 'Liquid Glass',
    notes: 'Directional angle for the CSS specular edge gradient highlight.',
  },
  {
    figmaVariable: 'Liquid Glass/Splay - Medium and Large',
    figmaValue: '0.2',
    propOrCss: 'glass.splay',
    category: 'Liquid Glass',
    notes: 'Softens inner rim highlight falloff.',
  },
  {
    figmaVariable: 'Fill + Shadow / Lighten Fill',
    figmaValue: '#FFFFFF @ 70%',
    propOrCss: 'glass.surfaceOpacity',
    category: 'Color',
    notes: 'Translucent frosted surface tint paired with #BFBFBF @ 10% darken veil.',
  },
  {
    figmaVariable: 'Labels/Primary',
    figmaValue: '#000000 (Light) / #FFFFFF (Dark)',
    propOrCss: '--si-label-primary',
    category: 'Color',
    notes: 'Title, description, and default action button label color.',
  },
  {
    figmaVariable: 'Fills/Secondary',
    figmaValue: 'rgba(120, 120, 128, 0.16)',
    propOrCss: '--si-fill-secondary',
    category: 'Color',
    notes: 'Capsule fill behind each 48px action row.',
  },
  {
    figmaVariable: 'Action Role: Destructive',
    figmaValue: '#FF383C (rgb 255, 56, 60)',
    propOrCss: '--si-destructive-red',
    category: 'Color',
    notes: 'High-intent destructive label color on Light mode.',
  },
  {
    figmaVariable: 'Typography/Font family/SF Pro',
    figmaValue: 'SF Pro (590 Semibold / 400 Regular)',
    propOrCss: '--si-sf-pro',
    category: 'Typography',
    notes: '17px font size, 22px line-height, -0.43px letter-spacing.',
  },
  {
    figmaVariable: 'Frame Geometry (47:461)',
    figmaValue: '300px × hug, 14px pad, 34px radius',
    propOrCss: 'width / cornerRadius',
    category: 'Layout',
    notes: 'Header pad 8/8/24/8 with 10px gap; actions 48px tall with 8px gap & 100px radius.',
  },
];

function escapeJsxString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

function hasCustomGlass(glass: FigmaGlassTokens): boolean {
  return (
    glass.frost !== FIGMA_GLASS_DEFAULTS.frost ||
    glass.refraction !== FIGMA_GLASS_DEFAULTS.refraction ||
    glass.depth !== FIGMA_GLASS_DEFAULTS.depth ||
    glass.dispersion !== FIGMA_GLASS_DEFAULTS.dispersion ||
    glass.lightAngle !== FIGMA_GLASS_DEFAULTS.lightAngle ||
    glass.lightIntensity !== FIGMA_GLASS_DEFAULTS.lightIntensity ||
    glass.splay !== FIGMA_GLASS_DEFAULTS.splay ||
    glass.surfaceOpacity !== FIGMA_GLASS_DEFAULTS.surfaceOpacity
  );
}

/**
 * Generates clean, copy-ready React TSX usage code matching the current playground configuration.
 */
export function generateActionSheetJsx(config: ActionSheetConfig): string {
  const lines: string[] = [
    `import { ActionSheet } from 'slightly-ios';`,
    ``,
    `export function ExampleActionSheet() {`,
    `  return (`,
    `    <ActionSheet`,
    `      title="${escapeJsxString(config.title)}"`,
  ];

  if (config.showMessage) {
    lines.push(`      message="${escapeJsxString(config.message)}"`);
  } else {
    lines.push(`      showMessage={false}`);
  }

  if (config.mode !== FIGMA_ACTION_SHEET_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }

  if (config.width !== FIGMA_ACTION_SHEET_DEFAULTS.width) {
    lines.push(`      width={${config.width}}`);
  }

  if (config.cornerRadius !== FIGMA_ACTION_SHEET_DEFAULTS.cornerRadius) {
    lines.push(`      cornerRadius={${config.cornerRadius}}`);
  }

  if (hasCustomGlass(config.glass)) {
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

  lines.push(`      actions={[`);
  for (const action of config.actions) {
    const disabledPart = action.disabled ? `, disabled: true` : '';
    lines.push(
      `        { id: "${escapeJsxString(action.id)}", label: "${escapeJsxString(action.label)}", role: "${action.role}"${disabledPart} },`
    );
  }
  lines.push(`      ]}`);
  lines.push(`      onAction={(action) => console.log('Triggered:', action.label)}`);
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);

  return lines.join('\n');
}

/**
 * Generates portable CSS custom properties reflecting the active Action Sheet token state.
 */
export function generateActionSheetCssTokens(config: ActionSheetConfig): string {
  const isDark = config.mode === 'dark';
  return [
    `:root {`,
    `  /* Slightly iOS Action Sheet — Layout */`,
    `  --si-sheet-width: ${config.width}px;`,
    `  --si-sheet-padding: 14px;`,
    `  --si-sheet-radius: ${config.cornerRadius}px;`,
    `  --si-action-height: 48px;`,
    `  --si-action-radius: 100px;`,
    `  --si-action-gap: 8px;`,
    ``,
    `  /* Slightly iOS Action Sheet — Typography (SF Pro) */`,
    `  --si-font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, sans-serif;`,
    `  --si-body-size: 17px;`,
    `  --si-body-leading: 22px;`,
    `  --si-body-tracking: -0.43px;`,
    ``,
    `  /* Slightly iOS Action Sheet — ${isDark ? 'Dark' : 'Light'} Surface & Semantics */`,
    `  --si-label-primary: ${isDark ? '#FFFFFF' : '#000000'};`,
    `  --si-fill-secondary: ${isDark ? 'rgba(120, 120, 128, 0.32)' : 'rgba(120, 120, 128, 0.16)'};`,
    `  --si-destructive-red: ${isDark ? '#FF453A' : '#FF383C'};`,
    `  --si-glass-surface-opacity: ${config.glass.surfaceOpacity};`,
    `  --si-glass-frost: ${config.glass.frost}px;`,
    `  --si-glass-refraction: ${config.glass.refraction};`,
    `  --si-glass-depth: ${config.glass.depth}px;`,
    `  --si-glass-dispersion: ${config.glass.dispersion};`,
    `  --si-glass-light-angle: ${config.glass.lightAngle}deg;`,
    `  --si-glass-splay: ${config.glass.splay};`,
    `}`,
  ].join('\n');
}

export function addActionItem(
  actions: ActionSheetAction[],
  label?: string,
  role: ActionSheetActionRole = 'none'
): ActionSheetAction[] {
  const nextIndex = actions.length + 1;
  const nextLabel = label && label.trim().length > 0 ? label.trim() : `Action ${nextIndex}`;
  return [
    ...actions,
    {
      id: `action-${Date.now()}-${nextIndex}`,
      label: nextLabel,
      role,
    },
  ];
}

export function updateActionItem(
  actions: ActionSheetAction[],
  id: string,
  patch: Partial<Omit<ActionSheetAction, 'id'>>
): ActionSheetAction[] {
  return actions.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

export function removeActionItem(actions: ActionSheetAction[], id: string): ActionSheetAction[] {
  if (actions.length <= 1) return actions;
  return actions.filter((item) => item.id !== id);
}

export function moveActionItem(
  actions: ActionSheetAction[],
  id: string,
  direction: 'up' | 'down'
): ActionSheetAction[] {
  const idx = actions.findIndex((item) => item.id === id);
  if (idx === -1) return actions;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= actions.length) return actions;
  const copy = [...actions];
  const [moved] = copy.splice(idx, 1);
  copy.splice(targetIdx, 0, moved);
  return copy;
}
