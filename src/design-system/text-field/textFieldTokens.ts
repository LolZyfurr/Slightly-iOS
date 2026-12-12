import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type TextFieldMode = SlightlySurfaceMode;
export type TextFieldVariant = 'grouped' | 'list-row' | 'compact';

export interface TextFieldRowSpec {
  id: string;
  value: string;
  placeholder: string;
  secure?: boolean;
  disabled?: boolean;
}

export interface TextFieldConfig {
  variant: TextFieldVariant;
  mode: TextFieldMode;
  width: number;
  value: string;
  placeholder: string;
  secondField: boolean;
  secondaryValue: string;
  secondaryPlaceholder: string;
  showText: boolean;
  showTopSeparator: boolean;
  showClearButton: boolean;
  secure: boolean;
  disabled: boolean;
}

export interface TextFieldVariantMetrics {
  readonly id: TextFieldVariant;
  readonly figmaNodeId: string;
  readonly label: string;
  readonly subtitle: string;
  readonly defaultWidth: number;
  readonly minWidth: number;
  readonly maxWidth: number;
  readonly rowHeight: number;
  readonly cornerRadius: number;
  readonly paddingLeft: number;
  readonly paddingRight: number;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly letterSpacing: number;
  readonly fontWeight: number;
  readonly supportsSecondField: boolean;
  readonly supportsTopSeparator: boolean;
  readonly supportsShowText: boolean;
}

export interface TextFieldArchetypePreset {
  readonly id: TextFieldVariant;
  readonly figmaNodeId: string;
  readonly label: string;
  readonly summary: string;
  readonly patch: Pick<
    TextFieldConfig,
    'variant' | 'width' | 'secondField' | 'showTopSeparator' | 'showText'
  >;
}

/**
 * Exact dimensions & Figma variables extracted from Slightly iOS nodes:
 * - 63:3997: "Text Field" Grouped Stack (272×104px, r:26px, Fills/Secondary, 2×52px rows)
 * - 63:4009: "Text Field" List-Row (402×52px, top 1px Separators/Vibrant, 16px L/R inset)
 * - 63:4014: "Text Field" Compact Desktop (120×24px, r:6px Global/Radius, 8px Fields/Inset)
 */
export const TEXT_FIELD_VARIANT_METRICS: Readonly<
  Record<TextFieldVariant, TextFieldVariantMetrics>
> = Object.freeze({
  grouped: Object.freeze({
    id: 'grouped',
    figmaNodeId: '63:3997',
    label: 'Grouped Stack',
    subtitle: '52px rows in r:26px Fills/Secondary capsule',
    defaultWidth: 272,
    minWidth: 180,
    maxWidth: 480,
    rowHeight: 52,
    cornerRadius: 26,
    paddingLeft: 16,
    paddingRight: 16,
    fontSize: 17,
    lineHeight: 20,
    letterSpacing: -0.43,
    fontWeight: 510,
    supportsSecondField: true,
    supportsTopSeparator: false,
    supportsShowText: false,
  }),
  'list-row': Object.freeze({
    id: 'list-row',
    figmaNodeId: '63:4009',
    label: 'List Row',
    subtitle: '402×52px full-width field with top separator',
    defaultWidth: 402,
    minWidth: 200,
    maxWidth: 540,
    rowHeight: 52,
    cornerRadius: 0,
    paddingLeft: 16,
    paddingRight: 16,
    fontSize: 17,
    lineHeight: 20,
    letterSpacing: -0.43,
    fontWeight: 510,
    supportsSecondField: false,
    supportsTopSeparator: true,
    supportsShowText: false,
  }),
  compact: Object.freeze({
    id: 'compact',
    figmaNodeId: '63:4014',
    label: 'Compact Field',
    subtitle: '120×24px desktop bezel · r:6px · 8px inset',
    defaultWidth: 120,
    minWidth: 84,
    maxWidth: 320,
    rowHeight: 24,
    cornerRadius: 6,
    paddingLeft: 8,
    paddingRight: 8,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: -0.08,
    fontWeight: 400,
    supportsSecondField: false,
    supportsTopSeparator: false,
    supportsShowText: true,
  }),
});

