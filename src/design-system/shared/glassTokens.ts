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
export const FIGMA_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  frost: 16,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.7,
});

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Translates Figma's Liquid Glass effect variables into liquidglass.dev createGlass() optics.
 */
export function mapFigmaGlassToLiquidGlass(
  tokens: FigmaGlassTokens,
  width: number,
  height: number,
  cornerRadius: number
): Required<
  Pick<
    LiquidGlassParams,
    | 'radius'
    | 'refraction'
    | 'bezel'
    | 'curvature'
    | 'ior'
    | 'chroma'
    | 'blur'
    | 'specular'
    | 'specularWidth'
    | 'lightAngle'
  >
> {
  const safeW = Math.max(40, width);
  const safeH = Math.max(40, height);
  const minHalf = Math.min(safeW, safeH) / 2;

  const refractionNorm = clamp(tokens.refraction, 0, 1);
  const depthPx = clamp(tokens.depth, 0, 80);
  const splayNorm = clamp(tokens.splay, 0, 1);
  const dispersionNorm = clamp(tokens.dispersion, 0, 1);
  const frostPx = clamp(tokens.frost, 0, 40);
  const lightIntensityNorm = clamp(tokens.lightIntensity, 0, 1);

  const refractionPx = roundTo(clamp(refractionNorm * depthPx * 1.15, 0, 56), 2);
  const bezelFraction = roundTo(clamp((depthPx * (1 + splayNorm * 0.75)) / minHalf, 0.08, 0.92), 3);
  const curvature = roundTo(clamp(4.6 - splayNorm * 2.4, 2, 6), 2);
  const ior = roundTo(clamp(1.38 + refractionNorm * 0.24, 1.1, 2.0), 3);
  const chroma = roundTo(clamp(dispersionNorm * 0.85, 0, 0.85), 3);
  const blur = roundTo(frostPx * 0.45, 2);
  const specular = roundTo(clamp(lightIntensityNorm * 2.4, 0, 1), 3);
  const rawAngle = (((tokens.lightAngle - 90 + 180) % 360) + 360) % 360 - 180;

  return {
    radius: clamp(cornerRadius, 0, minHalf),
    refraction: refractionPx,
    bezel: bezelFraction,
    curvature,
    ior,
    chroma,
    blur,
    specular,
    specularWidth: 2.2,
    lightAngle: roundTo(rawAngle, 1),
  };
}

export function hasCustomGlassTokens(glass: FigmaGlassTokens): boolean {
  return (
    glass.frost !== FIGMA_GLASS_DEFAULTS.frost ||
    glass.refraction !== FIGMA_GLASS_DEFAULTS.refraction ||
    glass.depth !== FIGMA_GLASS_DEFAULTS.depth ||
    glass.dispersion !== FIGMA_GLASS_DEFAULTS.dispersion ||
    glass.lightAngle !== FIGMA_GLASS_DEFAULTS.lightAngle ||
    glass.lightIntensity !== FIGMA_GLASS_DEFAULTS.lightIntensity ||
    glass.splay !== FIGMA_GLASS_DEFAULTS.splay ||
    glass.surfaceOpacity !== FIGMA_GLASS_DEFAULTS.surfaceOpacity
  );
}
