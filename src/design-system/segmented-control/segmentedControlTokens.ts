import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
} from '../shared/glassTokens';

export type SegmentedControlSize = 'large' | 'medium' | 'small';
export type SegmentedControlMode = 'light' | 'dark';
export type SegmentedControlSurface = 'standard' | 'glass';

export interface SegmentedControlOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface SegmentedControlConfig {
  options: SegmentedControlOption[];
  value: string;
  size: SegmentedControlSize;
  mode: SegmentedControlMode;
  surface: SegmentedControlSurface;
  width: number;
  enabled: boolean;
  fullWidth: boolean;
  glass: FigmaGlassTokens;
}

export interface SegmentedControlSizeMetrics {
  readonly height: number;
  readonly padding: number;
  readonly gap: number;
  readonly pillHeight: number;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly letterSpacing: number;
}

/**
 * Exact dimensions from Slightly iOS Figma node 56:2483 ("Segmented Control", Size: Large)
 * plus harmonized Medium & Small iOS tiers.
 */
export const SEGMENTED_CONTROL_SIZE_METRICS: Readonly<
  Record<SegmentedControlSize, SegmentedControlSizeMetrics>
> = Object.freeze({
  large: {
    height: 50,
    padding: 2,
    gap: 4,
    pillHeight: 46,
    fontSize: 13.33,
    lineHeight: 18,
    letterSpacing: -0.08,
  },
  medium: {
    height: 36,
    padding: 2,
    gap: 4,
    pillHeight: 32,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
  },
  small: {
    height: 28,
    padding: 2,
    gap: 2,
    pillHeight: 24,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
});

export const FIGMA_SEGMENTED_CONTROL_COLORS = Object.freeze({
  light: {
    trackFill: 'rgba(118, 118, 128, 0.12)', // Fills/Tertiary (r:0.4627 g:0.4627 b:0.502 a:0.12)
    selectedFill: '#FFFFFF', // Miscellaneous/Segmented Control - Selected Fill
    selectedShadow: '0 2px 20px rgba(0, 0, 0, 0.06)',
    labelPrimary: '#000000', // Labels/Primary
    labelHover: 'rgba(0, 0, 0, 0.72)',
  },
  dark: {
    trackFill: 'rgba(118, 118, 128, 0.24)',
    selectedFill: 'rgba(99, 99, 102, 0.85)',
    selectedShadow: '0 2px 20px rgba(0, 0, 0, 0.28)',
    labelPrimary: '#FFFFFF',
    labelHover: 'rgba(255, 255, 255, 0.8)',
  },
});

export const FIGMA_SEGMENTED_CONTROL_DEFAULTS: Readonly<SegmentedControlConfig> =
  Object.freeze<SegmentedControlConfig>({
    options: [
      { id: 'seg-1', label: 'Label 1' },
      { id: 'seg-2', label: 'Label 2' },
      { id: 'seg-3', label: 'Label 3' },
      { id: 'seg-4', label: 'Label 4' },
      { id: 'seg-5', label: 'Label 5' },
    ],
    value: 'seg-1',
    size: 'large',
    mode: 'light',
    surface: 'standard',
    width: 370,
    enabled: true,
    fullWidth: false,
    glass: { ...FIGMA_GLASS_DEFAULTS },
  });

const PRESET_SEGMENT_LABELS = ['Overview', 'Design', 'Tokens', 'Motion', 'Specs', 'Audit'];

export function clampSegmentWidth(width: number): number {
  if (!Number.isFinite(width)) return 370;
  return Math.round(Math.min(540, Math.max(200, width)));
}

export function setSegmentCount(
  options: SegmentedControlOption[],
  count: number,
  activeValue: string
): { options: SegmentedControlOption[]; value: string } {
  const safeCount = Math.min(6, Math.max(2, Math.round(count)));
  let next: SegmentedControlOption[];

  if (safeCount <= options.length) {
    next = options.slice(0, safeCount).map((o) => ({ ...o }));
  } else {
    next = options.map((o) => ({ ...o }));
    let index = next.length + 1;
    while (next.length < safeCount) {
      const id = `seg-${Date.now()}-${index}`;
      const label = PRESET_SEGMENT_LABELS[next.length] ?? `Label ${next.length + 1}`;
      next.push({ id, label });
      index += 1;
    }
  }

  const value = next.some((o) => o.id === activeValue) ? activeValue : next[0].id;
  return { options: next, value };
}

export function addSegmentOption(options: SegmentedControlOption[]): SegmentedControlOption[] {
  if (options.length >= 6) return options;
  const idx = options.length + 1;
  return [
    ...options,
    {
      id: `seg-${Date.now()}-${idx}`,
      label: `Label ${idx}`,
    },
  ];
}

export function updateSegmentOption(
  options: SegmentedControlOption[],
  id: string,
  patch: Partial<Omit<SegmentedControlOption, 'id'>>
): SegmentedControlOption[] {
  return options.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

export function removeSegmentOption(
  options: SegmentedControlOption[],
  id: string,
  activeValue: string
): { options: SegmentedControlOption[]; value: string } {
  if (options.length <= 2) return { options, value: activeValue };
  const next = options.filter((item) => item.id !== id);
  const value = next.some((o) => o.id === activeValue) ? activeValue : next[0].id;
  return { options: next, value };
}

export function moveSegmentOption(
  options: SegmentedControlOption[],
  id: string,
  direction: 'up' | 'down'
): SegmentedControlOption[] {
  const idx = options.findIndex((o) => o.id === id);
  if (idx === -1) return options;
  const target = direction === 'up' ? idx - 1 : idx + 1;
  if (target < 0 || target >= options.length) return options;
  const next = [...options];
  const [moved] = next.splice(idx, 1);
  next.splice(target, 0, moved);
  return next;
}

export function resolveSegmentIndexFromRatio(ratio: number, count: number): number {
  if (count <= 1) return 0;
  if (!Number.isFinite(ratio)) return 0;
  const clamped = Math.min(0.9999, Math.max(0, ratio));
  return Math.floor(clamped * count);
}

export function generateSegmentedControlJsx(config: SegmentedControlConfig): string {
  const props: string[] = [
    `value={value}`,
    `onChange={setValue}`,
  ];

  if (config.size !== 'large') props.push(`size="${config.size}"`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (config.surface !== 'standard') props.push(`surface="${config.surface}"`);
  if (config.fullWidth) {
    props.push(`fullWidth`);
  } else if (config.width !== 370) {
    props.push(`width={${clampSegmentWidth(config.width)}}`);
  }
  if (!config.enabled) props.push(`disabled`);

  const optionsLines = config.options
    .map(
      (o) =>
        `    { id: ${JSON.stringify(o.id)}, label: ${JSON.stringify(o.label)}${
          o.disabled ? ', disabled: true' : ''
        } },`
    )
    .join('\n');

  return `import { useState } from 'react';
import { SegmentedControl } from 'slightly-ios';

export function ExampleSegmentedControl() {
  const [value, setValue] = useState(${JSON.stringify(config.value)});

  return (
    <SegmentedControl
      ${props.join('\n      ')}
      options={[
${optionsLines}
      ]}
    />
  );
}`;
}

export function generateSegmentedControlCssTokens(config: SegmentedControlConfig): string {
  const palette = FIGMA_SEGMENTED_CONTROL_COLORS[config.mode];
  const metrics = SEGMENTED_CONTROL_SIZE_METRICS[config.size];

  return `/* Slightly iOS Segmented Control — Figma Node 56:2483 (${config.mode}, size: ${config.size}) */
:root {
  --si-seg-width: ${clampSegmentWidth(config.width)}px;
  --si-seg-height: ${metrics.height}px;
  --si-seg-radius: 100px;
  --si-seg-padding: ${metrics.padding}px;
  --si-seg-gap: ${metrics.gap}px;
  --si-seg-track-fill: ${palette.trackFill};

  /* Selected Option Pill */
  --si-seg-pill-height: ${metrics.pillHeight}px;
  --si-seg-pill-radius: 1000px;
  --si-seg-pill-fill: ${palette.selectedFill};
  --si-seg-pill-shadow: ${palette.selectedShadow};

  /* Typography (SF Pro) */
  --si-seg-font-size: ${metrics.fontSize}px;
  --si-seg-line-height: ${metrics.lineHeight}px;
  --si-seg-letter-spacing: ${metrics.letterSpacing}px;
  --si-seg-weight-selected: 590;
  --si-seg-weight-idle: 510;
  --si-seg-label-color: ${palette.labelPrimary};
}`;
}

export interface SegmentedControlTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Colors' | 'Typography' | 'Elevation';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const SEGMENTED_CONTROL_TOKEN_CATALOG: readonly SegmentedControlTokenSpecItem[] =
  Object.freeze([
    {
      id: 'seg-dimensions',
      category: 'Geometry',
      figmaProperty: 'Segmented Control · Size: Large',
      cssVar: '--si-seg-width / --si-seg-height',
      lightValue: '370px × 50px',
      darkValue: '370px × 50px',
      note: 'Default 5 equal FILL segments (70px × 46px each) inside 2px inset',
    },
    {
      id: 'seg-radius',
      category: 'Geometry',
      figmaProperty: 'cornerRadius / cornerSmoothing',
      cssVar: '--si-seg-radius',
      lightValue: '100px (0.60 smooth)',
      darkValue: '100px (0.60 smooth)',
      note: 'Continuous capsule outer shell; selected option pill uses 1000px (full pill)',
    },
    {
      id: 'seg-inset-gap',
      category: 'Geometry',
      figmaProperty: 'Segments · padding / itemSpacing',
      cssVar: '--si-seg-padding / --si-seg-gap',
      lightValue: '2px inset · 4px gap',
      darkValue: '2px inset · 4px gap',
      note: 'Exact 2px perimeter inset and 4px inter-option gap',
    },
    {
      id: 'seg-track-fill',
      category: 'Colors',
      figmaProperty: 'Fills/Tertiary',
      cssVar: '--si-seg-track-fill',
      lightValue: 'rgba(118, 118, 128, 0.12)',
      darkValue: 'rgba(118, 118, 128, 0.24)',
      note: 'Translucent neutral capsule track behind options',
    },
    {
      id: 'seg-selected-fill',
      category: 'Colors',
      figmaProperty: 'Miscellaneous/Segmented Control - Selected Fill',
      cssVar: '--si-seg-pill-fill',
      lightValue: '#FFFFFF',
      darkValue: 'rgba(99, 99, 102, 0.85)',
      note: 'Active sliding option pill background',
    },
    {
      id: 'seg-label-color',
      category: 'Colors',
      figmaProperty: 'Labels/Primary',
      cssVar: '--si-seg-label-color',
      lightValue: '#000000',
      darkValue: '#FFFFFF',
      note: 'High-contrast option label ink across selected and unselected states',
    },
    {
      id: 'seg-selected-shadow',
      category: 'Elevation',
      figmaProperty: 'Option (Selected) · DROP_SHADOW',
      cssVar: '--si-seg-pill-shadow',
      lightValue: '0 2px 20px rgba(0,0,0,0.06)',
      darkValue: '0 2px 20px rgba(0,0,0,0.28)',
      note: 'Soft ambient lift behind the active sliding capsule',
    },
    {
      id: 'seg-typography',
      category: 'Typography',
      figmaProperty: 'SF Pro · Label (Selected vs Idle)',
      cssVar: '--si-seg-font-size / --si-seg-weight-*',
      lightValue: '13.33px/18px · -0.08px · 590 vs 510',
      darkValue: '13.33px/18px · -0.08px · 590 vs 510',
      note: 'Optical Semibold 590 when active, Medium 510 when unselected, centered & truncated',
    },
  ]);
