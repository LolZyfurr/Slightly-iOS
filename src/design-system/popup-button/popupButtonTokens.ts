import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type PopupButtonMode = SlightlySurfaceMode;
export type PopupButtonVariant = 'glass' | 'content-area' | 'inline';
export type PopupButtonMenuSurface = 'glass' | 'solid';

export interface PopupButtonOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface PopupButtonConfig {
  variant: PopupButtonVariant;
  value: string;
  options: PopupButtonOption[];
  mode: PopupButtonMode;
  width: number;
  autoWidth: boolean;
  menuSurface: PopupButtonMenuSurface;
  disabled: boolean;
  glass: FigmaGlassTokens;
}

export interface PopupButtonVariantMetrics {
  readonly id: PopupButtonVariant;
  readonly figmaNodeId: string;
  readonly label: string;
  readonly subtitle: string;
  readonly defaultWidth: number;
  readonly minWidth: number;
  readonly maxWidth: number;
  readonly height: number;
  readonly cornerRadius: number;
  readonly paddingLeft: number;
  readonly paddingRight: number;
  readonly itemSpacing: number;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly fontWeight: number;
  readonly chevronSize: number;
  readonly usesGlass: boolean;
}

/**
 * Exact dimensions & Figma variables extracted from Slightly iOS Pop-Up Button nodes:
 * - 63:2297: "Pop-Up Button" XL Liquid Glass (63×36px HUG, r:1000, 8px L/R pad, 2px gap, 13/22px SF Pro 510)
 * - 63:2306: "Pop-Up Button" Content Area (100×24px, r:6, 12px left inset, 8px gap, 24×24 chevron slot)
 * - 63:2321: "Popup Button" Inline Tinted (65×44px HUG, 13px V pad, 3px gap, 18/18px SF Pro 590 #0088FF)
 */
export const POPUP_BUTTON_VARIANT_METRICS: Readonly<
  Record<PopupButtonVariant, PopupButtonVariantMetrics>
> = Object.freeze({
  glass: Object.freeze({
    id: 'glass',
    figmaNodeId: '63:2297',
    label: 'Liquid Glass XL',
    subtitle: '36px glass capsule with vibrant chevrons',
    defaultWidth: 84,
    minWidth: 63,
    maxWidth: 320,
    height: 36,
    cornerRadius: 1000,
    paddingLeft: 10,
    paddingRight: 10,
    itemSpacing: 3,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
    chevronSize: 13,
    usesGlass: true,
  }),
  'content-area': Object.freeze({
    id: 'content-area',
    figmaNodeId: '63:2306',
    label: 'Content Area',
    subtitle: '100×24px recessed fill with 24×24 indicator',
    defaultWidth: 100,
    minWidth: 80,
    maxWidth: 320,
    height: 24,
    cornerRadius: 6,
    paddingLeft: 12,
    paddingRight: 0,
    itemSpacing: 8,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: 510,
    chevronSize: 11,
    usesGlass: false,
  }),
  inline: Object.freeze({
    id: 'inline',
    figmaNodeId: '63:2321',
    label: 'Inline Tinted',
    subtitle: '44px touch target · 18px Semibold Accents/Blue',
    defaultWidth: 88,
    minWidth: 65,
    maxWidth: 320,
    height: 44,
    cornerRadius: 10,
    paddingLeft: 4,
    paddingRight: 4,
    itemSpacing: 3,
    fontSize: 18,
    lineHeight: 18,
    fontWeight: 590,
    chevronSize: 15,
    usesGlass: false,
  }),
});

export const FIGMA_POPUP_BUTTON_COLORS = Object.freeze({
  light: Object.freeze({
    vibrantPrimary: '#1A1A1A',
    labelPrimary: 'rgba(0, 0, 0, 0.85)',
    contentBg: 'rgba(0, 0, 0, 0.08)',
    contentBgHover: 'rgba(0, 0, 0, 0.13)',
    contentBgActive: 'rgba(0, 0, 0, 0.18)',
    accent: '#0088FF',
    accentHover: '#0070E0',
    menuSolidBg: '#FFFFFF',
    menuSolidBorder: 'rgba(0, 0, 0, 0.1)',
    optionActiveBg: '#0088FF',
    optionActiveText: '#FFFFFF',
    focusShadow: '0 0 0 2px rgba(0, 136, 255, 0.35)',
  }),
  dark: Object.freeze({
    vibrantPrimary: 'rgba(255, 255, 255, 0.92)',
    labelPrimary: 'rgba(255, 255, 255, 0.88)',
    contentBg: 'rgba(255, 255, 255, 0.12)',
    contentBgHover: 'rgba(255, 255, 255, 0.18)',
    contentBgActive: 'rgba(255, 255, 255, 0.24)',
    accent: '#0A84FF',
    accentHover: '#409CFF',
    menuSolidBg: '#1F2127',
    menuSolidBorder: 'rgba(255, 255, 255, 0.14)',
    optionActiveBg: '#0A84FF',
    optionActiveText: '#FFFFFF',
    focusShadow: '0 0 0 2px rgba(10, 132, 255, 0.42)',
  }),
});

