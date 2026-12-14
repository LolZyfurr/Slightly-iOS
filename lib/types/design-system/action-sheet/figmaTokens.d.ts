import { FIGMA_GLASS_DEFAULTS, mapFigmaGlassToLiquidGlass, mapFigmaGlassToNativeBlur, type FigmaGlassTokens, type NativeGlassBlurParams, type SlightlySurfaceMode } from '../shared/glassTokens';
export { FIGMA_GLASS_DEFAULTS, mapFigmaGlassToLiquidGlass, mapFigmaGlassToNativeBlur };
export type { FigmaGlassTokens, NativeGlassBlurParams };
export type ActionSheetMode = SlightlySurfaceMode;
export type ActionSheetActionRole = 'none' | 'destructive';
export interface ActionSheetAction {
    id: string;
    label: string;
    role: ActionSheetActionRole;
    disabled?: boolean;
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
