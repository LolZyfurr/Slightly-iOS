import type { SlightlySurfaceMode } from '../shared/glassTokens';
export type ToolbarMode = SlightlySurfaceMode;
export type ToolbarElementKind = 'all' | 'button' | 'button-group' | 'pop-up-button' | 'pull-down-button' | 'segmented-control';
export type ToolbarSymbolName = 'command' | 'sparkles' | 'plus' | 'share' | 'sliders' | 'layers' | 'star' | 'search';
export interface ToolbarButtonItem {
    id: string;
    label: string;
    symbol: ToolbarSymbolName;
    disabled?: boolean;
}
export interface ToolbarOption {
    id: string;
    label: string;
    disabled?: boolean;
}
export interface ToolbarsConfig {
    mode: ToolbarMode;
    activeElement: ToolbarElementKind;
    buttonSymbol: ToolbarSymbolName;
    buttonGroupItems: ToolbarButtonItem[];
    popupValue: string;
    popupOptions: ToolbarOption[];
    pullDownSymbol: ToolbarSymbolName;
    pullDownOptions: ToolbarOption[];
    segmentedValue: string;
    segmentedItems: ToolbarButtonItem[];
}
export interface ToolbarGlassMaterialSpec {
    readonly cornerRadius: number;
    readonly cornerSmoothing: number;
    readonly backdropFilter: string;
    readonly fills: readonly {
        readonly color: string;
        readonly opacity: number;
        readonly blendMode: 'normal' | 'plus-lighter' | 'luminosity';
    }[];
    readonly dropShadows: readonly string[];
    readonly innerShadows: readonly {
        readonly shadow: string;
        readonly blendMode: 'plus-darker' | 'plus-lighter';
    }[];
}
/**
 * Exact Liquid Glass capsule values from Figma toolbars_e09d4249.json
 * (Fill + Shadow 4311:12241 and Glass Effect 4311:12242). Zero extra effects.
 */
export declare const FIGMA_TOOLBAR_GLASS_MATERIAL: Readonly<Record<ToolbarMode, ToolbarGlassMaterialSpec>>;
/**
 * Exact dimensions and typography from Figma toolbars_e09d4249.json (Size: XL, Active: True).
 */
export declare const FIGMA_TOOLBAR_METRICS: Readonly<{
    height: 36;
    cornerRadius: 1000;
    button: Readonly<{
        figmaNodeId: "65:1206";
        width: 36;
        height: 36;
        padding: 4;
        innerWidth: 28;
        innerHeight: 28;
        innerPaddingX: 4;
        innerRadius: 100;
        symbolWidth: 20;
        symbolHeight: 22;
        fontSize: 13;
        lineHeight: 22;
        fontWeight: 510;
    }>;
    buttonGroup: Readonly<{
        figmaNodeId: "65:1290";
        defaultWidth: 100;
        height: 36;
        padding: 4;
        gap: 4;
        innerHeight: 28;
        itemWidth: 28;
        itemHeight: 28;
        itemPaddingX: 4;
        itemRadius: 100;
        symbolWidth: 20;
        symbolHeight: 22;
        fontSize: 13;
        lineHeight: 22;
        fontWeight: 510;
    }>;
    popupButton: Readonly<{
        figmaNodeId: "65:1372";
        defaultWidth: 63;
        height: 36;
        paddingTop: 6.5;
        paddingBottom: 7.5;
        paddingLeft: 8;
        paddingRight: 8;
        gap: 2;
        labelHeight: 22;
        fontSize: 13;
        lineHeight: 22;
        fontWeight: 510;
        indicatorWidth: 10;
        indicatorHeight: 22;
        indicatorWeight: 590;
    }>;
    pullDownButton: Readonly<{
        figmaNodeId: "65:1446";
        defaultWidth: 50;
        height: 36;
        paddingTop: 0;
        paddingBottom: 0;
        paddingLeft: 8;
        paddingRight: 8;
        gap: 2;
        symbolWidth: 20;
        symbolHeight: 22;
        fontSize: 13;
        lineHeight: 22;
        fontWeight: 510;
        indicatorWidth: 12;
        indicatorHeight: 22;
        indicatorWeight: 590;
    }>;
    segmentedControl: Readonly<{
        figmaNodeId: "65:1554";
        defaultWidth: 145;
        height: 36;
        padding: 4;
        gap: 0;
        itemWidth: 32;
        itemHeight: 28;
        itemPaddingX: 4;
        itemRadius: 100;
        symbolWidth: 24;
        symbolHeight: 22;
        fontSize: 13;
        lineHeight: 22;
        fontWeight: 510;
        separatorBoxWidth: 3;
        separatorBoxHeight: 20;
        separatorPadX: 1;
        separatorLineWidth: 1;
        separatorLineHeight: 20;
    }>;
}>;
export declare const FIGMA_TOOLBAR_COLORS: Readonly<{
    light: Readonly<{
        vibrantPrimary: "#1A1A1A";
        vibrantQuaternary: "#D9D9D9";
        selectedFill: "#E6E6E6";
        menuSolidBg: "#FFFFFF";
        menuActiveBg: "#0088FF";
        menuActiveFg: "#FFFFFF";
    }>;
    dark: Readonly<{
        vibrantPrimary: "#FFFFFF";
        vibrantQuaternary: "rgba(255, 255, 255, 0.2)";
        selectedFill: "rgba(255, 255, 255, 0.22)";
        menuSolidBg: "#1C1C1E";
        menuActiveBg: "#0A84FF";
        menuActiveFg: "#FFFFFF";
    }>;
}>;
export declare const DEFAULT_TOOLBAR_GROUP_ITEMS: readonly ToolbarButtonItem[];
export declare const DEFAULT_TOOLBAR_POPUP_OPTIONS: readonly ToolbarOption[];
export declare const DEFAULT_TOOLBAR_PULLDOWN_OPTIONS: readonly ToolbarOption[];
export declare const DEFAULT_TOOLBAR_SEGMENTED_ITEMS: readonly ToolbarButtonItem[];
export declare const FIGMA_TOOLBARS_DEFAULTS: Readonly<ToolbarsConfig>;
/**
 * Resolves whether a separator between index `sepIndex` (between `sepIndex` and `sepIndex + 1`)
 * should be visible. Matches Figma "Next to Selected = True" hiding both adjacent dividers.
 */
export declare function isToolbarSeparatorVisible(sepIndex: number, selectedIndex: number): boolean;
export declare function resolveToolbarButtonGroupWidth(count: number): number;
export declare function resolveToolbarSegmentedWidth(count: number): number;
export interface ToolbarsTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Liquid Glass' | 'Typography' | 'Color';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const TOOLBARS_TOKEN_CATALOG: readonly ToolbarsTokenSpecItem[];
export declare function generateToolbarsJsx(config: ToolbarsConfig): string;
export declare function generateToolbarsCssTokens(config: ToolbarsConfig): string;
