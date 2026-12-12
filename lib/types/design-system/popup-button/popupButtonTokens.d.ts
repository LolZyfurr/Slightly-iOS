import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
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
export declare const POPUP_BUTTON_VARIANT_METRICS: Readonly<Record<PopupButtonVariant, PopupButtonVariantMetrics>>;
export declare const FIGMA_POPUP_BUTTON_COLORS: Readonly<{
    light: Readonly<{
        vibrantPrimary: "#1A1A1A";
        labelPrimary: "rgba(0, 0, 0, 0.85)";
        contentBg: "rgba(0, 0, 0, 0.08)";
        contentBgHover: "rgba(0, 0, 0, 0.13)";
        contentBgActive: "rgba(0, 0, 0, 0.18)";
        accent: "#0088FF";
        accentHover: "#0070E0";
        menuSolidBg: "#FFFFFF";
        menuSolidBorder: "rgba(0, 0, 0, 0.1)";
        optionActiveBg: "#0088FF";
        optionActiveText: "#FFFFFF";
        focusShadow: "0 0 0 2px rgba(0, 136, 255, 0.35)";
    }>;
    dark: Readonly<{
        vibrantPrimary: "rgba(255, 255, 255, 0.92)";
        labelPrimary: "rgba(255, 255, 255, 0.88)";
        contentBg: "rgba(255, 255, 255, 0.12)";
        contentBgHover: "rgba(255, 255, 255, 0.18)";
        contentBgActive: "rgba(255, 255, 255, 0.24)";
        accent: "#0A84FF";
        accentHover: "#409CFF";
        menuSolidBg: "#1F2127";
        menuSolidBorder: "rgba(255, 255, 255, 0.14)";
        optionActiveBg: "#0A84FF";
        optionActiveText: "#FFFFFF";
        focusShadow: "0 0 0 2px rgba(10, 132, 255, 0.42)";
    }>;
}>;
export declare const FIGMA_POPUP_BUTTON_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
export declare const DEFAULT_POPUP_BUTTON_OPTIONS: readonly PopupButtonOption[];
export declare const FIGMA_POPUP_BUTTON_DEFAULTS: Readonly<PopupButtonConfig>;
export type PopupButtonArchetypePresetId = PopupButtonVariant;
export interface PopupButtonArchetypePreset {
    readonly id: PopupButtonArchetypePresetId;
    readonly figmaNodeId: string;
    readonly label: string;
    readonly description: string;
    readonly patch: Pick<PopupButtonConfig, 'variant' | 'width' | 'autoWidth'>;
}
export declare const FIGMA_POPUP_BUTTON_ARCHETYPES: Readonly<Record<PopupButtonArchetypePresetId, PopupButtonArchetypePreset>>;
export declare function clampPopupButtonWidth(width: number, variant: PopupButtonVariant): number;
export declare function resolveNextPopupOptionIndex(currentIndex: number, direction: 'next' | 'prev', options: readonly PopupButtonOption[]): number;
export declare function addPopupOption(options: readonly PopupButtonOption[]): PopupButtonOption[];
export declare function updatePopupOption(options: readonly PopupButtonOption[], id: string, patch: Partial<Omit<PopupButtonOption, 'id'>>): PopupButtonOption[];
export declare function removePopupOption(options: readonly PopupButtonOption[], id: string, activeValue: string): {
    options: PopupButtonOption[];
    value: string;
};
export declare function movePopupOption(options: readonly PopupButtonOption[], id: string, direction: 'up' | 'down'): PopupButtonOption[];
export declare function generatePopupButtonJsx(config: PopupButtonConfig): string;
export declare function generatePopupButtonCssTokens(config: PopupButtonConfig): string;
export interface PopupButtonTokenSpecItem {
    readonly id: string;
    readonly category: 'Glass XL' | 'Content Area' | 'Inline' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const POPUP_BUTTON_TOKEN_CATALOG: readonly PopupButtonTokenSpecItem[];
