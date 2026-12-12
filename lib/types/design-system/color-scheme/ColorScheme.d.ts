import type { CSSProperties, RefObject } from 'react';
import { type FigmaGlassTokens } from '../shared/glassTokens';
import { type ColorSchemeFormat, type ColorSchemeGroupId, type ColorSchemeMode, type ColorSchemeTokenSpec } from './colorSchemeTokens';
export interface ColorSwatchProps {
    /** Token id, Figma variable name, or CSS variable name (e.g. 'accents-blue' or 'Accents/Blue'). */
    tokenId: string;
    mode?: ColorSchemeMode;
    format?: ColorSchemeFormat;
    size?: number;
    selected?: boolean;
    showLabel?: boolean;
    showValue?: boolean;
    showAlphaCheckerboard?: boolean;
    showContrastBadge?: boolean;
    onSelect?: (token: ColorSchemeTokenSpec) => void;
    className?: string;
    style?: CSSProperties;
    'data-testid'?: string;
}
/**
 * Renders a single Figma-calibrated Slightly iOS color swatch with optional alpha checkerboard,
 * contrast grade badge, and interactive selection.
 */
export declare function ColorSwatch({ tokenId, mode, format, size, selected, showLabel, showValue, showAlphaCheckerboard, showContrastBadge, onSelect, className, style, 'data-testid': dataTestId, }: ColorSwatchProps): import("react").JSX.Element;
export interface ColorSchemeProps {
    /** Appearance mode for all 59 semantic tokens. */
    mode?: ColorSchemeMode;
    /** Surface container style ('standard' flat vs 'glass' LiquidGlassSurface). */
    surface?: 'standard' | 'glass';
    /** Optional group filter ('all' or one of the 15 Figma groups). */
    group?: 'all' | ColorSchemeGroupId;
    /** Optional search filter across names, hex, CSS variables, and node IDs. */
    query?: string;
    /** Display format on swatch captions. */
    format?: ColorSchemeFormat;
    /** Swatch tile height in px (clamped 48–112, default 72). */
    swatchSize?: number;
    showLabels?: boolean;
    showValues?: boolean;
    showAlphaCheckerboard?: boolean;
    showContrastBadges?: boolean;
    selectedTokenId?: string;
    onSelectToken?: (token: ColorSchemeTokenSpec) => void;
    glass?: Partial<FigmaGlassTokens>;
    backdropRef?: RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    className?: string;
    'data-testid'?: string;
}
/**
 * Slightly iOS Color Scheme primitive rendering all 15 Figma variable groups
 * and 59 tokens from Figma node 63:3754 ("Color Scheme").
 */
export declare function ColorScheme({ mode, surface, group, query, format, swatchSize, showLabels, showValues, showAlphaCheckerboard, showContrastBadges, selectedTokenId, onSelectToken, glass, backdropRef, backdropRevision, className, 'data-testid': dataTestId, }: ColorSchemeProps): import("react").JSX.Element;
