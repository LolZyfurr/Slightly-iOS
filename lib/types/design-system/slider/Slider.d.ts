import React from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type SliderAccentPreset, type SliderMode, type SliderSymbolPreset, type SliderVisualState } from './sliderTokens';
export interface SliderProps {
    /** Controlled numeric value */
    value?: number;
    /** Change callback invoked on pointer drag, track click, tick click, or keyboard adjustment */
    onChange?: (nextValue: number) => void;
    /** Minimum value (default: 0) */
    min?: number;
    /** Maximum value (default: 100) */
    max?: number;
    /** Increment step (default: 1) */
    step?: number;
    /** Light or Dark appearance (Figma default: "light") */
    mode?: SliderMode;
    /** Outer component width in CSS px (Figma default: 400, safely clamped to 100%) */
    width?: number;
    /** Visual state ("idle" shows solid white capsule; "active" lifts into Liquid Glass lens) */
    state?: SliderVisualState;
    /** Render the 4px tick dots beneath the track (Figma Show Ticks: true) */
    showTicks?: boolean;
    /** Number of evenly distributed ticks (Figma default: 5) */
    tickCount?: number;
    /** Quantize drag & keyboard steps directly to tick positions */
    snapToTicks?: boolean;
    /** Render flanking 32px Symbol - Min and Symbol - Max slots (Figma Show Symbols: true) */
    showSymbols?: boolean;
    /** Built-in vector symbol pair for min/max slots */
    symbolPreset?: SliderSymbolPreset;
    /** Optional custom React nodes overriding built-in min/max symbols */
    minSymbol?: React.ReactNode;
    maxSymbol?: React.ReactNode;
    /** Render the 1px vibrant top hairline separator (Figma default: true) */
    showSeparator?: boolean;
    /** Active filled track accent color */
    accent?: SliderAccentPreset;
    /** Disable pointer and keyboard interaction */
    disabled?: boolean;
    /** Optional Liquid Glass optical overrides for the active lifted knob */
    glass?: Partial<FigmaGlassTokens>;
    /** Optional backdrop element ref for cross-browser liquidglass.dev optical copy refraction */
    backdropRef?: React.RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    positionKey?: string;
    ariaLabel?: string;
    className?: string;
}
/**
 * Slightly iOS Slider (Figma Node 50:1372)
 *
 * 400×52 horizontal slider with optional top vibrant separator, 32px min/max symbols,
 * 6px rounded track, 5 quaternary 4px tick dots, and a 38×24 elongated pill knob that
 * morphs into an optical liquidglass.dev refraction lens while dragged or active.
 */
export declare const Slider: React.FC<SliderProps>;
