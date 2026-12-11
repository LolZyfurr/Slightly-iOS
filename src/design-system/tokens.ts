/**
 * Slightly iOS Design System — Pure Design Tokens & Generators (Zero-React / Node-safe)
 *
 * Safe to import in Node.js scripts, Electron main process, SSR build tools,
 * and design-token pipelines without React or DOM dependencies.
 */

export * from './shared/glassTokens';

export {
  FIGMA_ACTION_SHEET_DEFAULTS,
  FIGMA_TOKEN_CATALOG,
  generateActionSheetJsx,
  generateActionSheetCssTokens,
  addActionItem,
  updateActionItem,
  removeActionItem,
  moveActionItem,
} from './action-sheet/figmaTokens';
export type {
  ActionSheetMode,
  ActionSheetActionRole,
  ActionSheetAction,
  ActionSheetConfig,
  FigmaTokenReference,
} from './action-sheet/figmaTokens';

export {
  FIGMA_CONTEXT_MENU_DEFAULTS,
  CONTEXT_MENU_TOKEN_CATALOG,
  generateContextMenuJsx,
  generateContextMenuCssTokens,
  addMenuEntry,
  updateMenuEntry,
  removeMenuEntry,
  moveMenuEntry,
  updateControlAction,
} from './context-menu/contextMenuTokens';
export type {
  ContextMenuMode,
  ContextMenuAlignment,
  ContextMenuSide,
  ContextMenuItemState,
  ContextMenuIconName,
  ContextMenuControlAction,
  ContextMenuSubmenuItem,
  ContextMenuEntry,
  ContextMenuConfig,
  ContextMenuTokenReference,
} from './context-menu/contextMenuTokens';

export {
  FIGMA_SLIDER_DEFAULTS,
  SLIDER_ACCENT_COLORS,
  SLIDER_SYMBOL_PRESETS,
  SLIDER_TOKEN_CATALOG,
  clampSliderValue,
  snapSliderValue,
  sliderValueToPercent,
  generateSliderJsx,
  generateSliderCssTokens,
} from './slider/sliderTokens';
export type {
  SliderAccentPreset,
  SliderConfig,
  SliderMode,
  SliderSymbolPreset,
  SliderTokenReference,
  SliderVisualState,
} from './slider/sliderTokens';

export {
  FIGMA_TOGGLE_SWITCH_DEFAULTS,
  TOGGLE_ACCENT_COLORS,
  TOGGLE_SWITCH_TOKEN_CATALOG,
  resolveToggleNextChecked,
  generateToggleSwitchJsx,
  generateToggleSwitchCssTokens,
} from './toggle-switch/toggleSwitchTokens';
export type {
  ToggleAccentPreset,
  ToggleSwitchConfig,
  ToggleSwitchMode,
  ToggleSwitchTokenReference,
  ToggleSwitchVisualState,
} from './toggle-switch/toggleSwitchTokens';

export {
  FIGMA_TAB_BAR_DEFAULTS,
  FIGMA_TAB_BAR_GLASS_DEFAULTS,
  TAB_BAR_TOKEN_CATALOG,
  hasCustomTabBarGlass,
  setTabBarCount,
  addTabItem,
  updateTabItem,
  removeTabItem,
  moveTabItem,
  generateTabBarJsx,
  generateTabBarCssTokens,
} from './tab-bar/tabBarTokens';
export type {
  TabBarConfig,
  TabBarIconName,
  TabBarItem,
  TabBarMode,
  TabBarOrientation,
  TabBarTokenReference,
  TabBarType,
} from './tab-bar/tabBarTokens';

export {
  FIGMA_SF_PRO_STACK,
  FIGMA_TYPOGRAPHY_DEFAULTS,
  FIGMA_TYPOGRAPHY_SCALES,
  FIGMA_TYPOGRAPHY_STYLES,
  TYPOGRAPHY_TOKEN_CATALOG,
  clampTypographyScaleFactor,
  filterTypographyStyles,
  formatLetterSpacing,
  generateTypographyCssTokens,
  generateTypographyJsx,
  getAvailableVariantsForScale,
  getTypographyCssStyle,
  getTypographyScaleSpec,
  getTypographyStyle,
  resolveTypographyColorValue,
  resolveVariantForScale,
} from './typography/typographyTokens';
export type {
  TypographyAlign,
  TypographyColor,
  TypographyConfig,
  TypographyElement,
  TypographyScale,
  TypographyScaleSpec,
  TypographyStageView,
  TypographyStyleSpec,
  TypographySurface,
  TypographyTokenSpecItem,
  TypographyVariant,
} from './typography/typographyTokens';

export {
  FIGMA_SEGMENTED_CONTROL_COLORS,
  FIGMA_SEGMENTED_CONTROL_DEFAULTS,
  SEGMENTED_CONTROL_SIZE_METRICS,
  SEGMENTED_CONTROL_TOKEN_CATALOG,
  addSegmentOption,
  clampSegmentWidth,
  generateSegmentedControlCssTokens,
  generateSegmentedControlJsx,
  moveSegmentOption,
  removeSegmentOption,
  resolveSegmentIndexFromRatio,
  setSegmentCount,
  updateSegmentOption,
} from './segmented-control/segmentedControlTokens';
export type {
  SegmentedControlConfig,
  SegmentedControlMode,
  SegmentedControlOption,
  SegmentedControlSize,
  SegmentedControlSizeMetrics,
  SegmentedControlSurface,
  SegmentedControlTokenSpecItem,
} from './segmented-control/segmentedControlTokens';

export {
  FIGMA_WINDOW_COLORS,
  FIGMA_WINDOW_DEFAULTS,
  FIGMA_WINDOW_DIMENSIONS,
  WINDOW_TOKEN_CATALOG,
  clampWindowHeight,
  clampWindowRadius,
  clampWindowWidth,
  computeScrollbarThumbMetrics,
  generateWindowCssTokens,
  generateWindowJsx,
} from './window/windowTokens';
export type {
  WindowConfig,
  WindowMode,
  WindowSurface,
  WindowSymbolName,
  WindowTokenSpecItem,
  WindowType,
} from './window/windowTokens';

export const SLIGHTLY_IOS_COMPONENTS = Object.freeze([
  'action-sheet',
  'context-menu',
  'slider',
  'toggle-switch',
  'tab-bar',
  'typography',
  'segmented-control',
  'window',
] as const);
