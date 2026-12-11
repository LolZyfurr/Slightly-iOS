/**
 * Slightly iOS Design System
 *
 * Unified entry point for Web (jsDelivr / Vite / ESM), Node.js (SSR & Tokens),
 * and Electron (Main, Preload & Renderer).
 */

export * from './tokens';

export { ActionSheet, ActionSheetModal } from './action-sheet/ActionSheet';
export type { ActionSheetProps, ActionSheetModalProps } from './action-sheet/ActionSheet';
export { LiquidGlassSurface } from './action-sheet/LiquidGlassSurface';
export type { LiquidGlassSurfaceProps } from './action-sheet/LiquidGlassSurface';

export { ContextMenu, ContextMenuOverlay, CONTEXT_MENU_ICONS } from './context-menu/ContextMenu';
export type {
  ContextMenuProps,
  ContextMenuOverlayProps,
  ContextMenuSelectionEvent,
} from './context-menu/ContextMenu';

export { Slider } from './slider/Slider';
export type { SliderProps } from './slider/Slider';

export { ToggleSwitch } from './toggle-switch/ToggleSwitch';
export type { ToggleSwitchProps } from './toggle-switch/ToggleSwitch';

export { TabBar, TAB_BAR_ICONS } from './tab-bar/TabBar';
export type { TabBarProps } from './tab-bar/TabBar';

export { Typography } from './typography/Typography';
export type { TypographyProps } from './typography/Typography';

export { SegmentedControl } from './segmented-control/SegmentedControl';
export type { SegmentedControlProps } from './segmented-control/SegmentedControl';

export { Window } from './window/Window';
export type { WindowProps } from './window/Window';

export {
  DEFAULTS as LIQUID_GLASS_DEFAULTS,
  engine as LIQUID_GLASS_ENGINE,
  reducedMotion,
  renderLensMap,
  createGlass,
  createSpring,
} from '../lib/liquid-glass';
export type {
  LiquidGlassParams,
  CreateGlassOptions,
  LiquidGlassInstance,
  LensMapResult,
  SpringOptions,
  SpringInstance,
} from '../lib/liquid-glass';
