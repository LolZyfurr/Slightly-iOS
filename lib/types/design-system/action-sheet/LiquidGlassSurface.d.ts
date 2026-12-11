import React from 'react';
import { type ActionSheetMode, type FigmaGlassTokens } from './figmaTokens';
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
/**
 * Renders the two-layer Figma Liquid Glass material ("Fill + Shadow" + "Glass Effect")
 * powered by liquidglass.dev's optical displacement & chromatic dispersion engine.
 */
export declare const LiquidGlassSurface: React.FC<LiquidGlassSurfaceProps>;
