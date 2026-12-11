import { type FigmaGlassTokens } from '../shared/glassTokens';
export type SegmentedControlSize = 'large' | 'medium' | 'small';
export type SegmentedControlMode = 'light' | 'dark';
export type SegmentedControlSurface = 'standard' | 'glass';
export interface SegmentedControlOption {
    id: string;
    label: string;
    disabled?: boolean;
}
export interface SegmentedControlConfig {
    options: SegmentedControlOption[];
    value: string;
    size: SegmentedControlSize;
    mode: SegmentedControlMode;
    surface: SegmentedControlSurface;
    width: number;
    enabled: boolean;
    fullWidth: boolean;
    glass: FigmaGlassTokens;
}
export interface SegmentedControlSizeMetrics {
    readonly height: number;
    readonly padding: number;
    readonly gap: number;
    readonly pillHeight: number;
    readonly fontSize: number;
    readonly lineHeight: number;
    readonly letterSpacing: number;
}
/**
 * Exact dimensions from Slightly iOS Figma node 56:2483 ("Segmented Control", Size: Large)
 * plus harmonized Medium & Small iOS tiers.
 */
export declare const SEGMENTED_CONTROL_SIZE_METRICS: Readonly<Record<SegmentedControlSize, SegmentedControlSizeMetrics>>;
export declare const FIGMA_SEGMENTED_CONTROL_COLORS: Readonly<{
    light: {
        trackFill: string;
        selectedFill: string;
        selectedShadow: string;
        labelPrimary: string;
        labelHover: string;
    };
    dark: {
        trackFill: string;
        selectedFill: string;
        selectedShadow: string;
        labelPrimary: string;
        labelHover: string;
    };
}>;
export declare const FIGMA_SEGMENTED_CONTROL_DEFAULTS: Readonly<SegmentedControlConfig>;
export declare function clampSegmentWidth(width: number): number;
export declare function setSegmentCount(options: SegmentedControlOption[], count: number, activeValue: string): {
    options: SegmentedControlOption[];
    value: string;
};
export declare function addSegmentOption(options: SegmentedControlOption[]): SegmentedControlOption[];
export declare function updateSegmentOption(options: SegmentedControlOption[], id: string, patch: Partial<Omit<SegmentedControlOption, 'id'>>): SegmentedControlOption[];
export declare function removeSegmentOption(options: SegmentedControlOption[], id: string, activeValue: string): {
    options: SegmentedControlOption[];
    value: string;
};
export declare function moveSegmentOption(options: SegmentedControlOption[], id: string, direction: 'up' | 'down'): SegmentedControlOption[];
export declare function resolveSegmentIndexFromRatio(ratio: number, count: number): number;
export declare function generateSegmentedControlJsx(config: SegmentedControlConfig): string;
export declare function generateSegmentedControlCssTokens(config: SegmentedControlConfig): string;
export interface SegmentedControlTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Colors' | 'Typography' | 'Elevation';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const SEGMENTED_CONTROL_TOKEN_CATALOG: readonly SegmentedControlTokenSpecItem[];
