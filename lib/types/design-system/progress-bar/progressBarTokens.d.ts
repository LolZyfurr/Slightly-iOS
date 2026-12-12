import type { SlightlySurfaceMode } from '../shared/glassTokens';
export type ProgressBarMode = SlightlySurfaceMode;
export type ProgressBarAccent = 'blue' | 'green' | 'indigo' | 'orange' | 'pink';
export interface ProgressBarConfig {
    value: number;
    max: number;
    indeterminate: boolean;
    showLabel: boolean;
    label: string;
    showPercent: boolean;
    accent: ProgressBarAccent;
    mode: ProgressBarMode;
    width: number;
}
export declare const PROGRESS_BAR_ACCENTS: Readonly<Record<ProgressBarAccent, {
    light: string;
    dark: string;
    label: string;
}>>;
export declare const FIGMA_PROGRESS_BAR_DIMENSIONS: Readonly<{
    defaultWidth: 402;
    minWidth: 160;
    maxWidth: 520;
    paddingVertical: 20;
    paddingHorizontal: 16;
    itemSpacing: 3;
    trackHeight: 4;
    cornerRadius: 100;
    minVisibleFillWidth: 6;
}>;
export declare const FIGMA_PROGRESS_BAR_COLORS: Readonly<{
    light: Readonly<{
        label: "#000000";
        secondary: "rgba(60, 60, 67, 0.60)";
        track: "rgba(120, 120, 128, 0.20)";
    }>;
    dark: Readonly<{
        label: "#FFFFFF";
        secondary: "rgba(235, 235, 245, 0.65)";
        track: "rgba(120, 120, 128, 0.34)";
    }>;
}>;
export declare const FIGMA_PROGRESS_BAR_DEFAULTS: Readonly<ProgressBarConfig>;
export declare function clampProgressWidth(width: number): number;
export declare function clampProgressValue(value: number, max?: number): number;
export declare function progressToPercent(value: number, max?: number): number;
export declare function generateProgressBarJsx(config: ProgressBarConfig): string;
export declare function generateProgressBarCssTokens(config: ProgressBarConfig): string;
export interface ProgressBarTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Typography' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const PROGRESS_BAR_TOKEN_CATALOG: readonly ProgressBarTokenSpecItem[];