export const FIGMA_POPUP_BUTTON_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.72,
});

export const DEFAULT_POPUP_BUTTON_OPTIONS: readonly PopupButtonOption[] = Object.freeze([
  { id: 'label', label: 'Label' },
  { id: 'auto', label: 'Automatic' },
  { id: 'compact', label: 'Compact' },
  { id: 'expanded', label: 'Expanded' },
]);

export const FIGMA_POPUP_BUTTON_DEFAULTS: Readonly<PopupButtonConfig> =
  Object.freeze<PopupButtonConfig>({
    variant: 'glass',
    value: 'label',
    options: DEFAULT_POPUP_BUTTON_OPTIONS.map((o) => ({ ...o })),
    mode: 'light',
    width: 100,
    autoWidth: true,
    menuSurface: 'glass',
    disabled: false,
    glass: { ...FIGMA_POPUP_BUTTON_GLASS_DEFAULTS },
  });

export type PopupButtonArchetypePresetId = PopupButtonVariant;

export interface PopupButtonArchetypePreset {
  readonly id: PopupButtonArchetypePresetId;
  readonly figmaNodeId: string;
  readonly label: string;
  readonly description: string;
  readonly patch: Pick<PopupButtonConfig, 'variant' | 'width' | 'autoWidth'>;
}

export const FIGMA_POPUP_BUTTON_ARCHETYPES: Readonly<
  Record<PopupButtonArchetypePresetId, PopupButtonArchetypePreset>
> = Object.freeze({
  glass: Object.freeze<PopupButtonArchetypePreset>({
    id: 'glass',
    figmaNodeId: '63:2297',
    label: 'Liquid Glass XL',
    description: '36px XL glass capsule',
    patch: { variant: 'glass', width: 84, autoWidth: true },
  }),
  'content-area': Object.freeze<PopupButtonArchetypePreset>({
    id: 'content-area',
    figmaNodeId: '63:2306',
    label: 'Content Area',
    description: '100×24px recessed selector',
    patch: { variant: 'content-area', width: 100, autoWidth: false },
  }),
  inline: Object.freeze<PopupButtonArchetypePreset>({
    id: 'inline',
    figmaNodeId: '63:2321',
    label: 'Inline Tinted',
    description: '44px Accents/Blue trigger',
    patch: { variant: 'inline', width: 88, autoWidth: true },
  }),
});

export function clampPopupButtonWidth(width: number, variant: PopupButtonVariant): number {
  const metrics = POPUP_BUTTON_VARIANT_METRICS[variant];
  if (!Number.isFinite(width)) return metrics.defaultWidth;
  return Math.round(Math.min(metrics.maxWidth, Math.max(metrics.minWidth, width)));
}

export function resolveNextPopupOptionIndex(
  currentIndex: number,
  direction: 'next' | 'prev',
  options: readonly PopupButtonOption[]
): number {
  if (options.length === 0) return -1;
  const enabled = options
    .map((opt, idx) => (opt.disabled ? -1 : idx))
    .filter((idx) => idx !== -1);
  if (enabled.length === 0) return -1;
  const pos = enabled.indexOf(currentIndex);
  if (pos === -1) {
    return direction === 'next' ? enabled[0] : enabled[enabled.length - 1];
  }
  const nextPos =
    direction === 'next'
      ? (pos + 1) % enabled.length
      : (pos - 1 + enabled.length) % enabled.length;
  return enabled[nextPos];
}

export function addPopupOption(options: readonly PopupButtonOption[]): PopupButtonOption[] {
  if (options.length >= 10) return options.map((o) => ({ ...o }));
  const nextIndex = options.length + 1;
  return [
    ...options.map((o) => ({ ...o })),
    {
      id: `item-${Date.now().toString(36)}-${nextIndex}`,
      label: `Choice ${nextIndex}`,
    },
  ];
}

export function updatePopupOption(
  options: readonly PopupButtonOption[],
  id: string,
  patch: Partial<Omit<PopupButtonOption, 'id'>>
): PopupButtonOption[] {
  return options.map((o) => (o.id === id ? { ...o, ...patch } : { ...o }));
}

export function removePopupOption(
  options: readonly PopupButtonOption[],
  id: string,
  activeValue: string
): { options: PopupButtonOption[]; value: string } {
  if (options.length <= 2) {
    return { options: options.map((o) => ({ ...o })), value: activeValue };
  }
  const nextOptions = options.filter((o) => o.id !== id).map((o) => ({ ...o }));
  const stillExists = nextOptions.some((o) => o.id === activeValue);
  return {
    options: nextOptions,
    value: stillExists ? activeValue : (nextOptions[0]?.id ?? activeValue),
  };
}

