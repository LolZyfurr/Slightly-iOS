import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type ToggleSwitchMode = SlightlySurfaceMode;
export type ToggleSwitchVisualState = 'idle' | 'active';
export type ToggleAccentPreset = 'green' | 'blue' | 'indigo' | 'orange' | 'red';
export interface ToggleSwitchConfig {
    mode: ToggleSwitchMode;
    checked: boolean;
    enabled: boolean;
    state: ToggleSwitchVisualState;
    showAxLabel: boolean;
    accent: ToggleAccentPreset;
    glass: FigmaGlassTokens;
}
export declare const TOGGLE_ACCENT_COLORS: Readonly<Record<ToggleAccentPreset, {
    label: string;
    light: string;
    dark: string;
}>>;
/**
 * Exact default values extracted from Slightly iOS Figma node 50:1442 ("Toggle - Switch").
 */
export declare const FIGMA_TOGGLE_SWITCH_DEFAULTS: Readonly<ToggleSwitchConfig>;
export interface ToggleSwitchTokenReference {
    figmaVariable: string;
    figmaValue: string;
    propOrCss: string;
    category: 'Geometry' | 'Knob & Glass' | 'Accessibility' | 'Color';
    notes: string;
}
export declare const TOGGLE_SWITCH_TOKEN_CATALOG: readonly ToggleSwitchTokenReference[];
export declare function resolveToggleNextChecked(current: boolean, enabled: boolean, forced?: boolean): boolean;
export declare function generateToggleSwitchJsx(config: ToggleSwitchConfig): string;
export declare function generateToggleSwitchCssTokens(config: ToggleSwitchConfig): string;
