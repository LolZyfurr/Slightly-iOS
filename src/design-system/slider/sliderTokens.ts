import {
  FIGMA_GLASS_DEFAULTS,
  hasCustomGlassTokens,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type SliderMode = SlightlySurfaceMode;
export type SliderVisualState = 'idle' | 'active';
export type SliderSymbolPreset = 'brightness' | 'volume' | 'zoom' | 'contrast';
export type SliderAccentPreset = 'blue' | 'green' | 'indigo' | 'orange' | 'red';

export interface SliderConfig {
  mode: SliderMode;
  value: number;
  min: number;
  max: number;
  step: number;
  width: number;
  state: SliderVisualState;
  showTicks: boolean;
  tickCount: number;
  snapToTicks: boolean;
  showSymbols: boolean;
  symbolPreset: SliderSymbolPreset;
  showSeparator: boolean;
  accent: SliderAccentPreset;
  disabled: boolean;
  glass: FigmaGlassTokens;
}

export const SLIDER_ACCENT_COLORS: Readonly<
  Record<SliderAccentPreset, { label: string; light: string; dark: string }>
> = Object.freeze({
  blue: { label: 'Blue', light: '#007AFF', dark: '#0A84FF' },
  green: { label: 'Green', light: '#34C759', dark: '#30D158' },
  indigo: { label: 'Indigo', light: '#5856D6', dark: '#5E5CE6' },
  orange: { label: 'Orange', light: '#FF9500', dark: '#FF9F0A' },
  red: { label: 'Red', light: '#FF383C', dark: '#FF453A' },
});

export const SLIDER_SYMBOL_PRESETS: readonly { id: SliderSymbolPreset; label: string }[] = [
  { id: 'brightness', label: 'Brightness' },
  { id: 'volume', label: 'Volume' },
  { id: 'zoom', label: 'Zoom' },
  { id: 'contrast', label: 'Min / Max' },
];

/**
 * Exact default values extracted from Slightly iOS Figma node 50:1372 ("Sliders").
 */
export const FIGMA_SLIDER_DEFAULTS: Readonly<SliderConfig> = Object.freeze<SliderConfig>({
  mode: 'light',
  value: 0,
  min: 0,
  max: 100,
  step: 1,
  width: 400,
  state: 'idle',
  showTicks: true,
  tickCount: 5,
  snapToTicks: false,
  showSymbols: true,
  symbolPreset: 'brightness',
  showSeparator: true,
  accent: 'blue',
  disabled: false,
  glass: { ...FIGMA_GLASS_DEFAULTS },
});

export interface SliderTokenReference {
  figmaVariable: string;
  figmaValue: string;
  propOrCss: string;
  category: 'Geometry' | 'Track & Ticks' | 'Knob & Glass' | 'Color';
  notes: string;
}

export const SLIDER_TOKEN_CATALOG: readonly SliderTokenReference[] = [
  {
    figmaVariable: 'Sliders Container (50:1372)',
    figmaValue: '400px × 52px (px: 16px, pb: 1px)',
    propOrCss: 'width / --si-slider-width',
    category: 'Geometry',
    notes: 'Outer vertical frame holding top 1px vibrant separator and 50px horizontal control row.',
  },
  {
    figmaVariable: 'Frame Row Spacing',
    figmaValue: '50px tall · 12px horizontal gap',
    propOrCss: '--si-slider-gap',
    category: 'Geometry',
    notes: 'Aligns 32px Symbol - Min, flexible 280px track Stack, and 32px Symbol - Max.',
  },
  {
    figmaVariable: 'Separators/Vibrant',
    figmaValue: '#E6E6E6 (linear-burn) / rgba(255,255,255,0.14)',
    propOrCss: '--si-slider-separator',
    category: 'Color',
    notes: '1px top hairline divider rendered across the 368px inner frame width.',
  },
  {
    figmaVariable: 'Labels/Secondary',
    figmaValue: 'rgba(60, 60, 67, 0.6) / rgba(235, 235, 245, 0.6)',
    propOrCss: '--si-slider-symbol-color',
    category: 'Color',
    notes: 'Color of the 32×50 flanking Symbol - Min and Symbol - Max icons (17px / 22px, 590).',
  },
  {
    figmaVariable: 'Fills/Primary (Track)',
    figmaValue: 'rgba(120, 120, 128, 0.2) · 6px height · r: 3px',
    propOrCss: '--si-slider-track-bg',
    category: 'Track & Ticks',
    notes: 'Unfilled horizontal rail with 0.6 corner smoothing and centered vertical alignment.',
  },
  {
    figmaVariable: 'Labels/Quaternary (Ticks)',
    figmaValue: 'rgba(60, 60, 67, 0.18) · 4×4px ellipses (5 dots)',
    propOrCss: '--si-slider-tick-color',
    category: 'Track & Ticks',
    notes: 'Evenly spaced 4px circular ticks inset 16px from track ends, 4px below the track.',
  },
  {
    figmaVariable: 'Knob (Idle Capsule)',
    figmaValue: '38px × 24px · r: 100px · #FFFFFF',
    propOrCss: '--si-slider-knob-w / --si-slider-knob-h',
    category: 'Knob & Glass',
    notes: 'Elongated pill thumb with dual drop shadows: 0 6px 13px and 0 0.5px 4px at 12% black.',
  },
  {
    figmaVariable: 'Knob (Active Liquid Glass)',
    figmaValue: '52px × 32px · liquidglass.dev refraction',
    propOrCss: 'state="active" / glass',
    category: 'Knob & Glass',
    notes: 'On drag or Active state, the thumb lifts into an optical Liquid Glass capsule refracting the track.',
  },
];

export function clampSliderValue(value: number, min = 0, max = 100): number {
  if (!Number.isFinite(value)) return min;
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  return Math.min(hi, Math.max(lo, value));
}

export function snapSliderValue(
  rawValue: number,
  min: number,
  max: number,
  step: number,
  snapToTicks: boolean,
  tickCount: number
): number {
  const clamped = clampSliderValue(rawValue, min, max);
  const range = max - min;
  if (range <= 0) return min;

  if (snapToTicks && tickCount >= 2) {
    const intervals = tickCount - 1;
    const ratio = (clamped - min) / range;
    const nearestTick = Math.round(ratio * intervals);
    const snapped = min + (nearestTick / intervals) * range;
    return Number(clampSliderValue(snapped, min, max).toFixed(2));
  }

  const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
  const stepped = min + Math.round((clamped - min) / safeStep) * safeStep;
  return Number(clampSliderValue(stepped, min, max).toFixed(2));
}

export function sliderValueToPercent(value: number, min = 0, max = 100): number {
  const range = max - min;
  if (range <= 0) return 0;
  return ((clampSliderValue(value, min, max) - min) / range) * 100;
}

export function generateSliderJsx(config: SliderConfig): string {
  const lines: string[] = [
    `import { useState } from 'react';`,
    `import { Slider } from 'slightly-ios';`,
    ``,
    `export function ExampleSlider() {`,
    `  const [value, setValue] = useState(${config.value});`,
    ``,
    `  return (`,
    `    <Slider`,
    `      value={value}`,
    `      onChange={setValue}`,
  ];

  if (config.mode !== FIGMA_SLIDER_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (config.min !== FIGMA_SLIDER_DEFAULTS.min) {
    lines.push(`      min={${config.min}}`);
  }
  if (config.max !== FIGMA_SLIDER_DEFAULTS.max) {
    lines.push(`      max={${config.max}}`);
  }
  if (config.step !== FIGMA_SLIDER_DEFAULTS.step) {
    lines.push(`      step={${config.step}}`);
  }
  if (config.width !== FIGMA_SLIDER_DEFAULTS.width) {
    lines.push(`      width={${config.width}}`);
  }
  if (config.state !== FIGMA_SLIDER_DEFAULTS.state) {
    lines.push(`      state="${config.state}"`);
  }
  if (!config.showTicks) {
    lines.push(`      showTicks={false}`);
  } else if (config.tickCount !== FIGMA_SLIDER_DEFAULTS.tickCount) {
    lines.push(`      tickCount={${config.tickCount}}`);
  }
  if (config.snapToTicks) {
    lines.push(`      snapToTicks`);
  }
  if (!config.showSymbols) {
    lines.push(`      showSymbols={false}`);
  } else if (config.symbolPreset !== FIGMA_SLIDER_DEFAULTS.symbolPreset) {
    lines.push(`      symbolPreset="${config.symbolPreset}"`);
  }
  if (!config.showSeparator) {
    lines.push(`      showSeparator={false}`);
  }
  if (config.accent !== FIGMA_SLIDER_DEFAULTS.accent) {
    lines.push(`      accent="${config.accent}"`);
  }
  if (config.disabled) {
    lines.push(`      disabled`);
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

  lines.push(`      ariaLabel="Level"`);
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);

  return lines.join('\n');
}

export function generateSliderCssTokens(config: SliderConfig): string {
  const isDark = config.mode === 'dark';
  const accentHex = isDark
    ? SLIDER_ACCENT_COLORS[config.accent].dark
    : SLIDER_ACCENT_COLORS[config.accent].light;

  return [
    `:root {`,
    `  /* Slightly iOS Slider — Geometry (Node 50:1372) */`,
    `  --si-slider-width: ${config.width}px;`,
    `  --si-slider-height: 52px;`,
    `  --si-slider-px: 16px;`,
    `  --si-slider-gap: 12px;`,
    `  --si-slider-track-h: 6px;`,
    `  --si-slider-track-radius: 3px;`,
    `  --si-slider-tick-size: 4px;`,
    `  --si-slider-knob-w: 38px;`,
    `  --si-slider-knob-h: 24px;`,
    `  --si-slider-knob-radius: 100px;`,
    ``,
    `  /* Slightly iOS Slider — ${isDark ? 'Dark' : 'Light'} Semantic Colors */`,
    `  --si-slider-separator: ${isDark ? 'rgba(255, 255, 255, 0.14)' : '#E6E6E6'};`,
    `  --si-slider-symbol-color: ${isDark ? 'rgba(235, 235, 245, 0.6)' : 'rgba(60, 60, 67, 0.6)'};`,
    `  --si-slider-track-bg: ${isDark ? 'rgba(120, 120, 128, 0.36)' : 'rgba(120, 120, 128, 0.2)'};`,
    `  --si-slider-track-fill: ${accentHex};`,
    `  --si-slider-tick-color: ${isDark ? 'rgba(235, 235, 245, 0.18)' : 'rgba(60, 60, 67, 0.18)'};`,
    `  --si-slider-knob-bg: #FFFFFF;`,
    `  --si-slider-knob-shadow: 0 6px 13px rgba(0, 0, 0, 0.12), 0 0.5px 4px rgba(0, 0, 0, 0.12);`,
    `}`,
  ].join('\n');
}
