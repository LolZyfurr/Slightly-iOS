import { formatCustomIconJsxPropValue } from '../shared/customIconSpec';
import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type ButtonMode = SlightlySurfaceMode;
export type ButtonSize = 'large' | 'medium' | 'small';
export type ButtonIconSource = 'preset' | 'custom';
export type ButtonStyle =
  | 'glass-prominent'
  | 'glass'
  | 'bordered-prominent'
  | 'bordered'
  | 'plain';
export type ButtonLabelStyle = 'title-only' | 'icon-only' | 'title-and-icon';
export type ButtonAccentPreset = 'blue' | 'green' | 'indigo' | 'orange' | 'pink';
export type ButtonSymbolName =
  | 'check'
  | 'play'
  | 'plus'
  | 'sparkles'
  | 'share'
  | 'heart'
  | 'download'
  | 'trash'
  | 'arrow-right';

export interface ButtonConfig {
  label: string;
  symbol: ButtonSymbolName;
  iconSource?: ButtonIconSource;
  customIcon?: string;
  buttonStyle: ButtonStyle;
  size: ButtonSize;
  labelStyle: ButtonLabelStyle;
  mode: ButtonMode;
  accent: ButtonAccentPreset;
  enabled: boolean;
  destructive: boolean;
  fullWidth: boolean;
  glass: FigmaGlassTokens;
}

export const BUTTON_ACCENT_COLORS: Record<
  ButtonAccentPreset,
  {
    label: string;
    light: string;
    dark: string;
    tintedBgLight: string;
    tintedBgDark: string;
  }
> = {
  blue: {
    label: 'Accents/Blue',
    light: '#0088FF',
    dark: '#0A84FF',
    tintedBgLight: 'rgba(0, 136, 255, 0.14)',
    tintedBgDark: 'rgba(10, 132, 255, 0.24)',
  },
  green: {
    label: 'Accents/Green',
    light: '#34C759',
    dark: '#30D158',
    tintedBgLight: 'rgba(52, 199, 89, 0.14)',
    tintedBgDark: 'rgba(48, 209, 88, 0.24)',
  },
  indigo: {
    label: 'Accents/Indigo',
    light: '#5856D6',
    dark: '#5E5CE6',
    tintedBgLight: 'rgba(88, 86, 214, 0.14)',
    tintedBgDark: 'rgba(94, 92, 230, 0.24)',
  },
  orange: {
    label: 'Accents/Orange',
    light: '#FF9500',
    dark: '#FF9F0A',
    tintedBgLight: 'rgba(255, 149, 0, 0.15)',
    tintedBgDark: 'rgba(255, 159, 10, 0.24)',
  },
  pink: {
    label: 'Accents/Pink',
    light: '#FF2D55',
    dark: '#FF375F',
    tintedBgLight: 'rgba(255, 45, 85, 0.14)',
    tintedBgDark: 'rgba(255, 55, 95, 0.24)',
  },
};

export const BUTTON_DESTRUCTIVE_COLOR = Object.freeze({
  light: 'rgb(255, 56, 60)',
  dark: 'rgb(255, 69, 58)',
  tintedBgLight: 'rgba(255, 56, 60, 0.14)',
  tintedBgDark: 'rgba(255, 69, 58, 0.24)',
});

/**
 * Exact Liquid Glass - Regular optical preset used in Figma nodes 61:964 & 61:955
 * (Frost - Regular: 6px, Depth - Regular: 30px, Splay - Regular: 0.2).
 */
export const FIGMA_BUTTON_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.94,
});

export interface ButtonSizeMetrics {
  readonly height: number;
  readonly paddingX: number;
  readonly paddingY: number;
  readonly gap: number;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly fontWeight: number;
  readonly letterSpacing: number;
  readonly symbolSize: number;
  readonly iconOnlyFontSize: number;
  readonly borderRadius: number;
}

