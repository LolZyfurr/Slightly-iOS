import type { CSSProperties } from 'react';
export type TypographyScale = 'large-title' | 'title-1' | 'title-2' | 'title-3' | 'body' | 'callout' | 'subheadline' | 'footnote' | 'caption-1' | 'caption-2';
export type TypographyVariant = 'regular' | 'emphasized' | 'italic' | 'emphasized-italic';
export type TypographyColor = 'primary' | 'secondary' | 'tertiary' | 'accent' | 'destructive' | 'inherit';
export type TypographyAlign = 'left' | 'center' | 'right';
export type TypographySurface = 'light' | 'dark' | 'glass';
export type TypographyStageView = 'scale' | 'specimen';
export type TypographyElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'p' | 'span' | 'div' | 'label';
export interface TypographyScaleSpec {
    readonly scale: TypographyScale;
    readonly label: string;
    readonly figmaGroupName: string;
    readonly figmaFrameId: string;
    readonly fontSize: number;
    readonly lineHeight: number;
    readonly letterSpacing: number;
    readonly emphasizedWeight: 590 | 700;
    readonly supportsItalic: boolean;
    readonly defaultElement: TypographyElement;
    readonly category: 'display' | 'content' | 'caption';
    readonly figmaVariables: {
        readonly size: string;
        readonly leading: string;
        readonly tracking: string;
    };
}
export interface TypographyStyleSpec {
    readonly id: string;
    readonly scale: TypographyScale;
    readonly scaleLabel: string;
    readonly variant: TypographyVariant;
    readonly variantLabel: string;
    readonly figmaName: string;
    readonly figmaNodeId: string;
    readonly figmaStyleId: string;
    readonly fontFamily: string;
    readonly fontSize: number;
    readonly lineHeight: number;
    readonly letterSpacing: number;
    readonly fontWeight: 400 | 590 | 700;
    readonly fontStyle: 'normal' | 'italic';
    readonly defaultElement: TypographyElement;
    readonly figmaWeightVariable: string;
}
export interface TypographyConfig {
    scale: TypographyScale;
    variant: TypographyVariant;
    surface: TypographySurface;
    stageView: TypographyStageView;
    color: TypographyColor;
    align: TypographyAlign;
    as: 'auto' | TypographyElement;
    sampleMode: 'figma-labels' | 'custom';
    customText: string;
    showMetricGuides: boolean;
    tabularNums: boolean;
    truncate: boolean;
    scaleFactor: number;
    variantFilter: 'all' | TypographyVariant;
}
export declare const FIGMA_SF_PRO_STACK = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', system-ui, sans-serif";
/**
 * Exact 10 typographic scales from Slightly iOS Figma node 56:1822 ("Fonts").
 * Values preserve Figma's exact px metrics (letterSpacing rounded to 2 decimal px
 * from IEEE 754 float exports).
 */
export declare const FIGMA_TYPOGRAPHY_SCALES: readonly TypographyScaleSpec[];
/** Complete 32 text styles extracted from Slightly iOS Figma node 56:1822. */
export declare const FIGMA_TYPOGRAPHY_STYLES: readonly TypographyStyleSpec[];
export declare const FIGMA_TYPOGRAPHY_DEFAULTS: Readonly<TypographyConfig>;
export declare function getTypographyScaleSpec(scale: TypographyScale): TypographyScaleSpec;
export declare function getAvailableVariantsForScale(scale: TypographyScale): TypographyVariant[];
export declare function resolveVariantForScale(scale: TypographyScale, variant: TypographyVariant): TypographyVariant;
export declare function getTypographyStyle(scale: TypographyScale, variant?: TypographyVariant): TypographyStyleSpec;
export declare function clampTypographyScaleFactor(factor: number): number;
export declare function resolveTypographyColorValue(color: TypographyColor, mode: 'light' | 'dark'): string | undefined;
export declare function getTypographyCssStyle(scale: TypographyScale, variant?: TypographyVariant, options?: {
    scaleFactor?: number;
    color?: TypographyColor;
    mode?: 'light' | 'dark';
    align?: TypographyAlign;
    tabularNums?: boolean;
}): CSSProperties;
export declare function filterTypographyStyles(query: string, scaleFilter?: 'all' | TypographyScale, variantFilter?: 'all' | TypographyVariant): TypographyStyleSpec[];
export declare function formatLetterSpacing(value: number): string;
export declare function generateTypographyJsx(config: TypographyConfig): string;
export declare function generateTypographyCssTokens(config?: Pick<TypographyConfig, 'scaleFactor'>): string;
export interface TypographyTokenSpecItem {
    readonly id: string;
    readonly category: 'Scale' | 'Weight' | 'Family' | 'Rhythm';
    readonly figmaVariable: string;
    readonly cssVar: string;
    readonly value: string;
    readonly note: string;
}
export declare const TYPOGRAPHY_TOKEN_CATALOG: readonly TypographyTokenSpecItem[];