export const FIGMA_TEXT_FIELD_ARCHETYPES: Readonly<
  Record<TextFieldVariant, TextFieldArchetypePreset>
> = Object.freeze({
  grouped: {
    id: 'grouped',
    figmaNodeId: '63:3997',
    label: 'Grouped Stack',
    summary: '272×104px · r:26px · Dual 52px rows',
    patch: {
      variant: 'grouped',
      width: 272,
      secondField: true,
      showTopSeparator: false,
      showText: true,
    },
  },
  'list-row': {
    id: 'list-row',
    figmaNodeId: '63:4009',
    label: 'List Row',
    summary: '402×52px · 1px Separators/Vibrant',
    patch: {
      variant: 'list-row',
      width: 402,
      secondField: false,
      showTopSeparator: true,
      showText: true,
    },
  },
  compact: {
    id: 'compact',
    figmaNodeId: '63:4014',
    label: 'Compact Field',
    summary: '120×24px · r:6px · Desktop inset',
    patch: {
      variant: 'compact',
      width: 120,
      secondField: false,
      showTopSeparator: false,
      showText: true,
    },
  },
});

export const FIGMA_TEXT_FIELD_COLORS = Object.freeze({
  light: Object.freeze({
    groupedFill: 'rgba(120, 120, 128, 0.16)', // Fills/Secondary
    compactFill: '#FFFFFF',
    compactShadow: '0 0 0 1px rgba(0, 0, 0, 0.08)',
    compactFocusShadow: '0 0 0 1px rgba(0, 136, 255, 0.85), 0 0 0 3.5px rgba(0, 136, 255, 0.22)',
    groupedFocusRing: 'rgba(0, 136, 255, 0.22)',
    listFocusBg: 'rgba(0, 136, 255, 0.04)',
    separator: '#E6E6E6', // Separators/Vibrant
    text: '#000000', // Labels/Primary
    placeholder: 'rgba(60, 60, 67, 0.30)', // Labels/Tertiary
    accent: '#0088FF', // Accents/Blue
    clearBg: 'rgba(120, 120, 128, 0.24)',
    clearIcon: '#FFFFFF',
  }),
  dark: Object.freeze({
    groupedFill: 'rgba(120, 120, 128, 0.32)', // Fills/Secondary (Dark)
    compactFill: 'rgba(255, 255, 255, 0.08)',
    compactShadow: '0 0 0 1px rgba(255, 255, 255, 0.14)',
    compactFocusShadow: '0 0 0 1px rgba(10, 132, 255, 0.90), 0 0 0 3.5px rgba(10, 132, 255, 0.28)',
    groupedFocusRing: 'rgba(10, 132, 255, 0.32)',
    listFocusBg: 'rgba(10, 132, 255, 0.08)',
    separator: 'rgba(255, 255, 255, 0.14)', // Separators/Vibrant (Dark)
    text: '#FFFFFF', // Labels/Primary (Dark)
    placeholder: 'rgba(235, 235, 245, 0.30)', // Labels/Tertiary (Dark)
    accent: '#0A84FF', // Accents/Blue (Dark)
    clearBg: 'rgba(235, 235, 245, 0.26)',
    clearIcon: '#1C1C1E',
  }),
});

export const FIGMA_TEXT_FIELD_DEFAULTS: Readonly<TextFieldConfig> =
  Object.freeze<TextFieldConfig>({
    variant: 'grouped',
    mode: 'light',
    width: 272,
    value: 'Value',
    placeholder: 'Email or username',
    secondField: true,
    secondaryValue: '',
    secondaryPlaceholder: 'Password or note',
    showText: true,
    showTopSeparator: true,
    showClearButton: true,
    secure: false,
    disabled: false,
  });

export function clampTextFieldWidth(
  width: number,
  variant: TextFieldVariant = 'grouped'
): number {
  const metrics = TEXT_FIELD_VARIANT_METRICS[variant];
  if (!Number.isFinite(width)) return metrics.defaultWidth;
  return Math.round(Math.min(metrics.maxWidth, Math.max(metrics.minWidth, width)));
}

export function resolveTextFieldContainerHeight(
  variant: TextFieldVariant,
  rowCount = 1
): number {
  const metrics = TEXT_FIELD_VARIANT_METRICS[variant];
  if (variant !== 'grouped') return metrics.rowHeight;
  const clampedRows = Math.max(1, Math.min(4, Math.round(rowCount)));
  return clampedRows * metrics.rowHeight;
}

