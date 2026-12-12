import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type SpinnerMode = SlightlySurfaceMode;
export type SpinnerSize = 'small' | 'medium' | 'large';

export interface SpinnerConfig {
  size: SpinnerSize;
  showLabel: boolean;
  label: string;
  mode: SpinnerMode;
  paused: boolean;
  customColor: string;
  useCustomColor: boolean;
}

export interface SpinnerSizeMetrics {
  readonly id: SpinnerSize;
  readonly label: string;
  readonly boxSize: number;
  readonly bladeWidth: number;
  readonly bladeLength: number;
  readonly bladeRadius: number;
  readonly gap: number;
  readonly labelFontSize: number;
  readonly labelLineHeight: number;
}

/**
 * Figma 63:3583 ("Progress Bar - Indeterminate Circular ('Spinner')")
 * Large default: 35×35px with 8 radial capsule blades (5×13px, r:4px)
 * stepping across opacity [1.0, 0.87, 0.75, 0.63, 0.51, 0.39, 0.27, 0.15].
 */
export const SPINNER_SIZE_METRICS: Readonly<Record<SpinnerSize, SpinnerSizeMetrics>> =
  Object.freeze({
    small: Object.freeze({
      id: 'small',
      label: 'Small (16px)',
      boxSize: 16,
      bladeWidth: 2.3,
      bladeLength: 5.8,
      bladeRadius: 1.5,
      gap: 6,
      labelFontSize: 13,
      labelLineHeight: 18,
    }),
    medium: Object.freeze({
      id: 'medium',
      label: 'Medium (24px)',
      boxSize: 24,
      bladeWidth: 3.4,
      bladeLength: 8.8,
      bladeRadius: 2.5,
      gap: 7,
      labelFontSize: 15,
      labelLineHeight: 20,
    }),
    large: Object.freeze({
      id: 'large',
      label: 'Large (35px)',
      boxSize: 35,
      bladeWidth: 5,
      bladeLength: 13,
      bladeRadius: 4,
      gap: 8,
      labelFontSize: 17,
      labelLineHeight: 22,
    }),
  });

export const SPINNER_BLADE_OPACITIES: readonly number[] = Object.freeze([
  1.0, 0.87, 0.75, 0.63, 0.51, 0.39, 0.27, 0.15,
]);

export const FIGMA_SPINNER_COLORS = Object.freeze({
  light: Object.freeze({
    blade: 'rgba(60, 60, 67, 0.60)',
    label: 'rgba(60, 60, 67, 0.60)',
  }),
  dark: Object.freeze({
    blade: 'rgba(235, 235, 245, 0.65)',
    label: 'rgba(235, 235, 245, 0.65)',
  }),
});

export const FIGMA_SPINNER_DEFAULTS: Readonly<SpinnerConfig> = Object.freeze<SpinnerConfig>({
  size: 'large',
  showLabel: false,
  label: 'Status...',
  mode: 'light',
  paused: false,
  customColor: '#0088FF',
  useCustomColor: false,
});

export function getSpinnerBladeGeometries(size: SpinnerSize) {
  const m = SPINNER_SIZE_METRICS[size];
  const center = m.boxSize / 2;
  return SPINNER_BLADE_OPACITIES.map((opacity, index) => ({
    angle: index * 45,
    opacity,
    x: center - m.bladeWidth / 2,
    y: 0,
    width: m.bladeWidth,
    height: m.bladeLength,
    rx: m.bladeRadius,
    cx: center,
    cy: center,
  }));
}

export function generateSpinnerJsx(config: SpinnerConfig): string {
  const props: string[] = [];
  if (config.size !== 'large') props.push(`size="${config.size}"`);
  if (config.showLabel) {
    props.push(`showLabel`);
    if (config.label !== 'Status...') props.push(`label=${JSON.stringify(config.label)}`);
  }
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (config.paused) props.push(`paused`);
  if (config.useCustomColor) props.push(`color="${config.customColor}"`);

  return `import { Spinner } from 'slightly-ios';

export function SpinnerExample() {
  return (
    <Spinner${props.length ? `\n      ${props.join('\n      ')}\n    ` : ' '}/>
  );
}`;
}

export function generateSpinnerCssTokens(config: SpinnerConfig): string {
  const m = SPINNER_SIZE_METRICS[config.size];
  const colors = FIGMA_SPINNER_COLORS[config.mode];
  const resolvedBladeColor = config.useCustomColor ? config.customColor : colors.blade;

  return `/* Slightly iOS Spinner — Figma Node 63:3583 (${m.label}, ${config.mode}) */
:root {
  --si-spinner-size: ${m.boxSize}px;
  --si-spinner-blade-width: ${m.bladeWidth}px;
  --si-spinner-blade-length: ${m.bladeLength}px;
  --si-spinner-blade-radius: ${m.bladeRadius}px;
  --si-spinner-gap: ${m.gap}px;
  --si-spinner-blade-color: ${resolvedBladeColor};
  --si-spinner-label-color: ${colors.label};
}`;
}

export interface SpinnerTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Animation' | 'Typography' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const SPINNER_TOKEN_CATALOG: readonly SpinnerTokenSpecItem[] = Object.freeze([
  {
    id: 'sp-frame',
    category: 'Geometry',
    figmaProperty: 'Spinner (I63:3583;10434:8232)',
    cssVar: '--si-spinner-size',
    lightValue: '35×35px (Large) · 24px (Med) · 16px (Small)',
    darkValue: '35×35px (Large) · 24px (Med) · 16px (Small)',
    note: '8 radial capsule blades spaced every 45° around the optical center',
  },
  {
    id: 'sp-blades',
    category: 'Geometry',
    figmaProperty: 'Blades (0°..315°)',
    cssVar: '--si-spinner-blade-width / length / radius',
    lightValue: '5×13px · r:4px (Large)',
    darkValue: '5×13px · r:4px (Large)',
    note: 'Opacities [1.0, 0.87, 0.75, 0.63, 0.51, 0.39, 0.27, 0.15]',
  },
  {
    id: 'sp-motion',
    category: 'Animation',
    figmaProperty: 'Stepped Activity Rotation',
    cssVar: 'siSpinStep',
    lightValue: '0.8s steps(8, end) infinite',
    darkValue: '0.8s steps(8, end) infinite',
    note: 'Discrete 8-tick rotation honoring prefers-reduced-motion: reduce',
  },
  {
    id: 'sp-label',
    category: 'Typography',
    figmaProperty: 'Body/Regular · Label',
    cssVar: '--si-spinner-gap',
    lightValue: 'SF Pro 400 · 17/22px · -0.43px · 8px gap',
    darkValue: 'SF Pro 400 · 17/22px · -0.43px · 8px gap',
    note: 'Optional status text aligned horizontally beside spinner',
  },
  {
    id: 'sp-colors',
    category: 'Colors',
    figmaProperty: 'Labels/Secondary',
    cssVar: '--si-spinner-blade-color / label-color',
    lightValue: 'rgba(60, 60, 67, 0.60)',
    darkValue: 'rgba(235, 235, 245, 0.65)',
    note: 'Supports optional custom tint overrides via color prop',
  },
]);
