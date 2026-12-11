import type { LiquidGlassParams } from '../../lib/liquid-glass';
export type ActionSheetMode = 'light' | 'dark';
export type ActionSheetActionRole = 'none' | 'destructive';
export interface ActionSheetAction {
    id: string;
    label: string;
    role: ActionSheetActionRole;
    disabled?: boolean;
}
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
export interface ActionSheetConfig {
    title: string;
    message: string;
    showMessage: boolean;
    mode: ActionSheetMode;
    width: number;
    cornerRadius: number;
    actions: ActionSheetAction[];
    glass: FigmaGlassTokens;
}
/**
 * Exact default values extracted from Slightly iOS Figma node 47:461 ("Action Sheet").
 */
export declare const FIGMA_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
export declare const FIGMA_ACTION_SHEET_DEFAULTS: Readonly<ActionSheetConfig>;
export interface FigmaTokenReference {
    figmaVariable: string;
    figmaValue: string;
    propOrCss: string;
    category: 'Liquid Glass' | 'Layout' | 'Typography' | 'Color';
    notes: string;
}
export declare const FIGMA_TOKEN_CATALOG: readonly FigmaTokenReference[];
/**
 * Translates Figma's Liquid Glass effect variables into liquidglass.dev createGlass() optics.
 * Keeps every optical parameter inside physically stable bounds for SVG feDisplacementMap.
 */
export declare function mapFigmaGlassToLiquidGlass(tokens: FigmaGlassTokens, width: number, height: number, cornerRadius: number): Required<Pick<LiquidGlassParams, 'radius' | 'refraction' | 'bezel' | 'curvature' | 'ior' | 'chroma' | 'blur' | 'specular' | 'specularWidth' | 'lightAngle'>>;
/**
 * Generates clean, copy-ready React TSX usage code matching the current playground configuration.
 */
export declare function generateActionSheetJsx(config: ActionSheetConfig): string;
/**
 * Generates portable CSS custom properties reflecting the active Action Sheet token state.
 */
export declare function generateActionSheetCssTokens(config: ActionSheetConfig): string;
export declare function addActionItem(actions: ActionSheetAction[], label?: string, role?: ActionSheetActionRole): ActionSheetAction[];
export declare function updateActionItem(actions: ActionSheetAction[], id: string, patch: Partial<Omit<ActionSheetAction, 'id'>>): ActionSheetAction[];
export declare function removeActionItem(actions: ActionSheetAction[], id: string): ActionSheetAction[];
export declare function moveActionItem(actions: ActionSheetAction[], id: string, direction: 'up' | 'down'): ActionSheetAction[];
