export type SlightlySurfaceMode = 'light' | 'dark';
export interface FigmaGlassTokens {
    /** Liquid Glass/Frost - Medium (native CSS backdrop blur radius in px, default 16) */
    frost: number;
    /** Liquid Glass/Refraction (0..1, scales backdrop saturation vibrancy, default 0.7) */
    refraction: number;
    /** Liquid Glass/Depth - Medium and Large (px, inner rim depth spread, default 30) */
    depth: number;
    /** Liquid Glass/Dispersion (0..1 subtle edge tint factor, default 0.2) */
    dispersion: number;
    /** Liquid Glass/Light Angle (degrees, directional specular rim angle, default 0) */
    lightAngle: number;
    /** Glass lightIntensity (0..1 specular rim intensity, default 0.25) */
    lightIntensity: number;
    /** Liquid Glass/Splay - Medium and Large (0..1 soft highlight falloff, default 0.2) */
    splay: number;
    /** Fill + Shadow primary surface fill opacity (0..1, Figma Light default 0.7) */
    surfaceOpacity: number;
}
export interface NativeGlassBlurParams {
    radius: number;
    refraction: number;
    bezel: number;
    curvature: number;
    ior: number;
    chroma: number;
    blur: number;
    saturation: number;
    specular: number;
    specularWidth: number;
    lightAngle: number;
    backdropFilter: string;
}
/**
 * Exact default glass variables shared across Slightly iOS surfaces (powered by native CSS blur).
 */
export declare const FIGMA_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
/**
 * Translates Figma glass variables into native CSS `backdrop-filter` blur, saturation,
 * and specular highlight metrics with zero external engines or SVG filters.
 */
export declare function mapFigmaGlassToNativeBlur(tokens: FigmaGlassTokens, width: number, height: number, cornerRadius: number): NativeGlassBlurParams;
/**
 * Backward-compatible alias for `mapFigmaGlassToNativeBlur`.
 */
export declare const mapFigmaGlassToLiquidGlass: typeof mapFigmaGlassToNativeBlur;
export declare function hasCustomGlassTokens(glass: FigmaGlassTokens): boolean;
