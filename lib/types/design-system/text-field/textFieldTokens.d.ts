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
    readonly patch: Pick<TextFieldConfig, 'variant' | 'width' | 'secondField' | 'showTopSeparator' | 'showText'>;
}
/**
 * Exact dimensions & Figma variables extracted from Slightly iOS nodes:
 * - 63:3997: "Text Field" Grouped Stack (272×104px, r:26px, Fills/Secondary, 2×52px rows)
 * - 63:4009: "Text Field" List-Row (402×52px, top 1px Separators/Vibrant, 16px L/R inset)
 * - 63:4014: "Text Field" Compact Desktop (120×24px, r:6px Global/Radius, 8px Fields/Inset)
 */
export declare const TEXT_FIELD_VARIANT_METRICS: Readonly<Record<TextFieldVariant, TextFieldVariantMetrics>>;
export declare const FIGMA_TEXT_FIELD_ARCHETYPES: Readonly<Record<TextFieldVariant, TextFieldArchetypePreset>>;
export declare const FIGMA_TEXT_FIELD_COLORS: Readonly<{
    light: Readonly<{
        groupedFill: "rgba(120, 120, 128, 0.16)";
        compactFill: "#FFFFFF";
        compactShadow: "0 0 0 1px rgba(0, 0, 0, 0.08)";
        compactFocusShadow: "0 0 0 1px rgba(0, 136, 255, 0.85), 0 0 0 3.5px rgba(0, 136, 255, 0.22)";
        groupedFocusRing: "rgba(0, 136, 255, 0.22)";
        listFocusBg: "rgba(0, 136, 255, 0.04)";
        separator: "#E6E6E6";
        text: "#000000";
        placeholder: "rgba(60, 60, 67, 0.30)";
        accent: "#0088FF";
        clearBg: "rgba(120, 120, 128, 0.24)";
        clearIcon: "#FFFFFF";
    }>;
    dark: Readonly<{
        groupedFill: "rgba(120, 120, 128, 0.32)";
        compactFill: "rgba(255, 255, 255, 0.08)";
        compactShadow: "0 0 0 1px rgba(255, 255, 255, 0.14)";
        compactFocusShadow: "0 0 0 1px rgba(10, 132, 255, 0.90), 0 0 0 3.5px rgba(10, 132, 255, 0.28)";
        groupedFocusRing: "rgba(10, 132, 255, 0.32)";
        listFocusBg: "rgba(10, 132, 255, 0.08)";
        separator: "rgba(255, 255, 255, 0.14)";
        text: "#FFFFFF";
        placeholder: "rgba(235, 235, 245, 0.30)";
        accent: "#0A84FF";
        clearBg: "rgba(235, 235, 245, 0.26)";
        clearIcon: "#1C1C1E";
    }>;
}>;
export declare const FIGMA_TEXT_FIELD_DEFAULTS: Readonly<TextFieldConfig>;
export declare function clampTextFieldWidth(width: number, variant?: TextFieldVariant): number;
export declare function resolveTextFieldContainerHeight(variant: TextFieldVariant, rowCount?: number): number;
export declare function resolveTextFieldVisualState(value: string, focused: boolean, disabled: boolean, showText?: boolean): 'disabled' | 'focused' | 'value-entered' | 'placeholder' | 'idle';
export declare function generateTextFieldJsx(config: TextFieldConfig): string;
export declare function generateTextFieldCssTokens(config: TextFieldConfig): string;
export interface TextFieldTokenSpecItem {
    readonly category: 'Geometry' | 'Colors' | 'Typography' | 'Insets & Variants';
    readonly figmaVariable: string;
    readonly figmaNodeId: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const TEXT_FIELD_TOKEN_CATALOG: readonly TextFieldTokenSpecItem[];
