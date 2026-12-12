import type { SlightlySurfaceMode } from '../shared/glassTokens';
export type SheetMode = SlightlySurfaceMode;
export type SheetSizePreset = 'compact' | 'ipad';
export interface SheetConfig {
    title: string;
    subtitle: string;
    showSubtitle: boolean;
    showGrabber: boolean;
    showSearch: boolean;
    searchQuery: string;
    sizePreset: SheetSizePreset;
    dockedBottom: boolean;
    mode: SheetMode;
    width: number;
    height: number;
    cornerRadius: number;
}
/**
 * Figma 63:3266 ("Sheet - iPad"):
 * Full Figma spec is 936×852px; compact preset fits Playground stages gracefully at 460×350px.
 */
export declare const FIGMA_SHEET_DIMENSIONS: Readonly<{
    ipadWidth: 936;
    ipadHeight: 852;
    compactWidth: 460;
    compactHeight: 350;
    minWidth: 320;
    maxWidth: 936;
    minHeight: 240;
    maxHeight: 852;
    cornerRadius: 32;
    grabberWidth: 60;
    grabberHeight: 4;
    grabberPaddingTop: 6;
    toolbarHeight: 54;
    toolbarPaddingX: 10;
    toolbarPaddingBottom: 10;
    toolbarButtonSize: 44;
}>;
export declare const FIGMA_SHEET_COLORS: Readonly<{
    light: Readonly<{
        background: "#FFFFFF";
        title: "#1A1A1A";
        subtitle: "#727272";
        grabber: "#CCCCCC";
        toolbarHairline: "rgba(60, 60, 67, 0.14)";
        closeBg: "rgba(247, 247, 247, 0.92)";
        closeBorder: "rgba(0, 0, 0, 0.08)";
        closeIcon: "#1A1A1A";
        accentBg: "#0088FF";
        accentIcon: "#FFFFFF";
        searchBg: "rgba(118, 118, 128, 0.12)";
        shadow: "0 15px 75px rgba(0, 0, 0, 0.18)";
    }>;
    dark: Readonly<{
        background: "#1C1C1E";
        title: "#FFFFFF";
        subtitle: "rgba(235, 235, 245, 0.62)";
        grabber: "rgba(235, 235, 245, 0.32)";
        toolbarHairline: "rgba(255, 255, 255, 0.12)";
        closeBg: "rgba(44, 44, 48, 0.92)";
        closeBorder: "rgba(255, 255, 255, 0.14)";
        closeIcon: "#FFFFFF";
        accentBg: "#0A84FF";
        accentIcon: "#FFFFFF";
        searchBg: "rgba(118, 118, 128, 0.24)";
        shadow: "0 18px 75px rgba(0, 0, 0, 0.52)";
    }>;
}>;
export declare const FIGMA_SHEET_DEFAULTS: Readonly<SheetConfig>;
export declare function clampSheetWidth(width: number): number;
export declare function clampSheetHeight(height: number): number;
export declare function clampSheetRadius(radius: number): number;
export declare function generateSheetJsx(config: SheetConfig): string;
export declare function generateSheetCssTokens(config: SheetConfig): string;
export interface SheetTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Grabber & Toolbar' | 'Typography' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const SHEET_TOKEN_CATALOG: readonly SheetTokenSpecItem[];
