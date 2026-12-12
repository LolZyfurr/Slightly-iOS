import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type ButtonMode = SlightlySurfaceMode;
export type ButtonSize = 'large' | 'medium' | 'small';
export type ButtonIconSource = 'preset' | 'custom';
export type ButtonStyle = 'glass-prominent' | 'glass' | 'bordered-prominent' | 'bordered' | 'plain';
export type ButtonLabelStyle = 'title-only' | 'icon-only' | 'title-and-icon';
export type ButtonAccentPreset = 'blue' | 'green' | 'indigo' | 'orange' | 'pink';
export type ButtonSymbolName = 'check' | 'play' | 'plus' | 'sparkles' | 'share' | 'heart' | 'download' | 'trash' | 'arrow-right';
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
export declare const BUTTON_ACCENT_COLORS: Record<ButtonAccentPreset, {
    label: string;
    light: string;
    dark: string;
    tintedBgLight: string;
    tintedBgDark: string;
}>;
export declare const BUTTON_DESTRUCTIVE_COLOR: Readonly<{
    light: "rgb(255, 56, 60)";
    dark: "rgb(255, 69, 58)";
    tintedBgLight: "rgba(255, 56, 60, 0.14)";
    tintedBgDark: "rgba(255, 69, 58, 0.24)";
}>;
/**
 * Exact Liquid Glass - Regular optical preset used in Figma nodes 61:964 & 61:955
 * (Frost - Regular: 6px, Depth - Regular: 30px, Splay - Regular: 0.2).
 */
export declare const FIGMA_BUTTON_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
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
export declare const BUTTON_SIZE_METRICS: Readonly<Record<ButtonSize, ButtonSizeMetrics>>;
export declare const FIGMA_BUTTON_DEFAULTS: Readonly<ButtonConfig>;
export type ButtonArchetypePresetId = 'glass-text' | 'glass-symbol' | 'content-area' | 'glass-secondary';
export declare const FIGMA_BUTTON_ARCHETYPES: Readonly<Record<ButtonArchetypePresetId, {
    name: string;
    figmaNode: string;
    patch: Partial<ButtonConfig>;
}>>;
export declare function isGlassButtonStyle(style: ButtonStyle): boolean;
export declare function resolveButtonAccentColors(accent: ButtonAccentPreset, destructive: boolean, mode: ButtonMode): {
    primary: string;
    tintedBg: string;
};
export declare function clampButtonLabel(label: string): string;
export declare function hasCustomButtonGlass(glass: FigmaGlassTokens): boolean;
export declare function generateButtonJsx(config: ButtonConfig): string;
export declare function generateButtonCssTokens(config: ButtonConfig): string;
export interface ButtonTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Colors' | 'Typography' | 'Glass & Elevation';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const BUTTON_TOKEN_CATALOG: readonly ButtonTokenSpecItem[];
