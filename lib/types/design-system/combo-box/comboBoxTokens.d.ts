import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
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
export declare const FIGMA_COMBO_BOX_DIMENSIONS: ComboBoxDimensions;
export declare const FIGMA_COMBO_BOX_COLORS: Readonly<{
    light: Readonly<{
        fill: "#FFFFFF";
        borderShadow: "0 0 0 1px rgba(0, 0, 0, 0.08)";
        focusShadow: "0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.28)";
        textPrimary: "rgba(0, 0, 0, 0.85)";
        placeholder: "rgba(0, 0, 0, 0.36)";
        buttonBg: "rgba(0, 0, 0, 0.08)";
        buttonBgHover: "rgba(0, 0, 0, 0.13)";
        buttonBgActive: "rgba(0, 0, 0, 0.18)";
        chevron: "rgba(0, 0, 0, 0.85)";
        menuSolidBg: "#FFFFFF";
        menuSolidBorder: "rgba(0, 0, 0, 0.1)";
        optionHoverBg: "rgba(0, 136, 255, 0.12)";
        optionActiveBg: "#0088FF";
        optionActiveText: "#FFFFFF";
        accent: "#0088FF";
    }>;
    dark: Readonly<{
        fill: "#23252C";
        borderShadow: "0 0 0 1px rgba(255, 255, 255, 0.14)";
        focusShadow: "0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.34)";
        textPrimary: "rgba(255, 255, 255, 0.88)";
        placeholder: "rgba(255, 255, 255, 0.38)";
        buttonBg: "rgba(255, 255, 255, 0.12)";
        buttonBgHover: "rgba(255, 255, 255, 0.18)";
        buttonBgActive: "rgba(255, 255, 255, 0.24)";
        chevron: "rgba(255, 255, 255, 0.88)";
        menuSolidBg: "#1F2127";
        menuSolidBorder: "rgba(255, 255, 255, 0.14)";
        optionHoverBg: "rgba(10, 132, 255, 0.2)";
        optionActiveBg: "#0A84FF";
        optionActiveText: "#FFFFFF";
        accent: "#0A84FF";
    }>;
}>;
export declare const FIGMA_COMBO_BOX_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
export declare const DEFAULT_COMBO_BOX_OPTIONS: readonly ComboBoxOption[];
export declare const FIGMA_COMBO_BOX_DEFAULTS: Readonly<ComboBoxConfig>;
export declare function clampComboBoxWidth(width: number): number;
export declare function filterComboBoxOptions(options: readonly ComboBoxOption[], query: string, filterable: boolean): ComboBoxOption[];
export declare function resolveNextHighlightIndex(currentIndex: number, direction: 'next' | 'prev', options: readonly ComboBoxOption[]): number;
export declare function addComboBoxOption(options: readonly ComboBoxOption[]): ComboBoxOption[];
export declare function updateComboBoxOption(options: readonly ComboBoxOption[], id: string, patch: Partial<Omit<ComboBoxOption, 'id'>>): ComboBoxOption[];
export declare function removeComboBoxOption(options: readonly ComboBoxOption[], id: string): ComboBoxOption[];
export declare function moveComboBoxOption(options: readonly ComboBoxOption[], id: string, direction: 'up' | 'down'): ComboBoxOption[];
export declare function generateComboBoxJsx(config: ComboBoxConfig): string;
export declare function generateComboBoxCssTokens(config: ComboBoxConfig): string;
export interface ComboBoxTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Button' | 'Typography' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const COMBO_BOX_TOKEN_CATALOG: readonly ComboBoxTokenSpecItem[];
