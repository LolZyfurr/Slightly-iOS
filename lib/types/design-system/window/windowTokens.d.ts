import { type FigmaGlassTokens } from '../shared/glassTokens';
export type WindowMode = 'light' | 'dark';
export type WindowType = 'default-title' | 'sidebar' | 'toolbar' | 'frameless';
export type WindowSurface = 'solid' | 'glass';
export type WindowSymbolName = 'folder' | 'document' | 'terminal' | 'layers' | 'sparkles';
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
export declare const FIGMA_WINDOW_DEFAULTS: Readonly<WindowConfig>;
export declare function clampWindowWidth(width: number): number;
export declare function clampWindowHeight(height: number): number;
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
