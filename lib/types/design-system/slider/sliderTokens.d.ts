import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type SliderMode = SlightlySurfaceMode;
export type SliderVisualState = 'idle' | 'active';
export type SliderSymbolPreset = 'brightness' | 'volume' | 'zoom' | 'contrast';
export type SliderAccentPreset = 'blue' | 'green' | 'indigo' | 'orange' | 'red';
export interface SliderConfig {
    mode: SliderMode;
    value: number;
    min: number;
    max: number;
    step: number;
    width: number;
    state: SliderVisualState;
    showTicks: boolean;
    tickCount: number;
    snapToTicks: boolean;
    showSymbols: boolean;
    symbolPreset: SliderSymbolPreset;
    showSeparator: boolean;
    accent: SliderAccentPreset;
    disabled: boolean;
    glass: FigmaGlassTokens;
}
export declare const SLIDER_ACCENT_COLORS: Readonly<Record<SliderAccentPreset, {
    label: string;
    light: string;
    dark: string;
}>>;
export declare const SLIDER_SYMBOL_PRESETS: readonly {
    id: SliderSymbolPreset;
    label: string;
}[];
/**
 * Exact default values extracted from Slightly iOS Figma node 50:1372 ("Sliders").
 */
export declare const FIGMA_SLIDER_DEFAULTS: Readonly<SliderConfig>;
export interface SliderTokenReference {
    figmaVariable: string;
    figmaValue: string;
    propOrCss: string;
    category: 'Geometry' | 'Track & Ticks' | 'Knob & Glass' | 'Color';
    notes: string;
}
export declare const SLIDER_TOKEN_CATALOG: readonly SliderTokenReference[];
export declare function clampSliderValue(value: number, min?: number, max?: number): number;
export declare function snapSliderValue(rawValue: number, min: number, max: number, step: number, snapToTicks: boolean, tickCount: number): number;
export declare function sliderValueToPercent(value: number, min?: number, max?: number): number;
export declare function generateSliderJsx(config: SliderConfig): string;
export declare function generateSliderCssTokens(config: SliderConfig): string;
