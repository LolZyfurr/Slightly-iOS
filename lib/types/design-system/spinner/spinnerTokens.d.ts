import type { SlightlySurfaceMode } from '../shared/glassTokens';
export type SpinnerMode = SlightlySurfaceMode;
export type SpinnerSize = 'small' | 'medium' | 'large';
export interface SpinnerConfig {
    size: SpinnerSize;
    showLabel: boolean;
    label: string;
    mode: SpinnerMode;
    paused: boolean;
    customColor: string;
    useCustomColor: boolean;
}
export interface SpinnerSizeMetrics {
    readonly id: SpinnerSize;
    readonly label: string;
    readonly boxSize: number;
    readonly bladeWidth: number;
    readonly bladeLength: number;
    readonly bladeRadius: number;
    readonly gap: number;
    readonly labelFontSize: number;
    readonly labelLineHeight: number;
}
/**
 * Figma 63:3583 ("Progress Bar - Indeterminate Circular ('Spinner')")
 * Large default: 35×35px with 8 radial capsule blades (5×13px, r:4px)
 * stepping across opacity [1.0, 0.87, 0.75, 0.63, 0.51, 0.39, 0.27, 0.15].
 */
export declare const SPINNER_SIZE_METRICS: Readonly<Record<SpinnerSize, SpinnerSizeMetrics>>;
export declare const SPINNER_BLADE_OPACITIES: readonly number[];
export declare const FIGMA_SPINNER_COLORS: Readonly<{
    light: Readonly<{
        blade: "rgba(60, 60, 67, 0.60)";
        label: "rgba(60, 60, 67, 0.60)";
    }>;
    dark: Readonly<{
        blade: "rgba(235, 235, 245, 0.65)";
        label: "rgba(235, 235, 245, 0.65)";
    }>;
}>;
export declare const FIGMA_SPINNER_DEFAULTS: Readonly<SpinnerConfig>;
export declare function getSpinnerBladeGeometries(size: SpinnerSize): {
    angle: number;
    opacity: number;
    x: number;
    y: number;
    width: number;
    height: number;
    rx: number;
    cx: number;
    cy: number;
}[];
export declare function generateSpinnerJsx(config: SpinnerConfig): string;
export declare function generateSpinnerCssTokens(config: SpinnerConfig): string;
export interface SpinnerTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Animation' | 'Typography' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const SPINNER_TOKEN_CATALOG: readonly SpinnerTokenSpecItem[];
