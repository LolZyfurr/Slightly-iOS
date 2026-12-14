import React from 'react';
import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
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
export declare const LiquidGlassSurface: React.FC<LiquidGlassSurfaceProps>;
