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
  TabBarIconSource,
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
  DEFAULT_CUSTOM_WINDOW_BOUNDS,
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
  resolveWindowSize,
} from './window/windowTokens';
export type {
  WindowConfig,
  WindowDimensionRange,
  WindowMode,
  WindowSizeBounds,
  WindowSurface,
  WindowSymbolName,
  WindowTokenSpecItem,
  WindowType,
} from './window/windowTokens';

export {
  BUTTON_ACCENT_COLORS,
  BUTTON_DESTRUCTIVE_COLOR,
  BUTTON_SIZE_METRICS,
  BUTTON_TOKEN_CATALOG,
  FIGMA_BUTTON_ARCHETYPES,
  FIGMA_BUTTON_DEFAULTS,
  FIGMA_BUTTON_GLASS_DEFAULTS,
  clampButtonLabel,
  generateButtonCssTokens,
  generateButtonJsx,
  hasCustomButtonGlass,
  isGlassButtonStyle,
  resolveButtonAccentColors,
} from './button/buttonTokens';
export type {
  ButtonAccentPreset,
  ButtonArchetypePresetId,
  ButtonConfig,
  ButtonIconSource,
  ButtonLabelStyle,
  ButtonMode,
  ButtonSize,
  ButtonSizeMetrics,
  ButtonStyle,
  ButtonSymbolName,
  ButtonTokenSpecItem,
} from './button/buttonTokens';

export {
  FIGMA_SCROLLBAR_ARCHETYPES,
  FIGMA_SCROLLBAR_COLORS,
  FIGMA_SCROLLBAR_DEFAULTS,
  FIGMA_SCROLLBAR_DIMENSIONS,
  SCROLLBAR_TOKEN_CATALOG,
  clampScrollbarLength,
  clampScrollbarPageScale,
  clampScrollbarProgress,
  computeScrollbarGeometry,
  formatScrollbarPageLabel,
  formatScrollbarPositionLabel,
  generateScrollbarCssTokens,
  generateScrollbarJsx,
  resolveScrollbarProgressFromPointer,
} from './scrollbar/scrollbarTokens';
export type {
  ScrollbarAppearance,
  ScrollbarArchetypePreset,
  ScrollbarArchetypePresetId,
  ScrollbarConfig,
  ScrollbarDimensions,
  ScrollbarGeometry,
  ScrollbarMode,
  ScrollbarOrientation,
  ScrollbarTokenSpecItem,
} from './scrollbar/scrollbarTokens';

export {
  COMBO_BOX_TOKEN_CATALOG,
  DEFAULT_COMBO_BOX_OPTIONS,
  FIGMA_COMBO_BOX_COLORS,
  FIGMA_COMBO_BOX_DEFAULTS,
  FIGMA_COMBO_BOX_DIMENSIONS,
  FIGMA_COMBO_BOX_GLASS_DEFAULTS,
  addComboBoxOption,
  clampComboBoxWidth,
  filterComboBoxOptions,
  generateComboBoxCssTokens,
  generateComboBoxJsx,
  moveComboBoxOption,
  removeComboBoxOption,
  resolveNextHighlightIndex,
  updateComboBoxOption,
} from './combo-box/comboBoxTokens';
export type {
  ComboBoxConfig,
  ComboBoxDimensions,
  ComboBoxMenuSurface,
  ComboBoxMode,
  ComboBoxOption,
  ComboBoxStatePreview,
  ComboBoxTokenSpecItem,
} from './combo-box/comboBoxTokens';

export {
  FIGMA_SEARCH_BAR_ARCHETYPES,
  FIGMA_SEARCH_BAR_COLORS,
  FIGMA_SEARCH_BAR_DEFAULTS,
  FIGMA_SEARCH_BAR_GLASS_DEFAULTS,
  SEARCH_BAR_TOKEN_CATALOG,
  SEARCH_BAR_VARIANT_METRICS,
  clampSearchBarWidth,
  generateSearchBarCssTokens,
  generateSearchBarJsx,
  resolveSearchBarTotalWidth,
} from './search-bar/searchBarTokens';
export type {
  SearchBarArchetypePreset,
  SearchBarArchetypePresetId,
  SearchBarConfig,
  SearchBarMode,
  SearchBarTokenSpecItem,
  SearchBarVariant,
  SearchBarVariantMetrics,
} from './search-bar/searchBarTokens';

export {
  FIGMA_STEPPER_ARCHETYPES,
  FIGMA_STEPPER_COLORS,
  FIGMA_STEPPER_DEFAULTS,
  FIGMA_STEPPER_GLASS_DEFAULTS,
  STEPPER_TOKEN_CATALOG,
  STEPPER_VARIANT_METRICS,
  clampStepperValue,
  clampStepperWidth,
  generateStepperCssTokens,
  generateStepperJsx,
  getStepPrecision,
  roundToStepPrecision,
  stepStepperValue,
} from './stepper/stepperTokens';
export type {
  StepperArchetypePreset,
  StepperArchetypePresetId,
  StepperConfig,
  StepperMode,
  StepperTokenSpecItem,
  StepperVariant,
  StepperVariantMetrics,
} from './stepper/stepperTokens';