export function resolveTextFieldVisualState(
  value: string,
  focused: boolean,
  disabled: boolean,
  showText = true
): 'disabled' | 'focused' | 'value-entered' | 'placeholder' | 'idle' {
  if (disabled) return 'disabled';
  if (focused) return 'focused';
  if (!showText) return 'idle';
  return value.length > 0 ? 'value-entered' : 'placeholder';
}

export function generateTextFieldJsx(config: TextFieldConfig): string {
  const metrics = TEXT_FIELD_VARIANT_METRICS[config.variant];
  const width = clampTextFieldWidth(config.width, config.variant);
  const props: string[] = [];

  if (config.variant !== FIGMA_TEXT_FIELD_DEFAULTS.variant) {
    props.push(`variant="${config.variant}"`);
  }
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (width !== metrics.defaultWidth) props.push(`width={${width}}`);

  props.push(`value={value}`);
  props.push(`onChange={setValue}`);

  if (config.placeholder !== FIGMA_TEXT_FIELD_DEFAULTS.placeholder) {
    props.push(`placeholder=${JSON.stringify(config.placeholder)}`);
  }

  if (config.variant === 'grouped') {
    if (!config.secondField) {
      props.push(`secondField={false}`);
    } else {
      props.push(`secondField`);
      props.push(`secondaryValue={secondaryValue}`);
      props.push(`onSecondaryChange={setSecondaryValue}`);
      if (config.secondaryPlaceholder !== FIGMA_TEXT_FIELD_DEFAULTS.secondaryPlaceholder) {
        props.push(`secondaryPlaceholder=${JSON.stringify(config.secondaryPlaceholder)}`);
      }
    }
  }

  if (config.variant === 'list-row' && !config.showTopSeparator) {
    props.push(`showTopSeparator={false}`);
  }
  if (config.variant === 'compact' && !config.showText) {
    props.push(`showText={false}`);
  }
  if (!config.showClearButton) props.push(`showClearButton={false}`);
  if (config.secure) props.push(`secure`);
  if (config.disabled) props.push(`disabled`);

  const hasSecond = config.variant === 'grouped' && config.secondField;

  return `import { useState } from 'react';
import { TextField } from 'slightly-ios';

export function TextFieldExample() {
  const [value, setValue] = useState(${JSON.stringify(config.value)});${
    hasSecond
      ? `\n  const [secondaryValue, setSecondaryValue] = useState(${JSON.stringify(
          config.secondaryValue
        )});`
      : ''
  }

  return (
    <TextField
      ${props.join('\n      ')}
    />
  );
}`;
}

export function generateTextFieldCssTokens(config: TextFieldConfig): string {
  const metrics = TEXT_FIELD_VARIANT_METRICS[config.variant];
  const palette = FIGMA_TEXT_FIELD_COLORS[config.mode];
  const width = clampTextFieldWidth(config.width, config.variant);
  const height =
    config.variant === 'grouped'
      ? resolveTextFieldContainerHeight('grouped', config.secondField ? 2 : 1)
      : metrics.rowHeight;

  return `/* Slightly iOS Text Field (${metrics.label}) — Figma ${metrics.figmaNodeId} (${config.mode}) */
:root {
  --si-text-field-width: ${width}px;
  --si-text-field-height: ${height}px;
  --si-text-field-row-height: ${metrics.rowHeight}px;
  --si-text-field-radius: ${metrics.cornerRadius}px;
  --si-text-field-inset-left: ${metrics.paddingLeft}px;
  --si-text-field-inset-right: ${metrics.paddingRight}px;
  --si-text-field-font-size: ${metrics.fontSize}px;
  --si-text-field-line-height: ${metrics.lineHeight}px;
  --si-text-field-font-weight: ${metrics.fontWeight};
  --si-text-field-letter-spacing: ${metrics.letterSpacing}px;
  --si-text-field-fill: ${
    config.variant === 'grouped'
      ? palette.groupedFill
      : config.variant === 'compact'
        ? palette.compactFill
        : 'transparent'
  };
  --si-text-field-separator: ${palette.separator};
  --si-text-field-text: ${palette.text};
  --si-text-field-placeholder: ${palette.placeholder};
}`;
}

