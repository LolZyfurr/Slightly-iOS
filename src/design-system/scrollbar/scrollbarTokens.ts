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
export const FIGMA_SCROLLBAR_DIMENSIONS: ScrollbarDimensions = Object.freeze({
  laneThickness: 12,
  insetPadding: 3,
  thumbThickness: 6,
  activeThumbThickness: 8,
  defaultLength: 64,
  cornerRadius: 1000,
  minThumbLength: 16,
});

/**
 * Exact Figma Variable `Miscellaneous/Scrollbar` (`VariableID:...4336:17`):
 * SOLID rgb(0, 0, 0) at 0.50 opacity in light mode, adapted cleanly for dark surfaces.
 */
export const FIGMA_SCROLLBAR_COLORS = Object.freeze({
  light: Object.freeze({
    thumb: 'rgba(0, 0, 0, 0.5)',
    thumbHover: 'rgba(0, 0, 0, 0.68)',
    track: 'rgba(0, 0, 0, 0.05)',
    trackBorder: 'rgba(0, 0, 0, 0.08)',
  }),
  dark: Object.freeze({
    thumb: 'rgba(255, 255, 255, 0.5)',
    thumbHover: 'rgba(255, 255, 255, 0.72)',
    track: 'rgba(255, 255, 255, 0.08)',
    trackBorder: 'rgba(255, 255, 255, 0.1)',
  }),
});

export const FIGMA_SCROLLBAR_DEFAULTS: Readonly<ScrollbarConfig> = Object.freeze<ScrollbarConfig>({
  orientation: 'vertical',
  mode: 'light',
  length: 64,
  pageScale: 2,
  progress: 0,
  appearance: 'overlay',
  expandOnHover: false,
  interactive: true,
});

export interface ScrollbarArchetypePreset {
  readonly id: ScrollbarArchetypePresetId;
  readonly name: string;
  readonly figmaNodeId: string;
  readonly subtitle: string;
  readonly patch: Pick<ScrollbarConfig, 'orientation' | 'length' | 'pageScale' | 'progress'>;
}

export const FIGMA_SCROLLBAR_ARCHETYPES: Readonly<
  Record<ScrollbarArchetypePresetId, ScrollbarArchetypePreset>
> = Object.freeze({
  'vertical-63-476': {
    id: 'vertical-63-476',
    name: 'Vertical Scrollbar',
    figmaNodeId: '63:476',
    subtitle: '12×64px · Page Height x 2 · Top',
    patch: {
      orientation: 'vertical',
      length: 64,
      pageScale: 2,
      progress: 0,
    },
  },
  'horizontal-63-472': {
    id: 'horizontal-63-472',
    name: 'Horizontal Scrollbar',
    figmaNodeId: '63:472',
    subtitle: '64×12px · Page 200% · Leading',
    patch: {
      orientation: 'horizontal',
      length: 64,
      pageScale: 2,
      progress: 0,
    },
  },
});

export function clampScrollbarLength(length: number): number {
  if (!Number.isFinite(length)) return FIGMA_SCROLLBAR_DIMENSIONS.defaultLength;
  return Math.round(Math.min(480, Math.max(40, length)));
}

export function clampScrollbarPageScale(pageScale: number): number {
  if (!Number.isFinite(pageScale)) return 2;
  return Math.round(Math.min(8, Math.max(1.1, pageScale)) * 100) / 100;
}

export function clampScrollbarProgress(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  return Math.round(Math.min(1, Math.max(0, progress)) * 1000) / 1000;
}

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
export function computeScrollbarGeometry(
  length: number,
  pageScale: number,
  progress: number
): ScrollbarGeometry {
  const outerLength = clampScrollbarLength(length);
  const clampedScale = clampScrollbarPageScale(pageScale);
  const clampedProgress = clampScrollbarProgress(progress);

  const innerTrackLength = Math.max(
    16,
    outerLength - FIGMA_SCROLLBAR_DIMENSIONS.insetPadding * 2
  );
  const minThumb = Math.min(FIGMA_SCROLLBAR_DIMENSIONS.minThumbLength, innerTrackLength);
  const thumbLength = Math.min(
    innerTrackLength,
    Math.max(minThumb, Math.round(innerTrackLength / clampedScale))
  );
  const maxThumbOffset = Math.max(0, innerTrackLength - thumbLength);
  const thumbOffset = Math.round(clampedProgress * maxThumbOffset);

  return {
    outerLength,
    innerTrackLength,
    thumbLength,
    maxThumbOffset,
    thumbOffset,
    pageScale: clampedScale,
    progress: clampedProgress,
  };
}

