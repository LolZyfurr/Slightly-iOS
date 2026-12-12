import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type ComboBoxMode = SlightlySurfaceMode;
export type ComboBoxMenuSurface = 'glass' | 'solid';
export type ComboBoxStatePreview = 'idle' | 'focused' | 'open';

export interface ComboBoxOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface ComboBoxConfig {
  value: string;
  placeholder: string;
  showText: boolean;
  mode: ComboBoxMode;
  width: number;
  menuSurface: ComboBoxMenuSurface;
  filterable: boolean;
  allowCustomValue: boolean;
  disabled: boolean;
  options: ComboBoxOption[];
  glass: FigmaGlassTokens;
}

export interface ComboBoxDimensions {
  readonly defaultWidth: number;
  readonly minWidth: number;
  readonly maxWidth: number;
  readonly height: number;
  readonly borderRadius: number;
  readonly containerInset: number;
  readonly textInsetLeft: number;
  readonly textInsetRight: number;
  readonly buttonWidth: number;
  readonly buttonHeight: number;
  readonly buttonRadius: number;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly fontWeight: number;
  readonly chevronFontSize: number;
}

/**
 * Exact dimensions & Figma variables extracted from Slightly iOS node 63:1669 ("Combo Box"):
 * - Global/Height: 24px, Global/Radius: 6px, Global/Font Size: 13px (SF Pro 510)
 * - Fields/Inset - Left: 8px, Combo Button/Text - Inset - Right: 28px
 * - Combo Button/Inset: 2px, Width - Button: 24px, Radius - Button: 4.5px, Font Size - Chevron: 11px
 */
export const FIGMA_COMBO_BOX_DIMENSIONS: ComboBoxDimensions = Object.freeze({
  defaultWidth: 100,
  minWidth: 88,
  maxWidth: 360,
  height: 24,
  borderRadius: 6,
  containerInset: 2,
  textInsetLeft: 8,
  textInsetRight: 28,
  buttonWidth: 24,
  buttonHeight: 20,
  buttonRadius: 4.5,
  fontSize: 13,
  lineHeight: 16,
  fontWeight: 510,
  chevronFontSize: 11,
});

export const FIGMA_COMBO_BOX_COLORS = Object.freeze({
  light: Object.freeze({
    fill: '#FFFFFF',
    borderShadow: '0 0 0 1px rgba(0, 0, 0, 0.08)',
    focusShadow: '0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.28)',
    textPrimary: 'rgba(0, 0, 0, 0.85)',
    placeholder: 'rgba(0, 0, 0, 0.36)',
    buttonBg: 'rgba(0, 0, 0, 0.08)',
    buttonBgHover: 'rgba(0, 0, 0, 0.13)',
    buttonBgActive: 'rgba(0, 0, 0, 0.18)',
    chevron: 'rgba(0, 0, 0, 0.85)',
    menuSolidBg: '#FFFFFF',
    menuSolidBorder: 'rgba(0, 0, 0, 0.1)',
    optionHoverBg: 'rgba(0, 136, 255, 0.12)',
    optionActiveBg: '#0088FF',
    optionActiveText: '#FFFFFF',
    accent: '#0088FF',
  }),
  dark: Object.freeze({
    fill: '#23252C',
    borderShadow: '0 0 0 1px rgba(255, 255, 255, 0.14)',
    focusShadow: '0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.34)',
    textPrimary: 'rgba(255, 255, 255, 0.88)',
    placeholder: 'rgba(255, 255, 255, 0.38)',
    buttonBg: 'rgba(255, 255, 255, 0.12)',
    buttonBgHover: 'rgba(255, 255, 255, 0.18)',
    buttonBgActive: 'rgba(255, 255, 255, 0.24)',
    chevron: 'rgba(255, 255, 255, 0.88)',
    menuSolidBg: '#1F2127',
    menuSolidBorder: 'rgba(255, 255, 255, 0.14)',
    optionHoverBg: 'rgba(10, 132, 255, 0.2)',
    optionActiveBg: '#0A84FF',
    optionActiveText: '#FFFFFF',
    accent: '#0A84FF',
  }),
});

export const FIGMA_COMBO_BOX_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  depth: 26,
  refraction: 0.7,
  dispersion: 0.25,
  surfaceOpacity: 0.9,
});

export const DEFAULT_COMBO_BOX_OPTIONS: readonly ComboBoxOption[] = Object.freeze([
  { id: 'opt-value', label: 'Value' },
  { id: 'opt-compact', label: 'Compact' },
  { id: 'opt-regular', label: 'Regular' },
  { id: 'opt-expanded', label: 'Expanded' },
  { id: 'opt-custom', label: 'Custom' },
]);

