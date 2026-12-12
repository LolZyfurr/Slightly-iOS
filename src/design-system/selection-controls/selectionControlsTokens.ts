import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type SelectionControlMode = SlightlySurfaceMode;
export type SelectionControlAccent = 'blue' | 'green' | 'indigo' | 'orange' | 'pink';

export interface SelectionOption {
  id: string;
  label: string;
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
}

export interface SelectionControlsConfig {
  kind: 'both' | 'checkbox' | 'radio';
  mode: SelectionControlMode;
  accent: SelectionControlAccent;
  active: boolean;
  disabled: boolean;
  spacing: number;
  checkboxItems: SelectionOption[];
  radioValue: string;
  radioOptions: SelectionOption[];
  radioOrientation: 'vertical' | 'horizontal';
}

export const SELECTION_ACCENT_COLORS: Readonly<
  Record<SelectionControlAccent, { readonly label: string; readonly light: string; readonly dark: string }>
> = Object.freeze({
  blue: Object.freeze({ label: 'Accents/Blue', light: '#0088FF', dark: '#0A84FF' }),
  green: Object.freeze({ label: 'Accents/Green', light: '#34C759', dark: '#30D158' }),
  indigo: Object.freeze({ label: 'Accents/Indigo', light: '#5856D6', dark: '#5E5CE6' }),
  orange: Object.freeze({ label: 'Accents/Orange', light: '#FF9500', dark: '#FF9F0A' }),
  pink: Object.freeze({ label: 'Accents/Pink', light: '#FF2D55', dark: '#FF375F' }),
});

/**
 * Exact dimensions & Figma variables extracted from Slightly iOS nodes:
 * - 63:2207: "Toggles - Checkboxes" (16×16px, r:5.5, 9.31×8.93px checkmark, 3px spacing, 13/16px SF Pro 510)
 * - 63:2217: "Toggles - Radio Buttons" (16×16px circle, 4.8×4.8px white dot, 3px spacing, 13/16px SF Pro 510)
 */
export const FIGMA_SELECTION_CONTROLS_DIMENSIONS = Object.freeze({
  controlSize: 16,
  checkboxRadius: 5.5,
  checkmarkWidth: 9.31,
  checkmarkHeight: 8.93,
  radioRadius: 100,
  radioDotSize: 4.8,
  defaultSpacing: 3,
  minSpacing: 3,
  maxSpacing: 12,
  fontSize: 13,
  lineHeight: 16,
  fontWeight: 510,
});

export const FIGMA_SELECTION_CONTROLS_COLORS = Object.freeze({
  light: Object.freeze({
    labelPrimary: 'rgba(0, 0, 0, 0.85)',
    uncheckedBg: '#FFFFFF',
    uncheckedBorder: '0 0 0 1px rgba(0, 0, 0, 0.16), 0 1px 1px rgba(0, 0, 0, 0.04)',
    inactiveFill: 'rgba(120, 120, 128, 0.36)',
    glyphColor: '#FFFFFF',
  }),
  dark: Object.freeze({
    labelPrimary: 'rgba(255, 255, 255, 0.88)',
    uncheckedBg: 'rgba(255, 255, 255, 0.08)',
    uncheckedBorder: '0 0 0 1px rgba(255, 255, 255, 0.24)',
    inactiveFill: 'rgba(142, 142, 147, 0.42)',
    glyphColor: '#FFFFFF',
  }),
});

export const DEFAULT_CHECKBOX_ITEMS: readonly SelectionOption[] = Object.freeze([
  { id: 'cb-glass', label: 'Liquid Glass Effects', checked: true },
  { id: 'cb-haptics', label: 'Tactile Feedback', checked: true },
  { id: 'cb-sync', label: 'Auto-Sync Tokens', checked: false, indeterminate: true },
  { id: 'cb-reduce', label: 'Reduce Motion Override', checked: false },
]);

export const DEFAULT_RADIO_OPTIONS: readonly SelectionOption[] = Object.freeze([
  { id: 'rad-regular', label: 'Regular Glass' },
  { id: 'rad-clear', label: 'Clear Tinted' },
  { id: 'rad-solid', label: 'Opaque Surface' },
]);

export const FIGMA_SELECTION_CONTROLS_DEFAULTS: Readonly<SelectionControlsConfig> =
  Object.freeze<SelectionControlsConfig>({
    kind: 'both',
    mode: 'light',
    accent: 'blue',
    active: true,
    disabled: false,
    spacing: 3,
    checkboxItems: DEFAULT_CHECKBOX_ITEMS.map((o) => ({ ...o })),
    radioValue: 'rad-regular',
    radioOptions: DEFAULT_RADIO_OPTIONS.map((o) => ({ ...o })),
    radioOrientation: 'vertical',
  });

