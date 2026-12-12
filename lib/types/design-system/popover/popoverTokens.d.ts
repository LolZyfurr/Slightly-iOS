import type { SlightlySurfaceMode } from '../shared/glassTokens';
export type PopoverMode = SlightlySurfaceMode;
export type PopoverEdge = 'leading' | 'trailing' | 'top' | 'bottom';
export type PopoverArrowPosition = 'start' | 'center' | 'end';
export interface PopoverConfig {
    title: string;
    subtitle: string;
    edge: PopoverEdge;
    arrowPosition: PopoverArrowPosition;
    showArrow: boolean;
    mode: PopoverMode;
    width: number;
    height: number;
    cornerRadius: number;
}
export declare const FIGMA_POPOVER_DIMENSIONS: Readonly<{
    defaultWidth: 200;
    defaultHeight: 200;
    minSize: 150;
    maxWidth: 360;
    maxHeight: 340;
    cornerRadius: 38;
    arrowDepth: 13;
    arrowSpan: 56;
    blurRadius: 68;
}>;
export declare const FIGMA_POPOVER_COLORS: Readonly<{
    light: Readonly<{
        materialBg: "rgba(255, 255, 255, 0.84)";
        materialBorder: "rgba(0, 0, 0, 0.08)";
        title: "#111318";
        subtitle: "rgba(60, 60, 67, 0.65)";
        divider: "rgba(60, 60, 67, 0.14)";
        shadow: "0 14px 48px rgba(0, 0, 0, 0.24), 0 0 0 0.5px rgba(0, 0, 0, 0.06)";
    }>;
    dark: Readonly<{
        materialBg: "rgba(42, 42, 46, 0.84)";
        materialBorder: "rgba(255, 255, 255, 0.16)";
        title: "#FFFFFF";
        subtitle: "rgba(235, 235, 245, 0.65)";
        divider: "rgba(255, 255, 255, 0.12)";
        shadow: "0 16px 54px rgba(0, 0, 0, 0.52), 0 0 0 0.5px rgba(255, 255, 255, 0.14)";
    }>;
}>;
export declare const FIGMA_POPOVER_DEFAULTS: Readonly<PopoverConfig>;
export declare function clampPopoverDimension(value: number, min: number, max: number): number;
export declare function clampPopoverRadius(radius: number): number;
export declare function generatePopoverJsx(config: PopoverConfig): string;
export declare function generatePopoverCssTokens(config: PopoverConfig): string;
export interface PopoverTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Arrow' | 'Material' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const POPOVER_TOKEN_CATALOG: readonly PopoverTokenSpecItem[];