export function movePopupOption(
  options: readonly PopupButtonOption[],
  id: string,
  direction: 'up' | 'down'
): PopupButtonOption[] {
  const index = options.findIndex((o) => o.id === id);
  if (index === -1) return options.map((o) => ({ ...o }));
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= options.length) return options.map((o) => ({ ...o }));
  const next = options.map((o) => ({ ...o }));
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  return next;
}

export function generatePopupButtonJsx(config: PopupButtonConfig): string {
  const metrics = POPUP_BUTTON_VARIANT_METRICS[config.variant];
  const props: string[] = [
    `value={value}`,
    `onChange={setValue}`,
    `options={${JSON.stringify(config.options.map((o) => ({ id: o.id, label: o.label })))}}`,
  ];

  if (config.variant !== 'glass') props.push(`variant="${config.variant}"`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (!config.autoWidth) {
    props.push(`width={${clampPopupButtonWidth(config.width, config.variant)}}`);
  } else if (metrics.id === 'content-area') {
    props.push(`width={${clampPopupButtonWidth(config.width, config.variant)}}`);
  }
  if (config.menuSurface !== 'glass') props.push(`menuSurface="${config.menuSurface}"`);
  if (config.disabled) props.push(`disabled`);

  return `import { useState } from 'react';
import { PopupButton } from 'slightly-ios';

export function PopupButtonExample() {
  const [value, setValue] = useState(${JSON.stringify(config.value)});

  return (
    <PopupButton
      ${props.join('\n      ')}
    />
  );
}`;
}

export function generatePopupButtonCssTokens(config: PopupButtonConfig): string {
  const metrics = POPUP_BUTTON_VARIANT_METRICS[config.variant];
  const colors = FIGMA_POPUP_BUTTON_COLORS[config.mode];
  const width = clampPopupButtonWidth(config.width, config.variant);

  return `/* Slightly iOS Pop-Up Button — Figma Node ${metrics.figmaNodeId} ("${metrics.label}", ${config.mode}) */
:root {
  --si-popup-width: ${config.autoWidth ? 'auto' : `${width}px`};
  --si-popup-height: ${metrics.height}px;
  --si-popup-radius: ${metrics.cornerRadius}px;
  --si-popup-pad-left: ${metrics.paddingLeft}px;
  --si-popup-pad-right: ${metrics.paddingRight}px;
  --si-popup-gap: ${metrics.itemSpacing}px;
  --si-popup-font-size: ${metrics.fontSize}px;
  --si-popup-line-height: ${metrics.lineHeight}px;
  --si-popup-font-weight: ${metrics.fontWeight};

  /* Mode Colors */
  --si-popup-vibrant-fg: ${colors.vibrantPrimary};
  --si-popup-label-fg: ${colors.labelPrimary};
  --si-popup-content-bg: ${colors.contentBg};
  --si-popup-accent: ${colors.accent};
}`;
}

export interface PopupButtonTokenSpecItem {
  readonly id: string;
  readonly category: 'Glass XL' | 'Content Area' | 'Inline' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const POPUP_BUTTON_TOKEN_CATALOG: readonly PopupButtonTokenSpecItem[] = Object.freeze([
  {
    id: 'pb-glass-xl',
    category: 'Glass XL',
    figmaProperty: 'Pop-Up Button (63:2297)',
    cssVar: '--si-popup-height / radius',
    lightValue: 'HUG × 36px · r:1000px · 8px pad · 2px gap',
    darkValue: 'HUG × 36px · r:1000px · 8px pad · 2px gap',
    note: 'Liquid Glass Regular (Frost 6px, Depth 30, Ref 0.7) with 13/22px label + 􀆏',
  },
  {
    id: 'pb-content-area',
    category: 'Content Area',
    figmaProperty: 'Pop-Up Button Content Area (63:2306)',
    cssVar: '--si-popup-width / pad-left',
    lightValue: '100×24px · r:6px · L:12px · 24×24 chevron',
    darkValue: '100×24px · r:6px · L:12px · 24×24 chevron',
    note: 'Popup/Inset - Left 12px, 13px SF Pro 510 truncated label, 11px bold chevrons',
  },
  {
    id: 'pb-inline-link',
    category: 'Inline',
    figmaProperty: 'Popup Button Inline (63:2321)',
    cssVar: '--si-popup-height / accent',
    lightValue: 'HUG × 44px · 18/18px SF Pro 590 · #0088FF',
    darkValue: 'HUG × 44px · 18/18px SF Pro 590 · #0A84FF',
    note: '44px touch-target inline selector with 3px gap and Accents/Blue ink',
  },
  {
    id: 'pb-colors',
    category: 'Colors',
    figmaProperty: 'Labels Vibrant · Content Area BG · Accents/Blue',
    cssVar: '--si-popup-content-bg / --si-popup-accent',
    lightValue: 'Vibrant #1A · BG 0.08 · Blue #0088FF',
    darkValue: 'Vibrant 0.92 · BG 0.12 · Blue #0A84FF',
    note: 'Selection popover renders Liquid Glass menu with #0088FF highlighted rows',
  },
]);