export function resolveCheckboxNextState(
  currentChecked: boolean,
  indeterminate = false,
  disabled = false
): { checked: boolean; indeterminate: boolean } {
  if (disabled) {
    return { checked: currentChecked, indeterminate };
  }
  if (indeterminate) {
    return { checked: true, indeterminate: false };
  }
  return { checked: !currentChecked, indeterminate: false };
}

export function resolveNextRadioOptionId(
  options: readonly SelectionOption[],
  currentId: string,
  direction: 'next' | 'prev'
): string {
  const enabled = options.filter((o) => !o.disabled);
  if (enabled.length === 0) return currentId;
  const idx = enabled.findIndex((o) => o.id === currentId);
  if (idx === -1) {
    return direction === 'next' ? enabled[0].id : enabled[enabled.length - 1].id;
  }
  const nextIdx =
    direction === 'next'
      ? (idx + 1) % enabled.length
      : (idx - 1 + enabled.length) % enabled.length;
  return enabled[nextIdx].id;
}

export function clampSelectionSpacing(spacing: number): number {
  if (!Number.isFinite(spacing)) return FIGMA_SELECTION_CONTROLS_DIMENSIONS.defaultSpacing;
  return Math.round(
    Math.min(
      FIGMA_SELECTION_CONTROLS_DIMENSIONS.maxSpacing,
      Math.max(FIGMA_SELECTION_CONTROLS_DIMENSIONS.minSpacing, spacing)
    )
  );
}

export function toggleCheckboxItem(
  items: readonly SelectionOption[],
  id: string
): SelectionOption[] {
  return items.map((item) => {
    if (item.id !== id || item.disabled) return { ...item };
    const next = resolveCheckboxNextState(Boolean(item.checked), Boolean(item.indeterminate));
    return { ...item, checked: next.checked, indeterminate: next.indeterminate };
  });
}

export function addCheckboxItem(items: readonly SelectionOption[]): SelectionOption[] {
  if (items.length >= 8) return items.map((o) => ({ ...o }));
  const n = items.length + 1;
  return [...items.map((o) => ({ ...o })), { id: `cb-${Date.now().toString(36)}-${n}`, label: `Option ${n}`, checked: false }];
}

export function removeCheckboxItem(items: readonly SelectionOption[], id: string): SelectionOption[] {
  if (items.length <= 1) return items.map((o) => ({ ...o }));
  return items.filter((o) => o.id !== id).map((o) => ({ ...o }));
}

export function addRadioOption(options: readonly SelectionOption[]): SelectionOption[] {
  if (options.length >= 8) return options.map((o) => ({ ...o }));
  const n = options.length + 1;
  return [...options.map((o) => ({ ...o })), { id: `rad-${Date.now().toString(36)}-${n}`, label: `Choice ${n}` }];
}

export function removeRadioOption(
  options: readonly SelectionOption[],
  id: string,
  activeValue: string
): { options: SelectionOption[]; radioValue: string } {
  if (options.length <= 2) {
    return { options: options.map((o) => ({ ...o })), radioValue: activeValue };
  }
  const next = options.filter((o) => o.id !== id).map((o) => ({ ...o }));
  const exists = next.some((o) => o.id === activeValue);
  return { options: next, radioValue: exists ? activeValue : (next[0]?.id ?? activeValue) };
}

export function generateSelectionControlsJsx(config: SelectionControlsConfig): string {
  const modeProp = config.mode !== 'light' ? `\n        mode="${config.mode}"` : '';
  const accentProp = config.accent !== 'blue' ? `\n        accent="${config.accent}"` : '';
  const activeProp = !config.active ? `\n        active={false}` : '';
  const spacingProp =
    clampSelectionSpacing(config.spacing) !== 3
      ? `\n        spacing={${clampSelectionSpacing(config.spacing)}}`
      : '';
  const disabledProp = config.disabled ? `\n        disabled` : '';

  if (config.kind === 'checkbox') {
    const first = config.checkboxItems[0] ?? { label: 'Label', checked: true };
    return `import { useState } from 'react';
import { Checkbox } from 'slightly-ios';

export function CheckboxExample() {
  const [checked, setChecked] = useState(${Boolean(first.checked)});

  return (
    <Checkbox
      label=${JSON.stringify(first.label)}
      checked={checked}
      onChange={setChecked}${modeProp}${accentProp}${activeProp}${spacingProp}${disabledProp}
    />
  );
}`;
  }

  if (config.kind === 'radio') {
    return `import { useState } from 'react';
import { RadioGroup } from 'slightly-ios';

export function RadioExample() {
  const [choice, setChoice] = useState(${JSON.stringify(config.radioValue)});

  return (
    <RadioGroup
      value={choice}
      onChange={setChoice}
      orientation="${config.radioOrientation}"
      options={${JSON.stringify(config.radioOptions.map((o) => ({ id: o.id, label: o.label })))}}
      ${[modeProp, accentProp, activeProp, spacingProp, disabledProp].join('').trimStart()}
    />
  );
}`;
  }

  return `import { useState } from 'react';
import { Checkbox, RadioGroup } from 'slightly-ios';

export function FormSelectionExample() {
  const [enabled, setEnabled] = useState(true);
  const [surface, setSurface] = useState(${JSON.stringify(config.radioValue)});

  return (
    <div className="flex flex-col gap-3">
      <Checkbox
        label=${JSON.stringify(config.checkboxItems[0]?.label ?? 'Label')}
        checked={enabled}
        onChange={setEnabled}${modeProp}${accentProp}${activeProp}${spacingProp}${disabledProp}
      />
      <RadioGroup
        value={surface}
        onChange={setSurface}
        orientation="${config.radioOrientation}"
        options={${JSON.stringify(config.radioOptions.map((o) => ({ id: o.id, label: o.label })))}}
      />
    </div>
  );
}`;
}

