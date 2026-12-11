import type { LiquidGlassParams } from '../../lib/liquid-glass';
export type SlightlySurfaceMode = 'light' | 'dark';
export interface FigmaGlassTokens {
    /** Liquid Glass/Frost - Medium (Figma blur radius, default 16) */
    frost: number;
    /** Liquid Glass/Refraction (0..1, default 0.7) */
    refraction: number;
    /** Liquid Glass/Depth - Medium and Large (px, default 30) */
    depth: number;
    /** Liquid Glass/Dispersion (0..1 chromatic aberration, default 0.2) */
    dispersion: number;
    /** Liquid Glass/Light Angle (degrees, default 0) */
    lightAngle: number;
    /** Glass lightIntensity (0..1 specular intensity, default 0.25) */
    lightIntensity: number;
    /** Liquid Glass/Splay - Medium and Large (0..1 rim curvature spread, default 0.2) */
    splay: number;
    /** Fill + Shadow primary surface fill opacity (0..1, Figma Light default 0.7) */
    surfaceOpacity: number;
}
/**
 * Exact Figma Liquid Glass - Regular - Medium default variables shared across Slightly iOS surfaces.
 */
export declare const FIGMA_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
/**
 * Translates Figma's Liquid Glass effect variables into liquidglass.dev createGlass() optics.
 */
export declare function mapFigmaGlassToLiquidGlass(tokens: FigmaGlassTokens, width: number, height: number, cornerRadius: number): Required<Pick<LiquidGlassParams, 'radius' | 'refraction' | 'bezel' | 'curvature' | 'ior' | 'chroma' | 'blur' | 'specular' | 'specularWidth' | 'lightAngle'>>;
export declare function hasCustomGlassTokens(glass: FigmaGlassTokens): boolean;
