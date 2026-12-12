import type { SlightlySurfaceMode } from '../shared/glassTokens';
export type ScrollbarOrientation = 'vertical' | 'horizontal';
export type ScrollbarMode = SlightlySurfaceMode;
export type ScrollbarAppearance = 'overlay' | 'track';
export type ScrollbarArchetypePresetId = 'vertical-63-476' | 'horizontal-63-472';
export interface ScrollbarConfig {
    orientation: ScrollbarOrientation;
    mode: ScrollbarMode;
    length: number;
    pageScale: number;
    progress: number;
    appearance: ScrollbarAppearance;
    expandOnHover: boolean;
    interactive: boolean;
}
export interface ScrollbarDimensions {
    readonly laneThickness: number;
    readonly insetPadding: number;
    readonly thumbThickness: number;
    readonly activeThumbThickness: number;
    readonly defaultLength: number;
    readonly cornerRadius: number;
    readonly minThumbLength: number;
}
/**
 * Exact geometry extracted from Slightly iOS Figma nodes:
 * - 63:476 ("Scrollbar - Vertical"): 12×64 outer, 6×58 inner frame (3px inset), 6×29 thumb
 * - 63:472 ("Scrollbar - Horizontal"): 64×12 outer, 58×6 inner frame (3px inset), 29×6 thumb
 */
export declare const FIGMA_SCROLLBAR_DIMENSIONS: ScrollbarDimensions;
/**
 * Exact Figma Variable `Miscellaneous/Scrollbar` (`VariableID:...4336:17`):
 * SOLID rgb(0, 0, 0) at 0.50 opacity in light mode, adapted cleanly for dark surfaces.
 */
export declare const FIGMA_SCROLLBAR_COLORS: Readonly<{
    light: Readonly<{
        thumb: "rgba(0, 0, 0, 0.5)";
        thumbHover: "rgba(0, 0, 0, 0.68)";
        track: "rgba(0, 0, 0, 0.05)";
        trackBorder: "rgba(0, 0, 0, 0.08)";
    }>;
    dark: Readonly<{
        thumb: "rgba(255, 255, 255, 0.5)";
        thumbHover: "rgba(255, 255, 255, 0.72)";
        track: "rgba(255, 255, 255, 0.08)";
        trackBorder: "rgba(255, 255, 255, 0.1)";
    }>;
}>;
export declare const FIGMA_SCROLLBAR_DEFAULTS: Readonly<ScrollbarConfig>;
export interface ScrollbarArchetypePreset {
    readonly id: ScrollbarArchetypePresetId;
    readonly name: string;
    readonly figmaNodeId: string;
    readonly subtitle: string;
    readonly patch: Pick<ScrollbarConfig, 'orientation' | 'length' | 'pageScale' | 'progress'>;
}
export declare const FIGMA_SCROLLBAR_ARCHETYPES: Readonly<Record<ScrollbarArchetypePresetId, ScrollbarArchetypePreset>>;
export declare function clampScrollbarLength(length: number): number;
export declare function clampScrollbarPageScale(pageScale: number): number;
export declare function clampScrollbarProgress(progress: number): number;
export interface ScrollbarGeometry {
    readonly outerLength: number;
    readonly innerTrackLength: number;
    readonly thumbLength: number;
    readonly maxThumbOffset: number;
    readonly thumbOffset: number;
    readonly pageScale: number;
    readonly progress: number;
}
/**
 * Computes exact inner track, capsule thumb length, and thumb offset matching Figma's
 * 3px perimeter inset and SCALE thumb constraint (`innerTrackLength / pageScale`).
 */
export declare function computeScrollbarGeometry(length: number, pageScale: number, progress: number): ScrollbarGeometry;
/**
 * Maps a pointer coordinate along the inner track (`0..innerTrackLength`) to normalized progress (`0..1`).
 */
export declare function resolveScrollbarProgressFromPointer(pointerOffsetInTrack: number, innerTrackLength: number, thumbLength: number, grabOffsetInThumb?: number): number;
export declare function formatScrollbarPageLabel(orientation: ScrollbarOrientation, pageScale: number): string;
export declare function formatScrollbarPositionLabel(orientation: ScrollbarOrientation, progress: number): string;
export declare function generateScrollbarJsx(config: ScrollbarConfig): string;
export declare function generateScrollbarCssTokens(config: ScrollbarConfig): string;
export interface ScrollbarTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Colors' | 'Variants' | 'Interaction';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const SCROLLBAR_TOKEN_CATALOG: readonly ScrollbarTokenSpecItem[];