export function generateSelectionControlsCssTokens(config: SelectionControlsConfig): string {
  const colors = FIGMA_SELECTION_CONTROLS_COLORS[config.mode];
  const accentHex = SELECTION_ACCENT_COLORS[config.accent][config.mode];
  const spacing = clampSelectionSpacing(config.spacing);

  return `/* Slightly iOS Checkboxes & Radio Buttons — Figma Nodes 63:2207 & 63:2217 (${config.mode}) */
:root {
  --si-selection-size: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.controlSize}px;
  --si-checkbox-radius: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkboxRadius}px;
  --si-checkmark-width: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkmarkWidth}px;
  --si-checkmark-height: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkmarkHeight}px;
  --si-radio-radius: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.radioRadius}px;
  --si-radio-dot-size: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.radioDotSize}px;
  --si-selection-spacing: ${spacing}px;
  --si-selection-font-size: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.fontSize}px;
  --si-selection-line-height: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.lineHeight}px;

  /* Mode Colors */
  --si-selection-accent: ${accentHex};
  --si-selection-label: ${colors.labelPrimary};
  --si-selection-unchecked-bg: ${colors.uncheckedBg};
  --si-selection-unchecked-border: ${colors.uncheckedBorder};
}`;
}

export interface SelectionControlsTokenSpecItem {
  readonly id: string;
  readonly category: 'Checkbox' | 'Radio Button' | 'Typography' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const SELECTION_CONTROLS_TOKEN_CATALOG: readonly SelectionControlsTokenSpecItem[] =
  Object.freeze([
    {
      id: 'sc-checkbox-box',
      category: 'Checkbox',
      figmaProperty: 'Checkboxes/Width · Checkboxes/Radius (63:2207)',
      cssVar: '--si-selection-size / --si-checkbox-radius',
      lightValue: '16×16px · r:5.5px (0.60 smooth)',
      darkValue: '16×16px · r:5.5px (0.60 smooth)',
      note: 'Square rounded control supporting Off, On (checked), and Mixed (indeterminate)',
    },
    {
      id: 'sc-checkmark-glyph',
      category: 'Checkbox',
      figmaProperty: 'Checkboxes/Width & Height - Checkmark',
      cssVar: '--si-checkmark-width / height',
      lightValue: '9.31×8.93px · #FFFFFF',
      darkValue: '9.31×8.93px · #FFFFFF',
      note: 'Crisp centered white checkmark vector inside tinted Accents/Blue background',
    },
    {
      id: 'sc-radio-box',
      category: 'Radio Button',
      figmaProperty: 'Radio Button/Width · Width - Dot (63:2217)',
      cssVar: '--si-radio-radius / --si-radio-dot-size',
      lightValue: '16×16px circle · 4.8×4.8px white dot',
      darkValue: '16×16px circle · 4.8×4.8px white dot',
      note: 'Circular selection button with 4.8px center dot and arrow-key RadioGroup roving',
    },
    {
      id: 'sc-spacing-type',
      category: 'Typography',
      figmaProperty: 'Radio Button/Spacing · Labels/Primary',
      cssVar: '--si-selection-spacing / font-size',
      lightValue: '3px gap · SF Pro 510 · 13/16px',
      darkValue: '3px gap · SF Pro 510 · 13/16px',
      note: 'Compact inline label spacing aligned vertically to the 16px indicator',
    },
    {
      id: 'sc-colors',
      category: 'Colors',
      figmaProperty: 'Accents/Blue · Unchecked Border · Inactive',
      cssVar: '--si-selection-accent / unchecked-bg',
      lightValue: '#0088FF · Unchecked #FFF + 0.16 rim',
      darkValue: '#0A84FF · Unchecked 0.08 + 0.24 rim',
      note: 'Active window blue tint transitions to neutral gray when active={false}',
    },
  ]);
