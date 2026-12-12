import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type SheetMode = SlightlySurfaceMode;
export type SheetSizePreset = 'compact' | 'ipad';

export interface SheetConfig {
  title: string;
  subtitle: string;
  showSubtitle: boolean;
  showGrabber: boolean;
  showSearch: boolean;
  searchQuery: string;
  sizePreset: SheetSizePreset;
  dockedBottom: boolean;
  mode: SheetMode;
  width: number;
  height: number;
  cornerRadius: number;
}

/**
 * Figma 63:3266 ("Sheet - iPad"):
 * Full Figma spec is 936×852px; compact preset fits Playground stages gracefully at 460×350px.
 */
export const FIGMA_SHEET_DIMENSIONS = Object.freeze({
  ipadWidth: 936,
  ipadHeight: 852,
  compactWidth: 460,
  compactHeight: 350,
  minWidth: 320,
  maxWidth: 936,
  minHeight: 240,
  maxHeight: 852,
  cornerRadius: 32,
  grabberWidth: 60,
  grabberHeight: 4,
  grabberPaddingTop: 6,
  toolbarHeight: 54,
  toolbarPaddingX: 10,
  toolbarPaddingBottom: 10,
  toolbarButtonSize: 44,
});

export const FIGMA_SHEET_COLORS = Object.freeze({
  light: Object.freeze({
    background: '#FFFFFF',
    title: '#1A1A1A',
    subtitle: '#727272',
    grabber: '#CCCCCC',
    toolbarHairline: 'rgba(60, 60, 67, 0.14)',
    closeBg: 'rgba(247, 247, 247, 0.92)',
    closeBorder: 'rgba(0, 0, 0, 0.08)',
    closeIcon: '#1A1A1A',
    accentBg: '#0088FF',
    accentIcon: '#FFFFFF',
    searchBg: 'rgba(118, 118, 128, 0.12)',
    shadow: '0 15px 75px rgba(0, 0, 0, 0.18)',
  }),
  dark: Object.freeze({
    background: '#1C1C1E',
    title: '#FFFFFF',
    subtitle: 'rgba(235, 235, 245, 0.62)',
    grabber: 'rgba(235, 235, 245, 0.32)',
    toolbarHairline: 'rgba(255, 255, 255, 0.12)',
    closeBg: 'rgba(44, 44, 48, 0.92)',
    closeBorder: 'rgba(255, 255, 255, 0.14)',
    closeIcon: '#FFFFFF',
    accentBg: '#0A84FF',
    accentIcon: '#FFFFFF',
    searchBg: 'rgba(118, 118, 128, 0.24)',
    shadow: '0 18px 75px rgba(0, 0, 0, 0.52)',
  }),
});

export const FIGMA_SHEET_DEFAULTS: Readonly<SheetConfig> = Object.freeze<SheetConfig>({
  title: 'Inspector Sheet',
  subtitle: 'iPad Modal Presentation',
  showSubtitle: true,
  showGrabber: true,
  showSearch: false,
  searchQuery: '',
  sizePreset: 'compact',
  dockedBottom: false,
  mode: 'light',
  width: 460,
  height: 350,
  cornerRadius: 32,
});

export function clampSheetWidth(width: number): number {
  if (!Number.isFinite(width)) return FIGMA_SHEET_DIMENSIONS.compactWidth;
  return Math.round(
    Math.min(FIGMA_SHEET_DIMENSIONS.maxWidth, Math.max(FIGMA_SHEET_DIMENSIONS.minWidth, width))
  );
}

export function clampSheetHeight(height: number): number {
  if (!Number.isFinite(height)) return FIGMA_SHEET_DIMENSIONS.compactHeight;
  return Math.round(
    Math.min(
      FIGMA_SHEET_DIMENSIONS.maxHeight,
      Math.max(FIGMA_SHEET_DIMENSIONS.minHeight, height)
    )
  );
}

export function clampSheetRadius(radius: number): number {
  if (!Number.isFinite(radius)) return FIGMA_SHEET_DIMENSIONS.cornerRadius;
  return Math.round(Math.min(40, Math.max(12, radius)));
}