export const FIGMA_COMBO_BOX_DEFAULTS: Readonly<ComboBoxConfig> = Object.freeze<ComboBoxConfig>({
  value: 'Value',
  placeholder: 'Select...',
  showText: true,
  mode: 'light',
  width: 100,
  menuSurface: 'glass',
  filterable: true,
  allowCustomValue: true,
  disabled: false,
  options: DEFAULT_COMBO_BOX_OPTIONS.map((o) => ({ ...o })),
  glass: { ...FIGMA_COMBO_BOX_GLASS_DEFAULTS },
});

export function clampComboBoxWidth(width: number): number {
  if (!Number.isFinite(width)) return FIGMA_COMBO_BOX_DIMENSIONS.defaultWidth;
  return Math.round(
    Math.min(FIGMA_COMBO_BOX_DIMENSIONS.maxWidth, Math.max(FIGMA_COMBO_BOX_DIMENSIONS.minWidth, width))
  );
}

export function filterComboBoxOptions(
  options: readonly ComboBoxOption[],
  query: string,
  filterable: boolean
): ComboBoxOption[] {
  if (!filterable) return options.map((o) => ({ ...o }));
  const normalized = query.trim().toLowerCase();
  if (!normalized) return options.map((o) => ({ ...o }));
  return options.filter((o) => o.label.toLowerCase().includes(normalized));
}

export function resolveNextHighlightIndex(
  currentIndex: number,
  direction: 'next' | 'prev',
  options: readonly ComboBoxOption[]
): number {
  if (options.length === 0) return -1;
  const enabledIndices = options
    .map((opt, idx) => (opt.disabled ? -1 : idx))
    .filter((idx) => idx !== -1);
  if (enabledIndices.length === 0) return -1;

  const pos = enabledIndices.indexOf(currentIndex);
  if (pos === -1) {
    return direction === 'next' ? enabledIndices[0] : enabledIndices[enabledIndices.length - 1];
  }
  const nextPos =
    direction === 'next'
      ? (pos + 1) % enabledIndices.length
      : (pos - 1 + enabledIndices.length) % enabledIndices.length;
  return enabledIndices[nextPos];
}

export function addComboBoxOption(options: readonly ComboBoxOption[]): ComboBoxOption[] {
  if (options.length >= 10) return options.map((o) => ({ ...o }));
  const nextIndex = options.length + 1;
  return [
    ...options.map((o) => ({ ...o })),
    {
      id: `opt-${Date.now().toString(36)}-${nextIndex}`,
      label: `Option ${nextIndex}`,
    },
  ];
}

export function updateComboBoxOption(
  options: readonly ComboBoxOption[],
  id: string,
  patch: Partial<Omit<ComboBoxOption, 'id'>>
): ComboBoxOption[] {
  return options.map((o) => (o.id === id ? { ...o, ...patch } : { ...o }));
}

export function removeComboBoxOption(options: readonly ComboBoxOption[], id: string): ComboBoxOption[] {
  if (options.length <= 2) return options.map((o) => ({ ...o }));
  return options.filter((o) => o.id !== id).map((o) => ({ ...o }));
}

export function moveComboBoxOption(
  options: readonly ComboBoxOption[],
  id: string,
  direction: 'up' | 'down'
): ComboBoxOption[] {
  const index = options.findIndex((o) => o.id === id);
  if (index === -1) return options.map((o) => ({ ...o }));
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= options.length) return options.map((o) => ({ ...o }));
  const next = options.map((o) => ({ ...o }));
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  return next;
}

