import {
  FIGMA_GLASS_DEFAULTS,
  hasCustomGlassTokens,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type ToggleSwitchMode = SlightlySurfaceMode;
export type ToggleSwitchVisualState = 'idle' | 'active';
export type ToggleAccentPreset = 'green' | 'blue' | 'indigo' | 'orange' | 'red';

export interface ToggleSwitchConfig {
  mode: ToggleSwitchMode;
  checked: boolean;
  enabled: boolean;
  state: ToggleSwitchVisualState;
  showAxLabel: boolean;
  accent: ToggleAccentPreset;
  glass: FigmaGlassTokens;
}

export const TOGGLE_ACCENT_COLORS: Readonly<
  Record<ToggleAccentPreset, { label: string; light: string; dark: string }>
> = Object.freeze({
  green: { label: 'Green (Figma)', light: '#34C759', dark: '#30D158' },
  blue: { label: 'Blue', light: '#007AFF', dark: '#0A84FF' },
  indigo: { label: 'Indigo', light: '#5856D6', dark: '#5E5CE6' },
  orange: { label: 'Orange', light: '#FF9500', dark: '#FF9F0A' },
  red: { label: 'Red', light: '#FF383C', dark: '#FF453A' },
});

/**
 * Exact default values extracted from Slightly iOS Figma node 50:1442 ("Toggle - Switch").
 */
export const FIGMA_TOGGLE_SWITCH_DEFAULTS: Readonly<ToggleSwitchConfig> =
  Object.freeze<ToggleSwitchConfig>({
    mode: 'light',
    checked: true,
    enabled: true,
    state: 'idle',
    showAxLabel: false,
    accent: 'green',
    glass: { ...FIGMA_GLASS_DEFAULTS },
  });

export interface ToggleSwitchTokenReference {
  figmaVariable: string;
  figmaValue: string;
  propOrCss: string;
  category: 'Geometry' | 'Knob & Glass' | 'Accessibility' | 'Color';
  notes: string;
}

export const TOGGLE_SWITCH_TOKEN_CATALOG: readonly ToggleSwitchTokenReference[] = [
  {
    figmaVariable: 'Toggle - Switch Track (50:1442)',
    figmaValue: '64px × 28px · r: 100px (smoothing 0.6)',
    propOrCss: '--si-toggle-w / --si-toggle-h',
    category: 'Geometry',
    notes: 'Wide elongated capsule track sized for the 38×24 Liquid Glass knob with 2px inset.',
  },
  {
    figmaVariable: 'Accents/Green (Is On = True)',
    figmaValue: '#34C759 (Light) / #30D158 (Dark)',
    propOrCss: '--si-toggle-on-bg',
    category: 'Color',
    notes: 'Active track fill mapped directly from Figma rgb(52, 199, 89).',
  },
  {
    figmaVariable: 'Fills/Primary (Is On = False)',
    figmaValue: 'rgba(120, 120, 128, 0.16) / rgba(120, 120, 128, 0.32)',
    propOrCss: '--si-toggle-off-bg',
    category: 'Color',
    notes: 'Inactive neutral track fill preserving contrast across light and dark backdrops.',
  },
  {
    figmaVariable: 'Knob (Idle Capsule)',
    figmaValue: '38px × 24px · r: 100px · #FFFFFF',
    propOrCss: '--si-toggle-knob-w / --si-toggle-knob-h',
    category: 'Knob & Glass',
    notes: '2px vertical and horizontal margin; glides 22px between Off (2px) and On (24px).',
  },
  {
    figmaVariable: 'Knob (Active Liquid Glass)',
    figmaValue: '48px × 30px · liquidglass.dev refraction',
    propOrCss: 'state="active" / glass',
    category: 'Knob & Glass',
    notes: 'On pointer press, drag, or Active state, lifts into a translucent Liquid Glass optical pill.',
  },
  {
    figmaVariable: 'Show AX Label (I50:1442;6152:1755)',
    figmaValue: 'On: 1×10px white bar | Off: 10px hollow ring',
    propOrCss: 'showAxLabel',
    category: 'Accessibility',
    notes: 'Optional high-clarity On/Off accessibility indicators centered inside the 21px track gutter.',
  },
  {
    figmaVariable: 'Is Enabled = False',
    figmaValue: 'opacity: 0.45 · pointer-events blocked',
    propOrCss: 'disabled / enabled={false}',
    category: 'Accessibility',
    notes: 'Visual and semantic disabled state exposing aria-disabled and blocking toggle transitions.',
  },
];

export function resolveToggleNextChecked(
  current: boolean,
  enabled: boolean,
  forced?: boolean
): boolean {
  if (!enabled) return current;
  return typeof forced === 'boolean' ? forced : !current;
}

export function generateToggleSwitchJsx(config: ToggleSwitchConfig): string {
  const lines: string[] = [
    `import { useState } from 'react';`,
    `import { ToggleSwitch } from 'slightly-ios';`,
    ``,
    `export function ExampleToggleSwitch() {`,
    `  const [checked, setChecked] = useState(${config.checked});`,
    ``,
    `  return (`,
    `    <ToggleSwitch`,
    `      checked={checked}`,
    `      onChange={setChecked}`,
  ];

  if (config.mode !== FIGMA_TOGGLE_SWITCH_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (!config.enabled) {
    lines.push(`      disabled`);
  }
  if (config.state !== FIGMA_TOGGLE_SWITCH_DEFAULTS.state) {
    lines.push(`      state="${config.state}"`);
  }
  if (config.showAxLabel) {
    lines.push(`      showAxLabel`);
  }
  if (config.accent !== FIGMA_TOGGLE_SWITCH_DEFAULTS.accent) {
    lines.push(`      accent="${config.accent}"`);
  }
  if (hasCustomGlassTokens(config.glass)) {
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

  lines.push(`      ariaLabel="Enable feature"`);
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);

  return lines.join('\n');
}

export function generateToggleSwitchCssTokens(config: ToggleSwitchConfig): string {
  const isDark = config.mode === 'dark';
  const accentHex = isDark
    ? TOGGLE_ACCENT_COLORS[config.accent].dark
    : TOGGLE_ACCENT_COLORS[config.accent].light;

  return [
    `:root {`,
    `  /* Slightly iOS Toggle Switch — Geometry (Node 50:1442) */`,
    `  --si-toggle-w: 64px;`,
    `  --si-toggle-h: 28px;`,
    `  --si-toggle-radius: 100px;`,
    `  --si-toggle-inset: 2px;`,
    `  --si-toggle-knob-w: 38px;`,
    `  --si-toggle-knob-h: 24px;`,
    `  --si-toggle-knob-travel: 22px;`,
    ``,
    `  /* Slightly iOS Toggle Switch — ${isDark ? 'Dark' : 'Light'} Semantic Colors */`,
    `  --si-toggle-on-bg: ${accentHex};`,
    `  --si-toggle-off-bg: ${isDark ? 'rgba(120, 120, 128, 0.32)' : 'rgba(120, 120, 128, 0.16)'};`,
    `  --si-toggle-knob-bg: #FFFFFF;`,
    `  --si-toggle-ax-on: #FFFFFF;`,
    `  --si-toggle-ax-off: ${isDark ? 'rgba(235, 235, 245, 0.55)' : 'rgba(60, 60, 67, 0.5)'};`,
    `}`,
  ].join('\n');
}