export interface TextFieldTokenSpecItem {
  readonly category: 'Geometry' | 'Colors' | 'Typography' | 'Insets & Variants';
  readonly figmaVariable: string;
  readonly figmaNodeId: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const TEXT_FIELD_TOKEN_CATALOG: readonly TextFieldTokenSpecItem[] = Object.freeze([
  {
    category: 'Geometry',
    figmaVariable: 'Grouped Fields Container',
    figmaNodeId: '63:3997',
    lightValue: '272×104px · r:26px (smoothing 0.6)',
    darkValue: '272×104px · r:26px (smoothing 0.6)',
    note: 'Dual 52px stacked rows with overflow clip and 19px bottom spacing',
  },
  {
    category: 'Geometry',
    figmaVariable: 'List-Row Field Dimensions',
    figmaNodeId: '63:4009',
    lightValue: '402×52px · r:0px',
    darkValue: '402×52px · r:0px',
    note: 'Full-width borderless row field for sheets and grouped forms',
  },
  {
    category: 'Insets & Variants',
    figmaVariable: 'Global/Height & Global/Radius',
    figmaNodeId: '63:4014',
    lightValue: '120×24px · r:6px',
    darkValue: '120×24px · r:6px',
    note: 'Compact desktop bezel bound to Global/Height (24) & Global/Radius (6)',
  },
  {
    category: 'Insets & Variants',
    figmaVariable: 'Fields/Inset - Left & Right',
    figmaNodeId: '63:4014',
    lightValue: '8px L / 8px R (16px on 52px rows)',
    darkValue: '8px L / 8px R (16px on 52px rows)',
    note: 'Horizontal content inset for compact (8px) and iOS rows (16px)',
  },
  {
    category: 'Colors',
    figmaVariable: 'Fills/Secondary',
    figmaNodeId: '13276:77',
    lightValue: 'rgba(120, 120, 128, 0.16)',
    darkValue: 'rgba(120, 120, 128, 0.32)',
    note: 'Grouped Text Field capsule background fill',
  },
  {
    category: 'Colors',
    figmaVariable: 'Separators/Vibrant',
    figmaNodeId: '13276:99',
    lightValue: '#E6E6E6',
    darkValue: 'rgba(255, 255, 255, 0.14)',
    note: '1px top hairline divider inside grouped and list-row fields',
  },
  {
    category: 'Colors',
    figmaVariable: 'Labels/Primary',
    figmaNodeId: '13276:46',
    lightValue: '#000000',
    darkValue: '#FFFFFF',
    note: 'Entered value ink color (State: Value Entered)',
  },
  {
    category: 'Colors',
    figmaVariable: 'Labels/Tertiary',
    figmaNodeId: '13279:5',
    lightValue: 'rgba(60, 60, 67, 0.30)',
    darkValue: 'rgba(235, 235, 245, 0.30)',
    note: 'Placeholder text ink color (State: Placeholder)',
  },
  {
    category: 'Colors',
    figmaVariable: 'Compact Border Shadow & Fill',
    figmaNodeId: '63:4014',
    lightValue: '#FFFFFF + 0 0 0 1px rgba(0,0,0,0.08)',
    darkValue: 'rgba(255,255,255,0.08) + 0 0 0 1px rgba(255,255,255,0.14)',
    note: 'Crisp desktop 1px spread drop shadow border + white fill',
  },
  {
    category: 'Typography',
    figmaVariable: 'Value Text Style (52px Rows)',
    figmaNodeId: '63:3997',
    lightValue: 'SF Pro 17/20px · w510 · -0.43px',
    darkValue: 'SF Pro 17/20px · w510 · -0.43px',
    note: 'Medium 510 weight matching iOS Alert & Grouped Text Field input rows',
  },
  {
    category: 'Typography',
    figmaVariable: 'Value Text Style (Compact)',
    figmaNodeId: '63:4014',
    lightValue: 'SF Pro 13/16px · w400 · -0.08px',
    darkValue: 'SF Pro 13/16px · w400 · -0.08px',
    note: 'Desktop compact input scale matching 24px control height',
  },
]);
