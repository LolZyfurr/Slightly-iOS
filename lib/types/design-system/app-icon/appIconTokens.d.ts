/**
 * Slightly iOS App Icon Design Tokens, HIG Geometry, SVG Compiler & Code Generators (Zero-React)
 *
 * Grounded in Apple Human Interface Guidelines — App Icons:
 * https://developer.apple.com/design/human-interface-guidelines/app-icons
 */
export type AppIconAppearance = 'default' | 'dark' | 'tinted' | 'clear';
export type AppIconFrame = 'macos-electron' | 'ios-masked' | 'ios-unmasked';
export type AppIconPresetId = 'cobalt' | 'graphite' | 'sunset' | 'emerald' | 'violet' | 'amber' | 'custom';
export type AppIconForegroundKind = 'symbol' | 'monogram' | 'image';
export type AppIconSymbolName = 'sparkles' | 'layers' | 'command' | 'compass' | 'bolt' | 'aperture' | 'music' | 'terminal';
export interface AppIconConfig {
    appName: string;
    appearance: AppIconAppearance;
    frame: AppIconFrame;
    preset: AppIconPresetId;
    backgroundTop: string;
    backgroundBottom: string;
    accentColor: string;
    foregroundColor: string;
    foregroundKind: AppIconForegroundKind;
    symbol: AppIconSymbolName;
    monogram: string;
    customImageUrl: string;
    imageScale: number;
    glassRim: boolean;
    specularIntensity: number;
    foregroundShadow: boolean;
    showGrid: boolean;
}
export interface AppIconDimensionsSpec {
    canvasSize: number;
    macOsIconSize: number;
    macOsMargin: number;
    iosIconSize: number;
    squircleCornerRatio: number;
    opticalSafeCircleDiameter: number;
    innerKeylineCircleDiameter: number;
    outerKeylineCircleDiameter: number;
    macOsDropShadow: {
        dy: number;
        blur: number;
        opacity: number;
    };
}
export interface AppIconPresetSpec {
    id: Exclude<AppIconPresetId, 'custom'>;
    label: string;
    backgroundTop: string;
    backgroundBottom: string;
    accentColor: string;
    foregroundColor: string;
}
export interface AppIconIconsetEntry {
    filename: string;
    size: number;
    scale: 1 | 2;
    pointSize: number;
}
export interface AppIconTokenSpecItem {
    higToken: string;
    category: 'Geometry' | 'Appearance' | 'Liquid Glass' | 'Packaging';
    exactValue: string;
    propOrCss: string;
    notes: string;
}
export declare const APP_ICON_DIMENSIONS: AppIconDimensionsSpec;
export declare const APP_ICON_ELECTRON_SIZES: readonly [16, 32, 64, 128, 256, 512, 1024];
export declare const APP_ICON_ICONSET_ENTRIES: readonly AppIconIconsetEntry[];
export declare const APP_ICON_PRESETS: Record<Exclude<AppIconPresetId, 'custom'>, AppIconPresetSpec>;
export declare const APP_ICON_SYMBOL_OPTIONS: ReadonlyArray<{
    id: AppIconSymbolName;
    label: string;
}>;
export declare const FIGMA_APP_ICON_DEFAULTS: AppIconConfig;
export declare const APP_ICON_TOKEN_CATALOG: readonly AppIconTokenSpecItem[];
export declare function clampIconDimension(size: number): number;
export declare function clampSpecularIntensity(val: number): number;
export declare function clampImageScale(val: number): number;
export declare function sanitizeHexColor(color: string, fallback: string): string;
export declare function resolveAppIconBounds(frame: AppIconFrame): {
    x: number;
    y: number;
    size: number;
    cornerRadius: number;
    isUnmasked: boolean;
    includeMacShadow: boolean;
};
/**
 * Generates an Apple-style continuous-curvature squircle SVG path centered at (x, y) with width/height `size`.
 * Uses smooth superellipse-calibrated cubic transitions rather than rigid circular arcs.
 */
export declare function buildAppleSquirclePath(x: number, y: number, size: number, cornerRatio?: number): string;
export interface ResolvedAppIconPalette {
    bgTop: string;
    bgBottom: string;
    bgOpacity: number;
    foregroundFill: string;
    foregroundOpacity: number;
    radialTintColor: string;
    radialTintOpacity: number;
    rimTopColor: string;
    rimBottomColor: string;
    rimOpacity: number;
    specularOpacity: number;
    borderStroke: string;
    borderOpacity: number;
}
export declare function resolveAppIconPalette(config: AppIconConfig): ResolvedAppIconPalette;
/**
 * Pure SVG geometric paths authored on a centered 24×24 optical viewBox.
 * Every stroke/fill uses crisp rounded caps & Apple HIG proportions.
 */
export declare function renderIconSymbolMarkup(symbol: AppIconSymbolName, color: string): string;
export interface GenerateAppIconSvgOptions {
    /** Overrides `config.showGrid` so exports never accidentally embed HIG guides. */
    includeGrid?: boolean;
    /** Unique prefix for gradient/filter/clipPath IDs when embedding multiple SVGs inline. */
    idPrefix?: string;
    /** Output width/height attribute on root `<svg>` (viewBox remains 0 0 1024 1024). */
    renderSize?: number;
}
/**
 * Compiles a complete standalone 1024×1024 SVG matching Apple HIG App Icon geometry,
 * appearances, Liquid Glass rim lighting, and Electron/macOS Dock margins.
 */
export declare function generateAppIconSvg(config: AppIconConfig, options?: GenerateAppIconSvgOptions): string;
export declare function generateAppIconJsx(config: AppIconConfig): string;
export declare function generateAppIconElectronCode(config: AppIconConfig): string;
export declare function generateAppIconCssTokens(config: AppIconConfig): string;
