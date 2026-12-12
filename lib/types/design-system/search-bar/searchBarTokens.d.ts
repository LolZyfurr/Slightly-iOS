import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type SearchBarMode = SlightlySurfaceMode;
export type SearchBarVariant = 'accessory' | 'sidebar' | 'toolbar-glass' | 'compact';
export interface SearchBarConfig {
    variant: SearchBarVariant;
    value: string;
    placeholder: string;
    mode: SearchBarMode;
    width: number;
    showMic: boolean;
    showDoneButton: boolean;
    disabled: boolean;
    glass: FigmaGlassTokens;
}
export interface SearchBarVariantMetrics {
    readonly id: SearchBarVariant;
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
    readonly letterSpacing: number;
    readonly fontWeight: number;
    readonly iconSize: number;
    readonly usesGlass: boolean;
    readonly supportsMic: boolean;
    readonly supportsDone: boolean;
    readonly doneSize: number;
    readonly doneGap: number;
}
/**
 * Exact dimensions & Figma variables extracted from Slightly iOS nodes:
 * - 63:2162: "Accessory Bar - iPhone/Search" (330x48px Liquid Glass pill + 48x48px Done orb)
 * - 63:2122: "Sidebar Search Field" (200x44px Fills/Secondary capsule, 11px padding)
 * - 63:2184: "Search" Toolbar Glass Pill XL (130x36px Liquid Glass capsule, 13/16 SF Pro 510)
 * - 63:2191: "Search Field" Compact Desktop (120x24px #FFF capsule, 8px L/R inset, 13/15 glyph)
 */
export declare const SEARCH_BAR_VARIANT_METRICS: Readonly<Record<SearchBarVariant, SearchBarVariantMetrics>>;
export declare const FIGMA_SEARCH_BAR_COLORS: Readonly<{
    light: Readonly<{
        sidebarFill: "rgba(120, 120, 128, 0.16)";
        sidebarFillFocus: "rgba(120, 120, 128, 0.22)";
        compactFill: "#FFFFFF";
        compactBorderShadow: "0 0 0 1px rgba(0, 0, 0, 0.08)";
        compactFocusShadow: "0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.26)";
        glassFocusShadow: "0 0 0 1.5px rgba(0, 136, 255, 0.72), 0 0 0 4px rgba(0, 136, 255, 0.18)";
        vibrantPrimary: "#1A1A1A";
        vibrantSecondary: "#727272";
        vibrantTertiary: "#8E8E93";
        labelPrimary: "rgba(0, 0, 0, 0.85)";
        labelSecondary: "rgba(0, 0, 0, 0.5)";
        clearPillBg: "rgba(0, 0, 0, 0.22)";
        clearPillFg: "#FFFFFF";
        accent: "#0088FF";
    }>;
    dark: Readonly<{
        sidebarFill: "rgba(120, 120, 128, 0.3)";
        sidebarFillFocus: "rgba(120, 120, 128, 0.38)";
        compactFill: "#23252C";
        compactBorderShadow: "0 0 0 1px rgba(255, 255, 255, 0.14)";
        compactFocusShadow: "0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.32)";
        glassFocusShadow: "0 0 0 1.5px rgba(10, 132, 255, 0.8), 0 0 0 4px rgba(10, 132, 255, 0.22)";
        vibrantPrimary: "rgba(255, 255, 255, 0.92)";
        vibrantSecondary: "rgba(255, 255, 255, 0.64)";
        vibrantTertiary: "rgba(255, 255, 255, 0.42)";
        labelPrimary: "rgba(255, 255, 255, 0.88)";
        labelSecondary: "rgba(255, 255, 255, 0.52)";
        clearPillBg: "rgba(255, 255, 255, 0.28)";
        clearPillFg: "#16181E";
        accent: "#0A84FF";
    }>;
}>;
/**
 * Exact Figma Liquid Glass - Regular tokens read from nodes 63:2162 & 63:2184:
 * frost: 6, refraction: 0.7, depth: 30, dispersion: 0.2, splay: 0.2, lightIntensity: 0.25.
 */
export declare const FIGMA_SEARCH_BAR_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
export declare const FIGMA_SEARCH_BAR_DEFAULTS: Readonly<SearchBarConfig>;
export type SearchBarArchetypePresetId = SearchBarVariant;
export interface SearchBarArchetypePreset {
    readonly id: SearchBarArchetypePresetId;
    readonly figmaNodeId: string;
    readonly label: string;
    readonly description: string;
    readonly patch: Pick<SearchBarConfig, 'variant' | 'width' | 'showMic' | 'showDoneButton'>;
}
export declare const FIGMA_SEARCH_BAR_ARCHETYPES: Readonly<Record<SearchBarArchetypePresetId, SearchBarArchetypePreset>>;
export declare function clampSearchBarWidth(width: number, variant: SearchBarVariant): number;
export declare function resolveSearchBarTotalWidth(width: number, variant: SearchBarVariant, showDoneButton: boolean): number;
export declare function generateSearchBarJsx(config: SearchBarConfig): string;
export declare function generateSearchBarCssTokens(config: SearchBarConfig): string;
export interface SearchBarTokenSpecItem {
    readonly id: string;
    readonly category: 'Accessory' | 'Sidebar' | 'Toolbar' | 'Compact' | 'Glass';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const SEARCH_BAR_TOKEN_CATALOG: readonly SearchBarTokenSpecItem[];
