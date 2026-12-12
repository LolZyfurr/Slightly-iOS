/**
 * Pure, DOM-free utilities for custom icon specification, safe SVG subset parsing,
 * and JSX code generation shared across Button and TabBar.
 */
export type CustomIconKind = 'svg' | 'path' | 'image' | 'text';
export interface SafeSvgPrimitive {
    tag: 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon';
    attrs: Record<string, string>;
}
export interface ParsedSafeSvg {
    viewBox: string;
    fill?: string;
    stroke?: string;
    strokeWidth?: string;
    strokeLinecap?: string;
    strokeLinejoin?: string;
    elements: SafeSvgPrimitive[];
}
export declare const DEFAULT_CUSTOM_ICON_SVG = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13 2L3 14h9l-1 8 10-12h-9l1-8z\"/></svg>";
export declare function isSafeCustomIconImageUrl(raw: string): boolean;
export declare function parseSafeSvgIcon(raw: string): ParsedSafeSvg | null;
export declare function looksLikeSvgPathData(raw: string): boolean;
export declare function classifyCustomIconString(raw: string): CustomIconKind;
export declare function formatCustomIconJsxExpression(raw: string): string;
export declare function formatCustomIconJsxPropValue(raw: string): string;
