import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type PopoverMode = SlightlySurfaceMode;
export type PopoverEdge = 'leading' | 'trailing' | 'top' | 'bottom';
export type PopoverArrowPosition = 'start' | 'center' | 'end';

export interface PopoverConfig {
  title: string;
  subtitle: string;
  edge: PopoverEdge;
  arrowPosition: PopoverArrowPosition;
  showArrow: boolean;
  mode: PopoverMode;
  width: number;
  height: number;
  cornerRadius: number;
}

export const FIGMA_POPOVER_DIMENSIONS = Object.freeze({
  defaultWidth: 200,
  defaultHeight: 200,
  minSize: 150,
  maxWidth: 360,
  maxHeight: 340,
  cornerRadius: 38,
  arrowDepth: 13,
  arrowSpan: 56,
  blurRadius: 68,
});

export const FIGMA_POPOVER_COLORS = Object.freeze({
  light: Object.freeze({
    materialBg: 'rgba(255, 255, 255, 0.84)',
    materialBorder: 'rgba(0, 0, 0, 0.08)',
    title: '#111318',
    subtitle: 'rgba(60, 60, 67, 0.65)',
    divider: 'rgba(60, 60, 67, 0.14)',
    shadow: '0 14px 48px rgba(0, 0, 0, 0.24), 0 0 0 0.5px rgba(0, 0, 0, 0.06)',
  }),
  dark: Object.freeze({
    materialBg: 'rgba(42, 42, 46, 0.84)',
    materialBorder: 'rgba(255, 255, 255, 0.16)',
    title: '#FFFFFF',
    subtitle: 'rgba(235, 235, 245, 0.65)',
    divider: 'rgba(255, 255, 255, 0.12)',
    shadow: '0 16px 54px rgba(0, 0, 0, 0.52), 0 0 0 0.5px rgba(255, 255, 255, 0.14)',
  }),
});

export const FIGMA_POPOVER_DEFAULTS: Readonly<PopoverConfig> = Object.freeze<PopoverConfig>({
  title: 'Sort Options',
  subtitle: 'iPad Popover · Materials/Thick',
  edge: 'leading',
  arrowPosition: 'start',
  showArrow: true,
  mode: 'light',
  width: 220,
  height: 200,
  cornerRadius: 38,
});

export function clampPopoverDimension(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.round(Math.min(max, Math.max(min, value)));
}

export function clampPopoverRadius(radius: number): number {
  if (!Number.isFinite(radius)) return FIGMA_POPOVER_DIMENSIONS.cornerRadius;
  return Math.round(Math.min(44, Math.max(16, radius)));
}

export function generatePopoverJsx(config: PopoverConfig): string {
  const width = clampPopoverDimension(
    config.width,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxWidth
  );
  const height = clampPopoverDimension(
    config.height,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxHeight
  );
  const radius = clampPopoverRadius(config.cornerRadius);

  const props: string[] = [`edge="${config.edge}"`];
  if (config.arrowPosition !== 'start') props.push(`arrowPosition="${config.arrowPosition}"`);
  if (!config.showArrow) props.push(`showArrow={false}`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (width !== 200) props.push(`width={${width}}`);
  if (height !== 200) props.push(`height={${height}}`);
  if (radius !== 38) props.push(`cornerRadius={${radius}}`);

  return `import { Popover } from 'slightly-ios';

export function PopoverExample() {
  return (
    <Popover
      ${props.join('\n      ')}
      open
    >
      <div className="p-4">
        <div className="text-sm font-semibold">${config.title}</div>
        <p className="mt-1 text-xs opacity-70">${config.subtitle}</p>
      </div>
    </Popover>
  );
}`;
}

export function generatePopoverCssTokens(config: PopoverConfig): string {
  const colors = FIGMA_POPOVER_COLORS[config.mode];
  const width = clampPopoverDimension(
    config.width,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxWidth
  );
  const height = clampPopoverDimension(
    config.height,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxHeight
  );
  const radius = clampPopoverRadius(config.cornerRadius);

  return `/* Slightly iOS Popover — Figma Node 63:3429 ("Popovers (iPad Only)", ${config.mode}) */
:root {
  --si-popover-width: ${width}px;
  --si-popover-height: ${height}px;
  --si-popover-radius: ${radius}px;
  --si-popover-arrow-depth: ${FIGMA_POPOVER_DIMENSIONS.arrowDepth}px;
  --si-popover-arrow-span: ${FIGMA_POPOVER_DIMENSIONS.arrowSpan}px;
  --si-popover-blur: ${FIGMA_POPOVER_DIMENSIONS.blurRadius}px;

  /* Materials/Thick */
  --si-popover-bg: ${colors.materialBg};
  --si-popover-border: ${colors.materialBorder};
  --si-popover-shadow: ${colors.shadow};
}`;
}

export interface PopoverTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Arrow' | 'Material' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const POPOVER_TOKEN_CATALOG: readonly PopoverTokenSpecItem[] = Object.freeze([
  {
    id: 'pv-box',
    category: 'Geometry',
    figmaProperty: 'Popovers (iPad Only) (63:3429)',
    cssVar: '--si-popover-width / height / radius',
    lightValue: '200×200px · Popover Corner Radius 38px',
    darkValue: '200×200px · Popover Corner Radius 38px',
    note: 'Generous iPadOS concentric corner radius (0.60 smoothing)',
  },
  {
    id: 'pv-arrow',
    category: 'Arrow',
    figmaProperty: 'Arrow (I63:3429;5433:21553)',
    cssVar: '--si-popover-arrow-depth / span',
    lightValue: '13×56px curved pointer · Edge: Leading (Top)',
    darkValue: '13×56px curved pointer · Edge: Leading (Top)',
    note: 'Supports leading, trailing, top, and bottom anchor edges with start/center/end offset',
  },
  {
    id: 'pv-material',
    category: 'Material',
    figmaProperty: 'Materials/Thick',
    cssVar: '--si-popover-blur / shadow',
    lightValue: 'blur(68px) · 0 14px 48px rgba(0,0,0,0.24)',
    darkValue: 'blur(68px) · 0 16px 54px rgba(0,0,0,0.52)',
    note: 'Unified Thick material surface across both card body and directional arrow',
  },
  {
    id: 'pv-colors',
    category: 'Colors',
    figmaProperty: 'Mode Fill & Border',
    cssVar: '--si-popover-bg / border',
    lightValue: 'rgba(255,255,255,0.84) · border 0.08',
    darkValue: 'rgba(42,42,46,0.84) · border 0.16',
    note: 'Supports standalone inline display or interactive trigger anchor with Esc/outside close',
  },
]);