/**
 * Size metrics extracted from Figma nodes:
 * - Large: 61:964 ("Button - Liquid Glass - Text") & 61:955 ("Button - Liquid Glass - Symbol")
 * - Small: 61:951 ("Button - Content Area", Subheadline/Regular)
 * - Medium: Harmonized intermediate iOS control tier
 */
export const BUTTON_SIZE_METRICS: Readonly<Record<ButtonSize, ButtonSizeMetrics>> = Object.freeze({
  large: Object.freeze({
    height: 50,
    paddingX: 20,
    paddingY: 16,
    gap: 4,
    fontSize: 17,
    lineHeight: 18,
    fontWeight: 510,
    letterSpacing: 0,
    symbolSize: 17,
    iconOnlyFontSize: 19,
    borderRadius: 1000,
  }),
  medium: Object.freeze({
    height: 36,
    paddingX: 14,
    paddingY: 8,
    gap: 4,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: 510,
    letterSpacing: -0.23,
    symbolSize: 15,
    iconOnlyFontSize: 16,
    borderRadius: 1000,
  }),
  small: Object.freeze({
    height: 28,
    paddingX: 10,
    paddingY: 4,
    gap: 3,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: 400,
    letterSpacing: -0.23,
    symbolSize: 13,
    iconOnlyFontSize: 14,
    borderRadius: 1000,
  }),
});

export const FIGMA_BUTTON_DEFAULTS: Readonly<ButtonConfig> = Object.freeze<ButtonConfig>({
  label: 'Label',
  symbol: 'check',
  iconSource: 'preset',
  customIcon: '',
  buttonStyle: 'glass-prominent',
  size: 'large',
  labelStyle: 'title-only',
  mode: 'light',
  accent: 'blue',
  enabled: true,
  destructive: false,
  fullWidth: false,
  glass: { ...FIGMA_BUTTON_GLASS_DEFAULTS },
});

export type ButtonArchetypePresetId = 'glass-text' | 'glass-symbol' | 'content-area' | 'glass-secondary';

export const FIGMA_BUTTON_ARCHETYPES: Readonly<
  Record<
    ButtonArchetypePresetId,
    {
      name: string;
      figmaNode: string;
      patch: Partial<ButtonConfig>;
    }
  >
> = Object.freeze({
  'glass-text': {
    name: 'Liquid Glass Text',
    figmaNode: '61:964',
    patch: {
      label: 'Label',
      symbol: 'check',
      buttonStyle: 'glass-prominent',
      size: 'large',
      labelStyle: 'title-only',
      destructive: false,
      enabled: true,
    },
  },
  'glass-symbol': {
    name: 'Liquid Glass Symbol',
    figmaNode: '61:955',
    patch: {
      label: 'Confirm',
      symbol: 'check',
      buttonStyle: 'glass-prominent',
      size: 'large',
      labelStyle: 'icon-only',
      destructive: false,
      enabled: true,
    },
  },
  'content-area': {
    name: 'Content Area Pill',
    figmaNode: '61:951',
    patch: {
      label: 'Play',
      symbol: 'play',
      buttonStyle: 'bordered-prominent',
      size: 'small',
      labelStyle: 'title-and-icon',
      destructive: false,
      enabled: true,
    },
  },
  'glass-secondary': {
    name: 'Glass Regular',
    figmaNode: '61:964 (Glass)',
    patch: {
      label: 'Cancel',
      symbol: 'sparkles',
      buttonStyle: 'glass',
      size: 'large',
      labelStyle: 'title-only',
      destructive: false,
      enabled: true,
    },
  },
});

export function isGlassButtonStyle(style: ButtonStyle): boolean {
  return style === 'glass-prominent' || style === 'glass';
}

export function resolveButtonAccentColors(
  accent: ButtonAccentPreset,
  destructive: boolean,
  mode: ButtonMode
): { primary: string; tintedBg: string } {
  if (destructive) {
    return {
      primary: BUTTON_DESTRUCTIVE_COLOR[mode],
      tintedBg: mode === 'dark' ? BUTTON_DESTRUCTIVE_COLOR.tintedBgDark : BUTTON_DESTRUCTIVE_COLOR.tintedBgLight,
    };
  }
  const token = BUTTON_ACCENT_COLORS[accent] ?? BUTTON_ACCENT_COLORS.blue;
  return {
    primary: token[mode],
    tintedBg: mode === 'dark' ? token.tintedBgDark : token.tintedBgLight,
  };
}

