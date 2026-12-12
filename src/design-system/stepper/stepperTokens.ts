import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type StepperMode = SlightlySurfaceMode;
export type StepperVariant = 'pill' | 'inside-field' | 'outside-field' | 'no-field';

export interface StepperConfig {
  variant: StepperVariant;
  value: number;
  min: number;
  max: number;
  step: number;
  wraps: boolean;
  editable: boolean;
  showExternalValue: boolean;
  mode: StepperMode;
  width: number;
  surface: 'standard' | 'glass';
  disabled: boolean;
  glass: FigmaGlassTokens;
}

export interface StepperVariantMetrics {
  readonly id: StepperVariant;
  readonly figmaNodeId: string;
  readonly label: string;
  readonly subtitle: string;
  readonly defaultWidth: number;
  readonly minWidth: number;
  readonly maxWidth: number;
  readonly height: number;
  readonly cornerRadius: number;
  readonly stepperWidth: number;
  readonly separatorSize: string;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly fontWeight: number;
  readonly hasField: boolean;
}

/**
 * Exact dimensions & Figma variables extracted from Slightly iOS Stepper nodes:
 * - 63:2365: "Stepper" (92×32px horizontal pill, r:100, 1×24px separator, 17/22px SF Pro 590)
 * - 63:2374: "Stepper/Inside Field" (62×24px field, r:6, 8px/28px inset, nested 20×24px chevrons)
 * - 63:2486: "Stepper/Outside Field" (42×24px field + 4px gap + 20×24px stepper = 66×24px)
 * - 63:2431: "Stepper/No Field" (20×24px standalone vertical chevron stepper)
 */
export const STEPPER_VARIANT_METRICS: Readonly<
  Record<StepperVariant, StepperVariantMetrics>
> = Object.freeze({
  pill: Object.freeze({
    id: 'pill',
    figmaNodeId: '63:2365',
    label: 'iOS Pill',
    subtitle: '92×32px −/+ capsule with 1×24 divider',
    defaultWidth: 92,
    minWidth: 84,
    maxWidth: 140,
    height: 32,
    cornerRadius: 100,
    stepperWidth: 92,
    separatorSize: '1×24px',
    fontSize: 17,
    lineHeight: 22,
    fontWeight: 590,
    hasField: false,
  }),
  'inside-field': Object.freeze({
    id: 'inside-field',
    figmaNodeId: '63:2374',
    label: 'Inside Field',
    subtitle: '62×24px field with docked 20×24 chevrons',
    defaultWidth: 62,
    minWidth: 56,
    maxWidth: 220,
    height: 24,
    cornerRadius: 6,
    stepperWidth: 20,
    separatorSize: '14×1px',
    fontSize: 13,
    lineHeight: 16,
    fontWeight: 510,
    hasField: true,
  }),
  'outside-field': Object.freeze({
    id: 'outside-field',
    figmaNodeId: '63:2486',
    label: 'Outside Field',
    subtitle: '42×24px field + 4px gap + 20×24 stepper',
    defaultWidth: 66,
    minWidth: 62,
    maxWidth: 224,
    height: 24,
    cornerRadius: 6,
    stepperWidth: 20,
    separatorSize: '14×1px',
    fontSize: 13,
    lineHeight: 16,
    fontWeight: 510,
    hasField: true,
  }),
  'no-field': Object.freeze({
    id: 'no-field',
    figmaNodeId: '63:2431',
    label: 'No Field',
    subtitle: '20×24px vertical chevron stepper',
    defaultWidth: 20,
    minWidth: 20,
    maxWidth: 32,
    height: 24,
    cornerRadius: 6,
    stepperWidth: 20,
    separatorSize: '14×1px',
    fontSize: 12,
    lineHeight: 12,
    fontWeight: 510,
    hasField: false,
  }),
});

export const FIGMA_STEPPER_COLORS = Object.freeze({
  light: Object.freeze({
    pillFill: 'rgba(118, 118, 128, 0.12)',
    pillFillHover: 'rgba(118, 118, 128, 0.18)',
    pillFillActive: 'rgba(118, 118, 128, 0.25)',
    pillSeparator: 'rgba(60, 60, 67, 0.30)',
    pillGlyph: '#000000',
    fieldFill: '#FFFFFF',
    fieldBorderShadow: '0 0 0 1px rgba(0, 0, 0, 0.08)',
    fieldFocusShadow: '0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.26)',
    chevronBg: 'rgba(0, 0, 0, 0.08)',
    chevronBgHover: 'rgba(0, 0, 0, 0.13)',
    chevronBgActive: 'rgba(0, 0, 0, 0.19)',
    chevronSeparator: 'rgba(0, 0, 0, 0.12)',
    labelPrimary: 'rgba(0, 0, 0, 0.85)',
    labelSecondary: 'rgba(0, 0, 0, 0.45)',
    accent: '#0088FF',
  }),
  dark: Object.freeze({
    pillFill: 'rgba(120, 120, 128, 0.24)',
    pillFillHover: 'rgba(120, 120, 128, 0.32)',
    pillFillActive: 'rgba(120, 120, 128, 0.42)',
    pillSeparator: 'rgba(235, 235, 245, 0.30)',
    pillGlyph: '#FFFFFF',
    fieldFill: '#23252C',
    fieldBorderShadow: '0 0 0 1px rgba(255, 255, 255, 0.14)',
    fieldFocusShadow: '0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.32)',
    chevronBg: 'rgba(255, 255, 255, 0.12)',
    chevronBgHover: 'rgba(255, 255, 255, 0.18)',
    chevronBgActive: 'rgba(255, 255, 255, 0.24)',
    chevronSeparator: 'rgba(255, 255, 255, 0.14)',
    labelPrimary: 'rgba(255, 255, 255, 0.88)',
    labelSecondary: 'rgba(255, 255, 255, 0.48)',
    accent: '#0A84FF',
  }),
});

