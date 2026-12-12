import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type ProgressBarMode = SlightlySurfaceMode;
export type ProgressBarAccent = 'blue' | 'green' | 'indigo' | 'orange' | 'pink';

export interface ProgressBarConfig {
  value: number;
  max: number;
  indeterminate: boolean;
  showLabel: boolean;
  label: string;
  showPercent: boolean;
  accent: ProgressBarAccent;
  mode: ProgressBarMode;
  width: number;
}

export const PROGRESS_BAR_ACCENTS: Readonly<
  Record<ProgressBarAccent, { light: string; dark: string; label: string }>
> = Object.freeze({
  blue: Object.freeze({ light: '#0088FF', dark: '#0A84FF', label: 'System Blue' }),
  green: Object.freeze({ light: '#34C759', dark: '#30D158', label: 'System Green' }),
  indigo: Object.freeze({ light: '#5856D6', dark: '#5E5CE6', label: 'System Indigo' }),
  orange: Object.freeze({ light: '#FF9500', dark: '#FF9F0A', label: 'System Orange' }),
  pink: Object.freeze({ light: '#FF2D55', dark: '#FF375F', label: 'System Pink' }),
});

export const FIGMA_PROGRESS_BAR_DIMENSIONS = Object.freeze({
  defaultWidth: 402,
  minWidth: 160,
  maxWidth: 520,
  paddingVertical: 20,
  paddingHorizontal: 16,
  itemSpacing: 3,
  trackHeight: 4,
  cornerRadius: 100,
  minVisibleFillWidth: 6,
});

export const FIGMA_PROGRESS_BAR_COLORS = Object.freeze({
  light: Object.freeze({
    label: '#000000',
    secondary: 'rgba(60, 60, 67, 0.60)',
    track: 'rgba(120, 120, 128, 0.20)',
  }),
  dark: Object.freeze({
    label: '#FFFFFF',
    secondary: 'rgba(235, 235, 245, 0.65)',
    track: 'rgba(120, 120, 128, 0.34)',
  }),
});

export const FIGMA_PROGRESS_BAR_DEFAULTS: Readonly<ProgressBarConfig> =
  Object.freeze<ProgressBarConfig>({
    value: 58,
    max: 100,
    indeterminate: false,
    showLabel: true,
    label: 'Loading...',
    showPercent: false,
    accent: 'blue',
    mode: 'light',
    width: 402,
  });

export function clampProgressWidth(width: number): number {
  if (!Number.isFinite(width)) return FIGMA_PROGRESS_BAR_DIMENSIONS.defaultWidth;
  return Math.round(
    Math.min(
      FIGMA_PROGRESS_BAR_DIMENSIONS.maxWidth,
      Math.max(FIGMA_PROGRESS_BAR_DIMENSIONS.minWidth, width)
    )
  );
}

export function clampProgressValue(value: number, max = 100): number {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  if (!Number.isFinite(value)) return 0;
  return Math.min(safeMax, Math.max(0, value));
}

export function progressToPercent(value: number, max = 100): number {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const clamped = clampProgressValue(value, safeMax);
  return Math.round((clamped / safeMax) * 1000) / 10;
}

export function generateProgressBarJsx(config: ProgressBarConfig): string {
  const width = clampProgressWidth(config.width);
  const props: string[] = [];

  if (config.indeterminate) {
    props.push(`indeterminate`);
  } else {
    props.push(`value={${config.value}}`);
    if (config.max !== 100) props.push(`max={${config.max}}`);
  }

  if (config.showLabel) {
    props.push(`showLabel`);
    if (config.label !== 'Loading...') props.push(`label=${JSON.stringify(config.label)}`);
  }
  if (config.showPercent && !config.indeterminate) props.push(`showPercent`);
  if (config.accent !== 'blue') props.push(`accent="${config.accent}"`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (width !== FIGMA_PROGRESS_BAR_DIMENSIONS.defaultWidth) props.push(`width={${width}}`);

  return `import { ProgressBar } from 'slightly-ios';

export function ProgressBarExample() {
  return (
    <ProgressBar
      ${props.join('\n      ')}
    />
  );
}`;
}

export function generateProgressBarCssTokens(config: ProgressBarConfig): string {
  const colors = FIGMA_PROGRESS_BAR_COLORS[config.mode];
  const accentColor = PROGRESS_BAR_ACCENTS[config.accent][config.mode];
  const width = clampProgressWidth(config.width);

  return `/* Slightly iOS ProgressBar — Figma Node 63:3544 ("Progress Bar - Determinate Linear", ${config.mode}) */
:root {
  --si-progress-width: ${width}px;
  --si-progress-padding-y: ${FIGMA_PROGRESS_BAR_DIMENSIONS.paddingVertical}px;
  --si-progress-padding-x: ${FIGMA_PROGRESS_BAR_DIMENSIONS.paddingHorizontal}px;
  --si-progress-gap: ${FIGMA_PROGRESS_BAR_DIMENSIONS.itemSpacing}px;
  --si-progress-track-height: ${FIGMA_PROGRESS_BAR_DIMENSIONS.trackHeight}px;
  --si-progress-radius: ${FIGMA_PROGRESS_BAR_DIMENSIONS.cornerRadius}px;

  /* Mode Colors */
  --si-progress-label-color: ${colors.label};
  --si-progress-track-color: ${colors.track};
  --si-progress-fill-color: ${accentColor};
}`;
}

export interface ProgressBarTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Typography' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const PROGRESS_BAR_TOKEN_CATALOG: readonly ProgressBarTokenSpecItem[] = Object.freeze([
  {
    id: 'pb-wrapper',
    category: 'Geometry',
    figmaProperty: 'Progress Bar - Determinate Linear (63:3544)',
    cssVar: '--si-progress-width / padding-x / padding-y',
    lightValue: '402×44px · pad 20px 16px · gap 3px',
    darkValue: '402×44px · pad 20px 16px · gap 3px',
    note: 'Horizontal Margin variable (16px) insets the 370px inner track',
  },
  {
    id: 'pb-track',
    category: 'Geometry',
    figmaProperty: 'Track & Filled (I63:3544;9:56180)',
    cssVar: '--si-progress-track-height / radius',
    lightValue: '4px tall · r:100px pill · min cap 6px',
    darkValue: '4px tall · r:100px pill · min cap 6px',
    note: 'Smoothly transitions width on determinate updates or slides in indeterminate mode',
  },
  {
    id: 'pb-label',
    category: 'Typography',
    figmaProperty: 'Body/Regular · Label',
    cssVar: '--si-sf-pro',
    lightValue: 'SF Pro 400 · 17/22px · -0.43px',
    darkValue: 'SF Pro 400 · 17/22px · -0.43px',
    note: 'Optional "Loading..." heading with optional tabular percentage readout',
  },
  {
    id: 'pb-colors',
    category: 'Colors',
    figmaProperty: 'Fills/Primary (0.20) & Accents/Blue',
    cssVar: '--si-progress-track-color / fill-color',
    lightValue: 'Track 0.20 · Fill #0088FF · Label #000',
    darkValue: 'Track 0.34 · Fill #0A84FF · Label #FFF',
    note: 'Supports 5 iOS system accents (blue, green, indigo, orange, pink)',
  },
]);