export {
  DEFAULT_POPUP_BUTTON_OPTIONS,
  FIGMA_POPUP_BUTTON_ARCHETYPES,
  FIGMA_POPUP_BUTTON_COLORS,
  FIGMA_POPUP_BUTTON_DEFAULTS,
  FIGMA_POPUP_BUTTON_GLASS_DEFAULTS,
  POPUP_BUTTON_TOKEN_CATALOG,
  POPUP_BUTTON_VARIANT_METRICS,
  addPopupOption,
  clampPopupButtonWidth,
  generatePopupButtonCssTokens,
  generatePopupButtonJsx,
  movePopupOption,
  removePopupOption,
  resolveNextPopupOptionIndex,
  updatePopupOption,
} from './popup-button/popupButtonTokens';
export type {
  PopupButtonArchetypePreset,
  PopupButtonArchetypePresetId,
  PopupButtonConfig,
  PopupButtonMenuSurface,
  PopupButtonMode,
  PopupButtonOption,
  PopupButtonTokenSpecItem,
  PopupButtonVariant,
  PopupButtonVariantMetrics,
} from './popup-button/popupButtonTokens';

export {
  DEFAULT_CHECKBOX_ITEMS,
  DEFAULT_RADIO_OPTIONS,
  FIGMA_SELECTION_CONTROLS_COLORS,
  FIGMA_SELECTION_CONTROLS_DEFAULTS,
  FIGMA_SELECTION_CONTROLS_DIMENSIONS,
  SELECTION_ACCENT_COLORS,
  SELECTION_CONTROLS_TOKEN_CATALOG,
  addCheckboxItem,
  addRadioOption,
  clampSelectionSpacing,
  generateSelectionControlsCssTokens,
  generateSelectionControlsJsx,
  removeCheckboxItem,
  removeRadioOption,
  resolveCheckboxNextState,
  resolveNextRadioOptionId,
  toggleCheckboxItem,
} from './selection-controls/selectionControlsTokens';
export type {
  SelectionControlAccent,
  SelectionControlMode,
  SelectionControlsConfig,
  SelectionControlsTokenSpecItem,
  SelectionOption,
} from './selection-controls/selectionControlsTokens';

export {
  FIGMA_NOTIFICATION_COLORS,
  FIGMA_NOTIFICATION_DEFAULTS,
  FIGMA_NOTIFICATION_DIMENSIONS,
  FIGMA_NOTIFICATION_GLASS_DEFAULTS,
  NOTIFICATION_TOKEN_CATALOG,
  clampNotificationRadius,
  clampNotificationStack,
  clampNotificationWidth,
  generateNotificationCssTokens,
  generateNotificationJsx,
} from './notification/notificationTokens';
export type {
  NotificationConfig,
  NotificationIconPreset,
  NotificationMode,
  NotificationStackCount,
  NotificationTokenSpecItem,
} from './notification/notificationTokens';

export {
  FIGMA_SPINNER_COLORS,
  FIGMA_SPINNER_DEFAULTS,
  SPINNER_BLADE_OPACITIES,
  SPINNER_SIZE_METRICS,
  SPINNER_TOKEN_CATALOG,
  generateSpinnerCssTokens,
  generateSpinnerJsx,
  getSpinnerBladeGeometries,
} from './spinner/spinnerTokens';
export type {
  SpinnerConfig,
  SpinnerMode,
  SpinnerSize,
  SpinnerSizeMetrics,
  SpinnerTokenSpecItem,
} from './spinner/spinnerTokens';

export {
  FIGMA_PROGRESS_BAR_COLORS,
  FIGMA_PROGRESS_BAR_DEFAULTS,
  FIGMA_PROGRESS_BAR_DIMENSIONS,
  PROGRESS_BAR_ACCENTS,
  PROGRESS_BAR_TOKEN_CATALOG,
  clampProgressValue,
  clampProgressWidth,
  generateProgressBarCssTokens,
  generateProgressBarJsx,
  progressToPercent,
} from './progress-bar/progressBarTokens';
export type {
  ProgressBarAccent,
  ProgressBarConfig,
  ProgressBarMode,
  ProgressBarTokenSpecItem,
} from './progress-bar/progressBarTokens';