export const FIGMA_STEPPER_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 26,
  dispersion: 0.2,
  surfaceOpacity: 0.72,
});

export const FIGMA_STEPPER_DEFAULTS: Readonly<StepperConfig> = Object.freeze<StepperConfig>({
  variant: 'inside-field',
  value: 67,
  min: 0,
  max: 100,
  step: 1,
  wraps: false,
  editable: true,
  showExternalValue: true,
  mode: 'light',
  width: 62,
  surface: 'standard',
  disabled: false,
  glass: { ...FIGMA_STEPPER_GLASS_DEFAULTS },
});

export type StepperArchetypePresetId = StepperVariant;

export interface StepperArchetypePreset {
  readonly id: StepperArchetypePresetId;
  readonly figmaNodeId: string;
  readonly label: string;
  readonly description: string;
  readonly patch: Pick<StepperConfig, 'variant' | 'width'>;
}

export const FIGMA_STEPPER_ARCHETYPES: Readonly<
  Record<StepperArchetypePresetId, StepperArchetypePreset>
> = Object.freeze({
  pill: Object.freeze<StepperArchetypePreset>({
    id: 'pill',
    figmaNodeId: '63:2365',
    label: 'iOS Pill',
    description: '92×32px horizontal −/+ capsule',
    patch: { variant: 'pill', width: 92 },
  }),
  'inside-field': Object.freeze<StepperArchetypePreset>({
    id: 'inside-field',
    figmaNodeId: '63:2374',
    label: 'Inside Field',
    description: '62×24px field with docked chevrons',
    patch: { variant: 'inside-field', width: 62 },
  }),
  'outside-field': Object.freeze<StepperArchetypePreset>({
    id: 'outside-field',
    figmaNodeId: '63:2486',
    label: 'Outside Field',
    description: '42×24px field + 20×24px stepper',
    patch: { variant: 'outside-field', width: 66 },
  }),
  'no-field': Object.freeze<StepperArchetypePreset>({
    id: 'no-field',
    figmaNodeId: '63:2431',
    label: 'No Field',
    description: '20×24px vertical chevron stepper',
    patch: { variant: 'no-field', width: 20 },
  }),
});

export function getStepPrecision(step: number): number {
  if (!Number.isFinite(step) || step <= 0) return 0;
  const str = step.toString();
  if (str.includes('e-')) {
    const exp = Number(str.split('e-')[1]);
    return Number.isFinite(exp) ? exp : 0;
  }
  const dot = str.indexOf('.');
  return dot === -1 ? 0 : str.length - dot - 1;
}

export function roundToStepPrecision(value: number, step: number): number {
  const precision = getStepPrecision(step);
  if (precision === 0) return Math.round(value);
  const factor = Math.pow(10, precision);
  return Math.round(value * factor) / factor;
}

export function clampStepperValue(value: number, min: number, max: number): number {
  const low = Math.min(min, max);
  const high = Math.max(min, max);
  if (!Number.isFinite(value)) return low;
  return Math.min(high, Math.max(low, value));
}

export function stepStepperValue(
  current: number,
  direction: 1 | -1,
  options: { min: number; max: number; step: number; wraps?: boolean }
): number {
  const low = Math.min(options.min, options.max);
  const high = Math.max(options.min, options.max);
  const safeStep = Number.isFinite(options.step) && options.step > 0 ? options.step : 1;
  const candidate = roundToStepPrecision(current + direction * safeStep, safeStep);

  if (options.wraps) {
    if (candidate > high) return low;
    if (candidate < low) return high;
    return candidate;
  }
  return clampStepperValue(candidate, low, high);
}

export function clampStepperWidth(width: number, variant: StepperVariant): number {
  const metrics = STEPPER_VARIANT_METRICS[variant];
  if (!Number.isFinite(width)) return metrics.defaultWidth;
  return Math.round(Math.min(metrics.maxWidth, Math.max(metrics.minWidth, width)));
}

