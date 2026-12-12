import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createGlass, type LiquidGlassInstance } from '../../lib/liquid-glass';
import {
  FIGMA_GLASS_DEFAULTS,
  mapFigmaGlassToLiquidGlass,
  type ActionSheetMode,
  type FigmaGlassTokens,
} from './figmaTokens';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export interface LiquidGlassSurfaceProps {
  /** Corner radius in CSS px (Figma Action Sheet default: 34) */
  cornerRadius?: number;
  /** Color mode for surface fill and specular lighting */
  mode?: ActionSheetMode;
  /** Figma Liquid Glass optical tokens */
  glass?: Partial<FigmaGlassTokens>;
  /**
   * Optional reference to a backdrop element behind the glass surface.
   * When supplied, liquidglass.dev refracts an aligned optical copy of that backdrop
   * with full RGB dispersion and rim refraction across Chrome, Safari, and Firefox.
   * When omitted, automatically uses Chromium backdrop-filter SVG refraction with frosted CSS fallback.
   */
  backdropRef?: React.RefObject<HTMLElement | null>;
  /**
   * Optional numeric revision token to force immediate optical backdrop re-clone
   * when the backdrop artwork/theme changes.
   */
  backdropRevision?: string | number;
  /**
   * Optional positional key (e.g. "x,y") so dragging the glass realigns the optical copy immediately.
   */
  positionKey?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const BLEED = 6;

/**
 * Renders the two-layer Figma Liquid Glass material ("Fill + Shadow" + "Glass Effect")
 * powered by liquidglass.dev's optical displacement & chromatic dispersion engine.
 */
export const LiquidGlassSurface: React.FC<LiquidGlassSurfaceProps> = ({
  cornerRadius = 34,
  mode = 'light',
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  className = '',
  style,
  children,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const filterLayerRef = useRef<HTMLDivElement | null>(null);
  const copyWrapperRef = useRef<HTMLDivElement | null>(null);
  const glassInstanceRef = useRef<LiquidGlassInstance | null>(null);
  const [size, setSize] = useState({ width: 300, height: 296 });

  const resolvedGlass: FigmaGlassTokens = {
    ...FIGMA_GLASS_DEFAULTS,
    ...glass,
  };

  const hasBackdropCopy = Boolean(backdropRef?.current);

  // Track container dimensions so the displacement map always matches the sheet's exact pixel box.
  useIsomorphicLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const updateSize = () => {
      const w = Math.round(host.offsetWidth);
      const h = Math.round(host.offsetHeight);
      if (w > 0 && h > 0) {
        setSize((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  // Clone the referenced backdrop node into the optical filter layer (identical to liquidglass.dev's Surface copy mode).
  useEffect(() => {
    const wrapper = copyWrapperRef.current;
    const source = backdropRef?.current;
    if (!wrapper) return;

    if (!source) {
      wrapper.replaceChildren();
      return;
    }

    const clone = source.cloneNode(true) as HTMLElement;
    clone.removeAttribute('id');
    clone.setAttribute('aria-hidden', 'true');
    clone.style.position = 'absolute';
    clone.style.inset = '0';
    clone.style.width = '100%';
    clone.style.height = '100%';
    clone.style.margin = '0';
    clone.style.pointerEvents = 'none';
    clone.style.userSelect = 'none';
    wrapper.replaceChildren(clone);
  }, [backdropRef, backdropRevision, hasBackdropCopy]);

  // Keep the optical backdrop copy locked pixel-for-pixel with the real backdrop behind the sheet.
  useIsomorphicLayoutEffect(() => {
    const align = () => {
      const layer = filterLayerRef.current;
      const wrapper = copyWrapperRef.current;
      const source = backdropRef?.current;
      if (!layer || !wrapper || !source) return;

      const lr = layer.getBoundingClientRect();
      const sr = source.getBoundingClientRect();
      wrapper.style.width = `${sr.width}px`;
      wrapper.style.height = `${sr.height}px`;
      wrapper.style.transform = `translate3d(${sr.left - lr.left}px, ${sr.top - lr.top}px, 0)`;
    };

    align();
    const onViewportChange = () => align();
    window.addEventListener('resize', onViewportChange, { passive: true });
    window.addEventListener('scroll', onViewportChange, { passive: true, capture: true });

    let ro: ResizeObserver | null = null;
    if (backdropRef?.current) {
      ro = new ResizeObserver(align);
      ro.observe(backdropRef.current);
    }

    return () => {
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange, true);
      ro?.disconnect();
    };
  }, [backdropRef, backdropRevision, positionKey, size.width, size.height]);

  // Mount and update the liquidglass.dev optical engine.
  useEffect(() => {
    const layer = filterLayerRef.current;
    if (!layer) return;

    const optics = mapFigmaGlassToLiquidGlass(resolvedGlass, size.width, size.height, cornerRadius);
    const useCopyMode = Boolean(backdropRef?.current);

    if (!glassInstanceRef.current) {
      glassInstanceRef.current = createGlass(layer, {
        mode: useCopyMode ? 'filter' : 'backdrop',
        x: BLEED,
        y: BLEED,
        width: size.width,
        height: size.height,
        clip: true,
        ...optics,
        chroma: useCopyMode ? optics.chroma : 0,
        fallback: `blur(${resolvedGlass.frost}px) saturate(1.75)`,
      });
    } else {
      glassInstanceRef.current.update({
        x: BLEED,
        y: BLEED,
        width: size.width,
        height: size.height,
        ...optics,
        chroma: useCopyMode ? optics.chroma : 0,
      });
    }
  }, [
    size.width,
    size.height,
    cornerRadius,
    resolvedGlass.frost,
    resolvedGlass.refraction,
    resolvedGlass.depth,
    resolvedGlass.dispersion,
    resolvedGlass.lightAngle,
    resolvedGlass.lightIntensity,
    resolvedGlass.splay,
    backdropRef,
    hasBackdropCopy,
  ]);

  // Clean up SVG filter nodes on unmount or when switching copy/backdrop modes.
  useEffect(() => {
    return () => {
      glassInstanceRef.current?.destroy();
      glassInstanceRef.current = null;
    };
  }, [hasBackdropCopy]);

  const isDark = mode === 'dark';
  const r = Math.min(cornerRadius, size.width / 2, size.height / 2);

  // Exact Figma "Fill + Shadow" drop shadows and rim hairlines
  const outerShadow = isDark
    ? '0 12px 48px rgba(0, 0, 0, 0.55), 0 0 0 0.5px rgba(255, 255, 255, 0.18), -1.25px 0 0 -0.75px rgba(255, 255, 255, 0.14), 1.25px 0 0 -0.75px rgba(255, 255, 255, 0.14)'
    : '0 8px 48px rgba(0, 0, 0, 0.25), 0 0 0 0.5px rgba(219, 219, 219, 0.85), -1.25px 0 0 -0.75px rgba(219, 219, 219, 0.6), 1.25px 0 0 -0.75px rgba(219, 219, 219, 0.6)';

  // Figma "Glass Effect" dual inner specular dodge highlights (top & bottom soft glow)
  const innerRimGlow = isDark
    ? 'inset 0 1px 0.5px rgba(255, 255, 255, 0.24), inset 0 -1px 0.5px rgba(255, 255, 255, 0.12), inset 0 12px 24px -18px rgba(255, 255, 255, 0.18), inset 0 -12px 24px -18px rgba(255, 255, 255, 0.14)'
    : 'inset 0 1px 0.5px rgba(255, 255, 255, 0.85), inset 0 -1px 0.5px rgba(255, 255, 255, 0.55), inset 0 12px 24px -18px rgba(255, 255, 255, 0.45), inset 0 -12px 24px -18px rgba(255, 255, 255, 0.35)';

  // Figma Fill + Shadow Lighten (White @ surfaceOpacity) + Darken (#BFBFBF @ 10%) composite tint
  const primarySurfaceBg = isDark
    ? `rgba(28, 28, 32, ${Math.max(0.18, resolvedGlass.surfaceOpacity * 0.92)})`
    : `rgba(255, 255, 255, ${resolvedGlass.surfaceOpacity})`;

  const secondaryVeilBg = isDark
    ? 'rgba(12, 12, 16, 0.16)'
    : 'rgba(191, 191, 191, 0.1)';

  return (
    <div
      ref={hostRef}
      data-slightly-ios="glass-surface"
      className={`relative isolate ${className}`}
      style={{
        borderRadius: `${r}px`,
        ...style,
      }}
    >
      {/* Layer 1: Figma "Fill + Shadow" ambient shadow & crisp border definition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: `${r}px`,
          boxShadow: outerShadow,
        }}
      />

      {/* Layer 2: liquidglass.dev optical displacement, chromatic dispersion & frost layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute overflow-visible"
        style={{
          inset: `-${BLEED}px`,
          zIndex: 0,
        }}
      >
        <div
          ref={filterLayerRef}
          className="absolute inset-0 overflow-hidden"
          style={{
            willChange: 'filter',
          }}
        >
          <div
            ref={copyWrapperRef}
            className="pointer-events-none absolute left-0 top-0"
            style={{
              transformOrigin: '0 0',
            }}
          />
        </div>
      </div>

      {/* Layer 3: Figma "Fill + Shadow" translucent white/dark tint + subtle neutral veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 1,
          borderRadius: `${r}px`,
          backgroundColor: primarySurfaceBg,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 1,
          borderRadius: `${r}px`,
          backgroundColor: secondaryVeilBg,
          mixBlendMode: isDark ? 'normal' : 'darken',
        }}
      />

      {/* Layer 4: Figma "Glass Effect" inner specular dodge rim sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 2,
          borderRadius: `${r}px`,
          boxShadow: innerRimGlow,
        }}
      />

      {/* Foreground interactive content */}
      <div className="relative h-full w-full" style={{ zIndex: 3 }}>
        {children}
      </div>
    </div>
  );
};