export function clampButtonLabel(label: string): string {
  const trimmed = label.trim();
  return trimmed.length > 0 ? label : 'Label';
}

export function hasCustomButtonGlass(glass: FigmaGlassTokens): boolean {
  return (
    glass.frost !== FIGMA_BUTTON_GLASS_DEFAULTS.frost ||
    glass.refraction !== FIGMA_BUTTON_GLASS_DEFAULTS.refraction ||
    glass.depth !== FIGMA_BUTTON_GLASS_DEFAULTS.depth ||
    glass.dispersion !== FIGMA_BUTTON_GLASS_DEFAULTS.dispersion ||
    glass.splay !== FIGMA_BUTTON_GLASS_DEFAULTS.splay ||
    glass.surfaceOpacity !== FIGMA_BUTTON_GLASS_DEFAULTS.surfaceOpacity
  );
}

export function generateButtonJsx(config: ButtonConfig): string {
  const props: string[] = [];
  if (config.labelStyle !== 'icon-only') {
    props.push(`label=${JSON.stringify(config.label)}`);
  } else {
    props.push(`ariaLabel=${JSON.stringify(config.label)}`);
  }
  if (config.labelStyle !== 'title-only') {
    const customIcon = config.customIcon?.trim();
    if (config.iconSource === 'custom' && customIcon) {
      props.push(`customIcon=${formatCustomIconJsxPropValue(customIcon)}`);
    } else {
      props.push(`symbol="${config.symbol}"`);
    }
  }
  if (config.buttonStyle !== 'glass-prominent') {
    props.push(`buttonStyle="${config.buttonStyle}"`);
  }
  if (config.size !== 'large') props.push(`size="${config.size}"`);
  if (config.labelStyle !== 'title-only') props.push(`labelStyle="${config.labelStyle}"`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (config.accent !== 'blue') props.push(`accent="${config.accent}"`);
  if (config.destructive) props.push(`destructive`);
  if (!config.enabled) props.push(`disabled`);
  if (config.fullWidth && config.labelStyle !== 'icon-only') props.push(`fullWidth`);

  return `import { Button } from 'slightly-ios';

export function ActionButton() {
  return (
    <Button
      ${props.join('\n      ')}
      onClick={() => console.log('Button pressed')}
    />
  );
}`;
}

export function generateButtonCssTokens(config: ButtonConfig): string {
  const metrics = BUTTON_SIZE_METRICS[config.size];
  const { primary, tintedBg } = resolveButtonAccentColors(
    config.accent,
    config.destructive,
    config.mode
  );
  const labelColor =
    config.buttonStyle === 'glass-prominent' || config.buttonStyle === 'bordered-prominent'
      ? '#FFFFFF'
      : config.buttonStyle === 'glass'
        ? config.destructive
          ? primary
          : config.mode === 'dark'
            ? '#FFFFFF'
            : '#000000'
        : primary;

  return `/* Slightly iOS Button — Figma Nodes 61:964, 61:955 & 61:951 (${config.size} · ${config.buttonStyle} · ${config.mode}) */
:root {
  --si-button-height: ${metrics.height}px;
  --si-button-px: ${config.labelStyle === 'icon-only' ? 0 : metrics.paddingX}px;
  --si-button-py: ${config.labelStyle === 'icon-only' ? 0 : metrics.paddingY}px;
  --si-button-gap: ${metrics.gap}px;
  --si-button-radius: ${metrics.borderRadius}px;
  --si-button-accent: ${primary};
  --si-button-tinted-bg: ${tintedBg};
  --si-button-label-color: ${labelColor};
  --si-button-font-size: ${metrics.fontSize}px;
  --si-button-line-height: ${metrics.lineHeight}px;
  --si-button-font-weight: ${metrics.fontWeight};
  --si-button-letter-spacing: ${metrics.letterSpacing}px;
  --si-button-glass-frost: ${config.glass.frost}px;
  --si-button-glass-depth: ${config.glass.depth}px;
}`;
}

export interface ButtonTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Colors' | 'Typography' | 'Glass & Elevation';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const BUTTON_TOKEN_CATALOG: readonly ButtonTokenSpecItem[] = Object.freeze([
  {
    id: 'btn-large-pill',
    category: 'Geometry',
    figmaProperty: 'Button - Liquid Glass - Text (61:964)',
    cssVar: '--si-button-height / --si-button-px',
    lightValue: 'H:50px · pad:16×20px · r:1000px',
    darkValue: 'H:50px · pad:16×20px · r:1000px',
    note: 'HUG pill capsule with 0.60 corner smoothing and 4px horizontal itemSpacing',
  },
  {
    id: 'btn-symbol-orb',
    category: 'Geometry',
    figmaProperty: 'Button - Liquid Glass - Symbol (61:955)',
    cssVar: '--si-button-height',
    lightValue: '50×50px fixed circle · 19/22px glyph',
    darkValue: '50×50px fixed circle · 19/22px glyph',
    note: 'Circular icon-only Liquid Glass orb using SF Pro 590 (Semibold) 19px symbol',
  },
  {
    id: 'btn-content-area',
    category: 'Geometry',
    figmaProperty: 'Button - Content Area (61:951)',
    cssVar: '--si-button-height / --si-button-gap',
    lightValue: 'H:28px · pad:4×10px · gap:3px',
    darkValue: 'H:28px · pad:4×10px · gap:3px',
    note: 'Small Bordered-Prominent content pill pairing leading symbol and Subheadline label',
  },
  {
    id: 'btn-accent-blue',
    category: 'Colors',
    figmaProperty: 'Accents/Blue · Tint (LINEAR_BURN)',
    cssVar: '--si-button-accent',
    lightValue: '#0088FF (rgb 0, 136, 255)',
    darkValue: '#0A84FF',
    note: 'Prominent tint composites over White Backing (0.94 opacity) in Glass Prominent style',
  },
  {
    id: 'btn-destructive',
    category: 'Colors',
    figmaProperty: 'Destructive: True · Red Accent',
    cssVar: '--si-destructive-red',
    lightValue: 'rgb(255, 56, 60)',
    darkValue: 'rgb(255, 69, 58)',
    note: 'Overrides prominent glass tint, bordered fill, or plain label ink for destructive actions',
  },
  {
    id: 'btn-type-large',
    category: 'Typography',
    figmaProperty: 'Large Button Label (61:964)',
    cssVar: '--si-button-font-size / weight',
    lightValue: 'SF Pro 510 · 17/18px · 0px tracking',
    darkValue: 'SF Pro 510 · 17/18px · 0px tracking',
    note: 'Medium 510 weight with Linear Dodge white fill on prominent Liquid Glass',
  },
  {
    id: 'btn-type-small',
    category: 'Typography',
    figmaProperty: 'Subheadline/Regular (61:951)',
    cssVar: '--si-button-font-size / letter-spacing',
    lightValue: 'SF Pro 400 · 15/20px · -0.23px',
    darkValue: 'SF Pro 400 · 15/20px · -0.23px',
    note: 'Used for Content Area Small buttons with #FFFFFF (Grays/White) symbol & text',
  },
  {
    id: 'btn-glass-regular',
    category: 'Glass & Elevation',
    figmaProperty: 'Liquid Glass/Frost - Regular',
    cssVar: '--si-button-glass-frost / depth',
    lightValue: 'Frost 6px · Depth 30 · Ref 0.7 · Disp 0.2',
    darkValue: 'Frost 6px · Depth 30 · Ref 0.7 · Disp 0.2',
    note: 'Real-time liquidglass.dev refraction paired with 0 8px 15px (0.02) & ±1.25px lateral rim burn',
  },
]);
