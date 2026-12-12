import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type TooltipMode = SlightlySurfaceMode;
export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipConfig {
  label: string;
  shortcut: string;
  showShortcut: boolean;
  placement: TooltipPlacement;
  mode: TooltipMode;
  delayMs: number;
  alwaysVisiblePreview: boolean;
}

export const FIGMA_TOOLTIP_DIMENSIONS = Object.freeze({
  minWidth: 49,
  minHeight: 18,
  paddingTop: 3,
  paddingRight: 6,
  paddingBottom: 2,
  paddingLeft: 6,
  cornerRadius: 6,
  strokeWeight: 0.6,
  fontSize: 11,
  lineHeight: 13,
  fontWeight: 510,
  blurRadius: 20,
});

export const FIGMA_TOOLTIP_COLORS = Object.freeze({
  light: Object.freeze({
    background: 'rgba(236, 236, 236, 0.88)',
    border: 'rgba(255, 255, 255, 0.55)',
    label: '#1A1A1A',
    shortcut: 'rgba(26, 26, 26, 0.58)',
    shadow: '0 2px 8px rgba(0, 0, 0, 0.20), 0 0 2px rgba(0, 0, 0, 0.40)',
  }),
  dark: Object.freeze({
    background: 'rgba(44, 44, 48, 0.88)',
    border: 'rgba(255, 255, 255, 0.16)',
    label: 'rgba(255, 255, 255, 0.92)',
    shortcut: 'rgba(235, 235, 245, 0.62)',
    shadow: '0 3px 10px rgba(0, 0, 0, 0.45), 0 0 2px rgba(0, 0, 0, 0.65)',
  }),
});

export const FIGMA_TOOLTIP_DEFAULTS: Readonly<TooltipConfig> = Object.freeze<TooltipConfig>({
  label: 'Tooltip',
  shortcut: '⌘K',
  showShortcut: false,
  placement: 'top',
  mode: 'light',
  delayMs: 250,
  alwaysVisiblePreview: true,
});

export function clampTooltipDelay(delayMs: number): number {
  if (!Number.isFinite(delayMs)) return 250;
  return Math.round(Math.min(1500, Math.max(0, delayMs)));
}

export function generateTooltipJsx(config: TooltipConfig): string {
  const props: string[] = [`label=${JSON.stringify(config.label)}`];
  if (config.showShortcut && config.shortcut.trim()) {
    props.push(`shortcut=${JSON.stringify(config.shortcut)}`);
  }
  if (config.placement !== 'top') props.push(`placement="${config.placement}"`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (clampTooltipDelay(config.delayMs) !== 250) {
    props.push(`delayMs={${clampTooltipDelay(config.delayMs)}}`);
  }

  return `import { Button, Tooltip } from 'slightly-ios';

export function TooltipExample() {
  return (
    <Tooltip
      ${props.join('\n      ')}
    >
      <Button label="Inspect" symbol="sparkles" labelStyle="title-and-icon" />
    </Tooltip>
  );
}`;
}

export function generateTooltipCssTokens(config: TooltipConfig): string {
  const colors = FIGMA_TOOLTIP_COLORS[config.mode];

  return `/* Slightly iOS Tooltip — Figma Node 63:3470 ("Tooltip", ${config.mode}) */
:root {
  --si-tooltip-padding: ${FIGMA_TOOLTIP_DIMENSIONS.paddingTop}px ${FIGMA_TOOLTIP_DIMENSIONS.paddingRight}px ${FIGMA_TOOLTIP_DIMENSIONS.paddingBottom}px ${FIGMA_TOOLTIP_DIMENSIONS.paddingLeft}px;
  --si-tooltip-radius: ${FIGMA_TOOLTIP_DIMENSIONS.cornerRadius}px;
  --si-tooltip-blur: ${FIGMA_TOOLTIP_DIMENSIONS.blurRadius}px;
  --si-tooltip-font-size: ${FIGMA_TOOLTIP_DIMENSIONS.fontSize}px;
  --si-tooltip-line-height: ${FIGMA_TOOLTIP_DIMENSIONS.lineHeight}px;
  --si-tooltip-font-weight: ${FIGMA_TOOLTIP_DIMENSIONS.fontWeight};

  /* Materials/Ultrathick */
  --si-tooltip-bg: ${colors.background};
  --si-tooltip-border: ${colors.border};
  --si-tooltip-text: ${colors.label};
  --si-tooltip-shadow: ${colors.shadow};
}`;
}

export interface TooltipTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Material' | 'Typography' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const TOOLTIP_TOKEN_CATALOG: readonly TooltipTokenSpecItem[] = Object.freeze([
  {
    id: 'tt-box',
    category: 'Geometry',
    figmaProperty: 'Tooltip (63:3470)',
    cssVar: '--si-tooltip-padding / radius',
    lightValue: 'min 49×18px · pad 3/6/2/6px · r:6px',
    darkValue: 'min 49×18px · pad 3/6/2/6px · r:6px',
    note: 'Hug-sized floating capsule anchored 8px off target element',
  },
  {
    id: 'tt-material',
    category: 'Material',
    figmaProperty: 'Materials/Ultrathick & Inner Stroke',
    cssVar: '--si-tooltip-blur / shadow',
    lightValue: 'blur(20–60px) · 0.6px stroke · dual shadow',
    darkValue: 'blur(20–60px) · 0.6px stroke · dual shadow',
    note: '0 2px 8px (0.20) + 0 0 2px (0.40) crisp hairline shadow',
  },
  {
    id: 'tt-type',
    category: 'Typography',
    figmaProperty: 'Label (I63:3470;4331:12213)',
    cssVar: '--si-tooltip-font-size / line-height',
    lightValue: 'SF Pro 510 · 11/13px · 0px tracking',
    darkValue: 'SF Pro 510 · 11/13px · 0px tracking',
    note: 'Optional keyboard shortcut hint rendered inline with tabular styling',
  },
  {
    id: 'tt-colors',
    category: 'Colors',
    figmaProperty: 'Labels - Vibrant/Primary',
    cssVar: '--si-tooltip-bg / text',
    lightValue: 'rgba(236,236,236,0.88) · #1A1A1A',
    darkValue: 'rgba(44,44,48,0.88) · rgba(255,255,255,0.92)',
    note: 'Vibrant Ultrathick translucent backing adapts to light and dark surfaces',
  },
]);