/**
 * Maps a pointer coordinate along the inner track (`0..innerTrackLength`) to normalized progress (`0..1`).
 */
export function resolveScrollbarProgressFromPointer(
  pointerOffsetInTrack: number,
  innerTrackLength: number,
  thumbLength: number,
  grabOffsetInThumb = thumbLength / 2
): number {
  if (
    !Number.isFinite(pointerOffsetInTrack) ||
    !Number.isFinite(innerTrackLength) ||
    !Number.isFinite(thumbLength)
  ) {
    return 0;
  }
  const travel = innerTrackLength - thumbLength;
  if (travel <= 0) return 0;
  const desiredTop = pointerOffsetInTrack - grabOffsetInThumb;
  return clampScrollbarProgress(desiredTop / travel);
}

export function formatScrollbarPageLabel(
  orientation: ScrollbarOrientation,
  pageScale: number
): string {
  const clamped = clampScrollbarPageScale(pageScale);
  if (orientation === 'vertical') {
    const clean = Number.isInteger(clamped) ? clamped.toFixed(0) : clamped.toFixed(1);
    return `x ${clean}`;
  }
  return `${Math.round(clamped * 100)}%`;
}

export function formatScrollbarPositionLabel(
  orientation: ScrollbarOrientation,
  progress: number
): string {
  const p = clampScrollbarProgress(progress);
  if (p <= 0.02) return orientation === 'vertical' ? 'Top' : 'Leading';
  if (p >= 0.98) return orientation === 'vertical' ? 'Bottom' : 'Trailing';
  return orientation === 'vertical' ? 'Middle' : 'Center';
}

