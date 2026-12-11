import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
} from '../shared/glassTokens';

export type WindowMode = 'light' | 'dark';
export type WindowType = 'default-title' | 'sidebar' | 'toolbar' | 'frameless';
export type WindowSurface = 'solid' | 'glass';
export type WindowSymbolName = 'folder' | 'document' | 'terminal' | 'layers' | 'sparkles';

export interface WindowConfig {
  title: string;
  subtitle: string;
  showSubtitle: boolean;
  edited: boolean;
  showSymbol: boolean;
  symbol: WindowSymbolName;
  mode: WindowMode;
  active: boolean;
  windowType: WindowType;
  surface: WindowSurface;
  width: number;
  height: number;
  cornerRadius: number;
  showScrollbar: boolean;
  electronDragRegion: boolean;
  glass: FigmaGlassTokens;
}

/**
 * Exact geometry and color variables extracted from Slightly iOS Figma node 56:5129
 * ("Windows - Composed").
 */
export const FIGMA_WINDOW_DIMENSIONS = Object.freeze({
  width: 840,
  height: 400,
  cornerRadius: 16,
  titleBarHeight: 32,
  titleBarPadding: 8,
  titleBarGap: 16,
  trafficLightSize: 14,
  trafficLightGap: 9,
  contentPadding: 20,
  scrollbarTrackWidth: 12,
  scrollbarThumbWidth: 6,
  scrollEdgeBlurPx: 6,
});

export const FIGMA_WINDOW_COLORS = Object.freeze({
  light: {
    windowBackground: '#FFFFFF', // Variable: Window Background
    titleBarFill: 'rgba(255, 255, 255, 0.85)', // Scroll Edge Effect - Hard
    titleBarBorder: 'rgba(0, 0, 0, 0.05)', // 0.67px bottom hairline
    sidebarFill: 'rgba(244, 245, 248, 0.84)',
    labelPrimary: 'rgba(0, 0, 0, 0.85)', // Variable: Labels/Primary (opacity 0.85)
    labelInactive: 'rgba(0, 0, 0, 0.36)',
    subtitle: '#999999', // rgb(0.6, 0.6, 0.6)
    scrollbarThumb: 'rgba(0, 0, 0, 0.5)', // Variable: Miscellaneous/Scrollbar
    shadowActive: '0 18px 54px rgba(0, 0, 0, 0.30), 0 0 1px rgba(0, 0, 0, 0.80)',
    shadowInactive: '0 10px 28px rgba(0, 0, 0, 0.14), 0 0 1px rgba(0, 0, 0, 0.38)',
    inactiveControlFill: 'rgba(0, 0, 0, 0.13)',
    inactiveControlBorder: 'rgba(0, 0, 0, 0.08)',
  },
  dark: {
    windowBackground: '#1E1E22',
    titleBarFill: 'rgba(30, 30, 34, 0.84)',
    titleBarBorder: 'rgba(255, 255, 255, 0.08)',
    sidebarFill: 'rgba(24, 24, 28, 0.88)',
    labelPrimary: 'rgba(255, 255, 255, 0.88)',
    labelInactive: 'rgba(255, 255, 255, 0.38)',
    subtitle: 'rgba(255, 255, 255, 0.48)',
    scrollbarThumb: 'rgba(255, 255, 255, 0.42)',
    shadowActive:
      '0 22px 60px rgba(0, 0, 0, 0.58), 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 0 1px rgba(0, 0, 0, 0.9)',
    shadowInactive:
      '0 12px 32px rgba(0, 0, 0, 0.34), 0 0 0 0.5px rgba(255, 255, 255, 0.1)',
    inactiveControlFill: 'rgba(255, 255, 255, 0.16)',
    inactiveControlBorder: 'rgba(255, 255, 255, 0.1)',
  },
});

export const FIGMA_WINDOW_DEFAULTS: Readonly<WindowConfig> = Object.freeze<WindowConfig>({
  title: 'Title',
  subtitle: 'Subtitle',
  showSubtitle: false,
  edited: false,
  showSymbol: false,
  symbol: 'document',
  mode: 'light',
  active: true,
  windowType: 'default-title',
  surface: 'solid',
  width: 840,
  height: 400,
  cornerRadius: 16,
  showScrollbar: true,
  electronDragRegion: true,
  glass: { ...FIGMA_GLASS_DEFAULTS },
});

