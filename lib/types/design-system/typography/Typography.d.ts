import type { CSSProperties, ReactNode } from 'react';
import { type TypographyAlign, type TypographyColor, type TypographyElement, type TypographyScale, type TypographyVariant } from './typographyTokens';
export interface TypographyProps {
    /** One of the 10 Slightly iOS Figma typographic scales (node 56:1822). */
    scale?: TypographyScale;
    /** Style variant; italic variants gracefully resolve to upright on display heading scales. */
    variant?: TypographyVariant;
    /** Semantic HTML element override. Defaults to the scale's semantic tag (h1-h4, p, span). */
    as?: TypographyElement;
    /** Semantic ink color token. */
    color?: TypographyColor;
    /** Appearance mode for semantic ink color tokens. */
    mode?: 'light' | 'dark';
    /** Horizontal text alignment. */
    align?: TypographyAlign;
    /** Enable tabular lining numerals for aligned counters and specs. */
    tabularNums?: boolean;
    /** Single-line ellipsis truncation. */
    truncate?: boolean;
    /** Dynamic Type scale multiplier (0.75 to 1.5, default 1). */
    scaleFactor?: number;
    className?: string;
    style?: CSSProperties;
    children: ReactNode;
    'data-testid'?: string;
}
/**
 * Slightly iOS Typography primitive implementing all 32 SF Pro text styles
 * from Figma node 56:1822 ("Fonts") with exact font-size, line-height,
 * letter-spacing, and optical font-weight (400 / 590 / 700).
 */
export declare function Typography({ scale, variant, as, color, mode, align, tabularNums, truncate, scaleFactor, className, style, children, 'data-testid': dataTestId, }: TypographyProps): import("react").JSX.Element;
