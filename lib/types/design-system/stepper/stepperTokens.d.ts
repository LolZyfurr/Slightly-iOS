import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type StepperMode = SlightlySurfaceMode;
export type StepperVariant = 'pill' | 'inside-field' | 'outside-field' | 'no-field';
export interface StepperConfig {
    variant: StepperVariant;
    value: number;
    min: number;
    max: number;
    step: number;
    wraps: boolean;
    editable: boolean;
    showExternalValue: boolean;
    mode: StepperMode;
    width: number;
    surface: 'standard' | 'glass';
    disabled: boolean;
    glass: FigmaGlassTokens;
}
export interface StepperVariantMetrics {
    readonly id: StepperVariant;
    readonly figmaNodeId: string;
    readonly label: string;
    readonly subtitle: string;
    readonly defaultWidth: number;
    readonly minWidth: number;
    readonly maxWidth: number;
    readonly height: number;
    readonly cornerRadius: number;
    readonly stepperWidth: number;
    readonly separatorSize: string;
    readonly fontSize: number;
    readonly lineHeight: number;
    readonly fontWeight: number;
    readonly hasField: boolean;
}
/**
 * Exact dimensions & Figma variables extracted from Slightly iOS Stepper nodes:
 * - 63:2365: "Stepper" (92×32px horizontal pill, r:100, 1×24px separator, 17/22px SF Pro 590)
 * - 63:2374: "Stepper/Inside Field" (62×24px field, r:6, 8px/28px inset, nested 20×24px chevrons)
 * - 63:2486: "Stepper/Outside Field" (42×24px field + 4px gap + 20×24px stepper = 66×24px)
 * - 63:2431: "Stepper/No Field" (20×24px standalone vertical chevron stepper)
 */
export declare const STEPPER_VARIANT_METRICS: Readonly<Record<StepperVariant, StepperVariantMetrics>>;
export declare const FIGMA_STEPPER_COLORS: Readonly<{
    light: Readonly<{
        pillFill: "rgba(118, 118, 128, 0.12)";
        pillFillHover: "rgba(118, 118, 128, 0.18)";
        pillFillActive: "rgba(118, 118, 128, 0.25)";
        pillSeparator: "rgba(60, 60, 67, 0.30)";
        pillGlyph: "#000000";
        fieldFill: "#FFFFFF";
        fieldBorderShadow: "0 0 0 1px rgba(0, 0, 0, 0.08)";
        fieldFocusShadow: "0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.26)";
        chevronBg: "rgba(0, 0, 0, 0.08)";
        chevronBgHover: "rgba(0, 0, 0, 0.13)";
        chevronBgActive: "rgba(0, 0, 0, 0.19)";
        chevronSeparator: "rgba(0, 0, 0, 0.12)";
        labelPrimary: "rgba(0, 0, 0, 0.85)";
        labelSecondary: "rgba(0, 0, 0, 0.45)";
        accent: "#0088FF";
    }>;
    dark: Readonly<{
        pillFill: "rgba(120, 120, 128, 0.24)";
        pillFillHover: "rgba(120, 120, 128, 0.32)";
        pillFillActive: "rgba(120, 120, 128, 0.42)";
        pillSeparator: "rgba(235, 235, 245, 0.30)";
        pillGlyph: "#FFFFFF";
        fieldFill: "#23252C";
        fieldBorderShadow: "0 0 0 1px rgba(255, 255, 255, 0.14)";
        fieldFocusShadow: "0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.32)";
        chevronBg: "rgba(255, 255, 255, 0.12)";
        chevronBgHover: "rgba(255, 255, 255, 0.18)";
        chevronBgActive: "rgba(255, 255, 255, 0.24)";
        chevronSeparator: "rgba(255, 255, 255, 0.14)";
        labelPrimary: "rgba(255, 255, 255, 0.88)";
        labelSecondary: "rgba(255, 255, 255, 0.48)";
        accent: "#0A84FF";
    }>;
}>;
export declare const FIGMA_STEPPER_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
export declare const FIGMA_STEPPER_DEFAULTS: Readonly<StepperConfig>;
export type StepperArchetypePresetId = StepperVariant;
export interface StepperArchetypePreset {
    readonly id: StepperArchetypePresetId;
    readonly figmaNodeId: string;
    readonly label: string;
    readonly description: string;
    readonly patch: Pick<StepperConfig, 'variant' | 'width'>;
}
export declare const FIGMA_STEPPER_ARCHETYPES: Readonly<Record<StepperArchetypePresetId, StepperArchetypePreset>>;
export declare function getStepPrecision(step: number): number;
export declare function roundToStepPrecision(value: number, step: number): number;
export declare function clampStepperValue(value: number, min: number, max: number): number;
export declare function stepStepperValue(current: number, direction: 1 | -1, options: {
    min: number;
    max: number;
    step: number;
    wraps?: boolean;
}): number;
export declare function clampStepperWidth(width: number, variant: StepperVariant): number;
export declare function generateStepperJsx(config: StepperConfig): string;
export declare function generateStepperCssTokens(config: StepperConfig): string;
export interface StepperTokenSpecItem {
    readonly id: string;
    readonly category: 'Pill' | 'Inside Field' | 'Outside Field' | 'No Field' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const STEPPER_TOKEN_CATALOG: readonly StepperTokenSpecItem[];
