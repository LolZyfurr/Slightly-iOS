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
export declare const SELECTION_ACCENT_COLORS: Readonly<Record<SelectionControlAccent, {
    readonly label: string;
    readonly light: string;
    readonly dark: string;
}>>;
/**
 * Exact dimensions & Figma variables extracted from Slightly iOS nodes:
 * - 63:2207: "Toggles - Checkboxes" (16×16px, r:5.5, 9.31×8.93px checkmark, 3px spacing, 13/16px SF Pro 510)
 * - 63:2217: "Toggles - Radio Buttons" (16×16px circle, 4.8×4.8px white dot, 3px spacing, 13/16px SF Pro 510)
 */
export declare const FIGMA_SELECTION_CONTROLS_DIMENSIONS: Readonly<{
    controlSize: 16;
    checkboxRadius: 5.5;
    checkmarkWidth: 9.31;
    checkmarkHeight: 8.93;
    radioRadius: 100;
    radioDotSize: 4.8;
    defaultSpacing: 3;
    minSpacing: 3;
    maxSpacing: 12;
    fontSize: 13;
    lineHeight: 16;
    fontWeight: 510;
}>;
export declare const FIGMA_SELECTION_CONTROLS_COLORS: Readonly<{
    light: Readonly<{
        labelPrimary: "rgba(0, 0, 0, 0.85)";
        uncheckedBg: "#FFFFFF";
        uncheckedBorder: "0 0 0 1px rgba(0, 0, 0, 0.16), 0 1px 1px rgba(0, 0, 0, 0.04)";
        inactiveFill: "rgba(120, 120, 128, 0.36)";
        glyphColor: "#FFFFFF";
    }>;
    dark: Readonly<{
        labelPrimary: "rgba(255, 255, 255, 0.88)";
        uncheckedBg: "rgba(255, 255, 255, 0.08)";
        uncheckedBorder: "0 0 0 1px rgba(255, 255, 255, 0.24)";
        inactiveFill: "rgba(142, 142, 147, 0.42)";
        glyphColor: "#FFFFFF";
    }>;
}>;
export declare const DEFAULT_CHECKBOX_ITEMS: readonly SelectionOption[];
export declare const DEFAULT_RADIO_OPTIONS: readonly SelectionOption[];
export declare const FIGMA_SELECTION_CONTROLS_DEFAULTS: Readonly<SelectionControlsConfig>;
export declare function resolveCheckboxNextState(currentChecked: boolean, indeterminate?: boolean, disabled?: boolean): {
    checked: boolean;
    indeterminate: boolean;
};
export declare function resolveNextRadioOptionId(options: readonly SelectionOption[], currentId: string, direction: 'next' | 'prev'): string;
export declare function clampSelectionSpacing(spacing: number): number;
export declare function toggleCheckboxItem(items: readonly SelectionOption[], id: string): SelectionOption[];
export declare function addCheckboxItem(items: readonly SelectionOption[]): SelectionOption[];
export declare function removeCheckboxItem(items: readonly SelectionOption[], id: string): SelectionOption[];
export declare function addRadioOption(options: readonly SelectionOption[]): SelectionOption[];
export declare function removeRadioOption(options: readonly SelectionOption[], id: string, activeValue: string): {
    options: SelectionOption[];
    radioValue: string;
};
export declare function generateSelectionControlsJsx(config: SelectionControlsConfig): string;
export declare function generateSelectionControlsCssTokens(config: SelectionControlsConfig): string;
export interface SelectionControlsTokenSpecItem {
    readonly id: string;
    readonly category: 'Checkbox' | 'Radio Button' | 'Typography' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const SELECTION_CONTROLS_TOKEN_CATALOG: readonly SelectionControlsTokenSpecItem[];
