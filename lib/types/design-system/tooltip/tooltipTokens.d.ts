import type { SlightlySurfaceMode } from '../shared/glassTokens';
export type TooltipMode = SlightlySurfaceMode;
export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export interface TooltipConfig {
    label: string;
    shortcut: string;
    showShortcut: boolean;
    placement: TooltipPlacement;
    mode: TooltipMode;
    delayMs: number;
    alwaysVisiblePreview: boolean;
}
export declare const FIGMA_TOOLTIP_DIMENSIONS: Readonly<{
    minWidth: 49;
    minHeight: 18;
    paddingTop: 3;
    paddingRight: 6;
    paddingBottom: 2;
    paddingLeft: 6;
    cornerRadius: 6;
    strokeWeight: 0.6;
    fontSize: 11;
    lineHeight: 13;
    fontWeight: 510;
    blurRadius: 20;
}>;
export declare const FIGMA_TOOLTIP_COLORS: Readonly<{
    light: Readonly<{
        background: "rgba(236, 236, 236, 0.88)";
        border: "rgba(255, 255, 255, 0.55)";
        label: "#1A1A1A";
        shortcut: "rgba(26, 26, 26, 0.58)";
        shadow: "0 2px 8px rgba(0, 0, 0, 0.20), 0 0 2px rgba(0, 0, 0, 0.40)";
    }>;
    dark: Readonly<{
        background: "rgba(44, 44, 48, 0.88)";
        border: "rgba(255, 255, 255, 0.16)";
        label: "rgba(255, 255, 255, 0.92)";
        shortcut: "rgba(235, 235, 245, 0.62)";
        shadow: "0 3px 10px rgba(0, 0, 0, 0.45), 0 0 2px rgba(0, 0, 0, 0.65)";
    }>;
}>;
export declare const FIGMA_TOOLTIP_DEFAULTS: Readonly<TooltipConfig>;
export declare function clampTooltipDelay(delayMs: number): number;
export declare function generateTooltipJsx(config: TooltipConfig): string;
export declare function generateTooltipCssTokens(config: TooltipConfig): string;
export interface TooltipTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Material' | 'Typography' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const TOOLTIP_TOKEN_CATALOG: readonly TooltipTokenSpecItem[];