export function clampWindowWidth(width: number): number {
  if (!Number.isFinite(width)) return 840;
  return Math.round(Math.min(1080, Math.max(320, width)));
}

export function clampWindowHeight(height: number): number {
  if (!Number.isFinite(height)) return 400;
  return Math.round(Math.min(720, Math.max(220, height)));
}

export function clampWindowRadius(radius: number): number {
  if (!Number.isFinite(radius)) return 16;
  return Math.round(Math.min(32, Math.max(0, radius)));
}

export function computeScrollbarThumbMetrics(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
  trackHeight: number
): { visible: boolean; thumbHeight: number; thumbTop: number } {
  if (
    !Number.isFinite(scrollHeight) ||
    !Number.isFinite(clientHeight) ||
    !Number.isFinite(trackHeight) ||
    scrollHeight <= clientHeight ||
    trackHeight <= 0
  ) {
    return { visible: false, thumbHeight: 0, thumbTop: 0 };
  }

  const ratio = clientHeight / scrollHeight;
  const minThumb = Math.min(36, trackHeight * 0.4);
  const thumbHeight = Math.max(minThumb, Math.round(trackHeight * ratio));
  const maxScroll = Math.max(1, scrollHeight - clientHeight);
  const clampedScroll = Math.min(maxScroll, Math.max(0, scrollTop));
  const maxThumbTop = Math.max(0, trackHeight - thumbHeight);
  const thumbTop = Math.round((clampedScroll / maxScroll) * maxThumbTop);

  return { visible: true, thumbHeight, thumbTop };
}

export function generateWindowJsx(config: WindowConfig): string {
  const props: string[] = [`title=${JSON.stringify(config.title)}`];

  if (config.showSubtitle) {
    props.push(`subtitle=${JSON.stringify(config.subtitle)}`);
    props.push(`showSubtitle`);
  }
  if (config.edited) props.push(`edited`);
  if (config.showSymbol) {
    props.push(`showSymbol`);
    props.push(`symbol="${config.symbol}"`);
  }
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (!config.active) props.push(`active={false}`);
  if (config.windowType !== 'default-title') props.push(`windowType="${config.windowType}"`);
  if (config.surface !== 'solid') props.push(`surface="${config.surface}"`);
  if (config.width !== 840) props.push(`width={${clampWindowWidth(config.width)}}`);
  if (config.height !== 400) props.push(`height={${clampWindowHeight(config.height)}}`);
  if (config.cornerRadius !== 16) {
    props.push(`cornerRadius={${clampWindowRadius(config.cornerRadius)}}`);
  }
  if (!config.showScrollbar) props.push(`showScrollbar={false}`);
  if (config.electronDragRegion) props.push(`electronDragRegion`);

  return `import { Window } from 'slightly-ios';

export function DesktopAppShell() {
  return (
    <Window
      ${props.join('\n      ')}
      onClose={() => window.electronAPI?.close()}
      onMinimize={() => window.electronAPI?.minimize()}
      onZoom={() => window.electronAPI?.toggleMaximize()}
    >
      <p>Window content slot (20px Figma padding)</p>
    </Window>
  );
}`;
}

export function generateWindowCssTokens(config: WindowConfig): string {
  const palette = FIGMA_WINDOW_COLORS[config.mode];
  return `/* Slightly iOS Window — Figma Node 56:5129 ("Windows - Composed", ${config.mode}) */
:root {
  --si-window-width: ${clampWindowWidth(config.width)}px;
  --si-window-height: ${clampWindowHeight(config.height)}px;
  --si-window-radius: ${clampWindowRadius(config.cornerRadius)}px;
  --si-window-bg: ${palette.windowBackground};
  --si-window-shadow-active: ${palette.shadowActive};
  --si-window-shadow-inactive: ${palette.shadowInactive};

  /* Title Bar & Scroll Edge Effect - Hard */
  --si-window-titlebar-height: 32px;
  --si-window-titlebar-bg: ${palette.titleBarFill};
  --si-window-titlebar-border: 0.67px solid ${palette.titleBarBorder};
  --si-window-titlebar-blur: 6px;
  --si-window-title-color: ${palette.labelPrimary};
  --si-window-subtitle-color: ${palette.subtitle};

  /* Traffic Light Controls & Vertical Scrollbar */
  --si-window-control-size: 14px;
  --si-window-control-gap: 9px;
  --si-window-content-padding: 20px;
  --si-window-scrollbar-width: 12px;
  --si-window-scrollbar-thumb: ${palette.scrollbarThumb};
}`;
}

