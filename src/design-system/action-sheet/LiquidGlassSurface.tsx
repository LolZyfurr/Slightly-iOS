import React from 'react';
import {
  FIGMA_GLASS_DEFAULTS,
  mapFigmaGlassToNativeBlur,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export interface LiquidGlassSurfaceProps {
  /** Corner radius in CSS px (Figma Action Sheet default: 34) */
  cornerRadius?: number;
  /** Color mode for surface fill and specular lighting */
  mode?: SlightlySurfaceMode;
  /** Glass blur, saturation, tint, and specular rim tokens */
  glass?: Partial<FigmaGlassTokens>;
  /**
   * @deprecated No longer needed — native CSS `backdrop-filter` automatically blurs live content
   * behind the surface across all browsers without DOM cloning. Kept as a safe no-op prop.
   */
  backdropRef?: React.RefObject<HTMLElement | null>;
  /** @deprecated Kept for backward compatibility; native CSS blur updates automatically. */
  backdropRevision?: string | number;
  /** @deprecated Kept for backward compatibility. */
  positionKey?: string;
  /** Controls outer drop shadow (default: true). Disable when filling a native Electron window flush. */
  showShadow?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Renders the Figma Liquid Glass material ("Fill + Shadow" + native CSS `backdrop-filter` blur
 * & specular edge sheen) cleanly and reliably across Chrome, Safari, Firefox, and Electron.
 */
export const LiquidGlassSurface: React.FC<LiquidGlassSurfaceProps> = ({
  cornerRadius = 34,
  mode = 'light',
  glass,
  showShadow = true,
  className = '',
  style,
  children,
}) => {
  const resolvedGlass: FigmaGlassTokens = {
    ...FIGMA_GLASS_DEFAULTS,
    ...glass,
  };

  const isDark = mode === 'dark';
  const blurMetrics = mapFigmaGlassToNativeBlur(resolvedGlass, 320, 200, cornerRadius);
  const r = Math.max(0, cornerRadius);

  const outerShadow = showShadow
    ? isDark
      ? '0 12px 48px rgba(0, 0, 0, 0.52), 0 0 0 0.5px rgba(255, 255, 255, 0.18), -1px 0 0 -0.5px rgba(255, 255, 255, 0.12), 1px 0 0 -0.5px rgba(255, 255, 255, 0.12)'
      : '0 8px 48px rgba(0, 0, 0, 0.22), 0 0 0 0.5px rgba(219, 219, 219, 0.85), -1px 0 0 -0.5px rgba(219, 219, 219, 0.55), 1px 0 0 -0.5px rgba(219, 219, 219, 0.55)'
    : 'none';

  const sheenOpacityTop = Math.min(0.45, 0.14 + resolvedGlass.lightIntensity * 0.55);
  const sheenOpacityBottom = Math.min(0.28, 0.08 + resolvedGlass.lightIntensity * 0.35);
  const depthSpread = Math.max(10, Math.min(36, Math.round(resolvedGlass.depth * 0.65)));

  const innerRimGlow = isDark
    ? `inset 0 1px 0.5px rgba(255, 255, 255, ${sheenOpacityTop}), inset 0 -1px 0.5px rgba(255, 255, 255, ${sheenOpacityBottom}), inset 0 ${depthSpread}px ${depthSpread * 1.4}px -${depthSpread}px rgba(255, 255, 255, ${0.12 + resolvedGlass.splay * 0.14})`
    : `inset 0 1px 0.5px rgba(255, 255, 255, ${Math.min(0.92, 0.68 + resolvedGlass.lightIntensity * 0.45)}), inset 0 -1px 0.5px rgba(255, 255, 255, 0.55), inset 0 ${depthSpread}px ${depthSpread * 1.4}px -${depthSpread}px rgba(255, 255, 255, ${0.28 + resolvedGlass.splay * 0.25})`;

  const primarySurfaceBg = isDark
    ? `rgba(28, 28, 32, ${Math.max(0.18, resolvedGlass.surfaceOpacity * 0.92)})`
    : `rgba(255, 255, 255, ${resolvedGlass.surfaceOpacity})`;

  const secondaryVeilBg = isDark
    ? 'rgba(12, 12, 16, 0.16)'
    : 'rgba(191, 191, 191, 0.1)';

  const sheenGradientAngle = Math.round(135 + resolvedGlass.lightAngle);

  return (
    <div
      data-slightly-ios="glass-surface"
      className={`relative isolate overflow-hidden ${className}`}
      style={{
        borderRadius: `${r}px`,
        boxShadow: outerShadow,
        backdropFilter: blurMetrics.backdropFilter,
        WebkitBackdropFilter: blurMetrics.backdropFilter,
        ...style,
      }}
    >
      {/* Layer 1: Figma "Fill + Shadow" translucent surface tint + subtle neutral veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 0,
          borderRadius: `${r}px`,
          backgroundColor: primarySurfaceBg,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 0,
          borderRadius: `${r}px`,
          backgroundColor: secondaryVeilBg,
          mixBlendMode: isDark ? 'normal' : 'darken',
        }}
      />

      {/* Layer 2: Directional specular sheen & soft edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 1,
          borderRadius: `${r}px`,
          background: isDark
            ? `linear-gradient(${sheenGradientAngle}deg, rgba(255, 255, 255, ${0.06 + resolvedGlass.lightIntensity * 0.16}) 0%, rgba(255, 255, 255, 0) 48%)`
            : `linear-gradient(${sheenGradientAngle}deg, rgba(255, 255, 255, ${0.18 + resolvedGlass.lightIntensity * 0.28}) 0%, rgba(255, 255, 255, 0) 52%)`,
          boxShadow: innerRimGlow,
        }}
      />

      {/* Foreground interactive content */}
      <div className="relative h-full w-full" style={{ zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
};