export function generateScrollbarJsx(config: ScrollbarConfig): string {
  const props: string[] = [];
  if (config.orientation !== 'vertical') props.push(`orientation="${config.orientation}"`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (config.length !== 64) props.push(`length={${clampScrollbarLength(config.length)}}`);
  if (config.pageScale !== 2) {
    props.push(`pageScale={${clampScrollbarPageScale(config.pageScale)}}`);
  }
  props.push(`progress={progress}`);
  props.push(`onProgressChange={setProgress}`);
  if (config.appearance !== 'overlay') props.push(`appearance="${config.appearance}"`);
  if (config.expandOnHover) props.push(`expandOnHover`);
  if (!config.interactive) props.push(`interactive={false}`);

  const propsBlock =
    props.length <= 2
      ? props.join(' ')
      : `\n        ${props.join('\n        ')}\n      `;

  return `import { useState } from 'react';
import { Scrollbar } from 'slightly-ios';

export function ContentScrollbar() {
  const [progress, setProgress] = useState(${clampScrollbarProgress(config.progress)});

  return (
    <Scrollbar ${propsBlock}/>
  );
}`;
}

export function generateScrollbarCssTokens(config: ScrollbarConfig): string {
  const colors = FIGMA_SCROLLBAR_COLORS[config.mode];
  const geom = computeScrollbarGeometry(config.length, config.pageScale, config.progress);
  const nodeId = config.orientation === 'vertical' ? '63:476' : '63:472';
  const nodeName =
    config.orientation === 'vertical' ? 'Scrollbar - Vertical' : 'Scrollbar - Horizontal';

  return `/* Slightly iOS Scrollbar — Figma Node ${nodeId} ("${nodeName}", ${config.mode}) */
:root {
  --si-scrollbar-lane-thickness: ${FIGMA_SCROLLBAR_DIMENSIONS.laneThickness}px;
  --si-scrollbar-inset: ${FIGMA_SCROLLBAR_DIMENSIONS.insetPadding}px;
  --si-scrollbar-thumb-thickness: ${FIGMA_SCROLLBAR_DIMENSIONS.thumbThickness}px;
  --si-scrollbar-thumb-radius: ${FIGMA_SCROLLBAR_DIMENSIONS.cornerRadius}px;
  --si-scrollbar-length: ${geom.outerLength}px;
  --si-scrollbar-inner-track: ${geom.innerTrackLength}px;
  --si-scrollbar-thumb-length: ${geom.thumbLength}px;

  /* Variable: Miscellaneous/Scrollbar */
  --si-scrollbar-thumb: ${colors.thumb};
  --si-scrollbar-thumb-hover: ${colors.thumbHover};
  --si-scrollbar-track: ${config.appearance === 'track' ? colors.track : 'transparent'};
}`;
}

export interface ScrollbarTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Colors' | 'Variants' | 'Interaction';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const SCROLLBAR_TOKEN_CATALOG: readonly ScrollbarTokenSpecItem[] = Object.freeze([
  {
    id: 'sb-vertical-frame',
    category: 'Geometry',
    figmaProperty: 'Scrollbar - Vertical (63:476)',
    cssVar: '--si-scrollbar-lane-thickness / --si-scrollbar-length',
    lightValue: '12px × 64px · inner 6×58px',
    darkValue: '12px × 64px · inner 6×58px',
    note: 'Outer lane clips content; CENTER/STRETCH inner frame sits at 3px inset',
  },
  {
    id: 'sb-horizontal-frame',
    category: 'Geometry',
    figmaProperty: 'Scrollbar - Horizontal (63:472)',
    cssVar: '--si-scrollbar-lane-thickness / --si-scrollbar-length',
    lightValue: '64px × 12px · inner 58×6px',
    darkValue: '64px × 12px · inner 58×6px',
    note: 'STRETCH/CENTER inner frame sits at 3px top/left/right/bottom inset',
  },
  {
    id: 'sb-thumb-capsule',
    category: 'Geometry',
    figmaProperty: 'Thumb · cornerRadius: 1000',
    cssVar: '--si-scrollbar-thumb-thickness / --si-scrollbar-thumb-radius',
    lightValue: '6px thick · 29px (x2) · r:1000px',
    darkValue: '6px thick · 29px (x2) · r:1000px',
    note: 'Full-pill capsule whose length equals innerTrackLength / pageScale',
  },
  {
    id: 'sb-color-var',
    category: 'Colors',
    figmaProperty: 'Miscellaneous/Scrollbar (4336:17)',
    cssVar: '--si-scrollbar-thumb',
    lightValue: 'rgba(0, 0, 0, 0.50)',
    darkValue: 'rgba(255, 255, 255, 0.50)',
    note: 'Translucent thumb fill; darkens/brightens subtly on pointer hover or drag',
  },
  {
    id: 'sb-page-variant',
    category: 'Variants',
    figmaProperty: 'Page Height (x 2) / Page (200%)',
    cssVar: '--si-scrollbar-thumb-length',
    lightValue: 'pageScale: 2 -> 50% track',
    darkValue: 'pageScale: 2 -> 50% track',
    note: 'Supports x1.25 to x5+ scales or auto-computes from targetRef scrollHeight',
  },
  {
    id: 'sb-position-variant',
    category: 'Variants',
    figmaProperty: 'Position (Top / Middle / Bottom · Leading / Trailing)',
    cssVar: 'progress (0.0 – 1.0)',
    lightValue: '0 = Top / Leading (0px offset)',
    darkValue: '0 = Top / Leading (0px offset)',
    note: 'Continuous scroll progress clamped smoothly across maxThumbOffset',
  },
  {
    id: 'sb-a11y-drag',
    category: 'Interaction',
    figmaProperty: 'Pointer Drag & Keyboard Scrollbar',
    cssVar: 'role="scrollbar"',
    lightValue: 'Arrows / PageUp / PageDown / Home / End',
    darkValue: 'Arrows / PageUp / PageDown / Home / End',
    note: 'Direct pointer dragging, track click-to-jump, and optional targetRef DOM syncing',
  },
]);