export interface WindowTokenSpecItem {
  readonly id: string;
  readonly category: 'Shell' | 'Title Bar' | 'Traffic Lights' | 'Scrollbar';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const WINDOW_TOKEN_CATALOG: readonly WindowTokenSpecItem[] = Object.freeze([
  {
    id: 'win-dimensions',
    category: 'Shell',
    figmaProperty: 'Windows - Composed · Frame',
    cssVar: '--si-window-width / --si-window-height',
    lightValue: '840px × 400px · r:16px',
    darkValue: '840px × 400px · r:16px',
    note: 'Continuous 16px corner radius (0.60 smoothing) with clip-content overflow',
  },
  {
    id: 'win-bg',
    category: 'Shell',
    figmaProperty: 'Window Background',
    cssVar: '--si-window-bg',
    lightValue: '#FFFFFF',
    darkValue: '#1E1E22',
    note: 'Primary window canvas fill; switchable to liquidglass.dev vibrancy',
  },
  {
    id: 'win-elevation',
    category: 'Shell',
    figmaProperty: 'DROP_SHADOW (Dual Layer)',
    cssVar: '--si-window-shadow-active',
    lightValue: '0 18px 54px rgba(0,0,0,0.30) + 1px 0.80 rim',
    darkValue: '0 22px 60px rgba(0,0,0,0.58) + 0.5px glass rim',
    note: 'Active desktop depth softens automatically when Active is False',
  },
  {
    id: 'win-titlebar',
    category: 'Title Bar',
    figmaProperty: 'Scroll Edge Effect - Hard',
    cssVar: '--si-window-titlebar-bg / blur',
    lightValue: 'rgba(255,255,255,0.85) · blur(6px) · 0.67px line',
    darkValue: 'rgba(30,30,34,0.84) · blur(6px) · 0.67px line',
    note: '32px hard frosted edge bar with 8px padding and 16px control-to-title gap',
  },
  {
    id: 'win-title-type',
    category: 'Title Bar',
    figmaProperty: 'Labels/Primary · Title & Subtitle',
    cssVar: '--si-window-title-color / --si-window-subtitle-color',
    lightValue: 'SF Pro 700 13/15 (0.85) · Sub 510 11/13 #999',
    darkValue: 'SF Pro 700 13/15 (0.88) · Sub 510 11/13 0.48',
    note: 'Supports optional leading SF symbol (15px 590) and "— Edited" status suffix',
  },
  {
    id: 'win-controls',
    category: 'Traffic Lights',
    figmaProperty: 'Window Controls (Close / Min / Zoom)',
    cssVar: '--si-window-control-size / --si-window-control-gap',
    lightValue: '14px × 14px · 9px gap · 8px trailing pad',
    darkValue: '14px × 14px · 9px gap · 8px trailing pad',
    note: 'Jewel-shaded Close (#FA9891), Minimize (#FFDA66), Zoom (#ADE392) orbs with hover glyphs',
  },
  {
    id: 'win-scrollbar',
    category: 'Scrollbar',
    figmaProperty: 'Miscellaneous/Scrollbar · Vertical',
    cssVar: '--si-window-scrollbar-width / thumb',
    lightValue: '12px lane · 6px pill · rgba(0,0,0,0.50)',
    darkValue: '12px lane · 6px pill · rgba(255,255,255,0.42)',
    note: 'Full-capsule vertical indicator synced to Content Area scroll position',
  },
  {
    id: 'win-content-pad',
    category: 'Shell',
    figmaProperty: 'Content Area · SLOT',
    cssVar: '--si-window-content-padding',
    lightValue: '20px all sides',
    darkValue: '20px all sides',
    note: 'Scrollable application body slot with optional Electron drag-region title bar',
  },
]);