export function generateStepperJsx(config: StepperConfig): string {
  const metrics = STEPPER_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampStepperWidth(config.width, config.variant);
  const props: string[] = [
    `value={value}`,
    `onChange={setValue}`,
    `variant="${config.variant}"`,
  ];

  if (config.min !== 0) props.push(`min={${config.min}}`);
  if (config.max !== 100) props.push(`max={${config.max}}`);
  if (config.step !== 1) props.push(`step={${config.step}}`);
  if (config.wraps) props.push(`wraps`);
  if (metrics.hasField && !config.editable) props.push(`editable={false}`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (resolvedWidth !== metrics.defaultWidth) props.push(`width={${resolvedWidth}}`);
  if (config.variant === 'pill' && config.surface === 'glass') props.push(`surface="glass"`);
  if (config.disabled) props.push(`disabled`);

  return `import { useState } from 'react';
import { Stepper } from 'slightly-ios';

export function StepperExample() {
  const [value, setValue] = useState(${config.value});

  return (
    <Stepper
      ${props.join('\n      ')}
    />
  );
}`;
}

export function generateStepperCssTokens(config: StepperConfig): string {
  const metrics = STEPPER_VARIANT_METRICS[config.variant];
  const colors = FIGMA_STEPPER_COLORS[config.mode];
  const width = clampStepperWidth(config.width, config.variant);

  return `/* Slightly iOS Stepper — Figma Node ${metrics.figmaNodeId} ("${metrics.label}", ${config.mode}) */
:root {
  --si-stepper-width: ${width}px;
  --si-stepper-height: ${metrics.height}px;
  --si-stepper-radius: ${metrics.cornerRadius}px;
  --si-stepper-control-width: ${metrics.stepperWidth}px;
  --si-stepper-font-size: ${metrics.fontSize}px;
  --si-stepper-line-height: ${metrics.lineHeight}px;
  --si-stepper-font-weight: ${metrics.fontWeight};

  /* Mode Colors */
  --si-stepper-pill-fill: ${colors.pillFill};
  --si-stepper-pill-separator: ${colors.pillSeparator};
  --si-stepper-field-fill: ${colors.fieldFill};
  --si-stepper-field-border: ${colors.fieldBorderShadow};
  --si-stepper-chevron-bg: ${colors.chevronBg};
  --si-stepper-chevron-separator: ${colors.chevronSeparator};
  --si-stepper-label: ${colors.labelPrimary};
}`;
}

export interface StepperTokenSpecItem {
  readonly id: string;
  readonly category: 'Pill' | 'Inside Field' | 'Outside Field' | 'No Field' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const STEPPER_TOKEN_CATALOG: readonly StepperTokenSpecItem[] = Object.freeze([
  {
    id: 'st-pill-box',
    category: 'Pill',
    figmaProperty: 'Stepper (63:2365)',
    cssVar: '--si-stepper-width / height',
    lightValue: '92×32px · r:100px · 46px halves',
    darkValue: '92×32px · r:100px · 46px halves',
    note: 'Dual 46×32px −/+ segments divided by a centered 1×24px (r:8) separator',
  },
  {
    id: 'st-pill-type',
    category: 'Pill',
    figmaProperty: 'Headline/Regular (63:2365)',
    cssVar: '--si-stepper-font-size / line-height',
    lightValue: 'SF Pro 590 · 17/22px · -0.43px',
    darkValue: 'SF Pro 590 · 17/22px · -0.43px',
    note: 'SF Symbols minus (􀅽) and plus (􀅼) centered in each capsule half',
  },
  {
    id: 'st-inside-field',
    category: 'Inside Field',
    figmaProperty: 'Stepper/Inside Field (63:2374)',
    cssVar: '--si-stepper-width / height',
    lightValue: '62×24px · r:6px · L:8px R:28px',
    darkValue: '62×24px · r:6px · L:8px R:28px',
    note: 'Embeds 20×24px vertical chevron stepper flush inside trailing right edge [0,6,6,0]',
  },
  {
    id: 'st-outside-field',
    category: 'Outside Field',
    figmaProperty: 'Stepper/Outside Field (63:2486)',
    cssVar: '--si-stepper-width / gap',
    lightValue: '42×24px + 4px gap + 20×24px',
    darkValue: '42×24px + 4px gap + 20×24px',
    note: 'Standalone text field paired 4px beside a rounded 20×24px vertical chevron stepper',
  },
  {
    id: 'st-no-field',
    category: 'No Field',
    figmaProperty: 'Stepper/No Field (63:2431)',
    cssVar: '--si-stepper-control-width',
    lightValue: '20×24px · r:6px · 14×1px divider',
    darkValue: '20×24px · r:6px · 14×1px divider',
    note: 'Two 20×12px chevron buttons (12px SF Pro 510) split by a 14×1px hairline',
  },
  {
    id: 'st-colors',
    category: 'Colors',
    figmaProperty: 'Fills/Tertiary · Labels/Primary · Content Area',
    cssVar: '--si-stepper-pill-fill / chevron-bg',
    lightValue: 'Tertiary 0.12 · Field #FFF · Chevron 0.08',
    darkValue: 'Tertiary 0.24 · Field #23252C · Chevron 0.12',
    note: 'Adaptive hover/press tinting with #0088FF / #0A84FF keyboard focus ring',
  },
]);