export function generateSheetJsx(config: SheetConfig): string {
  const width = clampSheetWidth(config.width);
  const height = clampSheetHeight(config.height);
  const props: string[] = [`title=${JSON.stringify(config.title)}`];
  if (config.showSubtitle) props.push(`subtitle=${JSON.stringify(config.subtitle)}`);
  if (!config.showGrabber) props.push(`showGrabber={false}`);
  if (config.showSearch) props.push(`showSearch`);
  if (config.dockedBottom) props.push(`dockedBottom`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (width !== FIGMA_SHEET_DIMENSIONS.compactWidth) props.push(`width={${width}}`);
  if (height !== FIGMA_SHEET_DIMENSIONS.compactHeight) props.push(`height={${height}}`);

  return `import { Sheet } from 'slightly-ios';

export function SheetExample() {
  return (
    <Sheet
      ${props.join('\n      ')}
      onClose={() => console.log('Close sheet')}
      onConfirm={() => console.log('Confirm sheet')}
    >
      <div className="p-4 text-sm">Modal sheet content goes here.</div>
    </Sheet>
  );
}`;
}

export function generateSheetCssTokens(config: SheetConfig): string {
  const colors = FIGMA_SHEET_COLORS[config.mode];
  const width = clampSheetWidth(config.width);
  const height = clampSheetHeight(config.height);
  const radius = clampSheetRadius(config.cornerRadius);

  return `/* Slightly iOS Sheet — Figma Node 63:3266 ("Sheet - iPad", ${config.mode}) */
:root {
  --si-sheet-modal-width: ${width}px;
  --si-sheet-modal-height: ${height}px;
  --si-sheet-top-radius: ${radius}px;
  --si-sheet-bottom-radius: ${config.dockedBottom ? 0 : radius}px;
  --si-sheet-grabber-width: ${FIGMA_SHEET_DIMENSIONS.grabberWidth}px;
  --si-sheet-grabber-height: ${FIGMA_SHEET_DIMENSIONS.grabberHeight}px;
  --si-sheet-toolbar-height: ${FIGMA_SHEET_DIMENSIONS.toolbarHeight}px;

  /* Elevated Surface & Controls */
  --si-sheet-bg: ${colors.background};
  --si-sheet-grabber-color: ${colors.grabber};
  --si-sheet-title-color: ${colors.title};
  --si-sheet-subtitle-color: ${colors.subtitle};
  --si-sheet-shadow: ${colors.shadow};
}`;
}

export interface SheetTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Grabber & Toolbar' | 'Typography' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const SHEET_TOKEN_CATALOG: readonly SheetTokenSpecItem[] = Object.freeze([
  {
    id: 'sh-frame',
    category: 'Geometry',
    figmaProperty: 'Sheet - iPad (63:3266)',
    cssVar: '--si-sheet-modal-width / height',
    lightValue: '936×852px (iPad) · 460×350px (compact) · r:32px',
    darkValue: '936×852px (iPad) · 460×350px (compact) · r:32px',
    note: 'Top & Bottom Sheet Radius 32px with 0 15px 75px rgba(0,0,0,0.18) elevation shadow',
  },
  {
    id: 'sh-grabber',
    category: 'Grabber & Toolbar',
    figmaProperty: 'Grabber & Toolbar - Top',
    cssVar: '--si-sheet-grabber-width / toolbar-height',
    lightValue: '60×4px grabber (top 6px) · 54px toolbar',
    darkValue: '60×4px grabber (top 6px) · 54px toolbar',
    note: '10px L/R/B toolbar padding with 44×44px leading Close and trailing Prominent orbs',
  },
  {
    id: 'sh-type',
    category: 'Typography',
    figmaProperty: 'Subheadline/Semibold & Caption 1/Medium',
    cssVar: '--si-sf-pro',
    lightValue: 'Title 15/20px 590 · Subtitle 12/16px 510',
    darkValue: 'Title 15/20px 590 · Subtitle 12/16px 510',
    note: 'Centered two-line header stack with -0.23px Title tracking',
  },
  {
    id: 'sh-colors',
    category: 'Colors',
    figmaProperty: 'Backgrounds/Primary - Elevated & Accents/Blue',
    cssVar: '--si-sheet-bg / accent',
    lightValue: '#FFFFFF · Grabber #CCC · Accent #0088FF',
    darkValue: '#1C1C1E · Grabber 0.32 · Accent #0A84FF',
    note: 'Includes SheetModal overlay wrapper with Esc and backdrop click dismissal',
  },
]);