export {
  FIGMA_TOOLTIP_COLORS,
  FIGMA_TOOLTIP_DEFAULTS,
  FIGMA_TOOLTIP_DIMENSIONS,
  TOOLTIP_TOKEN_CATALOG,
  clampTooltipDelay,
  generateTooltipCssTokens,
  generateTooltipJsx,
} from './tooltip/tooltipTokens';
export type {
  TooltipConfig,
  TooltipMode,
  TooltipPlacement,
  TooltipTokenSpecItem,
} from './tooltip/tooltipTokens';

export {
  FIGMA_POPOVER_COLORS,
  FIGMA_POPOVER_DEFAULTS,
  FIGMA_POPOVER_DIMENSIONS,
  POPOVER_TOKEN_CATALOG,
  clampPopoverDimension,
  clampPopoverRadius,
  generatePopoverCssTokens,
  generatePopoverJsx,
} from './popover/popoverTokens';
export type {
  PopoverArrowPosition,
  PopoverConfig,
  PopoverEdge,
  PopoverMode,
  PopoverTokenSpecItem,
} from './popover/popoverTokens';

export {
  FIGMA_SHEET_COLORS,
  FIGMA_SHEET_DEFAULTS,
  FIGMA_SHEET_DIMENSIONS,
  SHEET_TOKEN_CATALOG,
  clampSheetHeight,
  clampSheetRadius,
  clampSheetWidth,
  generateSheetCssTokens,
  generateSheetJsx,
} from './sheet/sheetTokens';
export type {
  SheetConfig,
  SheetMode,
  SheetSizePreset,
  SheetTokenSpecItem,
} from './sheet/sheetTokens';

export {
  ALERT_TOKEN_CATALOG,
  FIGMA_ALERT_COLORS,
  FIGMA_ALERT_DEFAULTS,
  FIGMA_ALERT_DIMENSIONS,
  addAlertAction,
  clampAlertRadius,
  clampAlertWidth,
  generateAlertCssTokens,
  generateAlertJsx,
  moveAlertAction,
  removeAlertAction,
  updateAlertAction,
} from './alert/alertTokens';
export type {
  AlertAction,
  AlertActionRole,
  AlertButtonLayout,
  AlertConfig,
  AlertMode,
  AlertTextFieldSpec,
  AlertTokenSpecItem,
} from './alert/alertTokens';

export {
  COLOR_SCHEME_TOKEN_CATALOG,
  FIGMA_COLOR_SCHEME_DEFAULTS,
  FIGMA_COLOR_SCHEME_FRAME_ID,
  FIGMA_COLOR_SCHEME_GROUPS,
  FIGMA_COLOR_SCHEME_PALETTE,
  FIGMA_COLOR_SCHEME_TOKENS,
  clampColorSchemeSwatchSize,
  computeContrastRatio,
  filterColorSchemeTokens,
  formatColorTokenValue,
  generateColorSchemeCssVariables,
  generateColorSchemeJsx,
  getColorSchemeGroup,
  getColorSchemeToken,
  getWcagGrade,
  resolveColorSchemeValue,
  rgbaToCssString,
  rgbaToHex,
} from './color-scheme/colorSchemeTokens';
export type {
  ColorSchemeConfig,
  ColorSchemeFormat,
  ColorSchemeGroupId,
  ColorSchemeGroupSpec,
  ColorSchemeMode,
  ColorSchemeStageView,
  ColorSchemeSurface,
  ColorSchemeTokenSpec,
  ColorSchemeTokenSpecItem,
  RgbaTuple,
} from './color-scheme/colorSchemeTokens';

export {
  FIGMA_TEXT_FIELD_ARCHETYPES,
  FIGMA_TEXT_FIELD_COLORS,
  FIGMA_TEXT_FIELD_DEFAULTS,
  TEXT_FIELD_TOKEN_CATALOG,
  TEXT_FIELD_VARIANT_METRICS,
  clampTextFieldWidth,
  generateTextFieldCssTokens,
  generateTextFieldJsx,
  resolveTextFieldContainerHeight,
  resolveTextFieldVisualState,
} from './text-field/textFieldTokens';
export type {
  TextFieldArchetypePreset,
  TextFieldConfig,
  TextFieldMode,
  TextFieldRowSpec,
  TextFieldTokenSpecItem,
  TextFieldVariant,
  TextFieldVariantMetrics,
} from './text-field/textFieldTokens';

export const SLIGHTLY_IOS_COMPONENTS = Object.freeze([
  'action-sheet',
  'context-menu',
  'slider',
  'toggle-switch',
  'tab-bar',
  'typography',
  'segmented-control',
  'window',
  'button',
  'scrollbar',
  'combo-box',
  'search-bar',
  'stepper',
  'popup-button',
  'selection-controls',
  'notification',
  'spinner',
  'progress-bar',
  'tooltip',
  'popover',
  'sheet',
  'alert',
  'color-scheme',
  'text-field',
] as const);
