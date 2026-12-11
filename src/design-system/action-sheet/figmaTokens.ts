import type { LiquidGlassParams } from '../../lib/liquid-glass';

export type ActionSheetMode = 'light' | 'dark';
export type ActionSheetActionRole = 'none' | 'destructive';

export interface ActionSheetAction {
  id: string;
  label: string;
  role: ActionSheetActionRole;
  disabled?: boolean;
}

export interface FigmaGlassTokens {
  /** Liquid Glass/Frost - Medium (Figma blur radius, default 16) */
  frost: number;
  /** Liquid Glass/Refraction (0..1, default 0.7) */
  refraction: number;
  /** Liquid Glass/Depth - Medium and Large (px, default 30) */
  depth: number;
  /** Liquid Glass/Dispersion (0..1 chromatic aberration, default 0.2) */
  dispersion: number;
  /** Liquid Glass/Light Angle (degrees, default 0) */
  lightAngle: number;
  /** Glass lightIntensity (0..1 specular intensity, default 0.25) */
  lightIntensity: number;
  /** Liquid Glass/Splay - Medium and Large (0..1 rim curvature spread, default 0.2) */
  splay: number;
  /** Fill + Shadow primary surface fill opacity (0..1, Figma Light default 0.7) */
  surfaceOpacity: number;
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

/**
 * Exact default values extracted from Slightly iOS Figma node 47:461 ("Action Sheet").
 */
export const FIGMA_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  frost: 16,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.7,
});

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
    notes: 'Mapped to liquidglass.dev Gaussian frost diffusion (stdDeviation).',
  },
  {
    figmaVariable: 'Liquid Glass/Refraction',
    figmaValue: '0.7',
    propOrCss: 'glass.refraction',
    category: 'Liquid Glass',
    notes: 'Normalized bend strength scaled by depth into SVG displacement px.',
  },
  {
    figmaVariable: 'Liquid Glass/Depth - Medium and Large',
    figmaValue: '30',
    propOrCss: 'glass.depth',
    category: 'Liquid Glass',
    notes: 'Controls optical bezel thickness and maximum rim bend distance.',
  },
  {
    figmaVariable: 'Liquid Glass/Dispersion',
    figmaValue: '0.2',
    propOrCss: 'glass.dispersion',
    category: 'Liquid Glass',
    notes: 'RGB chromatic aberration fringe along the curved glass rim.',
  },
  {
    figmaVariable: 'Liquid Glass/Light Angle',
    figmaValue: '0°',
    propOrCss: 'glass.lightAngle',
    category: 'Liquid Glass',
    notes: 'Directional angle for the specular rim highlight pass.',
  },
  {
    figmaVariable: 'Liquid Glass/Splay - Medium and Large',
    figmaValue: '0.2',
    propOrCss: 'glass.splay',
    category: 'Liquid Glass',
    notes: 'Softens bezel profile curvature exponent in the lens height map.',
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

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Translates Figma's Liquid Glass effect variables into liquidglass.dev createGlass() optics.
 * Keeps every optical parameter inside physically stable bounds for SVG feDisplacementMap.
 */
export function mapFigmaGlassToLiquidGlass(
  tokens: FigmaGlassTokens,
  width: number,
  height: number,
  cornerRadius: number
): Required<
  Pick<
    LiquidGlassParams,
    | 'radius'
    | 'refraction'
    | 'bezel'
    | 'curvature'
    | 'ior'
    | 'chroma'
    | 'blur'
    | 'specular'
    | 'specularWidth'
    | 'lightAngle'
  >
> {
  const safeW = Math.max(40, width);
  const safeH = Math.max(40, height);
  const minHalf = Math.min(safeW, safeH) / 2;

  const refractionNorm = clamp(tokens.refraction, 0, 1);
  const depthPx = clamp(tokens.depth, 0, 80);
  const splayNorm = clamp(tokens.splay, 0, 1);
  const dispersionNorm = clamp(tokens.dispersion, 0, 1);
  const frostPx = clamp(tokens.frost, 0, 40);
  const lightIntensityNorm = clamp(tokens.lightIntensity, 0, 1);

  // Bend in CSS px scales smoothly with both Figma Refraction and Depth.
  const refractionPx = roundTo(clamp(refractionNorm * depthPx * 1.15, 0, 56), 2);

  // Bezel fraction is relative to the shorter half-dimension so the curved rim stays faithful to Depth.
  const bezelFraction = roundTo(clamp((depthPx * (1 + splayNorm * 0.75)) / minHalf, 0.08, 0.92), 3);

  // Higher splay softens the rim profile exponent from steeper squircle (4.6) toward rounded dome (2.2).
  const curvature = roundTo(clamp(4.6 - splayNorm * 2.4, 2, 6), 2);

  // Optical index of refraction (crown glass ~1.5).
  const ior = roundTo(clamp(1.38 + refractionNorm * 0.24, 1.1, 2.0), 3);

  // RGB chromatic dispersion factor for liquidglass.dev's 3-channel displacement pass.
  const chroma = roundTo(clamp(dispersionNorm * 0.85, 0, 0.85), 3);

  // SVG feGaussianBlur stdDeviation is perceptually ~2x CSS backdrop-filter blur px.
  const blur = roundTo(frostPx * 0.45, 2);

  // Specular rim highlight intensity.
  const specular = roundTo(clamp(lightIntensityNorm * 2.4, 0, 1), 3);

  // Normalize light angle to [-180, 180] and offset so 0deg points from top-left like Figma's glass angle.
  const rawAngle = ((tokens.lightAngle - 90 + 180) % 360 + 360) % 360 - 180;

  return {
    radius: clamp(cornerRadius, 0, minHalf),
    refraction: refractionPx,
    bezel: bezelFraction,
    curvature,
    ior,
    chroma,
    blur,
    specular,
    specularWidth: 2.2,
    lightAngle: roundTo(rawAngle, 1),
  };
}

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
