import { type FigmaGlassTokens } from '../shared/glassTokens';
export type WindowMode = 'light' | 'dark';
export type WindowType = 'default-title' | 'sidebar' | 'toolbar' | 'frameless';
export type WindowSurface = 'solid' | 'glass';
export type WindowSymbolName = 'folder' | 'document' | 'terminal' | 'layers' | 'sparkles';
export interface WindowSizeBounds {
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
}
export interface WindowDimensionRange {
    min?: number;
    max?: number;
}
export interface WindowConfig {
    title: string;
    subtitle: string;
    showSubtitle: boolean;
    edited: boolean;
    showSymbol: boolean;
    symbol: WindowSymbolName;
    mode: WindowMode;
    active: boolean;
    windowType: WindowType;
    surface: WindowSurface;
    width: number;
    height: number;
    clampEnabled?: boolean;
    sizeBounds?: WindowSizeBounds;
    cornerRadius: number;
    showScrollbar: boolean;
    electronDragRegion: boolean;
    glass: FigmaGlassTokens;
}
/**
 * Exact geometry and color variables extracted from Slightly iOS Figma node 56:5129
 * ("Windows - Composed").
 */
export declare const FIGMA_WINDOW_DIMENSIONS: Readonly<{
    width: 840;
    height: 400;
    cornerRadius: 16;
    titleBarHeight: 32;
    titleBarPadding: 8;
    titleBarGap: 16;
    trafficLightSize: 14;
    trafficLightGap: 9;
    contentPadding: 20;
    scrollbarTrackWidth: 12;
    scrollbarThumbWidth: 6;
    scrollEdgeBlurPx: 6;
}>;
export declare const FIGMA_WINDOW_COLORS: Readonly<{
    light: {
        windowBackground: string;
        titleBarFill: string;
        titleBarBorder: string;
        sidebarFill: string;
        labelPrimary: string;
        labelInactive: string;
        subtitle: string;
        scrollbarThumb: string;
        shadowActive: string;
        shadowInactive: string;
        inactiveControlFill: string;
        inactiveControlBorder: string;
    };
    dark: {
        windowBackground: string;
        titleBarFill: string;
        titleBarBorder: string;
        sidebarFill: string;
        labelPrimary: string;
        labelInactive: string;
        subtitle: string;
        scrollbarThumb: string;
        shadowActive: string;
        shadowInactive: string;
        inactiveControlFill: string;
        inactiveControlBorder: string;
    };
}>;
export declare const DEFAULT_CUSTOM_WINDOW_BOUNDS: Readonly<WindowSizeBounds>;
export declare const FIGMA_WINDOW_DEFAULTS: Readonly<WindowConfig>;
/**
 * Resolves window width cleanly. By default there are no fixed min/max size bounds;
 * pass `bounds` to clamp to custom min/max constraints.
 */
export declare function clampWindowWidth(width: number, bounds?: WindowDimensionRange): number;
/**
 * Resolves window height cleanly. By default there are no fixed min/max size bounds;
 * pass `bounds` to clamp to custom min/max constraints.
 */
export declare function clampWindowHeight(height: number, bounds?: WindowDimensionRange): number;
export declare function resolveWindowSize(width: number, height: number, sizeBounds?: WindowSizeBounds): {
    width: number;
    height: number;
};
export declare function clampWindowRadius(radius: number): number;
export declare function computeScrollbarThumbMetrics(scrollTop: number, scrollHeight: number, clientHeight: number, trackHeight: number): {
    visible: boolean;
    thumbHeight: number;
    thumbTop: number;
};
export declare function generateWindowJsx(config: WindowConfig): string;
export declare function generateWindowCssTokens(config: WindowConfig): string;
export interface WindowTokenSpecItem {
    readonly id: string;
    readonly category: 'Shell' | 'Title Bar' | 'Traffic Lights' | 'Scrollbar';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const WINDOW_TOKEN_CATALOG: readonly WindowTokenSpecItem[];