export function generateComboBoxJsx(config: ComboBoxConfig): string {
  const props: string[] = [
    `value={value}`,
    `onChange={setValue}`,
    `options={${JSON.stringify(config.options.map((o) => ({ id: o.id, label: o.label })))}}`,
  ];

  if (config.placeholder !== 'Select...') {
    props.push(`placeholder=${JSON.stringify(config.placeholder)}`);
  }
  if (!config.showText) props.push(`showText={false}`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (config.width !== 100) props.push(`width={${clampComboBoxWidth(config.width)}}`);
  if (config.menuSurface !== 'glass') props.push(`menuSurface="${config.menuSurface}"`);
  if (!config.filterable) props.push(`filterable={false}`);
  if (!config.allowCustomValue) props.push(`allowCustomValue={false}`);
  if (config.disabled) props.push(`disabled`);

  return `import { useState } from 'react';
import { ComboBox } from 'slightly-ios';

export function PresetPicker() {
  const [value, setValue] = useState(${JSON.stringify(config.value)});

  return (
    <ComboBox
      ${props.join('\n      ')}
    />
  );
}`;
}

export function generateComboBoxCssTokens(config: ComboBoxConfig): string {
  const colors = FIGMA_COMBO_BOX_COLORS[config.mode];
  const width = clampComboBoxWidth(config.width);
  return `/* Slightly iOS Combo Box — Figma Node 63:1669 ("Combo Box", ${config.mode}) */
:root {
  --si-combobox-width: ${width}px;
  --si-combobox-height: ${FIGMA_COMBO_BOX_DIMENSIONS.height}px;
  --si-combobox-radius: ${FIGMA_COMBO_BOX_DIMENSIONS.borderRadius}px;
  --si-combobox-inset: ${FIGMA_COMBO_BOX_DIMENSIONS.containerInset}px;
  --si-combobox-text-inset-left: ${FIGMA_COMBO_BOX_DIMENSIONS.textInsetLeft}px;
  --si-combobox-text-inset-right: ${FIGMA_COMBO_BOX_DIMENSIONS.textInsetRight}px;
  --si-combobox-button-width: ${FIGMA_COMBO_BOX_DIMENSIONS.buttonWidth}px;
  --si-combobox-button-height: ${FIGMA_COMBO_BOX_DIMENSIONS.buttonHeight}px;
  --si-combobox-button-radius: ${FIGMA_COMBO_BOX_DIMENSIONS.buttonRadius}px;
  --si-combobox-font-size: ${FIGMA_COMBO_BOX_DIMENSIONS.fontSize}px;
  --si-combobox-chevron-size: ${FIGMA_COMBO_BOX_DIMENSIONS.chevronFontSize}px;

  /* Mode Colors */
  --si-combobox-bg: ${colors.fill};
  --si-combobox-border-shadow: ${colors.borderShadow};
  --si-combobox-text: ${colors.textPrimary};
  --si-combobox-button-bg: ${colors.buttonBg};
  --si-combobox-chevron: ${colors.chevron};
}`;
}

export interface ComboBoxTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Button' | 'Typography' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const COMBO_BOX_TOKEN_CATALOG: readonly ComboBoxTokenSpecItem[] = Object.freeze([
  {
    id: 'cb-height-radius',
    category: 'Geometry',
    figmaProperty: 'Global/Height · Global/Radius',
    cssVar: '--si-combobox-height / --si-combobox-radius',
    lightValue: '100×24px · r:6px (0.60 smooth)',
    darkValue: '100×24px · r:6px (0.60 smooth)',
    note: 'Fixed 24px field height with scalable width and 2px outer button inset',
  },
  {
    id: 'cb-text-insets',
    category: 'Geometry',
    figmaProperty: 'Fields/Inset - Left · Combo Button/Text - Inset - Right',
    cssVar: '--si-combobox-text-inset-left / right',
    lightValue: 'left: 8px · right: 28px',
    darkValue: 'left: 8px · right: 28px',
    note: '28px trailing inset clears the 24px button + 2px outer and inner margin',
  },
  {
    id: 'cb-button-size',
    category: 'Button',
    figmaProperty: 'Combo Button/Width · Inset · Radius',
    cssVar: '--si-combobox-button-width / radius',
    lightValue: '24×20px · r:4.5px · inset: 2px',
    darkValue: '24×20px · r:4.5px · inset: 2px',
    note: 'Inner action pill nested inside the trailing right edge of the text field',
  },
  {
    id: 'cb-chevron-glyph',
    category: 'Button',
    figmaProperty: 'Combo Button/Font Size - Chevron (􀆈)',
    cssVar: '--si-combobox-chevron-size',
    lightValue: '11px Bold (700) · 16px LH',
    darkValue: '11px Bold (700) · 16px LH',
    note: 'Centered downward chevron glyph with hover and expanded active feedback',
  },
  {
    id: 'cb-typography',
    category: 'Typography',
    figmaProperty: 'Global/Font Size · SF Pro',
    cssVar: '--si-combobox-font-size',
    lightValue: 'SF Pro 510 · 13/16px · rgba(0,0,0,0.85)',
    darkValue: 'SF Pro 510 · 13/16px · rgba(255,255,255,0.88)',
    note: 'Labels/Primary color token bound to editable combo input text',
  },
  {
    id: 'cb-field-surface',
    category: 'Colors',
    figmaProperty: 'BG Border & Fill · Button BG',
    cssVar: '--si-combobox-bg / --si-combobox-button-bg',
    lightValue: '#FFF · 1px 0.08 rim · Btn 0.08',
    darkValue: '#23252C · 1px 0.14 rim · Btn 0.12',
    note: 'Clean 1px spread shadow rim plus Liquid Glass dropdown menu surface',
  },
]);
