/* Slightly iOS Design System v1.0.0 | https://github.com/LolZyfurr/Slightly-iOS */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/design-system/tokens.ts
var tokens_exports = {};
__export(tokens_exports, {
  ALERT_TOKEN_CATALOG: () => ALERT_TOKEN_CATALOG,
  BUTTON_ACCENT_COLORS: () => BUTTON_ACCENT_COLORS,
  BUTTON_DESTRUCTIVE_COLOR: () => BUTTON_DESTRUCTIVE_COLOR,
  BUTTON_SIZE_METRICS: () => BUTTON_SIZE_METRICS,
  BUTTON_TOKEN_CATALOG: () => BUTTON_TOKEN_CATALOG,
  COLOR_SCHEME_TOKEN_CATALOG: () => COLOR_SCHEME_TOKEN_CATALOG,
  COMBO_BOX_TOKEN_CATALOG: () => COMBO_BOX_TOKEN_CATALOG,
  CONTEXT_MENU_TOKEN_CATALOG: () => CONTEXT_MENU_TOKEN_CATALOG,
  DEFAULT_CHECKBOX_ITEMS: () => DEFAULT_CHECKBOX_ITEMS,
  DEFAULT_COMBO_BOX_OPTIONS: () => DEFAULT_COMBO_BOX_OPTIONS,
  DEFAULT_CUSTOM_WINDOW_BOUNDS: () => DEFAULT_CUSTOM_WINDOW_BOUNDS,
  DEFAULT_MENU_ENTRIES: () => DEFAULT_MENU_ENTRIES,
  DEFAULT_POPUP_BUTTON_OPTIONS: () => DEFAULT_POPUP_BUTTON_OPTIONS,
  DEFAULT_RADIO_OPTIONS: () => DEFAULT_RADIO_OPTIONS,
  DEFAULT_TOOLBAR_GROUP_ITEMS: () => DEFAULT_TOOLBAR_GROUP_ITEMS,
  DEFAULT_TOOLBAR_POPUP_OPTIONS: () => DEFAULT_TOOLBAR_POPUP_OPTIONS,
  DEFAULT_TOOLBAR_PULLDOWN_OPTIONS: () => DEFAULT_TOOLBAR_PULLDOWN_OPTIONS,
  DEFAULT_TOOLBAR_SEGMENTED_ITEMS: () => DEFAULT_TOOLBAR_SEGMENTED_ITEMS,
  FIGMA_ACTION_SHEET_DEFAULTS: () => FIGMA_ACTION_SHEET_DEFAULTS,
  FIGMA_ALERT_COLORS: () => FIGMA_ALERT_COLORS,
  FIGMA_ALERT_DEFAULTS: () => FIGMA_ALERT_DEFAULTS,
  FIGMA_ALERT_DIMENSIONS: () => FIGMA_ALERT_DIMENSIONS,
  FIGMA_BUTTON_ARCHETYPES: () => FIGMA_BUTTON_ARCHETYPES,
  FIGMA_BUTTON_DEFAULTS: () => FIGMA_BUTTON_DEFAULTS,
  FIGMA_BUTTON_GLASS_DEFAULTS: () => FIGMA_BUTTON_GLASS_DEFAULTS,
  FIGMA_COLOR_SCHEME_DEFAULTS: () => FIGMA_COLOR_SCHEME_DEFAULTS,
  FIGMA_COLOR_SCHEME_FRAME_ID: () => FIGMA_COLOR_SCHEME_FRAME_ID,
  FIGMA_COLOR_SCHEME_GROUPS: () => FIGMA_COLOR_SCHEME_GROUPS,
  FIGMA_COLOR_SCHEME_PALETTE: () => FIGMA_COLOR_SCHEME_PALETTE,
  FIGMA_COLOR_SCHEME_TOKENS: () => FIGMA_COLOR_SCHEME_TOKENS,
  FIGMA_COMBO_BOX_COLORS: () => FIGMA_COMBO_BOX_COLORS,
  FIGMA_COMBO_BOX_DEFAULTS: () => FIGMA_COMBO_BOX_DEFAULTS,
  FIGMA_COMBO_BOX_DIMENSIONS: () => FIGMA_COMBO_BOX_DIMENSIONS,
  FIGMA_COMBO_BOX_GLASS_DEFAULTS: () => FIGMA_COMBO_BOX_GLASS_DEFAULTS,
  FIGMA_CONTEXT_MENU_DEFAULTS: () => FIGMA_CONTEXT_MENU_DEFAULTS,
  FIGMA_GLASS_DEFAULTS: () => FIGMA_GLASS_DEFAULTS,
  FIGMA_MENU_COLORS: () => FIGMA_MENU_COLORS,
  FIGMA_MENU_DEFAULTS: () => FIGMA_MENU_DEFAULTS,
  FIGMA_MENU_GLASS_MATERIAL: () => FIGMA_MENU_GLASS_MATERIAL,
  FIGMA_MENU_METRICS: () => FIGMA_MENU_METRICS,
  FIGMA_NOTIFICATION_COLORS: () => FIGMA_NOTIFICATION_COLORS,
  FIGMA_NOTIFICATION_DEFAULTS: () => FIGMA_NOTIFICATION_DEFAULTS,
  FIGMA_NOTIFICATION_DIMENSIONS: () => FIGMA_NOTIFICATION_DIMENSIONS,
  FIGMA_NOTIFICATION_GLASS_DEFAULTS: () => FIGMA_NOTIFICATION_GLASS_DEFAULTS,
  FIGMA_POPOVER_COLORS: () => FIGMA_POPOVER_COLORS,
  FIGMA_POPOVER_DEFAULTS: () => FIGMA_POPOVER_DEFAULTS,
  FIGMA_POPOVER_DIMENSIONS: () => FIGMA_POPOVER_DIMENSIONS,
  FIGMA_POPUP_BUTTON_ARCHETYPES: () => FIGMA_POPUP_BUTTON_ARCHETYPES,
  FIGMA_POPUP_BUTTON_COLORS: () => FIGMA_POPUP_BUTTON_COLORS,
  FIGMA_POPUP_BUTTON_DEFAULTS: () => FIGMA_POPUP_BUTTON_DEFAULTS,
  FIGMA_POPUP_BUTTON_GLASS_DEFAULTS: () => FIGMA_POPUP_BUTTON_GLASS_DEFAULTS,
  FIGMA_PROGRESS_BAR_COLORS: () => FIGMA_PROGRESS_BAR_COLORS,
  FIGMA_PROGRESS_BAR_DEFAULTS: () => FIGMA_PROGRESS_BAR_DEFAULTS,
  FIGMA_PROGRESS_BAR_DIMENSIONS: () => FIGMA_PROGRESS_BAR_DIMENSIONS,
  FIGMA_SCROLLBAR_ARCHETYPES: () => FIGMA_SCROLLBAR_ARCHETYPES,
  FIGMA_SCROLLBAR_COLORS: () => FIGMA_SCROLLBAR_COLORS,
  FIGMA_SCROLLBAR_DEFAULTS: () => FIGMA_SCROLLBAR_DEFAULTS,
  FIGMA_SCROLLBAR_DIMENSIONS: () => FIGMA_SCROLLBAR_DIMENSIONS,
  FIGMA_SEARCH_BAR_ARCHETYPES: () => FIGMA_SEARCH_BAR_ARCHETYPES,
  FIGMA_SEARCH_BAR_COLORS: () => FIGMA_SEARCH_BAR_COLORS,
  FIGMA_SEARCH_BAR_DEFAULTS: () => FIGMA_SEARCH_BAR_DEFAULTS,
  FIGMA_SEARCH_BAR_GLASS_DEFAULTS: () => FIGMA_SEARCH_BAR_GLASS_DEFAULTS,
  FIGMA_SEGMENTED_CONTROL_COLORS: () => FIGMA_SEGMENTED_CONTROL_COLORS,
  FIGMA_SEGMENTED_CONTROL_DEFAULTS: () => FIGMA_SEGMENTED_CONTROL_DEFAULTS,
  FIGMA_SELECTION_CONTROLS_COLORS: () => FIGMA_SELECTION_CONTROLS_COLORS,
  FIGMA_SELECTION_CONTROLS_DEFAULTS: () => FIGMA_SELECTION_CONTROLS_DEFAULTS,
  FIGMA_SELECTION_CONTROLS_DIMENSIONS: () => FIGMA_SELECTION_CONTROLS_DIMENSIONS,
  FIGMA_SF_PRO_STACK: () => FIGMA_SF_PRO_STACK,
  FIGMA_SHEET_COLORS: () => FIGMA_SHEET_COLORS,
  FIGMA_SHEET_DEFAULTS: () => FIGMA_SHEET_DEFAULTS,
  FIGMA_SHEET_DIMENSIONS: () => FIGMA_SHEET_DIMENSIONS,
  FIGMA_SLIDER_DEFAULTS: () => FIGMA_SLIDER_DEFAULTS,
  FIGMA_SPINNER_COLORS: () => FIGMA_SPINNER_COLORS,
  FIGMA_SPINNER_DEFAULTS: () => FIGMA_SPINNER_DEFAULTS,
  FIGMA_STEPPER_ARCHETYPES: () => FIGMA_STEPPER_ARCHETYPES,
  FIGMA_STEPPER_COLORS: () => FIGMA_STEPPER_COLORS,
  FIGMA_STEPPER_DEFAULTS: () => FIGMA_STEPPER_DEFAULTS,
  FIGMA_STEPPER_GLASS_DEFAULTS: () => FIGMA_STEPPER_GLASS_DEFAULTS,
  FIGMA_TAB_BAR_DEFAULTS: () => FIGMA_TAB_BAR_DEFAULTS,
  FIGMA_TAB_BAR_GLASS_DEFAULTS: () => FIGMA_TAB_BAR_GLASS_DEFAULTS,
  FIGMA_TEXT_FIELD_ARCHETYPES: () => FIGMA_TEXT_FIELD_ARCHETYPES,
  FIGMA_TEXT_FIELD_COLORS: () => FIGMA_TEXT_FIELD_COLORS,
  FIGMA_TEXT_FIELD_DEFAULTS: () => FIGMA_TEXT_FIELD_DEFAULTS,
  FIGMA_TOGGLE_SWITCH_DEFAULTS: () => FIGMA_TOGGLE_SWITCH_DEFAULTS,
  FIGMA_TOKEN_CATALOG: () => FIGMA_TOKEN_CATALOG,
  FIGMA_TOOLBARS_DEFAULTS: () => FIGMA_TOOLBARS_DEFAULTS,
  FIGMA_TOOLBAR_COLORS: () => FIGMA_TOOLBAR_COLORS,
  FIGMA_TOOLBAR_GLASS_MATERIAL: () => FIGMA_TOOLBAR_GLASS_MATERIAL,
  FIGMA_TOOLBAR_METRICS: () => FIGMA_TOOLBAR_METRICS,
  FIGMA_TOOLTIP_COLORS: () => FIGMA_TOOLTIP_COLORS,
  FIGMA_TOOLTIP_DEFAULTS: () => FIGMA_TOOLTIP_DEFAULTS,
  FIGMA_TOOLTIP_DIMENSIONS: () => FIGMA_TOOLTIP_DIMENSIONS,
  FIGMA_TYPOGRAPHY_DEFAULTS: () => FIGMA_TYPOGRAPHY_DEFAULTS,
  FIGMA_TYPOGRAPHY_SCALES: () => FIGMA_TYPOGRAPHY_SCALES,
  FIGMA_TYPOGRAPHY_STYLES: () => FIGMA_TYPOGRAPHY_STYLES,
  FIGMA_WINDOW_COLORS: () => FIGMA_WINDOW_COLORS,
  FIGMA_WINDOW_DEFAULTS: () => FIGMA_WINDOW_DEFAULTS,
  FIGMA_WINDOW_DIMENSIONS: () => FIGMA_WINDOW_DIMENSIONS,
  MENU_TOKEN_CATALOG: () => MENU_TOKEN_CATALOG,
  NOTIFICATION_TOKEN_CATALOG: () => NOTIFICATION_TOKEN_CATALOG,
  POPOVER_TOKEN_CATALOG: () => POPOVER_TOKEN_CATALOG,
  POPUP_BUTTON_TOKEN_CATALOG: () => POPUP_BUTTON_TOKEN_CATALOG,
  POPUP_BUTTON_VARIANT_METRICS: () => POPUP_BUTTON_VARIANT_METRICS,
  PROGRESS_BAR_ACCENTS: () => PROGRESS_BAR_ACCENTS,
  PROGRESS_BAR_TOKEN_CATALOG: () => PROGRESS_BAR_TOKEN_CATALOG,
  SCROLLBAR_TOKEN_CATALOG: () => SCROLLBAR_TOKEN_CATALOG,
  SEARCH_BAR_TOKEN_CATALOG: () => SEARCH_BAR_TOKEN_CATALOG,
  SEARCH_BAR_VARIANT_METRICS: () => SEARCH_BAR_VARIANT_METRICS,
  SEGMENTED_CONTROL_SIZE_METRICS: () => SEGMENTED_CONTROL_SIZE_METRICS,
  SEGMENTED_CONTROL_TOKEN_CATALOG: () => SEGMENTED_CONTROL_TOKEN_CATALOG,
  SELECTION_ACCENT_COLORS: () => SELECTION_ACCENT_COLORS,
  SELECTION_CONTROLS_TOKEN_CATALOG: () => SELECTION_CONTROLS_TOKEN_CATALOG,
  SHEET_TOKEN_CATALOG: () => SHEET_TOKEN_CATALOG,
  SLIDER_ACCENT_COLORS: () => SLIDER_ACCENT_COLORS,
  SLIDER_SYMBOL_PRESETS: () => SLIDER_SYMBOL_PRESETS,
  SLIDER_TOKEN_CATALOG: () => SLIDER_TOKEN_CATALOG,
  SLIGHTLY_IOS_COMPONENTS: () => SLIGHTLY_IOS_COMPONENTS,
  SPINNER_BLADE_OPACITIES: () => SPINNER_BLADE_OPACITIES,
  SPINNER_SIZE_METRICS: () => SPINNER_SIZE_METRICS,
  SPINNER_TOKEN_CATALOG: () => SPINNER_TOKEN_CATALOG,
  STEPPER_TOKEN_CATALOG: () => STEPPER_TOKEN_CATALOG,
  STEPPER_VARIANT_METRICS: () => STEPPER_VARIANT_METRICS,
  TAB_BAR_TOKEN_CATALOG: () => TAB_BAR_TOKEN_CATALOG,
  TEXT_FIELD_TOKEN_CATALOG: () => TEXT_FIELD_TOKEN_CATALOG,
  TEXT_FIELD_VARIANT_METRICS: () => TEXT_FIELD_VARIANT_METRICS,
  TOGGLE_ACCENT_COLORS: () => TOGGLE_ACCENT_COLORS,
  TOGGLE_SWITCH_TOKEN_CATALOG: () => TOGGLE_SWITCH_TOKEN_CATALOG,
  TOOLBARS_TOKEN_CATALOG: () => TOOLBARS_TOKEN_CATALOG,
  TOOLTIP_TOKEN_CATALOG: () => TOOLTIP_TOKEN_CATALOG,
  TYPOGRAPHY_TOKEN_CATALOG: () => TYPOGRAPHY_TOKEN_CATALOG,
  WINDOW_TOKEN_CATALOG: () => WINDOW_TOKEN_CATALOG,
  addActionItem: () => addActionItem,
  addAlertAction: () => addAlertAction,
  addCheckboxItem: () => addCheckboxItem,
  addComboBoxOption: () => addComboBoxOption,
  addMenuDemoItem: () => addMenuDemoItem,
  addMenuEntry: () => addMenuEntry,
  addMenuSeparator: () => addMenuSeparator,
  addPopupOption: () => addPopupOption,
  addRadioOption: () => addRadioOption,
  addSegmentOption: () => addSegmentOption,
  addTabItem: () => addTabItem,
  clampAlertRadius: () => clampAlertRadius,
  clampAlertWidth: () => clampAlertWidth,
  clampButtonLabel: () => clampButtonLabel,
  clampColorSchemeSwatchSize: () => clampColorSchemeSwatchSize,
  clampComboBoxWidth: () => clampComboBoxWidth,
  clampMenuWidth: () => clampMenuWidth,
  clampNotificationRadius: () => clampNotificationRadius,
  clampNotificationStack: () => clampNotificationStack,
  clampNotificationWidth: () => clampNotificationWidth,
  clampPopoverDimension: () => clampPopoverDimension,
  clampPopoverRadius: () => clampPopoverRadius,
  clampPopupButtonWidth: () => clampPopupButtonWidth,
  clampProgressValue: () => clampProgressValue,
  clampProgressWidth: () => clampProgressWidth,
  clampScrollbarLength: () => clampScrollbarLength,
  clampScrollbarPageScale: () => clampScrollbarPageScale,
  clampScrollbarProgress: () => clampScrollbarProgress,
  clampSearchBarWidth: () => clampSearchBarWidth,
  clampSegmentWidth: () => clampSegmentWidth,
  clampSelectionSpacing: () => clampSelectionSpacing,
  clampSheetHeight: () => clampSheetHeight,
  clampSheetRadius: () => clampSheetRadius,
  clampSheetWidth: () => clampSheetWidth,
  clampSliderValue: () => clampSliderValue,
  clampStepperValue: () => clampStepperValue,
  clampStepperWidth: () => clampStepperWidth,
  clampTextFieldWidth: () => clampTextFieldWidth,
  clampTooltipDelay: () => clampTooltipDelay,
  clampTypographyScaleFactor: () => clampTypographyScaleFactor,
  clampWindowHeight: () => clampWindowHeight,
  clampWindowRadius: () => clampWindowRadius,
  clampWindowWidth: () => clampWindowWidth,
  computeContrastRatio: () => computeContrastRatio,
  computeScrollbarGeometry: () => computeScrollbarGeometry,
  computeScrollbarThumbMetrics: () => computeScrollbarThumbMetrics,
  filterColorSchemeTokens: () => filterColorSchemeTokens,
  filterComboBoxOptions: () => filterComboBoxOptions,
  filterTypographyStyles: () => filterTypographyStyles,
  formatColorTokenValue: () => formatColorTokenValue,
  formatLetterSpacing: () => formatLetterSpacing,
  formatScrollbarPageLabel: () => formatScrollbarPageLabel,
  formatScrollbarPositionLabel: () => formatScrollbarPositionLabel,
  generateActionSheetCssTokens: () => generateActionSheetCssTokens,
  generateActionSheetJsx: () => generateActionSheetJsx,
  generateAlertCssTokens: () => generateAlertCssTokens,
  generateAlertJsx: () => generateAlertJsx,
  generateButtonCssTokens: () => generateButtonCssTokens,
  generateButtonJsx: () => generateButtonJsx,
  generateColorSchemeCssVariables: () => generateColorSchemeCssVariables,
  generateColorSchemeJsx: () => generateColorSchemeJsx,
  generateComboBoxCssTokens: () => generateComboBoxCssTokens,
  generateComboBoxJsx: () => generateComboBoxJsx,
  generateContextMenuCssTokens: () => generateContextMenuCssTokens,
  generateContextMenuJsx: () => generateContextMenuJsx,
  generateMenuCssTokens: () => generateMenuCssTokens,
  generateMenuJsx: () => generateMenuJsx,
  generateNotificationCssTokens: () => generateNotificationCssTokens,
  generateNotificationJsx: () => generateNotificationJsx,
  generatePopoverCssTokens: () => generatePopoverCssTokens,
  generatePopoverJsx: () => generatePopoverJsx,
  generatePopupButtonCssTokens: () => generatePopupButtonCssTokens,
  generatePopupButtonJsx: () => generatePopupButtonJsx,
  generateProgressBarCssTokens: () => generateProgressBarCssTokens,
  generateProgressBarJsx: () => generateProgressBarJsx,
  generateScrollbarCssTokens: () => generateScrollbarCssTokens,
  generateScrollbarJsx: () => generateScrollbarJsx,
  generateSearchBarCssTokens: () => generateSearchBarCssTokens,
  generateSearchBarJsx: () => generateSearchBarJsx,
  generateSegmentedControlCssTokens: () => generateSegmentedControlCssTokens,
  generateSegmentedControlJsx: () => generateSegmentedControlJsx,
  generateSelectionControlsCssTokens: () => generateSelectionControlsCssTokens,
  generateSelectionControlsJsx: () => generateSelectionControlsJsx,
  generateSheetCssTokens: () => generateSheetCssTokens,
  generateSheetJsx: () => generateSheetJsx,
  generateSliderCssTokens: () => generateSliderCssTokens,
  generateSliderJsx: () => generateSliderJsx,
  generateSpinnerCssTokens: () => generateSpinnerCssTokens,
  generateSpinnerJsx: () => generateSpinnerJsx,
  generateStepperCssTokens: () => generateStepperCssTokens,
  generateStepperJsx: () => generateStepperJsx,
  generateTabBarCssTokens: () => generateTabBarCssTokens,
  generateTabBarJsx: () => generateTabBarJsx,
  generateTextFieldCssTokens: () => generateTextFieldCssTokens,
  generateTextFieldJsx: () => generateTextFieldJsx,
  generateToggleSwitchCssTokens: () => generateToggleSwitchCssTokens,
  generateToggleSwitchJsx: () => generateToggleSwitchJsx,
  generateToolbarsCssTokens: () => generateToolbarsCssTokens,
  generateToolbarsJsx: () => generateToolbarsJsx,
  generateTooltipCssTokens: () => generateTooltipCssTokens,
  generateTooltipJsx: () => generateTooltipJsx,
  generateTypographyCssTokens: () => generateTypographyCssTokens,
  generateTypographyJsx: () => generateTypographyJsx,
  generateWindowCssTokens: () => generateWindowCssTokens,
  generateWindowJsx: () => generateWindowJsx,
  getAvailableVariantsForScale: () => getAvailableVariantsForScale,
  getColorSchemeGroup: () => getColorSchemeGroup,
  getColorSchemeToken: () => getColorSchemeToken,
  getSpinnerBladeGeometries: () => getSpinnerBladeGeometries,
  getStepPrecision: () => getStepPrecision,
  getTypographyCssStyle: () => getTypographyCssStyle,
  getTypographyScaleSpec: () => getTypographyScaleSpec,
  getTypographyStyle: () => getTypographyStyle,
  getWcagGrade: () => getWcagGrade,
  hasCustomButtonGlass: () => hasCustomButtonGlass,
  hasCustomGlassTokens: () => hasCustomGlassTokens,
  hasCustomTabBarGlass: () => hasCustomTabBarGlass,
  isGlassButtonStyle: () => isGlassButtonStyle,
  isToolbarSeparatorVisible: () => isToolbarSeparatorVisible,
  mapFigmaGlassToLiquidGlass: () => mapFigmaGlassToLiquidGlass,
  mapFigmaGlassToNativeBlur: () => mapFigmaGlassToNativeBlur,
  moveActionItem: () => moveActionItem,
  moveAlertAction: () => moveAlertAction,
  moveComboBoxOption: () => moveComboBoxOption,
  moveMenuEntry: () => moveMenuEntry,
  moveMenuRow: () => moveMenuRow,
  movePopupOption: () => movePopupOption,
  moveSegmentOption: () => moveSegmentOption,
  moveTabItem: () => moveTabItem,
  progressToPercent: () => progressToPercent,
  removeActionItem: () => removeActionItem,
  removeAlertAction: () => removeAlertAction,
  removeCheckboxItem: () => removeCheckboxItem,
  removeComboBoxOption: () => removeComboBoxOption,
  removeMenuEntry: () => removeMenuEntry,
  removeMenuRow: () => removeMenuRow,
  removePopupOption: () => removePopupOption,
  removeRadioOption: () => removeRadioOption,
  removeSegmentOption: () => removeSegmentOption,
  removeTabItem: () => removeTabItem,
  resolveButtonAccentColors: () => resolveButtonAccentColors,
  resolveCheckboxNextState: () => resolveCheckboxNextState,
  resolveColorSchemeValue: () => resolveColorSchemeValue,
  resolveNextHighlightIndex: () => resolveNextHighlightIndex,
  resolveNextPopupOptionIndex: () => resolveNextPopupOptionIndex,
  resolveNextRadioOptionId: () => resolveNextRadioOptionId,
  resolveScrollbarProgressFromPointer: () => resolveScrollbarProgressFromPointer,
  resolveSearchBarTotalWidth: () => resolveSearchBarTotalWidth,
  resolveSegmentIndexFromRatio: () => resolveSegmentIndexFromRatio,
  resolveTextFieldContainerHeight: () => resolveTextFieldContainerHeight,
  resolveTextFieldVisualState: () => resolveTextFieldVisualState,
  resolveToggleNextChecked: () => resolveToggleNextChecked,
  resolveToolbarButtonGroupWidth: () => resolveToolbarButtonGroupWidth,
  resolveToolbarSegmentedWidth: () => resolveToolbarSegmentedWidth,
  resolveTypographyColorValue: () => resolveTypographyColorValue,
  resolveVariantForScale: () => resolveVariantForScale,
  resolveWindowSize: () => resolveWindowSize,
  rgbaToCssString: () => rgbaToCssString,
  rgbaToHex: () => rgbaToHex,
  roundToStepPrecision: () => roundToStepPrecision,
  setSegmentCount: () => setSegmentCount,
  setTabBarCount: () => setTabBarCount,
  sliderValueToPercent: () => sliderValueToPercent,
  snapSliderValue: () => snapSliderValue,
  splitMenuShortcutTokens: () => splitMenuShortcutTokens,
  stepStepperValue: () => stepStepperValue,
  toggleCheckboxItem: () => toggleCheckboxItem,
  updateActionItem: () => updateActionItem,
  updateAlertAction: () => updateAlertAction,
  updateComboBoxOption: () => updateComboBoxOption,
  updateControlAction: () => updateControlAction,
  updateMenuEntry: () => updateMenuEntry,
  updateMenuRow: () => updateMenuRow,
  updatePopupOption: () => updatePopupOption,
  updateSegmentOption: () => updateSegmentOption,
  updateTabItem: () => updateTabItem
});
module.exports = __toCommonJS(tokens_exports);

// src/design-system/shared/glassTokens.ts
var FIGMA_GLASS_DEFAULTS = Object.freeze({
  frost: 16,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.7
});
function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
function roundTo(value, decimals) {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
function mapFigmaGlassToNativeBlur(tokens, width, height, cornerRadius) {
  const safeW = Math.max(40, width);
  const safeH = Math.max(40, height);
  const minHalf = Math.min(safeW, safeH) / 2;
  const refractionNorm = clamp(tokens.refraction, 0, 1);
  const depthPx = clamp(tokens.depth, 0, 80);
  const splayNorm = clamp(tokens.splay, 0, 1);
  const dispersionNorm = clamp(tokens.dispersion, 0, 1);
  const frostPx = clamp(tokens.frost, 0, 48);
  const lightIntensityNorm = clamp(tokens.lightIntensity, 0, 1);
  const blur = roundTo(frostPx, 1);
  const saturation = roundTo(1.35 + refractionNorm * 0.55, 2);
  const refractionPx = roundTo(clamp(refractionNorm * depthPx * 1.15, 0, 56), 2);
  const bezelFraction = roundTo(clamp(depthPx * (1 + splayNorm * 0.75) / minHalf, 0.08, 0.92), 3);
  const curvature = roundTo(clamp(4.6 - splayNorm * 2.4, 2, 6), 2);
  const ior = roundTo(clamp(1.38 + refractionNorm * 0.24, 1.1, 2), 3);
  const chroma = roundTo(clamp(dispersionNorm * 0.85, 0, 0.85), 3);
  const specular = roundTo(clamp(lightIntensityNorm * 2.4, 0, 1), 3);
  const rawAngle = ((tokens.lightAngle - 90 + 180) % 360 + 360) % 360 - 180;
  return {
    radius: clamp(cornerRadius, 0, minHalf),
    refraction: refractionPx,
    bezel: bezelFraction,
    curvature,
    ior,
    chroma,
    blur,
    saturation,
    specular,
    specularWidth: 2.2,
    lightAngle: roundTo(rawAngle, 1),
    backdropFilter: `blur(${blur}px) saturate(${saturation})`
  };
}
var mapFigmaGlassToLiquidGlass = mapFigmaGlassToNativeBlur;
function hasCustomGlassTokens(glass) {
  return glass.frost !== FIGMA_GLASS_DEFAULTS.frost || glass.refraction !== FIGMA_GLASS_DEFAULTS.refraction || glass.depth !== FIGMA_GLASS_DEFAULTS.depth || glass.dispersion !== FIGMA_GLASS_DEFAULTS.dispersion || glass.lightAngle !== FIGMA_GLASS_DEFAULTS.lightAngle || glass.lightIntensity !== FIGMA_GLASS_DEFAULTS.lightIntensity || glass.splay !== FIGMA_GLASS_DEFAULTS.splay || glass.surfaceOpacity !== FIGMA_GLASS_DEFAULTS.surfaceOpacity;
}

// src/design-system/action-sheet/figmaTokens.ts
var FIGMA_ACTION_SHEET_DEFAULTS = Object.freeze({
  title: "A Short Title Is Best",
  message: "A message should be a short, complete sentence.",
  showMessage: true,
  mode: "light",
  width: 300,
  cornerRadius: 34,
  actions: [
    { id: "action-1", label: "Destructive", role: "destructive" },
    { id: "action-2", label: "Action 2", role: "none" },
    { id: "action-3", label: "Action 3", role: "none" }
  ],
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
var FIGMA_TOKEN_CATALOG = [
  {
    figmaVariable: "Liquid Glass/Frost - Medium",
    figmaValue: "16",
    propOrCss: "glass.frost",
    category: "Liquid Glass",
    notes: "Mapped directly to native CSS backdrop-filter blur radius (px)."
  },
  {
    figmaVariable: "Liquid Glass/Refraction",
    figmaValue: "0.7",
    propOrCss: "glass.refraction",
    category: "Liquid Glass",
    notes: "Drives backdrop-filter saturation vibrancy (1.35x\u20131.90x)."
  },
  {
    figmaVariable: "Liquid Glass/Depth - Medium and Large",
    figmaValue: "30",
    propOrCss: "glass.depth",
    category: "Liquid Glass",
    notes: "Controls inner rim glow depth spread inside frosted panels."
  },
  {
    figmaVariable: "Liquid Glass/Dispersion",
    figmaValue: "0.2",
    propOrCss: "glass.dispersion",
    category: "Liquid Glass",
    notes: "Subtle crisp perimeter contrast along frosted glass edges."
  },
  {
    figmaVariable: "Liquid Glass/Light Angle",
    figmaValue: "0\xB0",
    propOrCss: "glass.lightAngle",
    category: "Liquid Glass",
    notes: "Directional angle for the CSS specular edge gradient highlight."
  },
  {
    figmaVariable: "Liquid Glass/Splay - Medium and Large",
    figmaValue: "0.2",
    propOrCss: "glass.splay",
    category: "Liquid Glass",
    notes: "Softens inner rim highlight falloff."
  },
  {
    figmaVariable: "Fill + Shadow / Lighten Fill",
    figmaValue: "#FFFFFF @ 70%",
    propOrCss: "glass.surfaceOpacity",
    category: "Color",
    notes: "Translucent frosted surface tint paired with #BFBFBF @ 10% darken veil."
  },
  {
    figmaVariable: "Labels/Primary",
    figmaValue: "#000000 (Light) / #FFFFFF (Dark)",
    propOrCss: "--si-label-primary",
    category: "Color",
    notes: "Title, description, and default action button label color."
  },
  {
    figmaVariable: "Fills/Secondary",
    figmaValue: "rgba(120, 120, 128, 0.16)",
    propOrCss: "--si-fill-secondary",
    category: "Color",
    notes: "Capsule fill behind each 48px action row."
  },
  {
    figmaVariable: "Action Role: Destructive",
    figmaValue: "#FF383C (rgb 255, 56, 60)",
    propOrCss: "--si-destructive-red",
    category: "Color",
    notes: "High-intent destructive label color on Light mode."
  },
  {
    figmaVariable: "Typography/Font family/SF Pro",
    figmaValue: "SF Pro (590 Semibold / 400 Regular)",
    propOrCss: "--si-sf-pro",
    category: "Typography",
    notes: "17px font size, 22px line-height, -0.43px letter-spacing."
  },
  {
    figmaVariable: "Frame Geometry (47:461)",
    figmaValue: "300px \xD7 hug, 14px pad, 34px radius",
    propOrCss: "width / cornerRadius",
    category: "Layout",
    notes: "Header pad 8/8/24/8 with 10px gap; actions 48px tall with 8px gap & 100px radius."
  }
];
function escapeJsxString(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
}
function hasCustomGlass(glass) {
  return glass.frost !== FIGMA_GLASS_DEFAULTS.frost || glass.refraction !== FIGMA_GLASS_DEFAULTS.refraction || glass.depth !== FIGMA_GLASS_DEFAULTS.depth || glass.dispersion !== FIGMA_GLASS_DEFAULTS.dispersion || glass.lightAngle !== FIGMA_GLASS_DEFAULTS.lightAngle || glass.lightIntensity !== FIGMA_GLASS_DEFAULTS.lightIntensity || glass.splay !== FIGMA_GLASS_DEFAULTS.splay || glass.surfaceOpacity !== FIGMA_GLASS_DEFAULTS.surfaceOpacity;
}
function generateActionSheetJsx(config) {
  const lines = [
    `import { ActionSheet } from 'slightly-ios';`,
    ``,
    `export function ExampleActionSheet() {`,
    `  return (`,
    `    <ActionSheet`,
    `      title="${escapeJsxString(config.title)}"`
  ];
  if (config.showMessage) {
    lines.push(`      message="${escapeJsxString(config.message)}"`);
  } else {
    lines.push(`      showMessage={false}`);
  }
  if (config.mode !== FIGMA_ACTION_SHEET_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (config.width !== FIGMA_ACTION_SHEET_DEFAULTS.width) {
    lines.push(`      width={${config.width}}`);
  }
  if (config.cornerRadius !== FIGMA_ACTION_SHEET_DEFAULTS.cornerRadius) {
    lines.push(`      cornerRadius={${config.cornerRadius}}`);
  }
  if (hasCustomGlass(config.glass)) {
    const g = config.glass;
    lines.push(`      glass={{`);
    lines.push(`        frost: ${g.frost},`);
    lines.push(`        refraction: ${g.refraction},`);
    lines.push(`        depth: ${g.depth},`);
    lines.push(`        dispersion: ${g.dispersion},`);
    lines.push(`        lightAngle: ${g.lightAngle},`);
    lines.push(`        lightIntensity: ${g.lightIntensity},`);
    lines.push(`        splay: ${g.splay},`);
    lines.push(`        surfaceOpacity: ${g.surfaceOpacity},`);
    lines.push(`      }}`);
  }
  lines.push(`      actions={[`);
  for (const action of config.actions) {
    const disabledPart = action.disabled ? `, disabled: true` : "";
    lines.push(
      `        { id: "${escapeJsxString(action.id)}", label: "${escapeJsxString(action.label)}", role: "${action.role}"${disabledPart} },`
    );
  }
  lines.push(`      ]}`);
  lines.push(`      onAction={(action) => console.log('Triggered:', action.label)}`);
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);
  return lines.join("\n");
}
function generateActionSheetCssTokens(config) {
  const isDark = config.mode === "dark";
  return [
    `:root {`,
    `  /* Slightly iOS Action Sheet \u2014 Layout */`,
    `  --si-sheet-width: ${config.width}px;`,
    `  --si-sheet-padding: 14px;`,
    `  --si-sheet-radius: ${config.cornerRadius}px;`,
    `  --si-action-height: 48px;`,
    `  --si-action-radius: 100px;`,
    `  --si-action-gap: 8px;`,
    ``,
    `  /* Slightly iOS Action Sheet \u2014 Typography (SF Pro) */`,
    `  --si-font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, sans-serif;`,
    `  --si-body-size: 17px;`,
    `  --si-body-leading: 22px;`,
    `  --si-body-tracking: -0.43px;`,
    ``,
    `  /* Slightly iOS Action Sheet \u2014 ${isDark ? "Dark" : "Light"} Surface & Semantics */`,
    `  --si-label-primary: ${isDark ? "#FFFFFF" : "#000000"};`,
    `  --si-fill-secondary: ${isDark ? "rgba(120, 120, 128, 0.32)" : "rgba(120, 120, 128, 0.16)"};`,
    `  --si-destructive-red: ${isDark ? "#FF453A" : "#FF383C"};`,
    `  --si-glass-surface-opacity: ${config.glass.surfaceOpacity};`,
    `  --si-glass-frost: ${config.glass.frost}px;`,
    `  --si-glass-refraction: ${config.glass.refraction};`,
    `  --si-glass-depth: ${config.glass.depth}px;`,
    `  --si-glass-dispersion: ${config.glass.dispersion};`,
    `  --si-glass-light-angle: ${config.glass.lightAngle}deg;`,
    `  --si-glass-splay: ${config.glass.splay};`,
    `}`
  ].join("\n");
}
function addActionItem(actions, label, role = "none") {
  const nextIndex = actions.length + 1;
  const nextLabel = label && label.trim().length > 0 ? label.trim() : `Action ${nextIndex}`;
  return [
    ...actions,
    {
      id: `action-${Date.now()}-${nextIndex}`,
      label: nextLabel,
      role
    }
  ];
}
function updateActionItem(actions, id, patch) {
  return actions.map((item) => item.id === id ? { ...item, ...patch } : item);
}
function removeActionItem(actions, id) {
  if (actions.length <= 1) return actions;
  return actions.filter((item) => item.id !== id);
}
function moveActionItem(actions, id, direction) {
  const idx = actions.findIndex((item) => item.id === id);
  if (idx === -1) return actions;
  const targetIdx = direction === "up" ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= actions.length) return actions;
  const copy = [...actions];
  const [moved] = copy.splice(idx, 1);
  copy.splice(targetIdx, 0, moved);
  return copy;
}

// src/design-system/context-menu/contextMenuTokens.ts
var FIGMA_CONTEXT_MENU_DEFAULTS = Object.freeze({
  mode: "light",
  alignment: "vertical",
  side: "leading",
  showContentArea: true,
  contentLabel: "Content Area",
  menuWidth: 250,
  cornerRadius: 34,
  showControlGroup: true,
  menuHasSelection: false,
  controlActions: [
    { id: "ctrl-1", label: "Label", icon: "star", selected: true, destructive: false },
    { id: "ctrl-2", label: "Label", icon: "star", selected: false, destructive: false },
    { id: "ctrl-3", label: "Destructive", icon: "star", selected: false, destructive: true }
  ],
  entries: [
    { type: "separator", id: "sep-1" },
    {
      type: "item",
      id: "item-1",
      label: "Label",
      subtitle: "Subtitle",
      showSubtitle: false,
      icon: "sparkles",
      showSymbol: true,
      shortcut: "\u2318A",
      showShortcut: false,
      state: "default",
      checked: true
    },
    {
      type: "item",
      id: "item-2",
      label: "Disabled Action",
      subtitle: "Subtitle",
      showSubtitle: false,
      icon: "sparkles",
      showSymbol: true,
      shortcut: "\u2318B",
      showShortcut: false,
      state: "disabled",
      checked: false
    },
    {
      type: "item",
      id: "item-3",
      label: "Destructive Action",
      subtitle: "Subtitle",
      showSubtitle: false,
      icon: "sparkles",
      showSymbol: true,
      shortcut: "\u2318C",
      showShortcut: false,
      state: "destructive",
      checked: false
    },
    { type: "separator", id: "sep-2" },
    {
      type: "submenu",
      id: "sub-1",
      label: "Submenu",
      subtitle: "Subtitle",
      showSubtitle: false,
      icon: "folder",
      showSymbol: false,
      state: "default",
      items: [
        { id: "sub-1-a", label: "Move to Folder", icon: "folder" },
        { id: "sub-1-b", label: "Duplicate Item", icon: "copy" },
        { id: "sub-1-c", label: "Delete Forever", icon: "trash", destructive: true }
      ]
    }
  ],
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
var CONTEXT_MENU_TOKEN_CATALOG = [
  {
    figmaVariable: "Backgrounds/Primary - Elevated",
    figmaValue: "#FFFFFF (Light) / #1C1C1E (Dark)",
    propOrCss: "--si-cm-content-bg",
    category: "Color",
    notes: "Elevated preview card surface (351\xD7160, r:30px, 0 0 32px rgba(0,0,0,0.2))."
  },
  {
    figmaVariable: "Fills - Vibrant/Tertiary",
    figmaValue: "#EDEDED (linear-burn)",
    propOrCss: "--si-cm-control-selected",
    category: "Control Group",
    notes: "Selected state fill behind a 56px tall, 20px-radius Control Group tile."
  },
  {
    figmaVariable: "Menus/Control Group/Padding Top",
    figmaValue: "6px",
    propOrCss: "--si-cm-control-py",
    category: "Control Group",
    notes: "Vertical padding inside each quick-action tile; horizontal padding 4px, gap 5px."
  },
  {
    figmaVariable: "Menus/Control Group/Symbol Height",
    figmaValue: "22px",
    propOrCss: "--si-cm-control-symbol-h",
    category: "Control Group",
    notes: "Fixed symbol box height above 12px/18px SF Pro 510 label."
  },
  {
    figmaVariable: "Menus/Menu Items/Padding Sides",
    figmaValue: "16px",
    propOrCss: "--si-cm-items-px",
    category: "Menu Items",
    notes: "Left and right inset of the Menu Items slot inside the 250px menu container."
  },
  {
    figmaVariable: "Menus/Menu Items/Title Font Size & Line Height",
    figmaValue: "17px / 20px (-0.43px)",
    propOrCss: "--si-cm-item-size",
    category: "Menu Items",
    notes: "SF Pro 400 Regular row label with 10px top/bottom padding (40px row height)."
  },
  {
    figmaVariable: "Menus/Menu Items/Subtitle Line Height",
    figmaValue: "13px / 18px",
    propOrCss: "--si-cm-subtitle-lh",
    category: "Menu Items",
    notes: "Optional secondary caption rendered below item label with 2px vertical gap."
  },
  {
    figmaVariable: "Menus/Menu Items/Separator Padding",
    figmaValue: "10px top & bottom (8px sides)",
    propOrCss: "--si-cm-sep-py",
    category: "Menu Items",
    notes: "1px horizontal divider using Separators/Vibrant (#E6E6E6 linear-burn)."
  },
  {
    figmaVariable: "Labels - Vibrant/Primary",
    figmaValue: "#1A1A1A (Light) / #FFFFFF (Dark)",
    propOrCss: "--si-cm-label-primary",
    category: "Color",
    notes: "Default row labels, symbols, control tiles, and submenu chevron."
  },
  {
    figmaVariable: "Labels - Vibrant/Secondary",
    figmaValue: "#727272 (Light) / rgba(255,255,255,0.6)",
    propOrCss: "--si-cm-label-secondary",
    category: "Color",
    notes: "Subtitles and trailing keyboard shortcut glyphs (15px SF Pro 510)."
  },
  {
    figmaVariable: "Labels - Vibrant/Tertiary & Quaternary",
    figmaValue: "#BFBFBF / #D9D9D9",
    propOrCss: "--si-cm-label-disabled",
    category: "Color",
    notes: "Disabled row label/symbol (Tertiary) and disabled subtitle/shortcut (Quaternary)."
  },
  {
    figmaVariable: "Accents/Red",
    figmaValue: "#FF383C (Light) / #FF453A (Dark)",
    propOrCss: "--si-destructive-red",
    category: "Color",
    notes: "Destructive control group tiles and destructive menu item labels + icons."
  },
  {
    figmaVariable: "Liquid Glass - Regular - Medium",
    figmaValue: "Frost 16 \xB7 Refract 0.7 \xB7 Depth 30 \xB7 Disp 0.2",
    propOrCss: "glass",
    category: "Liquid Glass",
    notes: "250px menu surface with 34px corner radius, 10px top/bottom padding, native CSS backdrop-filter blur."
  },
  {
    figmaVariable: "Context Menu Geometry (52:2319)",
    figmaValue: "Content 351\xD7160 + 16px gap + Menu 250px",
    propOrCss: "alignment / side / menuWidth",
    category: "Layout",
    notes: "Supports Vertical/Horizontal alignment and Leading/Trailing menu attachment."
  }
];
function escapeStr(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
}
function generateContextMenuJsx(config) {
  const lines = [
    `import { ContextMenu } from 'slightly-ios';`,
    ``,
    `export function ExampleContextMenu() {`,
    `  return (`,
    `    <ContextMenu`
  ];
  if (config.mode !== FIGMA_CONTEXT_MENU_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (config.alignment !== FIGMA_CONTEXT_MENU_DEFAULTS.alignment) {
    lines.push(`      alignment="${config.alignment}"`);
  }
  if (config.side !== FIGMA_CONTEXT_MENU_DEFAULTS.side) {
    lines.push(`      side="${config.side}"`);
  }
  if (!config.showContentArea) {
    lines.push(`      showContentArea={false}`);
  } else if (config.contentLabel !== FIGMA_CONTEXT_MENU_DEFAULTS.contentLabel) {
    lines.push(`      contentLabel="${escapeStr(config.contentLabel)}"`);
  }
  if (config.menuWidth !== FIGMA_CONTEXT_MENU_DEFAULTS.menuWidth) {
    lines.push(`      menuWidth={${config.menuWidth}}`);
  }
  if (config.cornerRadius !== FIGMA_CONTEXT_MENU_DEFAULTS.cornerRadius) {
    lines.push(`      cornerRadius={${config.cornerRadius}}`);
  }
  if (!config.showControlGroup) {
    lines.push(`      showControlGroup={false}`);
  }
  if (config.menuHasSelection) {
    lines.push(`      menuHasSelection`);
  }
  if (hasCustomGlassTokens(config.glass)) {
    const g = config.glass;
    lines.push(`      glass={{`);
    lines.push(`        frost: ${g.frost},`);
    lines.push(`        refraction: ${g.refraction},`);
    lines.push(`        depth: ${g.depth},`);
    lines.push(`        dispersion: ${g.dispersion},`);
    lines.push(`        lightAngle: ${g.lightAngle},`);
    lines.push(`        lightIntensity: ${g.lightIntensity},`);
    lines.push(`        splay: ${g.splay},`);
    lines.push(`        surfaceOpacity: ${g.surfaceOpacity},`);
    lines.push(`      }}`);
  }
  if (config.showControlGroup) {
    lines.push(`      controlActions={[`);
    for (const ctrl of config.controlActions) {
      const parts = [
        `id: "${escapeStr(ctrl.id)}"`,
        `label: "${escapeStr(ctrl.label)}"`,
        `icon: "${ctrl.icon}"`
      ];
      if (ctrl.selected) parts.push(`selected: true`);
      if (ctrl.destructive) parts.push(`destructive: true`);
      lines.push(`        { ${parts.join(", ")} },`);
    }
    lines.push(`      ]}`);
  }
  lines.push(`      entries={[`);
  for (const entry of config.entries) {
    if (entry.type === "separator") {
      lines.push(`        { type: "separator", id: "${escapeStr(entry.id)}" },`);
    } else if (entry.type === "item") {
      const parts = [
        `type: "item"`,
        `id: "${escapeStr(entry.id)}"`,
        `label: "${escapeStr(entry.label)}"`,
        `state: "${entry.state}"`
      ];
      if (entry.showSymbol && entry.icon) parts.push(`icon: "${entry.icon}", showSymbol: true`);
      if (entry.showSubtitle && entry.subtitle) {
        parts.push(`subtitle: "${escapeStr(entry.subtitle)}", showSubtitle: true`);
      }
      if (entry.showShortcut && entry.shortcut) {
        parts.push(`shortcut: "${escapeStr(entry.shortcut)}", showShortcut: true`);
      }
      if (config.menuHasSelection && entry.checked) parts.push(`checked: true`);
      lines.push(`        { ${parts.join(", ")} },`);
    } else {
      const subItems = entry.items.map(
        (s) => `{ id: "${escapeStr(s.id)}", label: "${escapeStr(s.label)}"${s.destructive ? ", destructive: true" : ""} }`
      ).join(", ");
      lines.push(
        `        { type: "submenu", id: "${escapeStr(entry.id)}", label: "${escapeStr(
          entry.label
        )}", items: [${subItems}] },`
      );
    }
  }
  lines.push(`      ]}`);
  lines.push(`      onSelect={(item) => console.log('Selected:', item.label)}`);
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);
  return lines.join("\n");
}
function generateContextMenuCssTokens(config) {
  const isDark = config.mode === "dark";
  return [
    `:root {`,
    `  /* Slightly iOS Context Menu \u2014 Geometry (Node 52:2319) */`,
    `  --si-cm-content-width: 351px;`,
    `  --si-cm-content-height: 160px;`,
    `  --si-cm-content-radius: 30px;`,
    `  --si-cm-menu-width: ${config.menuWidth}px;`,
    `  --si-cm-menu-radius: ${config.cornerRadius}px;`,
    `  --si-cm-menu-py: 10px;`,
    `  --si-cm-gap: 16px;`,
    `  --si-cm-items-px: 16px;`,
    `  --si-cm-control-h: 56px;`,
    `  --si-cm-control-radius: 20px;`,
    `  --si-cm-control-gap: 6px;`,
    ``,
    `  /* Slightly iOS Context Menu \u2014 ${isDark ? "Dark" : "Light"} Vibrant Colors */`,
    `  --si-cm-content-bg: ${isDark ? "#1C1C1E" : "#FFFFFF"};`,
    `  --si-cm-label-primary: ${isDark ? "#FFFFFF" : "#1A1A1A"};`,
    `  --si-cm-label-secondary: ${isDark ? "rgba(255, 255, 255, 0.6)" : "#727272"};`,
    `  --si-cm-label-disabled: ${isDark ? "rgba(255, 255, 255, 0.32)" : "#BFBFBF"};`,
    `  --si-cm-separator: ${isDark ? "rgba(255, 255, 255, 0.14)" : "#E6E6E6"};`,
    `  --si-cm-control-selected: ${isDark ? "rgba(255, 255, 255, 0.14)" : "#EDEDED"};`,
    `  --si-destructive-red: ${isDark ? "#FF453A" : "#FF383C"};`,
    `  --si-glass-frost: ${config.glass.frost}px;`,
    `  --si-glass-refraction: ${config.glass.refraction};`,
    `  --si-glass-depth: ${config.glass.depth}px;`,
    `  --si-glass-dispersion: ${config.glass.dispersion};`,
    `}`
  ].join("\n");
}
function addMenuEntry(entries, kind = "item") {
  const uid = `${kind}-${Date.now()}-${entries.length + 1}`;
  if (kind === "separator") {
    return [...entries, { type: "separator", id: uid }];
  }
  if (kind === "submenu") {
    return [
      ...entries,
      {
        type: "submenu",
        id: uid,
        label: "More Options",
        showSymbol: false,
        state: "default",
        items: [
          { id: `${uid}-1`, label: "Option A", icon: "star" },
          { id: `${uid}-2`, label: "Option B", icon: "copy" }
        ]
      }
    ];
  }
  return [
    ...entries,
    {
      type: "item",
      id: uid,
      label: `Action ${entries.filter((e) => e.type !== "separator").length + 1}`,
      subtitle: "Details",
      showSubtitle: false,
      icon: "sparkles",
      showSymbol: true,
      shortcut: "\u2318K",
      showShortcut: false,
      state: "default",
      checked: false
    }
  ];
}
function updateMenuEntry(entries, id, patch) {
  return entries.map((entry) => {
    if (entry.id !== id || entry.type === "separator") return entry;
    return { ...entry, ...patch };
  });
}
function removeMenuEntry(entries, id) {
  const nonSepCount = entries.filter((e) => e.type !== "separator").length;
  const target = entries.find((e) => e.id === id);
  if (!target) return entries;
  if (target.type !== "separator" && nonSepCount <= 1) return entries;
  return entries.filter((e) => e.id !== id);
}
function moveMenuEntry(entries, id, direction) {
  const idx = entries.findIndex((e) => e.id === id);
  if (idx === -1) return entries;
  const nextIdx = direction === "up" ? idx - 1 : idx + 1;
  if (nextIdx < 0 || nextIdx >= entries.length) return entries;
  const copy = [...entries];
  const [moved] = copy.splice(idx, 1);
  copy.splice(nextIdx, 0, moved);
  return copy;
}
function updateControlAction(controls, id, patch) {
  return controls.map((ctrl) => ctrl.id === id ? { ...ctrl, ...patch } : ctrl);
}

// src/design-system/slider/sliderTokens.ts
var SLIDER_ACCENT_COLORS = Object.freeze({
  blue: { label: "Blue", light: "#007AFF", dark: "#0A84FF" },
  green: { label: "Green", light: "#34C759", dark: "#30D158" },
  indigo: { label: "Indigo", light: "#5856D6", dark: "#5E5CE6" },
  orange: { label: "Orange", light: "#FF9500", dark: "#FF9F0A" },
  red: { label: "Red", light: "#FF383C", dark: "#FF453A" }
});
var SLIDER_SYMBOL_PRESETS = [
  { id: "brightness", label: "Brightness" },
  { id: "volume", label: "Volume" },
  { id: "zoom", label: "Zoom" },
  { id: "contrast", label: "Min / Max" }
];
var FIGMA_SLIDER_DEFAULTS = Object.freeze({
  mode: "light",
  value: 0,
  min: 0,
  max: 100,
  step: 1,
  width: 400,
  state: "idle",
  showTicks: true,
  tickCount: 5,
  snapToTicks: false,
  showSymbols: true,
  symbolPreset: "brightness",
  showSeparator: true,
  accent: "blue",
  disabled: false,
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
var SLIDER_TOKEN_CATALOG = [
  {
    figmaVariable: "Sliders Container (50:1372)",
    figmaValue: "400px \xD7 52px (px: 16px, pb: 1px)",
    propOrCss: "width / --si-slider-width",
    category: "Geometry",
    notes: "Outer vertical frame holding top 1px vibrant separator and 50px horizontal control row."
  },
  {
    figmaVariable: "Frame Row Spacing",
    figmaValue: "50px tall \xB7 12px horizontal gap",
    propOrCss: "--si-slider-gap",
    category: "Geometry",
    notes: "Aligns 32px Symbol - Min, flexible 280px track Stack, and 32px Symbol - Max."
  },
  {
    figmaVariable: "Separators/Vibrant",
    figmaValue: "#E6E6E6 (linear-burn) / rgba(255,255,255,0.14)",
    propOrCss: "--si-slider-separator",
    category: "Color",
    notes: "1px top hairline divider rendered across the 368px inner frame width."
  },
  {
    figmaVariable: "Labels/Secondary",
    figmaValue: "rgba(60, 60, 67, 0.6) / rgba(235, 235, 245, 0.6)",
    propOrCss: "--si-slider-symbol-color",
    category: "Color",
    notes: "Color of the 32\xD750 flanking Symbol - Min and Symbol - Max icons (17px / 22px, 590)."
  },
  {
    figmaVariable: "Fills/Primary (Track)",
    figmaValue: "rgba(120, 120, 128, 0.2) \xB7 6px height \xB7 r: 3px",
    propOrCss: "--si-slider-track-bg",
    category: "Track & Ticks",
    notes: "Unfilled horizontal rail with 0.6 corner smoothing and centered vertical alignment."
  },
  {
    figmaVariable: "Labels/Quaternary (Ticks)",
    figmaValue: "rgba(60, 60, 67, 0.18) \xB7 4\xD74px ellipses (5 dots)",
    propOrCss: "--si-slider-tick-color",
    category: "Track & Ticks",
    notes: "Evenly spaced 4px circular ticks inset 16px from track ends, 4px below the track."
  },
  {
    figmaVariable: "Knob (Idle Capsule)",
    figmaValue: "38px \xD7 24px \xB7 r: 100px \xB7 #FFFFFF",
    propOrCss: "--si-slider-knob-w / --si-slider-knob-h",
    category: "Knob & Glass",
    notes: "Elongated pill thumb with dual drop shadows: 0 6px 13px and 0 0.5px 4px at 12% black."
  },
  {
    figmaVariable: "Knob (Active Liquid Glass)",
    figmaValue: "52px \xD7 32px \xB7 native CSS backdrop-filter",
    propOrCss: 'state="active" / glass',
    category: "Knob & Glass",
    notes: "On drag or Active state, the thumb lifts into a translucent native CSS blur capsule over the track."
  }
];
function clampSliderValue(value, min = 0, max = 100) {
  if (!Number.isFinite(value)) return min;
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  return Math.min(hi, Math.max(lo, value));
}
function snapSliderValue(rawValue, min, max, step, snapToTicks, tickCount) {
  const clamped = clampSliderValue(rawValue, min, max);
  const range = max - min;
  if (range <= 0) return min;
  if (snapToTicks && tickCount >= 2) {
    const intervals = tickCount - 1;
    const ratio = (clamped - min) / range;
    const nearestTick = Math.round(ratio * intervals);
    const snapped = min + nearestTick / intervals * range;
    return Number(clampSliderValue(snapped, min, max).toFixed(2));
  }
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
  const stepped = min + Math.round((clamped - min) / safeStep) * safeStep;
  return Number(clampSliderValue(stepped, min, max).toFixed(2));
}
function sliderValueToPercent(value, min = 0, max = 100) {
  const range = max - min;
  if (range <= 0) return 0;
  return (clampSliderValue(value, min, max) - min) / range * 100;
}
function generateSliderJsx(config) {
  const lines = [
    `import { useState } from 'react';`,
    `import { Slider } from 'slightly-ios';`,
    ``,
    `export function ExampleSlider() {`,
    `  const [value, setValue] = useState(${config.value});`,
    ``,
    `  return (`,
    `    <Slider`,
    `      value={value}`,
    `      onChange={setValue}`
  ];
  if (config.mode !== FIGMA_SLIDER_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (config.min !== FIGMA_SLIDER_DEFAULTS.min) {
    lines.push(`      min={${config.min}}`);
  }
  if (config.max !== FIGMA_SLIDER_DEFAULTS.max) {
    lines.push(`      max={${config.max}}`);
  }
  if (config.step !== FIGMA_SLIDER_DEFAULTS.step) {
    lines.push(`      step={${config.step}}`);
  }
  if (config.width !== FIGMA_SLIDER_DEFAULTS.width) {
    lines.push(`      width={${config.width}}`);
  }
  if (config.state !== FIGMA_SLIDER_DEFAULTS.state) {
    lines.push(`      state="${config.state}"`);
  }
  if (!config.showTicks) {
    lines.push(`      showTicks={false}`);
  } else if (config.tickCount !== FIGMA_SLIDER_DEFAULTS.tickCount) {
    lines.push(`      tickCount={${config.tickCount}}`);
  }
  if (config.snapToTicks) {
    lines.push(`      snapToTicks`);
  }
  if (!config.showSymbols) {
    lines.push(`      showSymbols={false}`);
  } else if (config.symbolPreset !== FIGMA_SLIDER_DEFAULTS.symbolPreset) {
    lines.push(`      symbolPreset="${config.symbolPreset}"`);
  }
  if (!config.showSeparator) {
    lines.push(`      showSeparator={false}`);
  }
  if (config.accent !== FIGMA_SLIDER_DEFAULTS.accent) {
    lines.push(`      accent="${config.accent}"`);
  }
  if (config.disabled) {
    lines.push(`      disabled`);
  }
  if (hasCustomGlassTokens(config.glass)) {
    const g = config.glass;
    lines.push(`      glass={{`);
    lines.push(`        frost: ${g.frost},`);
    lines.push(`        refraction: ${g.refraction},`);
    lines.push(`        depth: ${g.depth},`);
    lines.push(`        dispersion: ${g.dispersion},`);
    lines.push(`        lightAngle: ${g.lightAngle},`);
    lines.push(`        lightIntensity: ${g.lightIntensity},`);
    lines.push(`        splay: ${g.splay},`);
    lines.push(`        surfaceOpacity: ${g.surfaceOpacity},`);
    lines.push(`      }}`);
  }
  lines.push(`      ariaLabel="Level"`);
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);
  return lines.join("\n");
}
function generateSliderCssTokens(config) {
  const isDark = config.mode === "dark";
  const accentHex = isDark ? SLIDER_ACCENT_COLORS[config.accent].dark : SLIDER_ACCENT_COLORS[config.accent].light;
  return [
    `:root {`,
    `  /* Slightly iOS Slider \u2014 Geometry (Node 50:1372) */`,
    `  --si-slider-width: ${config.width}px;`,
    `  --si-slider-height: 52px;`,
    `  --si-slider-px: 16px;`,
    `  --si-slider-gap: 12px;`,
    `  --si-slider-track-h: 6px;`,
    `  --si-slider-track-radius: 3px;`,
    `  --si-slider-tick-size: 4px;`,
    `  --si-slider-knob-w: 38px;`,
    `  --si-slider-knob-h: 24px;`,
    `  --si-slider-knob-radius: 100px;`,
    ``,
    `  /* Slightly iOS Slider \u2014 ${isDark ? "Dark" : "Light"} Semantic Colors */`,
    `  --si-slider-separator: ${isDark ? "rgba(255, 255, 255, 0.14)" : "#E6E6E6"};`,
    `  --si-slider-symbol-color: ${isDark ? "rgba(235, 235, 245, 0.6)" : "rgba(60, 60, 67, 0.6)"};`,
    `  --si-slider-track-bg: ${isDark ? "rgba(120, 120, 128, 0.36)" : "rgba(120, 120, 128, 0.2)"};`,
    `  --si-slider-track-fill: ${accentHex};`,
    `  --si-slider-tick-color: ${isDark ? "rgba(235, 235, 245, 0.18)" : "rgba(60, 60, 67, 0.18)"};`,
    `  --si-slider-knob-bg: #FFFFFF;`,
    `  --si-slider-knob-shadow: 0 6px 13px rgba(0, 0, 0, 0.12), 0 0.5px 4px rgba(0, 0, 0, 0.12);`,
    `}`
  ].join("\n");
}

// src/design-system/toggle-switch/toggleSwitchTokens.ts
var TOGGLE_ACCENT_COLORS = Object.freeze({
  green: { label: "Green (Figma)", light: "#34C759", dark: "#30D158" },
  blue: { label: "Blue", light: "#007AFF", dark: "#0A84FF" },
  indigo: { label: "Indigo", light: "#5856D6", dark: "#5E5CE6" },
  orange: { label: "Orange", light: "#FF9500", dark: "#FF9F0A" },
  red: { label: "Red", light: "#FF383C", dark: "#FF453A" }
});
var FIGMA_TOGGLE_SWITCH_DEFAULTS = Object.freeze({
  mode: "light",
  checked: true,
  enabled: true,
  state: "idle",
  showAxLabel: false,
  accent: "green",
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
var TOGGLE_SWITCH_TOKEN_CATALOG = [
  {
    figmaVariable: "Toggle - Switch Track (50:1442)",
    figmaValue: "64px \xD7 28px \xB7 r: 100px (smoothing 0.6)",
    propOrCss: "--si-toggle-w / --si-toggle-h",
    category: "Geometry",
    notes: "Wide elongated capsule track sized for the 38\xD724 Liquid Glass knob with 2px inset."
  },
  {
    figmaVariable: "Accents/Green (Is On = True)",
    figmaValue: "#34C759 (Light) / #30D158 (Dark)",
    propOrCss: "--si-toggle-on-bg",
    category: "Color",
    notes: "Active track fill mapped directly from Figma rgb(52, 199, 89)."
  },
  {
    figmaVariable: "Fills/Primary (Is On = False)",
    figmaValue: "rgba(120, 120, 128, 0.16) / rgba(120, 120, 128, 0.32)",
    propOrCss: "--si-toggle-off-bg",
    category: "Color",
    notes: "Inactive neutral track fill preserving contrast across light and dark backdrops."
  },
  {
    figmaVariable: "Knob (Idle Capsule)",
    figmaValue: "38px \xD7 24px \xB7 r: 100px \xB7 #FFFFFF",
    propOrCss: "--si-toggle-knob-w / --si-toggle-knob-h",
    category: "Knob & Glass",
    notes: "2px vertical and horizontal margin; glides 22px between Off (2px) and On (24px)."
  },
  {
    figmaVariable: "Knob (Active Liquid Glass)",
    figmaValue: "48px \xD7 30px \xB7 native CSS backdrop-filter",
    propOrCss: 'state="active" / glass',
    category: "Knob & Glass",
    notes: "On pointer press, drag, or Active state, lifts into a translucent native CSS blur pill."
  },
  {
    figmaVariable: "Show AX Label (I50:1442;6152:1755)",
    figmaValue: "On: 1\xD710px white bar | Off: 10px hollow ring",
    propOrCss: "showAxLabel",
    category: "Accessibility",
    notes: "Optional high-clarity On/Off accessibility indicators centered inside the 21px track gutter."
  },
  {
    figmaVariable: "Is Enabled = False",
    figmaValue: "opacity: 0.45 \xB7 pointer-events blocked",
    propOrCss: "disabled / enabled={false}",
    category: "Accessibility",
    notes: "Visual and semantic disabled state exposing aria-disabled and blocking toggle transitions."
  }
];
function resolveToggleNextChecked(current, enabled, forced) {
  if (!enabled) return current;
  return typeof forced === "boolean" ? forced : !current;
}
function generateToggleSwitchJsx(config) {
  const lines = [
    `import { useState } from 'react';`,
    `import { ToggleSwitch } from 'slightly-ios';`,
    ``,
    `export function ExampleToggleSwitch() {`,
    `  const [checked, setChecked] = useState(${config.checked});`,
    ``,
    `  return (`,
    `    <ToggleSwitch`,
    `      checked={checked}`,
    `      onChange={setChecked}`
  ];
  if (config.mode !== FIGMA_TOGGLE_SWITCH_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (!config.enabled) {
    lines.push(`      disabled`);
  }
  if (config.state !== FIGMA_TOGGLE_SWITCH_DEFAULTS.state) {
    lines.push(`      state="${config.state}"`);
  }
  if (config.showAxLabel) {
    lines.push(`      showAxLabel`);
  }
  if (config.accent !== FIGMA_TOGGLE_SWITCH_DEFAULTS.accent) {
    lines.push(`      accent="${config.accent}"`);
  }
  if (hasCustomGlassTokens(config.glass)) {
    const g = config.glass;
    lines.push(`      glass={{`);
    lines.push(`        frost: ${g.frost},`);
    lines.push(`        refraction: ${g.refraction},`);
    lines.push(`        depth: ${g.depth},`);
    lines.push(`        dispersion: ${g.dispersion},`);
    lines.push(`        lightAngle: ${g.lightAngle},`);
    lines.push(`        lightIntensity: ${g.lightIntensity},`);
    lines.push(`        splay: ${g.splay},`);
    lines.push(`        surfaceOpacity: ${g.surfaceOpacity},`);
    lines.push(`      }}`);
  }
  lines.push(`      ariaLabel="Enable feature"`);
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);
  return lines.join("\n");
}
function generateToggleSwitchCssTokens(config) {
  const isDark = config.mode === "dark";
  const accentHex = isDark ? TOGGLE_ACCENT_COLORS[config.accent].dark : TOGGLE_ACCENT_COLORS[config.accent].light;
  return [
    `:root {`,
    `  /* Slightly iOS Toggle Switch \u2014 Geometry (Node 50:1442) */`,
    `  --si-toggle-w: 64px;`,
    `  --si-toggle-h: 28px;`,
    `  --si-toggle-radius: 100px;`,
    `  --si-toggle-inset: 2px;`,
    `  --si-toggle-knob-w: 38px;`,
    `  --si-toggle-knob-h: 24px;`,
    `  --si-toggle-knob-travel: 22px;`,
    ``,
    `  /* Slightly iOS Toggle Switch \u2014 ${isDark ? "Dark" : "Light"} Semantic Colors */`,
    `  --si-toggle-on-bg: ${accentHex};`,
    `  --si-toggle-off-bg: ${isDark ? "rgba(120, 120, 128, 0.32)" : "rgba(120, 120, 128, 0.16)"};`,
    `  --si-toggle-knob-bg: #FFFFFF;`,
    `  --si-toggle-ax-on: #FFFFFF;`,
    `  --si-toggle-ax-off: ${isDark ? "rgba(235, 235, 245, 0.55)" : "rgba(60, 60, 67, 0.5)"};`,
    `}`
  ].join("\n");
}

// src/design-system/shared/customIconSpec.ts
var SAFE_SVG_TAGS = /* @__PURE__ */ new Set([
  "path",
  "circle",
  "rect",
  "line",
  "polyline",
  "polygon"
]);
var ALLOWED_ATTRS = /* @__PURE__ */ new Set([
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "width",
  "height",
  "points",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "opacity",
  "fill-rule",
  "clip-rule"
]);
function parseAttributes(rawAttrs) {
  const attrs = {};
  const attrRegex = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let match;
  while ((match = attrRegex.exec(rawAttrs)) !== null) {
    const key = match[1].toLowerCase();
    const val = (match[2] ?? match[3] ?? "").trim();
    if (!ALLOWED_ATTRS.has(key)) continue;
    if (/javascript:|expression\s*\(|url\s*\(/i.test(val)) continue;
    attrs[key] = val;
  }
  return attrs;
}
function isSafeCustomIconImageUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (/^(https?:\/\/|\/(?!\/))/i.test(trimmed)) return true;
  if (/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);/i.test(trimmed)) return true;
  return false;
}
function parseSafeSvgIcon(raw) {
  const trimmed = raw.trim();
  if (!/^<svg\b/i.test(trimmed)) return null;
  const openMatch = trimmed.match(/<svg\b([^>]*)>/i);
  const svgAttrRaw = openMatch?.[1] ?? "";
  const viewBoxMatch = svgAttrRaw.match(/viewBox\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const viewBox = (viewBoxMatch?.[1] ?? viewBoxMatch?.[2] ?? "0 0 24 24").trim();
  const fillMatch = svgAttrRaw.match(/\bfill\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const strokeMatch = svgAttrRaw.match(/\bstroke\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const strokeWidthMatch = svgAttrRaw.match(/\bstroke-width\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const strokeCapMatch = svgAttrRaw.match(/\bstroke-linecap\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const strokeJoinMatch = svgAttrRaw.match(/\bstroke-linejoin\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const elements = [];
  const tagRegex = /<(path|circle|rect|line|polyline|polygon)\b([^>]*?)\/?\s*>/gi;
  let tagMatch;
  while ((tagMatch = tagRegex.exec(trimmed)) !== null) {
    const tag = tagMatch[1].toLowerCase();
    if (!SAFE_SVG_TAGS.has(tag)) continue;
    const attrs = parseAttributes(tagMatch[2] ?? "");
    if (Object.keys(attrs).length === 0) continue;
    elements.push({
      tag,
      attrs
    });
  }
  if (elements.length === 0) return null;
  return {
    viewBox,
    fill: fillMatch?.[1] ?? fillMatch?.[2],
    stroke: strokeMatch?.[1] ?? strokeMatch?.[2],
    strokeWidth: strokeWidthMatch?.[1] ?? strokeWidthMatch?.[2],
    strokeLinecap: strokeCapMatch?.[1] ?? strokeCapMatch?.[2],
    strokeLinejoin: strokeJoinMatch?.[1] ?? strokeJoinMatch?.[2],
    elements
  };
}
function looksLikeSvgPathData(raw) {
  const trimmed = raw.trim();
  return /^[Mm]\s*-?\d/.test(trimmed) && /[LlHhVvCcSsQqTtAaZz]/.test(trimmed);
}
function classifyCustomIconString(raw) {
  const trimmed = raw.trim();
  if (parseSafeSvgIcon(trimmed)) return "svg";
  if (looksLikeSvgPathData(trimmed)) return "path";
  if (isSafeCustomIconImageUrl(trimmed)) return "image";
  return "text";
}
function formatCustomIconJsxExpression(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return '""';
  const kind = classifyCustomIconString(trimmed);
  if (kind === "svg") {
    const parsed = parseSafeSvgIcon(trimmed);
    if (parsed) {
      const inner = parsed.elements.map((el) => {
        const attrStr = Object.entries(el.attrs).map(([k, v]) => `${k}=${JSON.stringify(v)}`).join(" ");
        return `<${el.tag} ${attrStr} />`;
      }).join("");
      return `<svg viewBox=${JSON.stringify(parsed.viewBox)} fill=${JSON.stringify(
        parsed.fill ?? "none"
      )} stroke=${JSON.stringify(parsed.stroke ?? "currentColor")} strokeWidth={${Number(parsed.strokeWidth) || 2}}>${inner}</svg>`;
    }
  }
  if (kind === "path") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d=${JSON.stringify(
      trimmed
    )} /></svg>`;
  }
  if (kind === "image") {
    return `<img src=${JSON.stringify(trimmed)} alt="" className="h-full w-full object-contain" />`;
  }
  return JSON.stringify(trimmed);
}
function formatCustomIconJsxPropValue(raw) {
  const expr = formatCustomIconJsxExpression(raw);
  return expr.startsWith("<") ? `{${expr}}` : expr;
}

// src/design-system/tab-bar/tabBarTokens.ts
var FIGMA_TAB_BAR_GLASS_DEFAULTS = Object.freeze({
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.52
});
var FIGMA_TAB_BAR_DEFAULTS = Object.freeze({
  mode: "light",
  orientation: "horizontal",
  type: "default",
  minimized: false,
  activeId: "tab-1",
  items: [
    { id: "tab-1", label: "Tab 1", icon: "sparkles" },
    { id: "tab-2", label: "Tab 2", icon: "home" }
  ],
  glass: { ...FIGMA_TAB_BAR_GLASS_DEFAULTS }
});
var EXTRA_TAB_TEMPLATES = [
  { label: "Explore", icon: "compass" },
  { label: "Library", icon: "layers" },
  { label: "Profile", icon: "user" }
];
var TAB_BAR_TOKEN_CATALOG = [
  {
    figmaVariable: "Liquid Glass/Frost - Regular",
    figmaValue: "6px (radius)",
    propOrCss: "glass.frost / --si-tab-glass-frost",
    category: "Liquid Glass",
    notes: "Crisper optical clarity than Medium (16px) so floating navigation refracts scrolling content."
  },
  {
    figmaVariable: "Liquid Glass/Refraction & Depth - Regular",
    figmaValue: "Refraction 0.7 \xB7 Depth 30 \xB7 Dispersion 0.2 \xB7 Splay 0.2",
    propOrCss: "glass.*",
    category: "Liquid Glass",
    notes: "Shared native CSS backdrop-filter blur and specular rim parameters mapped to a 1000px capsule."
  },
  {
    figmaVariable: "Tab Bar - iPhone Capsule (50:1447)",
    figmaValue: "Height 62px (54px buttons + 4px inset) \xB7 r: 1000px",
    propOrCss: '--si-tab-h-height / orientation="horizontal"',
    category: "Horizontal (50:1447)",
    notes: "Floating bottom pill; 188px wide for 2 tabs (92px per tab), scales smoothly for 2\u20135 tabs."
  },
  {
    figmaVariable: "Horizontal Tab Label Typography",
    figmaValue: "SF Pro 590 \xB7 10px / 12px \xB7 -0.1px tracking",
    propOrCss: "--si-tab-label-size",
    category: "Horizontal (50:1447)",
    notes: "Centered directly below the 28px icon slot with 1px vertical spacing."
  },
  {
    figmaVariable: "Tab Bar - iPhone Duo Capsule (50:1672)",
    figmaValue: "48px \xD7 110px (2 tabs: 6px py + 2\xD748px + 2px gap)",
    propOrCss: '--si-tab-v-width / orientation="vertical"',
    category: "Vertical (50:1672)",
    notes: "Icon-only vertical floating pill rail with 44\xD752px vibrant selection capsule."
  },
  {
    figmaVariable: "Accents/Blue (Selected Tab)",
    figmaValue: "#0088FF (Light) / #0A84FF (Dark)",
    propOrCss: "--si-tab-selected-color",
    category: "Color",
    notes: "Applied to the active tab symbol and label (exact Figma rgb(0, 136, 255))."
  },
  {
    figmaVariable: "Labels - Vibrant/Primary (Idle Tab)",
    figmaValue: "#1A1A1A (Light) / #FFFFFF (Dark)",
    propOrCss: "--si-tab-idle-color",
    category: "Color",
    notes: "Unselected tab icon and label color with linear-burn contrast in Light mode."
  },
  {
    figmaVariable: "Fills - Vibrant/Tertiary (Selection)",
    figmaValue: "#EDEDED (linear-burn) / rgba(255,255,255,0.16)",
    propOrCss: "--si-tab-selection-bg",
    category: "Color",
    notes: "Full-radius (100px) sliding selection capsule gliding beneath the active tab."
  }
];
function hasCustomTabBarGlass(glass) {
  return glass.frost !== FIGMA_TAB_BAR_GLASS_DEFAULTS.frost || glass.refraction !== FIGMA_TAB_BAR_GLASS_DEFAULTS.refraction || glass.depth !== FIGMA_TAB_BAR_GLASS_DEFAULTS.depth || glass.dispersion !== FIGMA_TAB_BAR_GLASS_DEFAULTS.dispersion || glass.lightAngle !== FIGMA_TAB_BAR_GLASS_DEFAULTS.lightAngle || glass.lightIntensity !== FIGMA_TAB_BAR_GLASS_DEFAULTS.lightIntensity || glass.splay !== FIGMA_TAB_BAR_GLASS_DEFAULTS.splay || glass.surfaceOpacity !== FIGMA_TAB_BAR_GLASS_DEFAULTS.surfaceOpacity;
}
function setTabBarCount(items, targetCount, currentActiveId) {
  const count = Math.max(2, Math.min(5, Math.round(targetCount)));
  let nextItems = items.slice(0, count);
  while (nextItems.length < count) {
    const idx = nextItems.length;
    const template = EXTRA_TAB_TEMPLATES[(idx - 2) % EXTRA_TAB_TEMPLATES.length] ?? {
      label: `Tab ${idx + 1}`,
      icon: "star"
    };
    nextItems = [
      ...nextItems,
      {
        id: `tab-${idx + 1}`,
        label: idx < 2 ? `Tab ${idx + 1}` : template.label,
        icon: template.icon
      }
    ];
  }
  const stillExists = nextItems.some((item) => item.id === currentActiveId);
  return {
    items: nextItems,
    activeId: stillExists ? currentActiveId : nextItems[0].id
  };
}
function updateTabItem(items, id, patch) {
  return items.map((item) => item.id === id ? { ...item, ...patch } : item);
}
function addTabItem(items) {
  if (items.length >= 5) return items;
  const idx = items.length;
  const template = EXTRA_TAB_TEMPLATES[(idx - 2 + EXTRA_TAB_TEMPLATES.length) % EXTRA_TAB_TEMPLATES.length];
  return [
    ...items,
    {
      id: `tab-${Date.now()}-${idx + 1}`,
      label: template?.label ?? `Tab ${idx + 1}`,
      icon: template?.icon ?? "star"
    }
  ];
}
function removeTabItem(items, id, activeId) {
  if (items.length <= 2) return { items, activeId };
  const next = items.filter((item) => item.id !== id);
  const nextActive = next.some((item) => item.id === activeId) ? activeId : next[0].id;
  return { items: next, activeId: nextActive };
}
function moveTabItem(items, id, direction) {
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) return items;
  const target = direction === "up" ? idx - 1 : idx + 1;
  if (target < 0 || target >= items.length) return items;
  const copy = [...items];
  const [moved] = copy.splice(idx, 1);
  copy.splice(target, 0, moved);
  return copy;
}
function escapeStr2(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
}
function generateTabBarJsx(config) {
  const lines = [
    `import { useState } from 'react';`,
    `import { TabBar } from 'slightly-ios';`,
    ``,
    `export function ExampleTabBar() {`,
    `  const [activeId, setActiveId] = useState("${escapeStr2(config.activeId)}");`,
    ``,
    `  return (`,
    `    <TabBar`
  ];
  if (config.orientation !== FIGMA_TAB_BAR_DEFAULTS.orientation) {
    lines.push(`      orientation="${config.orientation}"`);
  }
  if (config.mode !== FIGMA_TAB_BAR_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (config.type !== FIGMA_TAB_BAR_DEFAULTS.type) {
    lines.push(`      type="${config.type}"`);
  }
  if (config.minimized) {
    lines.push(`      minimized`);
  }
  if (hasCustomTabBarGlass(config.glass)) {
    const g = config.glass;
    lines.push(`      glass={{`);
    lines.push(`        frost: ${g.frost},`);
    lines.push(`        refraction: ${g.refraction},`);
    lines.push(`        depth: ${g.depth},`);
    lines.push(`        dispersion: ${g.dispersion},`);
    lines.push(`        lightAngle: ${g.lightAngle},`);
    lines.push(`        lightIntensity: ${g.lightIntensity},`);
    lines.push(`        splay: ${g.splay},`);
    lines.push(`        surfaceOpacity: ${g.surfaceOpacity},`);
    lines.push(`      }}`);
  }
  lines.push(`      activeId={activeId}`);
  lines.push(`      onSelect={setActiveId}`);
  lines.push(`      items={[`);
  for (const item of config.items) {
    const customIcon = typeof item.customIcon === "string" ? item.customIcon.trim() : "";
    const useCustomIcon = item.iconSource === "custom" ? customIcon.length > 0 : item.iconSource !== "preset" && customIcon.length > 0;
    const parts = [
      `id: "${escapeStr2(item.id)}"`,
      `label: "${escapeStr2(item.label)}"`,
      useCustomIcon ? `customIcon: ${formatCustomIconJsxExpression(customIcon)}` : `icon: "${item.icon ?? "sparkles"}"`
    ];
    if (item.badge) parts.push(`badge: "${escapeStr2(item.badge)}"`);
    lines.push(`        { ${parts.join(", ")} },`);
  }
  lines.push(`      ]}`);
  if (config.type === "search") {
    lines.push(`      onSearchClick={() => console.log('Open search')}`);
  }
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);
  return lines.join("\n");
}
function generateTabBarCssTokens(config) {
  const isDark = config.mode === "dark";
  return [
    `:root {`,
    `  /* Slightly iOS Tab Bar \u2014 Geometry (Nodes 50:1447 & 50:1672) */`,
    `  --si-tab-radius: 1000px;`,
    `  --si-tab-h-height: 62px;`,
    `  --si-tab-h-button-h: 54px;`,
    `  --si-tab-v-width: 48px;`,
    `  --si-tab-v-button-size: 48px;`,
    `  --si-tab-v-gap: 2px;`,
    `  --si-tab-label-size: 10px;`,
    `  --si-tab-label-lh: 12px;`,
    ``,
    `  /* Slightly iOS Tab Bar \u2014 ${isDark ? "Dark" : "Light"} Liquid Glass Regular */`,
    `  --si-tab-selected-color: ${isDark ? "#0A84FF" : "#0088FF"};`,
    `  --si-tab-idle-color: ${isDark ? "#FFFFFF" : "#1A1A1A"};`,
    `  --si-tab-selection-bg: ${isDark ? "rgba(255, 255, 255, 0.16)" : "#EDEDED"};`,
    `  --si-tab-glass-frost: ${config.glass.frost}px;`,
    `  --si-tab-glass-refraction: ${config.glass.refraction};`,
    `  --si-tab-glass-depth: ${config.glass.depth}px;`,
    `  --si-tab-glass-dispersion: ${config.glass.dispersion};`,
    `}`
  ].join("\n");
}

// src/design-system/typography/typographyTokens.ts
var FIGMA_SF_PRO_STACK = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', system-ui, sans-serif";
var FIGMA_TYPOGRAPHY_SCALES = Object.freeze([
  {
    scale: "large-title",
    label: "Large Title",
    figmaGroupName: "Large Title",
    figmaFrameId: "56:1796",
    fontSize: 34,
    lineHeight: 41,
    letterSpacing: 0.4,
    emphasizedWeight: 700,
    supportsItalic: false,
    defaultElement: "h1",
    category: "display",
    figmaVariables: {
      size: "Size/Large Title",
      leading: "Leading/Large Title",
      tracking: "Typography/Letter spacing/Large-title"
    }
  },
  {
    scale: "title-1",
    label: "Title 1",
    figmaGroupName: "Title1",
    figmaFrameId: "56:1955",
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 0.38,
    emphasizedWeight: 700,
    supportsItalic: false,
    defaultElement: "h2",
    category: "display",
    figmaVariables: {
      size: "Size/Title 1",
      leading: "Leading/Title 1",
      tracking: "Typography/Letter spacing/Title-1"
    }
  },
  {
    scale: "title-2",
    label: "Title 2",
    figmaGroupName: "Title2",
    figmaFrameId: "56:1974",
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.26,
    emphasizedWeight: 700,
    supportsItalic: false,
    defaultElement: "h3",
    category: "display",
    figmaVariables: {
      size: "Size/Title 2",
      leading: "Leading/Title 2",
      tracking: "Typography/Letter spacing/Title-2"
    }
  },
  {
    scale: "title-3",
    label: "Title 3",
    figmaGroupName: "Title3",
    figmaFrameId: "56:1993",
    fontSize: 20,
    lineHeight: 25,
    letterSpacing: -0.45,
    emphasizedWeight: 590,
    supportsItalic: false,
    defaultElement: "h4",
    category: "display",
    figmaVariables: {
      size: "Size/Title 3",
      leading: "Leading/Title 3",
      tracking: "Typography/Letter spacing/Title-3"
    }
  },
  {
    scale: "body",
    label: "Body",
    figmaGroupName: "Body",
    figmaFrameId: "56:2013",
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.43,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: "p",
    category: "content",
    figmaVariables: {
      size: "Size/Body",
      leading: "Leading/Body",
      tracking: "Typography/Letter spacing/Body"
    }
  },
  {
    scale: "callout",
    label: "Callout",
    figmaGroupName: "Callout",
    figmaFrameId: "56:2038",
    fontSize: 16,
    lineHeight: 21,
    letterSpacing: -0.31,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: "p",
    category: "content",
    figmaVariables: {
      size: "Size/Callout",
      leading: "Leading/Callout",
      tracking: "Typography/Letter spacing/Callout"
    }
  },
  {
    scale: "subheadline",
    label: "Subheadline",
    figmaGroupName: "Subheadline",
    figmaFrameId: "56:2061",
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.23,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: "p",
    category: "content",
    figmaVariables: {
      size: "Size/Subheadline",
      leading: "Leading/Subheadline",
      tracking: "Typography/Letter spacing/Subheadline"
    }
  },
  {
    scale: "footnote",
    label: "Footnote",
    figmaGroupName: "Footnote",
    figmaFrameId: "56:2084",
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: "span",
    category: "caption",
    figmaVariables: {
      size: "Size/Footnote",
      leading: "Leading/Footnote",
      tracking: "Typography/Letter spacing/Footnote"
    }
  },
  {
    scale: "caption-1",
    label: "Caption 1",
    figmaGroupName: "Caption1",
    figmaFrameId: "56:2107",
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: "span",
    category: "caption",
    figmaVariables: {
      size: "Size/Caption 1",
      leading: "Leading/Caption 1",
      tracking: "Typography/Letter spacing/Caption-1"
    }
  },
  {
    scale: "caption-2",
    label: "Caption 2",
    figmaGroupName: "Caption2",
    figmaFrameId: "56:2145",
    fontSize: 11,
    lineHeight: 13,
    letterSpacing: 0.06,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: "span",
    category: "caption",
    figmaVariables: {
      size: "Size/Caption 2",
      leading: "Leading/Caption 2",
      tracking: "Typography/Letter spacing/Caption-2"
    }
  }
]);
var FIGMA_NODE_MAP = {
  "large-title/regular": { nodeId: "56:1780", styleId: "12635:87" },
  "large-title/emphasized": { nodeId: "56:1952", styleId: "12635:88" },
  "title-1/regular": { nodeId: "56:1956", styleId: "12635:89" },
  "title-1/emphasized": { nodeId: "56:1957", styleId: "12635:90" },
  "title-2/regular": { nodeId: "56:1975", styleId: "12635:91" },
  "title-2/emphasized": { nodeId: "56:1976", styleId: "12635:92" },
  "title-3/regular": { nodeId: "56:1994", styleId: "12635:93" },
  "title-3/emphasized": { nodeId: "56:1995", styleId: "12635:94" },
  "body/regular": { nodeId: "56:2014", styleId: "12635:97" },
  "body/emphasized": { nodeId: "56:2015", styleId: "12635:98" },
  "body/italic": { nodeId: "56:2032", styleId: "12635:99" },
  "body/emphasized-italic": { nodeId: "56:2035", styleId: "12635:100" },
  "callout/regular": { nodeId: "56:2039", styleId: "12635:101" },
  "callout/emphasized": { nodeId: "56:2040", styleId: "12635:102" },
  "callout/italic": { nodeId: "56:2041", styleId: "12635:103" },
  "callout/emphasized-italic": { nodeId: "56:2042", styleId: "12635:104" },
  "subheadline/regular": { nodeId: "56:2062", styleId: "12635:105" },
  "subheadline/emphasized": { nodeId: "56:2063", styleId: "12635:106" },
  "subheadline/italic": { nodeId: "56:2064", styleId: "12635:107" },
  "subheadline/emphasized-italic": { nodeId: "56:2065", styleId: "12635:108" },
  "footnote/regular": { nodeId: "56:2085", styleId: "12635:109" },
  "footnote/emphasized": { nodeId: "56:2086", styleId: "12635:110" },
  "footnote/italic": { nodeId: "56:2087", styleId: "12635:111" },
  "footnote/emphasized-italic": { nodeId: "56:2088", styleId: "12635:112" },
  "caption-1/regular": { nodeId: "56:2108", styleId: "12635:113" },
  "caption-1/emphasized": { nodeId: "56:2109", styleId: "12635:114" },
  "caption-1/italic": { nodeId: "56:2110", styleId: "12635:115" },
  "caption-1/emphasized-italic": { nodeId: "56:2111", styleId: "12635:116" },
  "caption-2/regular": { nodeId: "56:2146", styleId: "12635:117" },
  "caption-2/emphasized": { nodeId: "56:2147", styleId: "12635:121" },
  "caption-2/italic": { nodeId: "56:2148", styleId: "12635:122" },
  "caption-2/emphasized-italic": { nodeId: "56:2149", styleId: "12635:123" }
};
var VARIANT_LABELS = {
  regular: "Regular",
  emphasized: "Emphasized",
  italic: "Italic",
  "emphasized-italic": "Emphasized Italic"
};
function buildAllTypographyStyles() {
  const result = [];
  for (const scaleSpec of FIGMA_TYPOGRAPHY_SCALES) {
    const variants = scaleSpec.supportsItalic ? ["regular", "emphasized", "italic", "emphasized-italic"] : ["regular", "emphasized"];
    for (const variant of variants) {
      const key = `${scaleSpec.scale}/${variant}`;
      const nodeMeta = FIGMA_NODE_MAP[key];
      const isEmphasized = variant === "emphasized" || variant === "emphasized-italic";
      const isItalic = variant === "italic" || variant === "emphasized-italic";
      const fontWeight = isEmphasized ? scaleSpec.emphasizedWeight : 400;
      const figmaWeightVariable = fontWeight === 700 ? "Typography/Font Weight/Bold" : fontWeight === 590 && isItalic ? "Typography/Font Weight/Semibold-italic" : fontWeight === 590 ? "Typography/Font Weight/Semibold" : isItalic ? "Typography/Font Weight/Regular-italic" : "Typography/Font Weight/Regular";
      result.push({
        id: key,
        scale: scaleSpec.scale,
        scaleLabel: scaleSpec.label,
        variant,
        variantLabel: VARIANT_LABELS[variant],
        figmaName: `${scaleSpec.figmaGroupName}/${VARIANT_LABELS[variant]}`,
        figmaNodeId: nodeMeta.nodeId,
        figmaStyleId: nodeMeta.styleId,
        fontFamily: "SF Pro",
        fontSize: scaleSpec.fontSize,
        lineHeight: scaleSpec.lineHeight,
        letterSpacing: scaleSpec.letterSpacing,
        fontWeight,
        fontStyle: isItalic ? "italic" : "normal",
        defaultElement: scaleSpec.defaultElement,
        figmaWeightVariable
      });
    }
  }
  return Object.freeze(result);
}
var FIGMA_TYPOGRAPHY_STYLES = buildAllTypographyStyles();
var FIGMA_TYPOGRAPHY_DEFAULTS = Object.freeze({
  scale: "large-title",
  variant: "regular",
  surface: "dark",
  stageView: "scale",
  color: "primary",
  align: "left",
  as: "auto",
  sampleMode: "figma-labels",
  customText: "Optical clarity meets disciplined hierarchy across every Slightly iOS surface.",
  showMetricGuides: true,
  tabularNums: false,
  truncate: false,
  scaleFactor: 1,
  variantFilter: "all"
});
function getTypographyScaleSpec(scale) {
  return FIGMA_TYPOGRAPHY_SCALES.find((item) => item.scale === scale) ?? FIGMA_TYPOGRAPHY_SCALES[0];
}
function getAvailableVariantsForScale(scale) {
  const spec = getTypographyScaleSpec(scale);
  return spec.supportsItalic ? ["regular", "emphasized", "italic", "emphasized-italic"] : ["regular", "emphasized"];
}
function resolveVariantForScale(scale, variant) {
  const available = getAvailableVariantsForScale(scale);
  if (available.includes(variant)) return variant;
  if (variant === "emphasized-italic") return "emphasized";
  return "regular";
}
function getTypographyStyle(scale, variant = "regular") {
  const resolvedVariant = resolveVariantForScale(scale, variant);
  return FIGMA_TYPOGRAPHY_STYLES.find(
    (style) => style.scale === scale && style.variant === resolvedVariant
  ) ?? FIGMA_TYPOGRAPHY_STYLES[0];
}
function clampTypographyScaleFactor(factor) {
  if (!Number.isFinite(factor)) return 1;
  return Math.round(Math.min(1.5, Math.max(0.75, factor)) * 100) / 100;
}
function resolveTypographyColorValue(color, mode) {
  if (color === "inherit") return void 0;
  if (mode === "dark") {
    switch (color) {
      case "primary":
        return "#FFFFFF";
      case "secondary":
        return "rgba(235, 235, 245, 0.68)";
      case "tertiary":
        return "rgba(235, 235, 245, 0.42)";
      case "accent":
        return "#0A84FF";
      case "destructive":
        return "#FF453A";
    }
  }
  switch (color) {
    case "primary":
      return "#000000";
    case "secondary":
      return "rgba(60, 60, 67, 0.68)";
    case "tertiary":
      return "rgba(60, 60, 67, 0.38)";
    case "accent":
      return "#0088FF";
    case "destructive":
      return "#FF383C";
  }
}
function getTypographyCssStyle(scale, variant = "regular", options = {}) {
  const style = getTypographyStyle(scale, variant);
  const factor = clampTypographyScaleFactor(options.scaleFactor ?? 1);
  const scaledSize = Math.round(style.fontSize * factor * 100) / 100;
  const scaledLineHeight = Math.round(style.lineHeight * factor * 100) / 100;
  const scaledTracking = Math.round(style.letterSpacing * factor * 100) / 100;
  const resolvedColor = resolveTypographyColorValue(
    options.color ?? "inherit",
    options.mode ?? "light"
  );
  return {
    fontFamily: FIGMA_SF_PRO_STACK,
    fontSize: `${scaledSize}px`,
    lineHeight: `${scaledLineHeight}px`,
    letterSpacing: `${scaledTracking}px`,
    fontWeight: style.fontWeight,
    fontStyle: style.fontStyle,
    textAlign: options.align,
    fontVariantNumeric: options.tabularNums ? "tabular-nums" : void 0,
    color: resolvedColor
  };
}
function filterTypographyStyles(query, scaleFilter = "all", variantFilter = "all") {
  const q = query.trim().toLowerCase();
  return FIGMA_TYPOGRAPHY_STYLES.filter((style) => {
    if (scaleFilter !== "all" && style.scale !== scaleFilter) return false;
    if (variantFilter !== "all" && style.variant !== variantFilter) return false;
    if (!q) return true;
    return style.figmaName.toLowerCase().includes(q) || style.scaleLabel.toLowerCase().includes(q) || style.variantLabel.toLowerCase().includes(q) || `${style.fontSize}px`.includes(q) || String(style.fontWeight).includes(q);
  });
}
function formatLetterSpacing(value) {
  if (value === 0) return "0px";
  const sign = value > 0 ? "+" : "";
  return `${sign}${Number(value.toFixed(2))}px`;
}
function generateTypographyJsx(config) {
  const resolvedVariant = resolveVariantForScale(config.scale, config.variant);
  const spec = getTypographyStyle(config.scale, resolvedVariant);
  const props = [`scale="${spec.scale}"`];
  if (resolvedVariant !== "regular") {
    props.push(`variant="${resolvedVariant}"`);
  }
  if (config.as !== "auto" && config.as !== spec.defaultElement) {
    props.push(`as="${config.as}"`);
  }
  if (config.color !== "primary") {
    props.push(`color="${config.color}"`);
  }
  if (config.surface === "dark") {
    props.push(`mode="dark"`);
  }
  if (config.align !== "left") {
    props.push(`align="${config.align}"`);
  }
  if (config.tabularNums) {
    props.push(`tabularNums`);
  }
  if (config.truncate) {
    props.push(`truncate`);
  }
  if (config.scaleFactor !== 1) {
    props.push(`scaleFactor={${clampTypographyScaleFactor(config.scaleFactor)}}`);
  }
  const text = config.sampleMode === "figma-labels" ? spec.figmaName : config.customText || spec.figmaName;
  return `import { Typography } from 'slightly-ios';

export function ExampleTypography() {
  return (
    <Typography ${props.join(" ")}>
      ${text}
    </Typography>
  );
}`;
}
function generateTypographyCssTokens(config) {
  const factor = clampTypographyScaleFactor(config?.scaleFactor ?? 1);
  const lines = [
    `/* Slightly iOS Typography Tokens \u2014 Figma Node 56:1822 (32 Styles, SF Pro) */`,
    `:root {`,
    `  --si-font-family-sf-pro: ${FIGMA_SF_PRO_STACK};`,
    `  --si-font-weight-regular: 400;`,
    `  --si-font-weight-semibold: 590;`,
    `  --si-font-weight-bold: 700;`,
    ``
  ];
  for (const s of FIGMA_TYPOGRAPHY_SCALES) {
    const size = Math.round(s.fontSize * factor * 100) / 100;
    const leading = Math.round(s.lineHeight * factor * 100) / 100;
    const tracking = Math.round(s.letterSpacing * factor * 100) / 100;
    lines.push(`  /* ${s.label} (${s.figmaFrameId}) */`);
    lines.push(`  --si-text-${s.scale}-size: ${size}px;`);
    lines.push(`  --si-text-${s.scale}-leading: ${leading}px;`);
    lines.push(`  --si-text-${s.scale}-tracking: ${tracking}px;`);
    lines.push(`  --si-text-${s.scale}-emphasized-weight: ${s.emphasizedWeight};`);
  }
  lines.push(`}`);
  return lines.join("\n");
}
var TYPOGRAPHY_TOKEN_CATALOG = Object.freeze([
  {
    id: "font-family",
    category: "Family",
    figmaVariable: "Typography/Font family/SF Pro",
    cssVar: "--si-font-family-sf-pro",
    value: "SF Pro (System UI Fallback)",
    note: "Apple SF Pro Display / Text stack shared by every Slightly iOS component"
  },
  {
    id: "weight-regular",
    category: "Weight",
    figmaVariable: "Typography/Font Weight/Regular",
    cssVar: "--si-font-weight-regular",
    value: "400",
    note: "Default upright body and display weight across all 10 scales"
  },
  {
    id: "weight-semibold",
    category: "Weight",
    figmaVariable: "Typography/Font Weight/Semibold",
    cssVar: "--si-font-weight-semibold",
    value: "590",
    note: "Optical iOS Semibold used for Title3, Body, Callout, Subheadline, Footnote, Caption1, Caption2 Emphasized"
  },
  {
    id: "weight-bold",
    category: "Weight",
    figmaVariable: "Typography/Font Weight/Bold",
    cssVar: "--si-font-weight-bold",
    value: "700",
    note: "Bold display emphasis used exclusively for Large Title, Title1, and Title2 Emphasized"
  },
  {
    id: "weight-regular-italic",
    category: "Weight",
    figmaVariable: "Typography/Font Weight/Regular-italic",
    cssVar: "--si-font-style-italic",
    value: "400 italic",
    note: "Available on Body through Caption2 (6 scales)"
  },
  {
    id: "weight-semibold-italic",
    category: "Weight",
    figmaVariable: "Typography/Font Weight/Semibold-italic",
    cssVar: "--si-font-weight-semibold + italic",
    value: "590 italic",
    note: "Emphasized Italic on Body through Caption2 (6 scales)"
  },
  {
    id: "rhythm-group-spacing",
    category: "Rhythm",
    figmaVariable: "Fonts Frame \xB7 itemSpacing",
    cssVar: "--si-type-group-gap",
    value: "20px",
    note: "Vertical spacing between scale groups in Figma Fonts specimen frame (56:1822)"
  },
  ...FIGMA_TYPOGRAPHY_SCALES.map((s) => ({
    id: `scale-${s.scale}`,
    category: "Scale",
    figmaVariable: `${s.figmaVariables.size} / ${s.figmaVariables.leading}`,
    cssVar: `--si-text-${s.scale}-*`,
    value: `${s.fontSize}px / ${s.lineHeight}px \xB7 ${formatLetterSpacing(s.letterSpacing)}`,
    note: `${s.supportsItalic ? "4 variants (Regular, Emphasized 590, Italic, Emphasized Italic)" : `2 variants (Regular 400, Emphasized ${s.emphasizedWeight})`}`
  }))
]);

// src/design-system/segmented-control/segmentedControlTokens.ts
var SEGMENTED_CONTROL_SIZE_METRICS = Object.freeze({
  large: {
    height: 50,
    padding: 2,
    gap: 4,
    pillHeight: 46,
    fontSize: 13.33,
    lineHeight: 18,
    letterSpacing: -0.08
  },
  medium: {
    height: 36,
    padding: 2,
    gap: 4,
    pillHeight: 32,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08
  },
  small: {
    height: 28,
    padding: 2,
    gap: 2,
    pillHeight: 24,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0
  }
});
var FIGMA_SEGMENTED_CONTROL_COLORS = Object.freeze({
  light: {
    trackFill: "rgba(118, 118, 128, 0.12)",
    // Fills/Tertiary (r:0.4627 g:0.4627 b:0.502 a:0.12)
    selectedFill: "#FFFFFF",
    // Miscellaneous/Segmented Control - Selected Fill
    selectedShadow: "0 2px 20px rgba(0, 0, 0, 0.06)",
    labelPrimary: "#000000",
    // Labels/Primary
    labelHover: "rgba(0, 0, 0, 0.72)"
  },
  dark: {
    trackFill: "rgba(118, 118, 128, 0.24)",
    selectedFill: "rgba(99, 99, 102, 0.85)",
    selectedShadow: "0 2px 20px rgba(0, 0, 0, 0.28)",
    labelPrimary: "#FFFFFF",
    labelHover: "rgba(255, 255, 255, 0.8)"
  }
});
var FIGMA_SEGMENTED_CONTROL_DEFAULTS = Object.freeze({
  options: [
    { id: "seg-1", label: "Label 1" },
    { id: "seg-2", label: "Label 2" },
    { id: "seg-3", label: "Label 3" },
    { id: "seg-4", label: "Label 4" },
    { id: "seg-5", label: "Label 5" }
  ],
  value: "seg-1",
  size: "large",
  mode: "light",
  surface: "standard",
  width: 370,
  enabled: true,
  fullWidth: false,
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
var PRESET_SEGMENT_LABELS = ["Overview", "Design", "Tokens", "Motion", "Specs", "Audit"];
function clampSegmentWidth(width) {
  if (!Number.isFinite(width)) return 370;
  return Math.round(Math.min(540, Math.max(200, width)));
}
function setSegmentCount(options, count, activeValue) {
  const safeCount = Math.min(6, Math.max(2, Math.round(count)));
  let next;
  if (safeCount <= options.length) {
    next = options.slice(0, safeCount).map((o) => ({ ...o }));
  } else {
    next = options.map((o) => ({ ...o }));
    let index = next.length + 1;
    while (next.length < safeCount) {
      const id = `seg-${Date.now()}-${index}`;
      const label = PRESET_SEGMENT_LABELS[next.length] ?? `Label ${next.length + 1}`;
      next.push({ id, label });
      index += 1;
    }
  }
  const value = next.some((o) => o.id === activeValue) ? activeValue : next[0].id;
  return { options: next, value };
}
function addSegmentOption(options) {
  if (options.length >= 6) return options;
  const idx = options.length + 1;
  return [
    ...options,
    {
      id: `seg-${Date.now()}-${idx}`,
      label: `Label ${idx}`
    }
  ];
}
function updateSegmentOption(options, id, patch) {
  return options.map((item) => item.id === id ? { ...item, ...patch } : item);
}
function removeSegmentOption(options, id, activeValue) {
  if (options.length <= 2) return { options, value: activeValue };
  const next = options.filter((item) => item.id !== id);
  const value = next.some((o) => o.id === activeValue) ? activeValue : next[0].id;
  return { options: next, value };
}
function moveSegmentOption(options, id, direction) {
  const idx = options.findIndex((o) => o.id === id);
  if (idx === -1) return options;
  const target = direction === "up" ? idx - 1 : idx + 1;
  if (target < 0 || target >= options.length) return options;
  const next = [...options];
  const [moved] = next.splice(idx, 1);
  next.splice(target, 0, moved);
  return next;
}
function resolveSegmentIndexFromRatio(ratio, count) {
  if (count <= 1) return 0;
  if (!Number.isFinite(ratio)) return 0;
  const clamped = Math.min(0.9999, Math.max(0, ratio));
  return Math.floor(clamped * count);
}
function generateSegmentedControlJsx(config) {
  const props = [
    `value={value}`,
    `onChange={setValue}`
  ];
  if (config.size !== "large") props.push(`size="${config.size}"`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (config.surface !== "standard") props.push(`surface="${config.surface}"`);
  if (config.fullWidth) {
    props.push(`fullWidth`);
  } else if (config.width !== 370) {
    props.push(`width={${clampSegmentWidth(config.width)}}`);
  }
  if (!config.enabled) props.push(`disabled`);
  const optionsLines = config.options.map(
    (o) => `    { id: ${JSON.stringify(o.id)}, label: ${JSON.stringify(o.label)}${o.disabled ? ", disabled: true" : ""} },`
  ).join("\n");
  return `import { useState } from 'react';
import { SegmentedControl } from 'slightly-ios';

export function ExampleSegmentedControl() {
  const [value, setValue] = useState(${JSON.stringify(config.value)});

  return (
    <SegmentedControl
      ${props.join("\n      ")}
      options={[
${optionsLines}
      ]}
    />
  );
}`;
}
function generateSegmentedControlCssTokens(config) {
  const palette = FIGMA_SEGMENTED_CONTROL_COLORS[config.mode];
  const metrics = SEGMENTED_CONTROL_SIZE_METRICS[config.size];
  return `/* Slightly iOS Segmented Control \u2014 Figma Node 56:2483 (${config.mode}, size: ${config.size}) */
:root {
  --si-seg-width: ${clampSegmentWidth(config.width)}px;
  --si-seg-height: ${metrics.height}px;
  --si-seg-radius: 100px;
  --si-seg-padding: ${metrics.padding}px;
  --si-seg-gap: ${metrics.gap}px;
  --si-seg-track-fill: ${palette.trackFill};

  /* Selected Option Pill */
  --si-seg-pill-height: ${metrics.pillHeight}px;
  --si-seg-pill-radius: 1000px;
  --si-seg-pill-fill: ${palette.selectedFill};
  --si-seg-pill-shadow: ${palette.selectedShadow};

  /* Typography (SF Pro) */
  --si-seg-font-size: ${metrics.fontSize}px;
  --si-seg-line-height: ${metrics.lineHeight}px;
  --si-seg-letter-spacing: ${metrics.letterSpacing}px;
  --si-seg-weight-selected: 590;
  --si-seg-weight-idle: 510;
  --si-seg-label-color: ${palette.labelPrimary};
}`;
}
var SEGMENTED_CONTROL_TOKEN_CATALOG = Object.freeze([
  {
    id: "seg-dimensions",
    category: "Geometry",
    figmaProperty: "Segmented Control \xB7 Size: Large",
    cssVar: "--si-seg-width / --si-seg-height",
    lightValue: "370px \xD7 50px",
    darkValue: "370px \xD7 50px",
    note: "Default 5 equal FILL segments (70px \xD7 46px each) inside 2px inset"
  },
  {
    id: "seg-radius",
    category: "Geometry",
    figmaProperty: "cornerRadius / cornerSmoothing",
    cssVar: "--si-seg-radius",
    lightValue: "100px (0.60 smooth)",
    darkValue: "100px (0.60 smooth)",
    note: "Continuous capsule outer shell; selected option pill uses 1000px (full pill)"
  },
  {
    id: "seg-inset-gap",
    category: "Geometry",
    figmaProperty: "Segments \xB7 padding / itemSpacing",
    cssVar: "--si-seg-padding / --si-seg-gap",
    lightValue: "2px inset \xB7 4px gap",
    darkValue: "2px inset \xB7 4px gap",
    note: "Exact 2px perimeter inset and 4px inter-option gap"
  },
  {
    id: "seg-track-fill",
    category: "Colors",
    figmaProperty: "Fills/Tertiary",
    cssVar: "--si-seg-track-fill",
    lightValue: "rgba(118, 118, 128, 0.12)",
    darkValue: "rgba(118, 118, 128, 0.24)",
    note: "Translucent neutral capsule track behind options"
  },
  {
    id: "seg-selected-fill",
    category: "Colors",
    figmaProperty: "Miscellaneous/Segmented Control - Selected Fill",
    cssVar: "--si-seg-pill-fill",
    lightValue: "#FFFFFF",
    darkValue: "rgba(99, 99, 102, 0.85)",
    note: "Active sliding option pill background"
  },
  {
    id: "seg-label-color",
    category: "Colors",
    figmaProperty: "Labels/Primary",
    cssVar: "--si-seg-label-color",
    lightValue: "#000000",
    darkValue: "#FFFFFF",
    note: "High-contrast option label ink across selected and unselected states"
  },
  {
    id: "seg-selected-shadow",
    category: "Elevation",
    figmaProperty: "Option (Selected) \xB7 DROP_SHADOW",
    cssVar: "--si-seg-pill-shadow",
    lightValue: "0 2px 20px rgba(0,0,0,0.06)",
    darkValue: "0 2px 20px rgba(0,0,0,0.28)",
    note: "Soft ambient lift behind the active sliding capsule"
  },
  {
    id: "seg-typography",
    category: "Typography",
    figmaProperty: "SF Pro \xB7 Label (Selected vs Idle)",
    cssVar: "--si-seg-font-size / --si-seg-weight-*",
    lightValue: "13.33px/18px \xB7 -0.08px \xB7 590 vs 510",
    darkValue: "13.33px/18px \xB7 -0.08px \xB7 590 vs 510",
    note: "Optical Semibold 590 when active, Medium 510 when unselected, centered & truncated"
  }
]);

// src/design-system/window/windowTokens.ts
var FIGMA_WINDOW_DIMENSIONS = Object.freeze({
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
  scrollEdgeBlurPx: 6
});
var FIGMA_WINDOW_COLORS = Object.freeze({
  light: {
    windowBackground: "#FFFFFF",
    // Variable: Window Background
    titleBarFill: "rgba(255, 255, 255, 0.85)",
    // Scroll Edge Effect - Hard
    titleBarBorder: "rgba(0, 0, 0, 0.05)",
    // 0.67px bottom hairline
    sidebarFill: "rgba(244, 245, 248, 0.84)",
    labelPrimary: "rgba(0, 0, 0, 0.85)",
    // Variable: Labels/Primary (opacity 0.85)
    labelInactive: "rgba(0, 0, 0, 0.36)",
    subtitle: "#999999",
    // rgb(0.6, 0.6, 0.6)
    scrollbarThumb: "rgba(0, 0, 0, 0.5)",
    // Variable: Miscellaneous/Scrollbar
    shadowActive: "0 18px 54px rgba(0, 0, 0, 0.30), 0 0 1px rgba(0, 0, 0, 0.80)",
    shadowInactive: "0 10px 28px rgba(0, 0, 0, 0.14), 0 0 1px rgba(0, 0, 0, 0.38)",
    inactiveControlFill: "rgba(0, 0, 0, 0.13)",
    inactiveControlBorder: "rgba(0, 0, 0, 0.08)"
  },
  dark: {
    windowBackground: "#1E1E22",
    titleBarFill: "rgba(30, 30, 34, 0.84)",
    titleBarBorder: "rgba(255, 255, 255, 0.08)",
    sidebarFill: "rgba(24, 24, 28, 0.88)",
    labelPrimary: "rgba(255, 255, 255, 0.88)",
    labelInactive: "rgba(255, 255, 255, 0.38)",
    subtitle: "rgba(255, 255, 255, 0.48)",
    scrollbarThumb: "rgba(255, 255, 255, 0.42)",
    shadowActive: "0 22px 60px rgba(0, 0, 0, 0.58), 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 0 1px rgba(0, 0, 0, 0.9)",
    shadowInactive: "0 12px 32px rgba(0, 0, 0, 0.34), 0 0 0 0.5px rgba(255, 255, 255, 0.1)",
    inactiveControlFill: "rgba(255, 255, 255, 0.16)",
    inactiveControlBorder: "rgba(255, 255, 255, 0.1)"
  }
});
var DEFAULT_CUSTOM_WINDOW_BOUNDS = Object.freeze({
  minWidth: 320,
  maxWidth: 1280,
  minHeight: 220,
  maxHeight: 800
});
var FIGMA_WINDOW_DEFAULTS = Object.freeze({
  title: "Title",
  subtitle: "Subtitle",
  showSubtitle: false,
  edited: false,
  showSymbol: false,
  symbol: "document",
  mode: "light",
  active: true,
  windowType: "default-title",
  surface: "solid",
  width: 840,
  height: 400,
  clampEnabled: false,
  sizeBounds: { ...DEFAULT_CUSTOM_WINDOW_BOUNDS },
  cornerRadius: 16,
  showScrollbar: true,
  electronDragRegion: true,
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
function clampPositiveWithOptionalBounds(value, fallback, bounds) {
  if (!Number.isFinite(value)) return fallback;
  let next = Math.max(1, Math.round(value));
  const minVal = bounds?.min !== void 0 && Number.isFinite(bounds.min) ? Math.max(1, Math.round(bounds.min)) : void 0;
  const maxVal = bounds?.max !== void 0 && Number.isFinite(bounds.max) ? Math.max(1, Math.round(bounds.max)) : void 0;
  if (minVal !== void 0) {
    next = Math.max(minVal, next);
  }
  if (maxVal !== void 0) {
    const safeMax = minVal !== void 0 ? Math.max(minVal, maxVal) : maxVal;
    next = Math.min(safeMax, next);
  }
  return next;
}
function clampWindowWidth(width, bounds) {
  return clampPositiveWithOptionalBounds(width, FIGMA_WINDOW_DIMENSIONS.width, bounds);
}
function clampWindowHeight(height, bounds) {
  return clampPositiveWithOptionalBounds(height, FIGMA_WINDOW_DIMENSIONS.height, bounds);
}
function resolveWindowSize(width, height, sizeBounds) {
  return {
    width: clampWindowWidth(
      width,
      sizeBounds ? { min: sizeBounds.minWidth, max: sizeBounds.maxWidth } : void 0
    ),
    height: clampWindowHeight(
      height,
      sizeBounds ? { min: sizeBounds.minHeight, max: sizeBounds.maxHeight } : void 0
    )
  };
}
function clampWindowRadius(radius) {
  if (!Number.isFinite(radius)) return 16;
  return Math.round(Math.min(32, Math.max(0, radius)));
}
function computeScrollbarThumbMetrics(scrollTop, scrollHeight, clientHeight, trackHeight) {
  if (!Number.isFinite(scrollHeight) || !Number.isFinite(clientHeight) || !Number.isFinite(trackHeight) || scrollHeight <= clientHeight || trackHeight <= 0) {
    return { visible: false, thumbHeight: 0, thumbTop: 0 };
  }
  const ratio = clientHeight / scrollHeight;
  const minThumb = Math.min(36, trackHeight * 0.4);
  const thumbHeight = Math.max(minThumb, Math.round(trackHeight * ratio));
  const maxScroll = Math.max(1, scrollHeight - clientHeight);
  const clampedScroll = Math.min(maxScroll, Math.max(0, scrollTop));
  const maxThumbTop = Math.max(0, trackHeight - thumbHeight);
  const thumbTop = Math.round(clampedScroll / maxScroll * maxThumbTop);
  return { visible: true, thumbHeight, thumbTop };
}
function formatSizeBoundsProp(bounds) {
  const entries = [];
  if (bounds.minWidth !== void 0 && Number.isFinite(bounds.minWidth)) {
    entries.push(`minWidth: ${Math.max(1, Math.round(bounds.minWidth))}`);
  }
  if (bounds.maxWidth !== void 0 && Number.isFinite(bounds.maxWidth)) {
    entries.push(`maxWidth: ${Math.max(1, Math.round(bounds.maxWidth))}`);
  }
  if (bounds.minHeight !== void 0 && Number.isFinite(bounds.minHeight)) {
    entries.push(`minHeight: ${Math.max(1, Math.round(bounds.minHeight))}`);
  }
  if (bounds.maxHeight !== void 0 && Number.isFinite(bounds.maxHeight)) {
    entries.push(`maxHeight: ${Math.max(1, Math.round(bounds.maxHeight))}`);
  }
  return entries.length > 0 ? `{ ${entries.join(", ")} }` : null;
}
function generateWindowJsx(config) {
  const activeBounds = config.clampEnabled ? config.sizeBounds : void 0;
  const resolved = resolveWindowSize(config.width, config.height, activeBounds);
  const props = [`title=${JSON.stringify(config.title)}`];
  if (config.showSubtitle) {
    props.push(`subtitle=${JSON.stringify(config.subtitle)}`);
    props.push(`showSubtitle`);
  }
  if (config.edited) props.push(`edited`);
  if (config.showSymbol) {
    props.push(`showSymbol`);
    props.push(`symbol="${config.symbol}"`);
  }
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (!config.active) props.push(`active={false}`);
  if (config.windowType !== "default-title") props.push(`windowType="${config.windowType}"`);
  if (config.surface !== "solid") props.push(`surface="${config.surface}"`);
  if (resolved.width !== 840) props.push(`width={${resolved.width}}`);
  if (resolved.height !== 400) props.push(`height={${resolved.height}}`);
  if (activeBounds) {
    const serializedBounds = formatSizeBoundsProp(activeBounds);
    if (serializedBounds) {
      props.push(`sizeBounds={${serializedBounds}}`);
    }
  }
  if (config.cornerRadius !== 16) {
    props.push(`cornerRadius={${clampWindowRadius(config.cornerRadius)}}`);
  }
  if (!config.showScrollbar) props.push(`showScrollbar={false}`);
  if (config.electronDragRegion) props.push(`electronDragRegion`);
  return `import { Window } from 'slightly-ios';
import { getSlightlyWindowHandlers } from 'slightly-ios/electron';

export function DesktopAppShell() {
  return (
    <Window
      ${props.join("\n      ")}
      {...getSlightlyWindowHandlers()}
    >
      <p>Window content slot (20px Figma padding)</p>
    </Window>
  );
}`;
}
function generateWindowCssTokens(config) {
  const palette = FIGMA_WINDOW_COLORS[config.mode];
  const activeBounds = config.clampEnabled ? config.sizeBounds : void 0;
  const resolved = resolveWindowSize(config.width, config.height, activeBounds);
  const boundsCssLines = [];
  if (activeBounds?.minWidth !== void 0 && Number.isFinite(activeBounds.minWidth)) {
    boundsCssLines.push(`  --si-window-min-width: ${Math.max(1, Math.round(activeBounds.minWidth))}px;`);
  }
  if (activeBounds?.maxWidth !== void 0 && Number.isFinite(activeBounds.maxWidth)) {
    boundsCssLines.push(`  --si-window-max-width: ${Math.max(1, Math.round(activeBounds.maxWidth))}px;`);
  }
  if (activeBounds?.minHeight !== void 0 && Number.isFinite(activeBounds.minHeight)) {
    boundsCssLines.push(`  --si-window-min-height: ${Math.max(1, Math.round(activeBounds.minHeight))}px;`);
  }
  if (activeBounds?.maxHeight !== void 0 && Number.isFinite(activeBounds.maxHeight)) {
    boundsCssLines.push(`  --si-window-max-height: ${Math.max(1, Math.round(activeBounds.maxHeight))}px;`);
  }
  return `/* Slightly iOS Window \u2014 Figma Node 56:5129 ("Windows - Composed", ${config.mode}) */
:root {
  --si-window-width: ${resolved.width}px;
  --si-window-height: ${resolved.height}px;
${boundsCssLines.length > 0 ? `${boundsCssLines.join("\n")}
` : ""}  --si-window-radius: ${clampWindowRadius(config.cornerRadius)}px;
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
var WINDOW_TOKEN_CATALOG = Object.freeze([
  {
    id: "win-dimensions",
    category: "Shell",
    figmaProperty: "Windows - Composed \xB7 Frame",
    cssVar: "--si-window-width / --si-window-height",
    lightValue: "840px \xD7 400px \xB7 r:16px",
    darkValue: "840px \xD7 400px \xB7 r:16px",
    note: "Continuous 16px corner radius (0.60 smoothing) with clip-content overflow"
  },
  {
    id: "win-bg",
    category: "Shell",
    figmaProperty: "Window Background",
    cssVar: "--si-window-bg",
    lightValue: "#FFFFFF",
    darkValue: "#1E1E22",
    note: "Primary window canvas fill; switchable to native CSS backdrop-filter glass vibrancy"
  },
  {
    id: "win-elevation",
    category: "Shell",
    figmaProperty: "DROP_SHADOW (Dual Layer)",
    cssVar: "--si-window-shadow-active",
    lightValue: "0 18px 54px rgba(0,0,0,0.30) + 1px 0.80 rim",
    darkValue: "0 22px 60px rgba(0,0,0,0.58) + 0.5px glass rim",
    note: "Active desktop depth softens automatically when Active is False"
  },
  {
    id: "win-titlebar",
    category: "Title Bar",
    figmaProperty: "Scroll Edge Effect - Hard",
    cssVar: "--si-window-titlebar-bg / blur",
    lightValue: "rgba(255,255,255,0.85) \xB7 blur(6px) \xB7 0.67px line",
    darkValue: "rgba(30,30,34,0.84) \xB7 blur(6px) \xB7 0.67px line",
    note: "32px hard frosted edge bar with 8px padding and 16px control-to-title gap"
  },
  {
    id: "win-title-type",
    category: "Title Bar",
    figmaProperty: "Labels/Primary \xB7 Title & Subtitle",
    cssVar: "--si-window-title-color / --si-window-subtitle-color",
    lightValue: "SF Pro 700 13/15 (0.85) \xB7 Sub 510 11/13 #999",
    darkValue: "SF Pro 700 13/15 (0.88) \xB7 Sub 510 11/13 0.48",
    note: 'Supports optional leading SF symbol (15px 590) and "\u2014 Edited" status suffix'
  },
  {
    id: "win-controls",
    category: "Traffic Lights",
    figmaProperty: "Window Controls (Close / Min / Zoom)",
    cssVar: "--si-window-control-size / --si-window-control-gap",
    lightValue: "14px \xD7 14px \xB7 9px gap \xB7 8px trailing pad",
    darkValue: "14px \xD7 14px \xB7 9px gap \xB7 8px trailing pad",
    note: "Jewel-shaded Close (#FA9891), Minimize (#FFDA66), Zoom (#ADE392) orbs with hover glyphs"
  },
  {
    id: "win-scrollbar",
    category: "Scrollbar",
    figmaProperty: "Miscellaneous/Scrollbar \xB7 Vertical",
    cssVar: "--si-window-scrollbar-width / thumb",
    lightValue: "12px lane \xB7 6px pill \xB7 rgba(0,0,0,0.50)",
    darkValue: "12px lane \xB7 6px pill \xB7 rgba(255,255,255,0.42)",
    note: "Full-capsule vertical indicator synced to Content Area scroll position"
  },
  {
    id: "win-content-pad",
    category: "Shell",
    figmaProperty: "Content Area \xB7 SLOT",
    cssVar: "--si-window-content-padding",
    lightValue: "20px all sides",
    darkValue: "20px all sides",
    note: "Scrollable application body slot with optional Electron drag-region title bar"
  }
]);

// src/design-system/button/buttonTokens.ts
var BUTTON_ACCENT_COLORS = {
  blue: {
    label: "Accents/Blue",
    light: "#0088FF",
    dark: "#0A84FF",
    tintedBgLight: "rgba(0, 136, 255, 0.14)",
    tintedBgDark: "rgba(10, 132, 255, 0.24)"
  },
  green: {
    label: "Accents/Green",
    light: "#34C759",
    dark: "#30D158",
    tintedBgLight: "rgba(52, 199, 89, 0.14)",
    tintedBgDark: "rgba(48, 209, 88, 0.24)"
  },
  indigo: {
    label: "Accents/Indigo",
    light: "#5856D6",
    dark: "#5E5CE6",
    tintedBgLight: "rgba(88, 86, 214, 0.14)",
    tintedBgDark: "rgba(94, 92, 230, 0.24)"
  },
  orange: {
    label: "Accents/Orange",
    light: "#FF9500",
    dark: "#FF9F0A",
    tintedBgLight: "rgba(255, 149, 0, 0.15)",
    tintedBgDark: "rgba(255, 159, 10, 0.24)"
  },
  pink: {
    label: "Accents/Pink",
    light: "#FF2D55",
    dark: "#FF375F",
    tintedBgLight: "rgba(255, 45, 85, 0.14)",
    tintedBgDark: "rgba(255, 55, 95, 0.24)"
  }
};
var BUTTON_DESTRUCTIVE_COLOR = Object.freeze({
  light: "rgb(255, 56, 60)",
  dark: "rgb(255, 69, 58)",
  tintedBgLight: "rgba(255, 56, 60, 0.14)",
  tintedBgDark: "rgba(255, 69, 58, 0.24)"
});
var FIGMA_BUTTON_GLASS_DEFAULTS = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.94
});
var BUTTON_SIZE_METRICS = Object.freeze({
  large: Object.freeze({
    height: 50,
    paddingX: 20,
    paddingY: 16,
    gap: 4,
    fontSize: 17,
    lineHeight: 18,
    fontWeight: 510,
    letterSpacing: 0,
    symbolSize: 17,
    iconOnlyFontSize: 19,
    borderRadius: 1e3
  }),
  medium: Object.freeze({
    height: 36,
    paddingX: 14,
    paddingY: 8,
    gap: 4,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: 510,
    letterSpacing: -0.23,
    symbolSize: 15,
    iconOnlyFontSize: 16,
    borderRadius: 1e3
  }),
  small: Object.freeze({
    height: 28,
    paddingX: 10,
    paddingY: 4,
    gap: 3,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: 400,
    letterSpacing: -0.23,
    symbolSize: 13,
    iconOnlyFontSize: 14,
    borderRadius: 1e3
  })
});
var FIGMA_BUTTON_DEFAULTS = Object.freeze({
  label: "Label",
  symbol: "check",
  iconSource: "preset",
  customIcon: "",
  buttonStyle: "glass-prominent",
  size: "large",
  labelStyle: "title-only",
  mode: "light",
  accent: "blue",
  enabled: true,
  destructive: false,
  fullWidth: false,
  glass: { ...FIGMA_BUTTON_GLASS_DEFAULTS }
});
var FIGMA_BUTTON_ARCHETYPES = Object.freeze({
  "glass-text": {
    name: "Liquid Glass Text",
    figmaNode: "61:964",
    patch: {
      label: "Label",
      symbol: "check",
      buttonStyle: "glass-prominent",
      size: "large",
      labelStyle: "title-only",
      destructive: false,
      enabled: true
    }
  },
  "glass-symbol": {
    name: "Liquid Glass Symbol",
    figmaNode: "61:955",
    patch: {
      label: "Confirm",
      symbol: "check",
      buttonStyle: "glass-prominent",
      size: "large",
      labelStyle: "icon-only",
      destructive: false,
      enabled: true
    }
  },
  "content-area": {
    name: "Content Area Pill",
    figmaNode: "61:951",
    patch: {
      label: "Play",
      symbol: "play",
      buttonStyle: "bordered-prominent",
      size: "small",
      labelStyle: "title-and-icon",
      destructive: false,
      enabled: true
    }
  },
  "glass-secondary": {
    name: "Glass Regular",
    figmaNode: "61:964 (Glass)",
    patch: {
      label: "Cancel",
      symbol: "sparkles",
      buttonStyle: "glass",
      size: "large",
      labelStyle: "title-only",
      destructive: false,
      enabled: true
    }
  }
});
function isGlassButtonStyle(style) {
  return style === "glass-prominent" || style === "glass";
}
function resolveButtonAccentColors(accent, destructive, mode) {
  if (destructive) {
    return {
      primary: BUTTON_DESTRUCTIVE_COLOR[mode],
      tintedBg: mode === "dark" ? BUTTON_DESTRUCTIVE_COLOR.tintedBgDark : BUTTON_DESTRUCTIVE_COLOR.tintedBgLight
    };
  }
  const token = BUTTON_ACCENT_COLORS[accent] ?? BUTTON_ACCENT_COLORS.blue;
  return {
    primary: token[mode],
    tintedBg: mode === "dark" ? token.tintedBgDark : token.tintedBgLight
  };
}
function clampButtonLabel(label) {
  const trimmed = label.trim();
  return trimmed.length > 0 ? label : "Label";
}
function hasCustomButtonGlass(glass) {
  return glass.frost !== FIGMA_BUTTON_GLASS_DEFAULTS.frost || glass.refraction !== FIGMA_BUTTON_GLASS_DEFAULTS.refraction || glass.depth !== FIGMA_BUTTON_GLASS_DEFAULTS.depth || glass.dispersion !== FIGMA_BUTTON_GLASS_DEFAULTS.dispersion || glass.splay !== FIGMA_BUTTON_GLASS_DEFAULTS.splay || glass.surfaceOpacity !== FIGMA_BUTTON_GLASS_DEFAULTS.surfaceOpacity;
}
function generateButtonJsx(config) {
  const props = [];
  if (config.labelStyle !== "icon-only") {
    props.push(`label=${JSON.stringify(config.label)}`);
  } else {
    props.push(`ariaLabel=${JSON.stringify(config.label)}`);
  }
  if (config.labelStyle !== "title-only") {
    const customIcon = config.customIcon?.trim();
    if (config.iconSource === "custom" && customIcon) {
      props.push(`customIcon=${formatCustomIconJsxPropValue(customIcon)}`);
    } else {
      props.push(`symbol="${config.symbol}"`);
    }
  }
  if (config.buttonStyle !== "glass-prominent") {
    props.push(`buttonStyle="${config.buttonStyle}"`);
  }
  if (config.size !== "large") props.push(`size="${config.size}"`);
  if (config.labelStyle !== "title-only") props.push(`labelStyle="${config.labelStyle}"`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (config.accent !== "blue") props.push(`accent="${config.accent}"`);
  if (config.destructive) props.push(`destructive`);
  if (!config.enabled) props.push(`disabled`);
  if (config.fullWidth && config.labelStyle !== "icon-only") props.push(`fullWidth`);
  return `import { Button } from 'slightly-ios';

export function ActionButton() {
  return (
    <Button
      ${props.join("\n      ")}
      onClick={() => console.log('Button pressed')}
    />
  );
}`;
}
function generateButtonCssTokens(config) {
  const metrics = BUTTON_SIZE_METRICS[config.size];
  const { primary, tintedBg } = resolveButtonAccentColors(
    config.accent,
    config.destructive,
    config.mode
  );
  const labelColor = config.buttonStyle === "glass-prominent" || config.buttonStyle === "bordered-prominent" ? "#FFFFFF" : config.buttonStyle === "glass" ? config.destructive ? primary : config.mode === "dark" ? "#FFFFFF" : "#000000" : primary;
  return `/* Slightly iOS Button \u2014 Figma Nodes 61:964, 61:955 & 61:951 (${config.size} \xB7 ${config.buttonStyle} \xB7 ${config.mode}) */
:root {
  --si-button-height: ${metrics.height}px;
  --si-button-px: ${config.labelStyle === "icon-only" ? 0 : metrics.paddingX}px;
  --si-button-py: ${config.labelStyle === "icon-only" ? 0 : metrics.paddingY}px;
  --si-button-gap: ${metrics.gap}px;
  --si-button-radius: ${metrics.borderRadius}px;
  --si-button-accent: ${primary};
  --si-button-tinted-bg: ${tintedBg};
  --si-button-label-color: ${labelColor};
  --si-button-font-size: ${metrics.fontSize}px;
  --si-button-line-height: ${metrics.lineHeight}px;
  --si-button-font-weight: ${metrics.fontWeight};
  --si-button-letter-spacing: ${metrics.letterSpacing}px;
  --si-button-glass-frost: ${config.glass.frost}px;
  --si-button-glass-depth: ${config.glass.depth}px;
}`;
}
var BUTTON_TOKEN_CATALOG = Object.freeze([
  {
    id: "btn-large-pill",
    category: "Geometry",
    figmaProperty: "Button - Liquid Glass - Text (61:964)",
    cssVar: "--si-button-height / --si-button-px",
    lightValue: "H:50px \xB7 pad:16\xD720px \xB7 r:1000px",
    darkValue: "H:50px \xB7 pad:16\xD720px \xB7 r:1000px",
    note: "HUG pill capsule with 0.60 corner smoothing and 4px horizontal itemSpacing"
  },
  {
    id: "btn-symbol-orb",
    category: "Geometry",
    figmaProperty: "Button - Liquid Glass - Symbol (61:955)",
    cssVar: "--si-button-height",
    lightValue: "50\xD750px fixed circle \xB7 19/22px glyph",
    darkValue: "50\xD750px fixed circle \xB7 19/22px glyph",
    note: "Circular icon-only Liquid Glass orb using SF Pro 590 (Semibold) 19px symbol"
  },
  {
    id: "btn-content-area",
    category: "Geometry",
    figmaProperty: "Button - Content Area (61:951)",
    cssVar: "--si-button-height / --si-button-gap",
    lightValue: "H:28px \xB7 pad:4\xD710px \xB7 gap:3px",
    darkValue: "H:28px \xB7 pad:4\xD710px \xB7 gap:3px",
    note: "Small Bordered-Prominent content pill pairing leading symbol and Subheadline label"
  },
  {
    id: "btn-accent-blue",
    category: "Colors",
    figmaProperty: "Accents/Blue \xB7 Tint (LINEAR_BURN)",
    cssVar: "--si-button-accent",
    lightValue: "#0088FF (rgb 0, 136, 255)",
    darkValue: "#0A84FF",
    note: "Prominent tint composites over White Backing (0.94 opacity) in Glass Prominent style"
  },
  {
    id: "btn-destructive",
    category: "Colors",
    figmaProperty: "Destructive: True \xB7 Red Accent",
    cssVar: "--si-destructive-red",
    lightValue: "rgb(255, 56, 60)",
    darkValue: "rgb(255, 69, 58)",
    note: "Overrides prominent glass tint, bordered fill, or plain label ink for destructive actions"
  },
  {
    id: "btn-type-large",
    category: "Typography",
    figmaProperty: "Large Button Label (61:964)",
    cssVar: "--si-button-font-size / weight",
    lightValue: "SF Pro 510 \xB7 17/18px \xB7 0px tracking",
    darkValue: "SF Pro 510 \xB7 17/18px \xB7 0px tracking",
    note: "Medium 510 weight with Linear Dodge white fill on prominent Liquid Glass"
  },
  {
    id: "btn-type-small",
    category: "Typography",
    figmaProperty: "Subheadline/Regular (61:951)",
    cssVar: "--si-button-font-size / letter-spacing",
    lightValue: "SF Pro 400 \xB7 15/20px \xB7 -0.23px",
    darkValue: "SF Pro 400 \xB7 15/20px \xB7 -0.23px",
    note: "Used for Content Area Small buttons with #FFFFFF (Grays/White) symbol & text"
  },
  {
    id: "btn-glass-regular",
    category: "Glass & Elevation",
    figmaProperty: "Liquid Glass/Frost - Regular",
    cssVar: "--si-button-glass-frost / depth",
    lightValue: "Frost 6px \xB7 Depth 30 \xB7 Ref 0.7 \xB7 Disp 0.2",
    darkValue: "Frost 6px \xB7 Depth 30 \xB7 Ref 0.7 \xB7 Disp 0.2",
    note: "Native CSS backdrop-filter blur paired with 0 8px 15px (0.02) & specular rim highlight"
  }
]);

// src/design-system/scrollbar/scrollbarTokens.ts
var FIGMA_SCROLLBAR_DIMENSIONS = Object.freeze({
  laneThickness: 12,
  insetPadding: 3,
  thumbThickness: 6,
  activeThumbThickness: 8,
  defaultLength: 64,
  cornerRadius: 1e3,
  minThumbLength: 16
});
var FIGMA_SCROLLBAR_COLORS = Object.freeze({
  light: Object.freeze({
    thumb: "rgba(0, 0, 0, 0.5)",
    thumbHover: "rgba(0, 0, 0, 0.68)",
    track: "rgba(0, 0, 0, 0.05)",
    trackBorder: "rgba(0, 0, 0, 0.08)"
  }),
  dark: Object.freeze({
    thumb: "rgba(255, 255, 255, 0.5)",
    thumbHover: "rgba(255, 255, 255, 0.72)",
    track: "rgba(255, 255, 255, 0.08)",
    trackBorder: "rgba(255, 255, 255, 0.1)"
  })
});
var FIGMA_SCROLLBAR_DEFAULTS = Object.freeze({
  orientation: "vertical",
  mode: "light",
  length: 64,
  pageScale: 2,
  progress: 0,
  appearance: "overlay",
  expandOnHover: false,
  interactive: true
});
var FIGMA_SCROLLBAR_ARCHETYPES = Object.freeze({
  "vertical-63-476": {
    id: "vertical-63-476",
    name: "Vertical Scrollbar",
    figmaNodeId: "63:476",
    subtitle: "12\xD764px \xB7 Page Height x 2 \xB7 Top",
    patch: {
      orientation: "vertical",
      length: 64,
      pageScale: 2,
      progress: 0
    }
  },
  "horizontal-63-472": {
    id: "horizontal-63-472",
    name: "Horizontal Scrollbar",
    figmaNodeId: "63:472",
    subtitle: "64\xD712px \xB7 Page 200% \xB7 Leading",
    patch: {
      orientation: "horizontal",
      length: 64,
      pageScale: 2,
      progress: 0
    }
  }
});
function clampScrollbarLength(length) {
  if (!Number.isFinite(length)) return FIGMA_SCROLLBAR_DIMENSIONS.defaultLength;
  return Math.round(Math.min(480, Math.max(40, length)));
}
function clampScrollbarPageScale(pageScale) {
  if (!Number.isFinite(pageScale)) return 2;
  return Math.round(Math.min(8, Math.max(1.1, pageScale)) * 100) / 100;
}
function clampScrollbarProgress(progress) {
  if (!Number.isFinite(progress)) return 0;
  return Math.round(Math.min(1, Math.max(0, progress)) * 1e3) / 1e3;
}
function computeScrollbarGeometry(length, pageScale, progress) {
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
    progress: clampedProgress
  };
}
function resolveScrollbarProgressFromPointer(pointerOffsetInTrack, innerTrackLength, thumbLength, grabOffsetInThumb = thumbLength / 2) {
  if (!Number.isFinite(pointerOffsetInTrack) || !Number.isFinite(innerTrackLength) || !Number.isFinite(thumbLength)) {
    return 0;
  }
  const travel = innerTrackLength - thumbLength;
  if (travel <= 0) return 0;
  const desiredTop = pointerOffsetInTrack - grabOffsetInThumb;
  return clampScrollbarProgress(desiredTop / travel);
}
function formatScrollbarPageLabel(orientation, pageScale) {
  const clamped = clampScrollbarPageScale(pageScale);
  if (orientation === "vertical") {
    const clean = Number.isInteger(clamped) ? clamped.toFixed(0) : clamped.toFixed(1);
    return `x ${clean}`;
  }
  return `${Math.round(clamped * 100)}%`;
}
function formatScrollbarPositionLabel(orientation, progress) {
  const p = clampScrollbarProgress(progress);
  if (p <= 0.02) return orientation === "vertical" ? "Top" : "Leading";
  if (p >= 0.98) return orientation === "vertical" ? "Bottom" : "Trailing";
  return orientation === "vertical" ? "Middle" : "Center";
}
function generateScrollbarJsx(config) {
  const props = [];
  if (config.orientation !== "vertical") props.push(`orientation="${config.orientation}"`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (config.length !== 64) props.push(`length={${clampScrollbarLength(config.length)}}`);
  if (config.pageScale !== 2) {
    props.push(`pageScale={${clampScrollbarPageScale(config.pageScale)}}`);
  }
  props.push(`progress={progress}`);
  props.push(`onProgressChange={setProgress}`);
  if (config.appearance !== "overlay") props.push(`appearance="${config.appearance}"`);
  if (config.expandOnHover) props.push(`expandOnHover`);
  if (!config.interactive) props.push(`interactive={false}`);
  const propsBlock = props.length <= 2 ? props.join(" ") : `
        ${props.join("\n        ")}
      `;
  return `import { useState } from 'react';
import { Scrollbar } from 'slightly-ios';

export function ContentScrollbar() {
  const [progress, setProgress] = useState(${clampScrollbarProgress(config.progress)});

  return (
    <Scrollbar ${propsBlock}/>
  );
}`;
}
function generateScrollbarCssTokens(config) {
  const colors = FIGMA_SCROLLBAR_COLORS[config.mode];
  const geom = computeScrollbarGeometry(config.length, config.pageScale, config.progress);
  const nodeId = config.orientation === "vertical" ? "63:476" : "63:472";
  const nodeName = config.orientation === "vertical" ? "Scrollbar - Vertical" : "Scrollbar - Horizontal";
  return `/* Slightly iOS Scrollbar \u2014 Figma Node ${nodeId} ("${nodeName}", ${config.mode}) */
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
  --si-scrollbar-track: ${config.appearance === "track" ? colors.track : "transparent"};
}`;
}
var SCROLLBAR_TOKEN_CATALOG = Object.freeze([
  {
    id: "sb-vertical-frame",
    category: "Geometry",
    figmaProperty: "Scrollbar - Vertical (63:476)",
    cssVar: "--si-scrollbar-lane-thickness / --si-scrollbar-length",
    lightValue: "12px \xD7 64px \xB7 inner 6\xD758px",
    darkValue: "12px \xD7 64px \xB7 inner 6\xD758px",
    note: "Outer lane clips content; CENTER/STRETCH inner frame sits at 3px inset"
  },
  {
    id: "sb-horizontal-frame",
    category: "Geometry",
    figmaProperty: "Scrollbar - Horizontal (63:472)",
    cssVar: "--si-scrollbar-lane-thickness / --si-scrollbar-length",
    lightValue: "64px \xD7 12px \xB7 inner 58\xD76px",
    darkValue: "64px \xD7 12px \xB7 inner 58\xD76px",
    note: "STRETCH/CENTER inner frame sits at 3px top/left/right/bottom inset"
  },
  {
    id: "sb-thumb-capsule",
    category: "Geometry",
    figmaProperty: "Thumb \xB7 cornerRadius: 1000",
    cssVar: "--si-scrollbar-thumb-thickness / --si-scrollbar-thumb-radius",
    lightValue: "6px thick \xB7 29px (x2) \xB7 r:1000px",
    darkValue: "6px thick \xB7 29px (x2) \xB7 r:1000px",
    note: "Full-pill capsule whose length equals innerTrackLength / pageScale"
  },
  {
    id: "sb-color-var",
    category: "Colors",
    figmaProperty: "Miscellaneous/Scrollbar (4336:17)",
    cssVar: "--si-scrollbar-thumb",
    lightValue: "rgba(0, 0, 0, 0.50)",
    darkValue: "rgba(255, 255, 255, 0.50)",
    note: "Translucent thumb fill; darkens/brightens subtly on pointer hover or drag"
  },
  {
    id: "sb-page-variant",
    category: "Variants",
    figmaProperty: "Page Height (x 2) / Page (200%)",
    cssVar: "--si-scrollbar-thumb-length",
    lightValue: "pageScale: 2 -> 50% track",
    darkValue: "pageScale: 2 -> 50% track",
    note: "Supports x1.25 to x5+ scales or auto-computes from targetRef scrollHeight"
  },
  {
    id: "sb-position-variant",
    category: "Variants",
    figmaProperty: "Position (Top / Middle / Bottom \xB7 Leading / Trailing)",
    cssVar: "progress (0.0 \u2013 1.0)",
    lightValue: "0 = Top / Leading (0px offset)",
    darkValue: "0 = Top / Leading (0px offset)",
    note: "Continuous scroll progress clamped smoothly across maxThumbOffset"
  },
  {
    id: "sb-a11y-drag",
    category: "Interaction",
    figmaProperty: "Pointer Drag & Keyboard Scrollbar",
    cssVar: 'role="scrollbar"',
    lightValue: "Arrows / PageUp / PageDown / Home / End",
    darkValue: "Arrows / PageUp / PageDown / Home / End",
    note: "Direct pointer dragging, track click-to-jump, and optional targetRef DOM syncing"
  }
]);

// src/design-system/combo-box/comboBoxTokens.ts
var FIGMA_COMBO_BOX_DIMENSIONS = Object.freeze({
  defaultWidth: 100,
  minWidth: 88,
  maxWidth: 360,
  height: 24,
  borderRadius: 6,
  containerInset: 2,
  textInsetLeft: 8,
  textInsetRight: 28,
  buttonWidth: 24,
  buttonHeight: 20,
  buttonRadius: 4.5,
  fontSize: 13,
  lineHeight: 16,
  fontWeight: 510,
  chevronFontSize: 11
});
var FIGMA_COMBO_BOX_COLORS = Object.freeze({
  light: Object.freeze({
    fill: "#FFFFFF",
    borderShadow: "0 0 0 1px rgba(0, 0, 0, 0.08)",
    focusShadow: "0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.28)",
    textPrimary: "rgba(0, 0, 0, 0.85)",
    placeholder: "rgba(0, 0, 0, 0.36)",
    buttonBg: "rgba(0, 0, 0, 0.08)",
    buttonBgHover: "rgba(0, 0, 0, 0.13)",
    buttonBgActive: "rgba(0, 0, 0, 0.18)",
    chevron: "rgba(0, 0, 0, 0.85)",
    menuSolidBg: "#FFFFFF",
    menuSolidBorder: "rgba(0, 0, 0, 0.1)",
    optionHoverBg: "rgba(0, 136, 255, 0.12)",
    optionActiveBg: "#0088FF",
    optionActiveText: "#FFFFFF",
    accent: "#0088FF"
  }),
  dark: Object.freeze({
    fill: "#23252C",
    borderShadow: "0 0 0 1px rgba(255, 255, 255, 0.14)",
    focusShadow: "0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.34)",
    textPrimary: "rgba(255, 255, 255, 0.88)",
    placeholder: "rgba(255, 255, 255, 0.38)",
    buttonBg: "rgba(255, 255, 255, 0.12)",
    buttonBgHover: "rgba(255, 255, 255, 0.18)",
    buttonBgActive: "rgba(255, 255, 255, 0.24)",
    chevron: "rgba(255, 255, 255, 0.88)",
    menuSolidBg: "#1F2127",
    menuSolidBorder: "rgba(255, 255, 255, 0.14)",
    optionHoverBg: "rgba(10, 132, 255, 0.2)",
    optionActiveBg: "#0A84FF",
    optionActiveText: "#FFFFFF",
    accent: "#0A84FF"
  })
});
var FIGMA_COMBO_BOX_GLASS_DEFAULTS = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  depth: 26,
  refraction: 0.7,
  dispersion: 0.25,
  surfaceOpacity: 0.9
});
var DEFAULT_COMBO_BOX_OPTIONS = Object.freeze([
  { id: "opt-value", label: "Value" },
  { id: "opt-compact", label: "Compact" },
  { id: "opt-regular", label: "Regular" },
  { id: "opt-expanded", label: "Expanded" },
  { id: "opt-custom", label: "Custom" }
]);
var FIGMA_COMBO_BOX_DEFAULTS = Object.freeze({
  value: "Value",
  placeholder: "Select...",
  showText: true,
  mode: "light",
  width: 100,
  menuSurface: "glass",
  filterable: true,
  allowCustomValue: true,
  disabled: false,
  options: DEFAULT_COMBO_BOX_OPTIONS.map((o) => ({ ...o })),
  glass: { ...FIGMA_COMBO_BOX_GLASS_DEFAULTS }
});
function clampComboBoxWidth(width) {
  if (!Number.isFinite(width)) return FIGMA_COMBO_BOX_DIMENSIONS.defaultWidth;
  return Math.round(
    Math.min(FIGMA_COMBO_BOX_DIMENSIONS.maxWidth, Math.max(FIGMA_COMBO_BOX_DIMENSIONS.minWidth, width))
  );
}
function filterComboBoxOptions(options, query, filterable) {
  if (!filterable) return options.map((o) => ({ ...o }));
  const normalized = query.trim().toLowerCase();
  if (!normalized) return options.map((o) => ({ ...o }));
  return options.filter((o) => o.label.toLowerCase().includes(normalized));
}
function resolveNextHighlightIndex(currentIndex, direction, options) {
  if (options.length === 0) return -1;
  const enabledIndices = options.map((opt, idx) => opt.disabled ? -1 : idx).filter((idx) => idx !== -1);
  if (enabledIndices.length === 0) return -1;
  const pos = enabledIndices.indexOf(currentIndex);
  if (pos === -1) {
    return direction === "next" ? enabledIndices[0] : enabledIndices[enabledIndices.length - 1];
  }
  const nextPos = direction === "next" ? (pos + 1) % enabledIndices.length : (pos - 1 + enabledIndices.length) % enabledIndices.length;
  return enabledIndices[nextPos];
}
function addComboBoxOption(options) {
  if (options.length >= 10) return options.map((o) => ({ ...o }));
  const nextIndex = options.length + 1;
  return [
    ...options.map((o) => ({ ...o })),
    {
      id: `opt-${Date.now().toString(36)}-${nextIndex}`,
      label: `Option ${nextIndex}`
    }
  ];
}
function updateComboBoxOption(options, id, patch) {
  return options.map((o) => o.id === id ? { ...o, ...patch } : { ...o });
}
function removeComboBoxOption(options, id) {
  if (options.length <= 2) return options.map((o) => ({ ...o }));
  return options.filter((o) => o.id !== id).map((o) => ({ ...o }));
}
function moveComboBoxOption(options, id, direction) {
  const index = options.findIndex((o) => o.id === id);
  if (index === -1) return options.map((o) => ({ ...o }));
  const target = direction === "up" ? index - 1 : index + 1;
  if (target < 0 || target >= options.length) return options.map((o) => ({ ...o }));
  const next = options.map((o) => ({ ...o }));
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  return next;
}
function generateComboBoxJsx(config) {
  const props = [
    `value={value}`,
    `onChange={setValue}`,
    `options={${JSON.stringify(config.options.map((o) => ({ id: o.id, label: o.label })))}}`
  ];
  if (config.placeholder !== "Select...") {
    props.push(`placeholder=${JSON.stringify(config.placeholder)}`);
  }
  if (!config.showText) props.push(`showText={false}`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (config.width !== 100) props.push(`width={${clampComboBoxWidth(config.width)}}`);
  if (config.menuSurface !== "glass") props.push(`menuSurface="${config.menuSurface}"`);
  if (!config.filterable) props.push(`filterable={false}`);
  if (!config.allowCustomValue) props.push(`allowCustomValue={false}`);
  if (config.disabled) props.push(`disabled`);
  return `import { useState } from 'react';
import { ComboBox } from 'slightly-ios';

export function PresetPicker() {
  const [value, setValue] = useState(${JSON.stringify(config.value)});

  return (
    <ComboBox
      ${props.join("\n      ")}
    />
  );
}`;
}
function generateComboBoxCssTokens(config) {
  const colors = FIGMA_COMBO_BOX_COLORS[config.mode];
  const width = clampComboBoxWidth(config.width);
  return `/* Slightly iOS Combo Box \u2014 Figma Node 63:1669 ("Combo Box", ${config.mode}) */
:root {
  --si-combobox-width: ${width}px;
  --si-combobox-height: ${FIGMA_COMBO_BOX_DIMENSIONS.height}px;
  --si-combobox-radius: ${FIGMA_COMBO_BOX_DIMENSIONS.borderRadius}px;
  --si-combobox-inset: ${FIGMA_COMBO_BOX_DIMENSIONS.containerInset}px;
  --si-combobox-text-inset-left: ${FIGMA_COMBO_BOX_DIMENSIONS.textInsetLeft}px;
  --si-combobox-text-inset-right: ${FIGMA_COMBO_BOX_DIMENSIONS.textInsetRight}px;
  --si-combobox-button-width: ${FIGMA_COMBO_BOX_DIMENSIONS.buttonWidth}px;
  --si-combobox-button-height: ${FIGMA_COMBO_BOX_DIMENSIONS.buttonHeight}px;
  --si-combobox-button-radius: ${FIGMA_COMBO_BOX_DIMENSIONS.buttonRadius}px;
  --si-combobox-font-size: ${FIGMA_COMBO_BOX_DIMENSIONS.fontSize}px;
  --si-combobox-chevron-size: ${FIGMA_COMBO_BOX_DIMENSIONS.chevronFontSize}px;

  /* Mode Colors */
  --si-combobox-bg: ${colors.fill};
  --si-combobox-border-shadow: ${colors.borderShadow};
  --si-combobox-text: ${colors.textPrimary};
  --si-combobox-button-bg: ${colors.buttonBg};
  --si-combobox-chevron: ${colors.chevron};
}`;
}
var COMBO_BOX_TOKEN_CATALOG = Object.freeze([
  {
    id: "cb-height-radius",
    category: "Geometry",
    figmaProperty: "Global/Height \xB7 Global/Radius",
    cssVar: "--si-combobox-height / --si-combobox-radius",
    lightValue: "100\xD724px \xB7 r:6px (0.60 smooth)",
    darkValue: "100\xD724px \xB7 r:6px (0.60 smooth)",
    note: "Fixed 24px field height with scalable width and 2px outer button inset"
  },
  {
    id: "cb-text-insets",
    category: "Geometry",
    figmaProperty: "Fields/Inset - Left \xB7 Combo Button/Text - Inset - Right",
    cssVar: "--si-combobox-text-inset-left / right",
    lightValue: "left: 8px \xB7 right: 28px",
    darkValue: "left: 8px \xB7 right: 28px",
    note: "28px trailing inset clears the 24px button + 2px outer and inner margin"
  },
  {
    id: "cb-button-size",
    category: "Button",
    figmaProperty: "Combo Button/Width \xB7 Inset \xB7 Radius",
    cssVar: "--si-combobox-button-width / radius",
    lightValue: "24\xD720px \xB7 r:4.5px \xB7 inset: 2px",
    darkValue: "24\xD720px \xB7 r:4.5px \xB7 inset: 2px",
    note: "Inner action pill nested inside the trailing right edge of the text field"
  },
  {
    id: "cb-chevron-glyph",
    category: "Button",
    figmaProperty: "Combo Button/Font Size - Chevron (\u{100188})",
    cssVar: "--si-combobox-chevron-size",
    lightValue: "11px Bold (700) \xB7 16px LH",
    darkValue: "11px Bold (700) \xB7 16px LH",
    note: "Centered downward chevron glyph with hover and expanded active feedback"
  },
  {
    id: "cb-typography",
    category: "Typography",
    figmaProperty: "Global/Font Size \xB7 SF Pro",
    cssVar: "--si-combobox-font-size",
    lightValue: "SF Pro 510 \xB7 13/16px \xB7 rgba(0,0,0,0.85)",
    darkValue: "SF Pro 510 \xB7 13/16px \xB7 rgba(255,255,255,0.88)",
    note: "Labels/Primary color token bound to editable combo input text"
  },
  {
    id: "cb-field-surface",
    category: "Colors",
    figmaProperty: "BG Border & Fill \xB7 Button BG",
    cssVar: "--si-combobox-bg / --si-combobox-button-bg",
    lightValue: "#FFF \xB7 1px 0.08 rim \xB7 Btn 0.08",
    darkValue: "#23252C \xB7 1px 0.14 rim \xB7 Btn 0.12",
    note: "Clean 1px spread shadow rim plus Liquid Glass dropdown menu surface"
  }
]);

// src/design-system/search-bar/searchBarTokens.ts
var SEARCH_BAR_VARIANT_METRICS = Object.freeze({
  accessory: Object.freeze({
    id: "accessory",
    figmaNodeId: "63:2162",
    label: "Accessory Bar",
    subtitle: "48px Liquid Glass pill + Done orb",
    defaultWidth: 330,
    minWidth: 180,
    maxWidth: 460,
    height: 48,
    cornerRadius: 1e3,
    paddingLeft: 12,
    paddingRight: 16,
    itemSpacing: 6,
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: 400,
    iconSize: 17,
    usesGlass: true,
    supportsMic: true,
    supportsDone: true,
    doneSize: 48,
    doneGap: 8
  }),
  sidebar: Object.freeze({
    id: "sidebar",
    figmaNodeId: "63:2122",
    label: "Sidebar Field",
    subtitle: "44px recessed Fills/Secondary pill",
    defaultWidth: 200,
    minWidth: 150,
    maxWidth: 360,
    height: 44,
    cornerRadius: 100,
    paddingLeft: 11,
    paddingRight: 11,
    itemSpacing: 8,
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.08,
    fontWeight: 400,
    iconSize: 17,
    usesGlass: false,
    supportsMic: true,
    supportsDone: false,
    doneSize: 0,
    doneGap: 0
  }),
  "toolbar-glass": Object.freeze({
    id: "toolbar-glass",
    figmaNodeId: "63:2184",
    label: "Toolbar Glass",
    subtitle: "36px XL Liquid Glass capsule",
    defaultWidth: 130,
    minWidth: 110,
    maxWidth: 340,
    height: 36,
    cornerRadius: 1e3,
    paddingLeft: 10,
    paddingRight: 10,
    itemSpacing: 6,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: 510,
    iconSize: 13,
    usesGlass: true,
    supportsMic: false,
    supportsDone: false,
    doneSize: 0,
    doneGap: 0
  }),
  compact: Object.freeze({
    id: "compact",
    figmaNodeId: "63:2191",
    label: "Compact Field",
    subtitle: "24px desktop pill with 1px rim",
    defaultWidth: 120,
    minWidth: 100,
    maxWidth: 320,
    height: 24,
    cornerRadius: 100,
    paddingLeft: 8,
    paddingRight: 8,
    itemSpacing: 2,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: 510,
    iconSize: 13,
    usesGlass: false,
    supportsMic: false,
    supportsDone: false,
    doneSize: 0,
    doneGap: 0
  })
});
var FIGMA_SEARCH_BAR_COLORS = Object.freeze({
  light: Object.freeze({
    sidebarFill: "rgba(120, 120, 128, 0.16)",
    sidebarFillFocus: "rgba(120, 120, 128, 0.22)",
    compactFill: "#FFFFFF",
    compactBorderShadow: "0 0 0 1px rgba(0, 0, 0, 0.08)",
    compactFocusShadow: "0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.26)",
    glassFocusShadow: "0 0 0 1.5px rgba(0, 136, 255, 0.72), 0 0 0 4px rgba(0, 136, 255, 0.18)",
    vibrantPrimary: "#1A1A1A",
    vibrantSecondary: "#727272",
    vibrantTertiary: "#8E8E93",
    labelPrimary: "rgba(0, 0, 0, 0.85)",
    labelSecondary: "rgba(0, 0, 0, 0.5)",
    clearPillBg: "rgba(0, 0, 0, 0.22)",
    clearPillFg: "#FFFFFF",
    accent: "#0088FF"
  }),
  dark: Object.freeze({
    sidebarFill: "rgba(120, 120, 128, 0.3)",
    sidebarFillFocus: "rgba(120, 120, 128, 0.38)",
    compactFill: "#23252C",
    compactBorderShadow: "0 0 0 1px rgba(255, 255, 255, 0.14)",
    compactFocusShadow: "0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.32)",
    glassFocusShadow: "0 0 0 1.5px rgba(10, 132, 255, 0.8), 0 0 0 4px rgba(10, 132, 255, 0.22)",
    vibrantPrimary: "rgba(255, 255, 255, 0.92)",
    vibrantSecondary: "rgba(255, 255, 255, 0.64)",
    vibrantTertiary: "rgba(255, 255, 255, 0.42)",
    labelPrimary: "rgba(255, 255, 255, 0.88)",
    labelSecondary: "rgba(255, 255, 255, 0.52)",
    clearPillBg: "rgba(255, 255, 255, 0.28)",
    clearPillFg: "#16181E",
    accent: "#0A84FF"
  })
});
var FIGMA_SEARCH_BAR_GLASS_DEFAULTS = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.7
});
var FIGMA_SEARCH_BAR_DEFAULTS = Object.freeze({
  variant: "accessory",
  value: "",
  placeholder: "Search",
  mode: "light",
  width: 330,
  showMic: true,
  showDoneButton: true,
  disabled: false,
  glass: { ...FIGMA_SEARCH_BAR_GLASS_DEFAULTS }
});
var FIGMA_SEARCH_BAR_ARCHETYPES = Object.freeze({
  accessory: Object.freeze({
    id: "accessory",
    figmaNodeId: "63:2162",
    label: "Accessory Bar",
    description: "48px Liquid Glass bar + Done orb",
    patch: { variant: "accessory", width: 330, showMic: true, showDoneButton: true }
  }),
  sidebar: Object.freeze({
    id: "sidebar",
    figmaNodeId: "63:2122",
    label: "Sidebar Field",
    description: "44px Fills/Secondary capsule",
    patch: { variant: "sidebar", width: 200, showMic: true, showDoneButton: false }
  }),
  "toolbar-glass": Object.freeze({
    id: "toolbar-glass",
    figmaNodeId: "63:2184",
    label: "Toolbar Glass",
    description: "36px XL Liquid Glass capsule",
    patch: { variant: "toolbar-glass", width: 130, showMic: false, showDoneButton: false }
  }),
  compact: Object.freeze({
    id: "compact",
    figmaNodeId: "63:2191",
    label: "Compact Field",
    description: "24px desktop field + 1px rim",
    patch: { variant: "compact", width: 120, showMic: false, showDoneButton: false }
  })
});
function clampSearchBarWidth(width, variant) {
  const metrics = SEARCH_BAR_VARIANT_METRICS[variant];
  if (!Number.isFinite(width)) return metrics.defaultWidth;
  return Math.round(Math.min(metrics.maxWidth, Math.max(metrics.minWidth, width)));
}
function resolveSearchBarTotalWidth(width, variant, showDoneButton) {
  const fieldWidth = clampSearchBarWidth(width, variant);
  const metrics = SEARCH_BAR_VARIANT_METRICS[variant];
  if (metrics.supportsDone && showDoneButton) {
    return fieldWidth + metrics.doneGap + metrics.doneSize;
  }
  return fieldWidth;
}
function generateSearchBarJsx(config) {
  const metrics = SEARCH_BAR_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampSearchBarWidth(config.width, config.variant);
  const props = [
    `value={query}`,
    `onChange={setQuery}`,
    `variant="${config.variant}"`
  ];
  if (config.placeholder !== "Search") {
    props.push(`placeholder=${JSON.stringify(config.placeholder)}`);
  }
  if (config.mode !== "light") {
    props.push(`mode="${config.mode}"`);
  }
  if (resolvedWidth !== metrics.defaultWidth) {
    props.push(`width={${resolvedWidth}}`);
  }
  if (metrics.supportsMic && !config.showMic) {
    props.push(`showMic={false}`);
  }
  if (metrics.supportsDone && !config.showDoneButton) {
    props.push(`showDoneButton={false}`);
  }
  if (config.disabled) {
    props.push(`disabled`);
  }
  return `import { useState } from 'react';
import { SearchBar } from 'slightly-ios';

export function SearchBarExample() {
  const [query, setQuery] = useState(${JSON.stringify(config.value)});

  return (
    <SearchBar
      ${props.join("\n      ")}
    />
  );
}`;
}
function generateSearchBarCssTokens(config) {
  const metrics = SEARCH_BAR_VARIANT_METRICS[config.variant];
  const colors = FIGMA_SEARCH_BAR_COLORS[config.mode];
  const width = clampSearchBarWidth(config.width, config.variant);
  return `/* Slightly iOS Search Bar \u2014 Figma Node ${metrics.figmaNodeId} ("${metrics.label}", ${config.mode}) */
:root {
  --si-search-width: ${width}px;
  --si-search-height: ${metrics.height}px;
  --si-search-radius: ${metrics.cornerRadius}px;
  --si-search-pad-left: ${metrics.paddingLeft}px;
  --si-search-pad-right: ${metrics.paddingRight}px;
  --si-search-gap: ${metrics.itemSpacing}px;
  --si-search-font-size: ${metrics.fontSize}px;
  --si-search-line-height: ${metrics.lineHeight}px;
  --si-search-font-weight: ${metrics.fontWeight};
  --si-search-icon-size: ${metrics.iconSize}px;

  /* Mode Colors */
  --si-search-sidebar-fill: ${colors.sidebarFill};
  --si-search-compact-fill: ${colors.compactFill};
  --si-search-compact-border: ${colors.compactBorderShadow};
  --si-search-text-primary: ${colors.labelPrimary};
  --si-search-placeholder: ${metrics.usesGlass ? colors.vibrantSecondary : colors.labelSecondary};
  --si-search-accent: ${colors.accent};
}`;
}
var SEARCH_BAR_TOKEN_CATALOG = Object.freeze([
  {
    id: "sb-accessory-bar",
    category: "Accessory",
    figmaProperty: "Accessory Bar - iPhone/Search (63:2162)",
    cssVar: "--si-search-height / done-size",
    lightValue: "330\xD748px + 48\xD748px Done \xB7 8px gap",
    darkValue: "330\xD748px + 48\xD748px Done \xB7 8px gap",
    note: "Full Liquid Glass capsule (12/16px padding, 17/22px SF Pro) paired with Done orb"
  },
  {
    id: "sb-sidebar-field",
    category: "Sidebar",
    figmaProperty: "Sidebar Search Field (63:2122)",
    cssVar: "--si-search-sidebar-fill",
    lightValue: "200\xD744px \xB7 Fills/Secondary (0.16)",
    darkValue: "200\xD744px \xB7 Fills/Secondary (0.30)",
    note: "11px inset capsule, 8px icon gap, -0.08px tracking, dictation mic/clear swap"
  },
  {
    id: "sb-toolbar-glass",
    category: "Toolbar",
    figmaProperty: "Toolbar Search XL (63:2184)",
    cssVar: "--si-search-height / font-weight",
    lightValue: "130\xD736px \xB7 10px pad \xB7 13/16px (510)",
    darkValue: "130\xD736px \xB7 10px pad \xB7 13/16px (510)",
    note: "Compact Liquid Glass capsule sized for macOS/iPadOS navigation toolbars"
  },
  {
    id: "sb-compact-field",
    category: "Compact",
    figmaProperty: "Compact Search Field (63:2191)",
    cssVar: "--si-search-compact-fill / border",
    lightValue: "120\xD724px \xB7 #FFF \xB7 1px 0.08 rim",
    darkValue: "120\xD724px \xB7 #23252C \xB7 1px 0.14 rim",
    note: "Fields/Inset 8px L/R, 2px gap, 13/15px glyph & clear button (16\xD715px)"
  },
  {
    id: "sb-glass-regular",
    category: "Glass",
    figmaProperty: "Liquid Glass Regular (4311:171..183)",
    cssVar: "--si-glass-frost / depth / splay",
    lightValue: "frost: 6px \xB7 depth: 30px \xB7 ref: 0.7",
    darkValue: "frost: 6px \xB7 depth: 30px \xB7 ref: 0.7",
    note: "Dispersion 0.20, Splay 0.20, Light Intensity 0.25, Angle 0\xB0"
  },
  {
    id: "sb-vibrant-accents",
    category: "Glass",
    figmaProperty: "Labels Vibrant & Accents/Blue",
    cssVar: "--si-search-placeholder / accent",
    lightValue: "Primary #1A \xB7 Secondary #72 \xB7 #0088FF",
    darkValue: "Primary 0.92 \xB7 Secondary 0.64 \xB7 #0A84FF",
    note: "Vibrant contrast glyphs over refractive glass plus iOS blue focus accent"
  }
]);

// src/design-system/stepper/stepperTokens.ts
var STEPPER_VARIANT_METRICS = Object.freeze({
  pill: Object.freeze({
    id: "pill",
    figmaNodeId: "63:2365",
    label: "iOS Pill",
    subtitle: "92\xD732px \u2212/+ capsule with 1\xD724 divider",
    defaultWidth: 92,
    minWidth: 84,
    maxWidth: 140,
    height: 32,
    cornerRadius: 100,
    stepperWidth: 92,
    separatorSize: "1\xD724px",
    fontSize: 17,
    lineHeight: 22,
    fontWeight: 590,
    hasField: false
  }),
  "inside-field": Object.freeze({
    id: "inside-field",
    figmaNodeId: "63:2374",
    label: "Inside Field",
    subtitle: "62\xD724px field with docked 20\xD724 chevrons",
    defaultWidth: 62,
    minWidth: 56,
    maxWidth: 220,
    height: 24,
    cornerRadius: 6,
    stepperWidth: 20,
    separatorSize: "14\xD71px",
    fontSize: 13,
    lineHeight: 16,
    fontWeight: 510,
    hasField: true
  }),
  "outside-field": Object.freeze({
    id: "outside-field",
    figmaNodeId: "63:2486",
    label: "Outside Field",
    subtitle: "42\xD724px field + 4px gap + 20\xD724 stepper",
    defaultWidth: 66,
    minWidth: 62,
    maxWidth: 224,
    height: 24,
    cornerRadius: 6,
    stepperWidth: 20,
    separatorSize: "14\xD71px",
    fontSize: 13,
    lineHeight: 16,
    fontWeight: 510,
    hasField: true
  }),
  "no-field": Object.freeze({
    id: "no-field",
    figmaNodeId: "63:2431",
    label: "No Field",
    subtitle: "20\xD724px vertical chevron stepper",
    defaultWidth: 20,
    minWidth: 20,
    maxWidth: 32,
    height: 24,
    cornerRadius: 6,
    stepperWidth: 20,
    separatorSize: "14\xD71px",
    fontSize: 12,
    lineHeight: 12,
    fontWeight: 510,
    hasField: false
  })
});
var FIGMA_STEPPER_COLORS = Object.freeze({
  light: Object.freeze({
    pillFill: "rgba(118, 118, 128, 0.12)",
    pillFillHover: "rgba(118, 118, 128, 0.18)",
    pillFillActive: "rgba(118, 118, 128, 0.25)",
    pillSeparator: "rgba(60, 60, 67, 0.30)",
    pillGlyph: "#000000",
    fieldFill: "#FFFFFF",
    fieldBorderShadow: "0 0 0 1px rgba(0, 0, 0, 0.08)",
    fieldFocusShadow: "0 0 0 1px #0088FF, 0 0 0 3px rgba(0, 136, 255, 0.26)",
    chevronBg: "rgba(0, 0, 0, 0.08)",
    chevronBgHover: "rgba(0, 0, 0, 0.13)",
    chevronBgActive: "rgba(0, 0, 0, 0.19)",
    chevronSeparator: "rgba(0, 0, 0, 0.12)",
    labelPrimary: "rgba(0, 0, 0, 0.85)",
    labelSecondary: "rgba(0, 0, 0, 0.45)",
    accent: "#0088FF"
  }),
  dark: Object.freeze({
    pillFill: "rgba(120, 120, 128, 0.24)",
    pillFillHover: "rgba(120, 120, 128, 0.32)",
    pillFillActive: "rgba(120, 120, 128, 0.42)",
    pillSeparator: "rgba(235, 235, 245, 0.30)",
    pillGlyph: "#FFFFFF",
    fieldFill: "#23252C",
    fieldBorderShadow: "0 0 0 1px rgba(255, 255, 255, 0.14)",
    fieldFocusShadow: "0 0 0 1px #0A84FF, 0 0 0 3px rgba(10, 132, 255, 0.32)",
    chevronBg: "rgba(255, 255, 255, 0.12)",
    chevronBgHover: "rgba(255, 255, 255, 0.18)",
    chevronBgActive: "rgba(255, 255, 255, 0.24)",
    chevronSeparator: "rgba(255, 255, 255, 0.14)",
    labelPrimary: "rgba(255, 255, 255, 0.88)",
    labelSecondary: "rgba(255, 255, 255, 0.48)",
    accent: "#0A84FF"
  })
});
var FIGMA_STEPPER_GLASS_DEFAULTS = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 26,
  dispersion: 0.2,
  surfaceOpacity: 0.72
});
var FIGMA_STEPPER_DEFAULTS = Object.freeze({
  variant: "inside-field",
  value: 67,
  min: 0,
  max: 100,
  step: 1,
  wraps: false,
  editable: true,
  showExternalValue: true,
  mode: "light",
  width: 62,
  surface: "standard",
  disabled: false,
  glass: { ...FIGMA_STEPPER_GLASS_DEFAULTS }
});
var FIGMA_STEPPER_ARCHETYPES = Object.freeze({
  pill: Object.freeze({
    id: "pill",
    figmaNodeId: "63:2365",
    label: "iOS Pill",
    description: "92\xD732px horizontal \u2212/+ capsule",
    patch: { variant: "pill", width: 92 }
  }),
  "inside-field": Object.freeze({
    id: "inside-field",
    figmaNodeId: "63:2374",
    label: "Inside Field",
    description: "62\xD724px field with docked chevrons",
    patch: { variant: "inside-field", width: 62 }
  }),
  "outside-field": Object.freeze({
    id: "outside-field",
    figmaNodeId: "63:2486",
    label: "Outside Field",
    description: "42\xD724px field + 20\xD724px stepper",
    patch: { variant: "outside-field", width: 66 }
  }),
  "no-field": Object.freeze({
    id: "no-field",
    figmaNodeId: "63:2431",
    label: "No Field",
    description: "20\xD724px vertical chevron stepper",
    patch: { variant: "no-field", width: 20 }
  })
});
function getStepPrecision(step) {
  if (!Number.isFinite(step) || step <= 0) return 0;
  const str = step.toString();
  if (str.includes("e-")) {
    const exp = Number(str.split("e-")[1]);
    return Number.isFinite(exp) ? exp : 0;
  }
  const dot = str.indexOf(".");
  return dot === -1 ? 0 : str.length - dot - 1;
}
function roundToStepPrecision(value, step) {
  const precision = getStepPrecision(step);
  if (precision === 0) return Math.round(value);
  const factor = Math.pow(10, precision);
  return Math.round(value * factor) / factor;
}
function clampStepperValue(value, min, max) {
  const low = Math.min(min, max);
  const high = Math.max(min, max);
  if (!Number.isFinite(value)) return low;
  return Math.min(high, Math.max(low, value));
}
function stepStepperValue(current, direction, options) {
  const low = Math.min(options.min, options.max);
  const high = Math.max(options.min, options.max);
  const safeStep = Number.isFinite(options.step) && options.step > 0 ? options.step : 1;
  const candidate = roundToStepPrecision(current + direction * safeStep, safeStep);
  if (options.wraps) {
    if (candidate > high) return low;
    if (candidate < low) return high;
    return candidate;
  }
  return clampStepperValue(candidate, low, high);
}
function clampStepperWidth(width, variant) {
  const metrics = STEPPER_VARIANT_METRICS[variant];
  if (!Number.isFinite(width)) return metrics.defaultWidth;
  return Math.round(Math.min(metrics.maxWidth, Math.max(metrics.minWidth, width)));
}
function generateStepperJsx(config) {
  const metrics = STEPPER_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampStepperWidth(config.width, config.variant);
  const props = [
    `value={value}`,
    `onChange={setValue}`,
    `variant="${config.variant}"`
  ];
  if (config.min !== 0) props.push(`min={${config.min}}`);
  if (config.max !== 100) props.push(`max={${config.max}}`);
  if (config.step !== 1) props.push(`step={${config.step}}`);
  if (config.wraps) props.push(`wraps`);
  if (metrics.hasField && !config.editable) props.push(`editable={false}`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (resolvedWidth !== metrics.defaultWidth) props.push(`width={${resolvedWidth}}`);
  if (config.variant === "pill" && config.surface === "glass") props.push(`surface="glass"`);
  if (config.disabled) props.push(`disabled`);
  return `import { useState } from 'react';
import { Stepper } from 'slightly-ios';

export function StepperExample() {
  const [value, setValue] = useState(${config.value});

  return (
    <Stepper
      ${props.join("\n      ")}
    />
  );
}`;
}
function generateStepperCssTokens(config) {
  const metrics = STEPPER_VARIANT_METRICS[config.variant];
  const colors = FIGMA_STEPPER_COLORS[config.mode];
  const width = clampStepperWidth(config.width, config.variant);
  return `/* Slightly iOS Stepper \u2014 Figma Node ${metrics.figmaNodeId} ("${metrics.label}", ${config.mode}) */
:root {
  --si-stepper-width: ${width}px;
  --si-stepper-height: ${metrics.height}px;
  --si-stepper-radius: ${metrics.cornerRadius}px;
  --si-stepper-control-width: ${metrics.stepperWidth}px;
  --si-stepper-font-size: ${metrics.fontSize}px;
  --si-stepper-line-height: ${metrics.lineHeight}px;
  --si-stepper-font-weight: ${metrics.fontWeight};

  /* Mode Colors */
  --si-stepper-pill-fill: ${colors.pillFill};
  --si-stepper-pill-separator: ${colors.pillSeparator};
  --si-stepper-field-fill: ${colors.fieldFill};
  --si-stepper-field-border: ${colors.fieldBorderShadow};
  --si-stepper-chevron-bg: ${colors.chevronBg};
  --si-stepper-chevron-separator: ${colors.chevronSeparator};
  --si-stepper-label: ${colors.labelPrimary};
}`;
}
var STEPPER_TOKEN_CATALOG = Object.freeze([
  {
    id: "st-pill-box",
    category: "Pill",
    figmaProperty: "Stepper (63:2365)",
    cssVar: "--si-stepper-width / height",
    lightValue: "92\xD732px \xB7 r:100px \xB7 46px halves",
    darkValue: "92\xD732px \xB7 r:100px \xB7 46px halves",
    note: "Dual 46\xD732px \u2212/+ segments divided by a centered 1\xD724px (r:8) separator"
  },
  {
    id: "st-pill-type",
    category: "Pill",
    figmaProperty: "Headline/Regular (63:2365)",
    cssVar: "--si-stepper-font-size / line-height",
    lightValue: "SF Pro 590 \xB7 17/22px \xB7 -0.43px",
    darkValue: "SF Pro 590 \xB7 17/22px \xB7 -0.43px",
    note: "SF Symbols minus (\u{10017D}) and plus (\u{10017C}) centered in each capsule half"
  },
  {
    id: "st-inside-field",
    category: "Inside Field",
    figmaProperty: "Stepper/Inside Field (63:2374)",
    cssVar: "--si-stepper-width / height",
    lightValue: "62\xD724px \xB7 r:6px \xB7 L:8px R:28px",
    darkValue: "62\xD724px \xB7 r:6px \xB7 L:8px R:28px",
    note: "Embeds 20\xD724px vertical chevron stepper flush inside trailing right edge [0,6,6,0]"
  },
  {
    id: "st-outside-field",
    category: "Outside Field",
    figmaProperty: "Stepper/Outside Field (63:2486)",
    cssVar: "--si-stepper-width / gap",
    lightValue: "42\xD724px + 4px gap + 20\xD724px",
    darkValue: "42\xD724px + 4px gap + 20\xD724px",
    note: "Standalone text field paired 4px beside a rounded 20\xD724px vertical chevron stepper"
  },
  {
    id: "st-no-field",
    category: "No Field",
    figmaProperty: "Stepper/No Field (63:2431)",
    cssVar: "--si-stepper-control-width",
    lightValue: "20\xD724px \xB7 r:6px \xB7 14\xD71px divider",
    darkValue: "20\xD724px \xB7 r:6px \xB7 14\xD71px divider",
    note: "Two 20\xD712px chevron buttons (12px SF Pro 510) split by a 14\xD71px hairline"
  },
  {
    id: "st-colors",
    category: "Colors",
    figmaProperty: "Fills/Tertiary \xB7 Labels/Primary \xB7 Content Area",
    cssVar: "--si-stepper-pill-fill / chevron-bg",
    lightValue: "Tertiary 0.12 \xB7 Field #FFF \xB7 Chevron 0.08",
    darkValue: "Tertiary 0.24 \xB7 Field #23252C \xB7 Chevron 0.12",
    note: "Adaptive hover/press tinting with #0088FF / #0A84FF keyboard focus ring"
  }
]);

// src/design-system/popup-button/popupButtonTokens.ts
var POPUP_BUTTON_VARIANT_METRICS = Object.freeze({
  glass: Object.freeze({
    id: "glass",
    figmaNodeId: "63:2297",
    label: "Liquid Glass XL",
    subtitle: "36px glass capsule with vibrant chevrons",
    defaultWidth: 84,
    minWidth: 63,
    maxWidth: 320,
    height: 36,
    cornerRadius: 1e3,
    paddingLeft: 10,
    paddingRight: 10,
    itemSpacing: 3,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
    chevronSize: 13,
    usesGlass: true
  }),
  "content-area": Object.freeze({
    id: "content-area",
    figmaNodeId: "63:2306",
    label: "Content Area",
    subtitle: "100\xD724px recessed fill with 24\xD724 indicator",
    defaultWidth: 100,
    minWidth: 80,
    maxWidth: 320,
    height: 24,
    cornerRadius: 6,
    paddingLeft: 12,
    paddingRight: 0,
    itemSpacing: 8,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: 510,
    chevronSize: 11,
    usesGlass: false
  }),
  inline: Object.freeze({
    id: "inline",
    figmaNodeId: "63:2321",
    label: "Inline Tinted",
    subtitle: "44px touch target \xB7 18px Semibold Accents/Blue",
    defaultWidth: 88,
    minWidth: 65,
    maxWidth: 320,
    height: 44,
    cornerRadius: 10,
    paddingLeft: 4,
    paddingRight: 4,
    itemSpacing: 3,
    fontSize: 18,
    lineHeight: 18,
    fontWeight: 590,
    chevronSize: 15,
    usesGlass: false
  })
});
var FIGMA_POPUP_BUTTON_COLORS = Object.freeze({
  light: Object.freeze({
    vibrantPrimary: "#1A1A1A",
    labelPrimary: "rgba(0, 0, 0, 0.85)",
    contentBg: "rgba(0, 0, 0, 0.08)",
    contentBgHover: "rgba(0, 0, 0, 0.13)",
    contentBgActive: "rgba(0, 0, 0, 0.18)",
    accent: "#0088FF",
    accentHover: "#0070E0",
    menuSolidBg: "#FFFFFF",
    menuSolidBorder: "rgba(0, 0, 0, 0.1)",
    optionActiveBg: "#0088FF",
    optionActiveText: "#FFFFFF",
    focusShadow: "0 0 0 2px rgba(0, 136, 255, 0.35)"
  }),
  dark: Object.freeze({
    vibrantPrimary: "rgba(255, 255, 255, 0.92)",
    labelPrimary: "rgba(255, 255, 255, 0.88)",
    contentBg: "rgba(255, 255, 255, 0.12)",
    contentBgHover: "rgba(255, 255, 255, 0.18)",
    contentBgActive: "rgba(255, 255, 255, 0.24)",
    accent: "#0A84FF",
    accentHover: "#409CFF",
    menuSolidBg: "#1F2127",
    menuSolidBorder: "rgba(255, 255, 255, 0.14)",
    optionActiveBg: "#0A84FF",
    optionActiveText: "#FFFFFF",
    focusShadow: "0 0 0 2px rgba(10, 132, 255, 0.42)"
  })
});
var FIGMA_POPUP_BUTTON_GLASS_DEFAULTS = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.72
});
var DEFAULT_POPUP_BUTTON_OPTIONS = Object.freeze([
  { id: "label", label: "Label" },
  { id: "auto", label: "Automatic" },
  { id: "compact", label: "Compact" },
  { id: "expanded", label: "Expanded" }
]);
var FIGMA_POPUP_BUTTON_DEFAULTS = Object.freeze({
  variant: "glass",
  value: "label",
  options: DEFAULT_POPUP_BUTTON_OPTIONS.map((o) => ({ ...o })),
  mode: "light",
  width: 100,
  autoWidth: true,
  menuSurface: "glass",
  disabled: false,
  glass: { ...FIGMA_POPUP_BUTTON_GLASS_DEFAULTS }
});
var FIGMA_POPUP_BUTTON_ARCHETYPES = Object.freeze({
  glass: Object.freeze({
    id: "glass",
    figmaNodeId: "63:2297",
    label: "Liquid Glass XL",
    description: "36px XL glass capsule",
    patch: { variant: "glass", width: 84, autoWidth: true }
  }),
  "content-area": Object.freeze({
    id: "content-area",
    figmaNodeId: "63:2306",
    label: "Content Area",
    description: "100\xD724px recessed selector",
    patch: { variant: "content-area", width: 100, autoWidth: false }
  }),
  inline: Object.freeze({
    id: "inline",
    figmaNodeId: "63:2321",
    label: "Inline Tinted",
    description: "44px Accents/Blue trigger",
    patch: { variant: "inline", width: 88, autoWidth: true }
  })
});
function clampPopupButtonWidth(width, variant) {
  const metrics = POPUP_BUTTON_VARIANT_METRICS[variant];
  if (!Number.isFinite(width)) return metrics.defaultWidth;
  return Math.round(Math.min(metrics.maxWidth, Math.max(metrics.minWidth, width)));
}
function resolveNextPopupOptionIndex(currentIndex, direction, options) {
  if (options.length === 0) return -1;
  const enabled = options.map((opt, idx) => opt.disabled ? -1 : idx).filter((idx) => idx !== -1);
  if (enabled.length === 0) return -1;
  const pos = enabled.indexOf(currentIndex);
  if (pos === -1) {
    return direction === "next" ? enabled[0] : enabled[enabled.length - 1];
  }
  const nextPos = direction === "next" ? (pos + 1) % enabled.length : (pos - 1 + enabled.length) % enabled.length;
  return enabled[nextPos];
}
function addPopupOption(options) {
  if (options.length >= 10) return options.map((o) => ({ ...o }));
  const nextIndex = options.length + 1;
  return [
    ...options.map((o) => ({ ...o })),
    {
      id: `item-${Date.now().toString(36)}-${nextIndex}`,
      label: `Choice ${nextIndex}`
    }
  ];
}
function updatePopupOption(options, id, patch) {
  return options.map((o) => o.id === id ? { ...o, ...patch } : { ...o });
}
function removePopupOption(options, id, activeValue) {
  if (options.length <= 2) {
    return { options: options.map((o) => ({ ...o })), value: activeValue };
  }
  const nextOptions = options.filter((o) => o.id !== id).map((o) => ({ ...o }));
  const stillExists = nextOptions.some((o) => o.id === activeValue);
  return {
    options: nextOptions,
    value: stillExists ? activeValue : nextOptions[0]?.id ?? activeValue
  };
}
function movePopupOption(options, id, direction) {
  const index = options.findIndex((o) => o.id === id);
  if (index === -1) return options.map((o) => ({ ...o }));
  const target = direction === "up" ? index - 1 : index + 1;
  if (target < 0 || target >= options.length) return options.map((o) => ({ ...o }));
  const next = options.map((o) => ({ ...o }));
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  return next;
}
function generatePopupButtonJsx(config) {
  const metrics = POPUP_BUTTON_VARIANT_METRICS[config.variant];
  const props = [
    `value={value}`,
    `onChange={setValue}`,
    `options={${JSON.stringify(config.options.map((o) => ({ id: o.id, label: o.label })))}}`
  ];
  if (config.variant !== "glass") props.push(`variant="${config.variant}"`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (!config.autoWidth) {
    props.push(`width={${clampPopupButtonWidth(config.width, config.variant)}}`);
  } else if (metrics.id === "content-area") {
    props.push(`width={${clampPopupButtonWidth(config.width, config.variant)}}`);
  }
  if (config.menuSurface !== "glass") props.push(`menuSurface="${config.menuSurface}"`);
  if (config.disabled) props.push(`disabled`);
  return `import { useState } from 'react';
import { PopupButton } from 'slightly-ios';

export function PopupButtonExample() {
  const [value, setValue] = useState(${JSON.stringify(config.value)});

  return (
    <PopupButton
      ${props.join("\n      ")}
    />
  );
}`;
}
function generatePopupButtonCssTokens(config) {
  const metrics = POPUP_BUTTON_VARIANT_METRICS[config.variant];
  const colors = FIGMA_POPUP_BUTTON_COLORS[config.mode];
  const width = clampPopupButtonWidth(config.width, config.variant);
  return `/* Slightly iOS Pop-Up Button \u2014 Figma Node ${metrics.figmaNodeId} ("${metrics.label}", ${config.mode}) */
:root {
  --si-popup-width: ${config.autoWidth ? "auto" : `${width}px`};
  --si-popup-height: ${metrics.height}px;
  --si-popup-radius: ${metrics.cornerRadius}px;
  --si-popup-pad-left: ${metrics.paddingLeft}px;
  --si-popup-pad-right: ${metrics.paddingRight}px;
  --si-popup-gap: ${metrics.itemSpacing}px;
  --si-popup-font-size: ${metrics.fontSize}px;
  --si-popup-line-height: ${metrics.lineHeight}px;
  --si-popup-font-weight: ${metrics.fontWeight};

  /* Mode Colors */
  --si-popup-vibrant-fg: ${colors.vibrantPrimary};
  --si-popup-label-fg: ${colors.labelPrimary};
  --si-popup-content-bg: ${colors.contentBg};
  --si-popup-accent: ${colors.accent};
}`;
}
var POPUP_BUTTON_TOKEN_CATALOG = Object.freeze([
  {
    id: "pb-glass-xl",
    category: "Glass XL",
    figmaProperty: "Pop-Up Button (63:2297)",
    cssVar: "--si-popup-height / radius",
    lightValue: "HUG \xD7 36px \xB7 r:1000px \xB7 8px pad \xB7 2px gap",
    darkValue: "HUG \xD7 36px \xB7 r:1000px \xB7 8px pad \xB7 2px gap",
    note: "Liquid Glass Regular (Frost 6px, Depth 30, Ref 0.7) with 13/22px label + \u{10018F}"
  },
  {
    id: "pb-content-area",
    category: "Content Area",
    figmaProperty: "Pop-Up Button Content Area (63:2306)",
    cssVar: "--si-popup-width / pad-left",
    lightValue: "100\xD724px \xB7 r:6px \xB7 L:12px \xB7 24\xD724 chevron",
    darkValue: "100\xD724px \xB7 r:6px \xB7 L:12px \xB7 24\xD724 chevron",
    note: "Popup/Inset - Left 12px, 13px SF Pro 510 truncated label, 11px bold chevrons"
  },
  {
    id: "pb-inline-link",
    category: "Inline",
    figmaProperty: "Popup Button Inline (63:2321)",
    cssVar: "--si-popup-height / accent",
    lightValue: "HUG \xD7 44px \xB7 18/18px SF Pro 590 \xB7 #0088FF",
    darkValue: "HUG \xD7 44px \xB7 18/18px SF Pro 590 \xB7 #0A84FF",
    note: "44px touch-target inline selector with 3px gap and Accents/Blue ink"
  },
  {
    id: "pb-colors",
    category: "Colors",
    figmaProperty: "Labels Vibrant \xB7 Content Area BG \xB7 Accents/Blue",
    cssVar: "--si-popup-content-bg / --si-popup-accent",
    lightValue: "Vibrant #1A \xB7 BG 0.08 \xB7 Blue #0088FF",
    darkValue: "Vibrant 0.92 \xB7 BG 0.12 \xB7 Blue #0A84FF",
    note: "Selection popover renders Liquid Glass menu with #0088FF highlighted rows"
  }
]);

// src/design-system/selection-controls/selectionControlsTokens.ts
var SELECTION_ACCENT_COLORS = Object.freeze({
  blue: Object.freeze({ label: "Accents/Blue", light: "#0088FF", dark: "#0A84FF" }),
  green: Object.freeze({ label: "Accents/Green", light: "#34C759", dark: "#30D158" }),
  indigo: Object.freeze({ label: "Accents/Indigo", light: "#5856D6", dark: "#5E5CE6" }),
  orange: Object.freeze({ label: "Accents/Orange", light: "#FF9500", dark: "#FF9F0A" }),
  pink: Object.freeze({ label: "Accents/Pink", light: "#FF2D55", dark: "#FF375F" })
});
var FIGMA_SELECTION_CONTROLS_DIMENSIONS = Object.freeze({
  controlSize: 16,
  checkboxRadius: 5.5,
  checkmarkWidth: 9.31,
  checkmarkHeight: 8.93,
  radioRadius: 100,
  radioDotSize: 4.8,
  defaultSpacing: 3,
  minSpacing: 3,
  maxSpacing: 12,
  fontSize: 13,
  lineHeight: 16,
  fontWeight: 510
});
var FIGMA_SELECTION_CONTROLS_COLORS = Object.freeze({
  light: Object.freeze({
    labelPrimary: "rgba(0, 0, 0, 0.85)",
    uncheckedBg: "#FFFFFF",
    uncheckedBorder: "0 0 0 1px rgba(0, 0, 0, 0.16), 0 1px 1px rgba(0, 0, 0, 0.04)",
    inactiveFill: "rgba(120, 120, 128, 0.36)",
    glyphColor: "#FFFFFF"
  }),
  dark: Object.freeze({
    labelPrimary: "rgba(255, 255, 255, 0.88)",
    uncheckedBg: "rgba(255, 255, 255, 0.08)",
    uncheckedBorder: "0 0 0 1px rgba(255, 255, 255, 0.24)",
    inactiveFill: "rgba(142, 142, 147, 0.42)",
    glyphColor: "#FFFFFF"
  })
});
var DEFAULT_CHECKBOX_ITEMS = Object.freeze([
  { id: "cb-glass", label: "Liquid Glass Effects", checked: true },
  { id: "cb-haptics", label: "Tactile Feedback", checked: true },
  { id: "cb-sync", label: "Auto-Sync Tokens", checked: false, indeterminate: true },
  { id: "cb-reduce", label: "Reduce Motion Override", checked: false }
]);
var DEFAULT_RADIO_OPTIONS = Object.freeze([
  { id: "rad-regular", label: "Regular Glass" },
  { id: "rad-clear", label: "Clear Tinted" },
  { id: "rad-solid", label: "Opaque Surface" }
]);
var FIGMA_SELECTION_CONTROLS_DEFAULTS = Object.freeze({
  kind: "both",
  mode: "light",
  accent: "blue",
  active: true,
  disabled: false,
  spacing: 3,
  checkboxItems: DEFAULT_CHECKBOX_ITEMS.map((o) => ({ ...o })),
  radioValue: "rad-regular",
  radioOptions: DEFAULT_RADIO_OPTIONS.map((o) => ({ ...o })),
  radioOrientation: "vertical"
});
function resolveCheckboxNextState(currentChecked, indeterminate = false, disabled = false) {
  if (disabled) {
    return { checked: currentChecked, indeterminate };
  }
  if (indeterminate) {
    return { checked: true, indeterminate: false };
  }
  return { checked: !currentChecked, indeterminate: false };
}
function resolveNextRadioOptionId(options, currentId, direction) {
  const enabled = options.filter((o) => !o.disabled);
  if (enabled.length === 0) return currentId;
  const idx = enabled.findIndex((o) => o.id === currentId);
  if (idx === -1) {
    return direction === "next" ? enabled[0].id : enabled[enabled.length - 1].id;
  }
  const nextIdx = direction === "next" ? (idx + 1) % enabled.length : (idx - 1 + enabled.length) % enabled.length;
  return enabled[nextIdx].id;
}
function clampSelectionSpacing(spacing) {
  if (!Number.isFinite(spacing)) return FIGMA_SELECTION_CONTROLS_DIMENSIONS.defaultSpacing;
  return Math.round(
    Math.min(
      FIGMA_SELECTION_CONTROLS_DIMENSIONS.maxSpacing,
      Math.max(FIGMA_SELECTION_CONTROLS_DIMENSIONS.minSpacing, spacing)
    )
  );
}
function toggleCheckboxItem(items, id) {
  return items.map((item) => {
    if (item.id !== id || item.disabled) return { ...item };
    const next = resolveCheckboxNextState(Boolean(item.checked), Boolean(item.indeterminate));
    return { ...item, checked: next.checked, indeterminate: next.indeterminate };
  });
}
function addCheckboxItem(items) {
  if (items.length >= 8) return items.map((o) => ({ ...o }));
  const n = items.length + 1;
  return [...items.map((o) => ({ ...o })), { id: `cb-${Date.now().toString(36)}-${n}`, label: `Option ${n}`, checked: false }];
}
function removeCheckboxItem(items, id) {
  if (items.length <= 1) return items.map((o) => ({ ...o }));
  return items.filter((o) => o.id !== id).map((o) => ({ ...o }));
}
function addRadioOption(options) {
  if (options.length >= 8) return options.map((o) => ({ ...o }));
  const n = options.length + 1;
  return [...options.map((o) => ({ ...o })), { id: `rad-${Date.now().toString(36)}-${n}`, label: `Choice ${n}` }];
}
function removeRadioOption(options, id, activeValue) {
  if (options.length <= 2) {
    return { options: options.map((o) => ({ ...o })), radioValue: activeValue };
  }
  const next = options.filter((o) => o.id !== id).map((o) => ({ ...o }));
  const exists = next.some((o) => o.id === activeValue);
  return { options: next, radioValue: exists ? activeValue : next[0]?.id ?? activeValue };
}
function generateSelectionControlsJsx(config) {
  const modeProp = config.mode !== "light" ? `
        mode="${config.mode}"` : "";
  const accentProp = config.accent !== "blue" ? `
        accent="${config.accent}"` : "";
  const activeProp = !config.active ? `
        active={false}` : "";
  const spacingProp = clampSelectionSpacing(config.spacing) !== 3 ? `
        spacing={${clampSelectionSpacing(config.spacing)}}` : "";
  const disabledProp = config.disabled ? `
        disabled` : "";
  if (config.kind === "checkbox") {
    const first = config.checkboxItems[0] ?? { label: "Label", checked: true };
    return `import { useState } from 'react';
import { Checkbox } from 'slightly-ios';

export function CheckboxExample() {
  const [checked, setChecked] = useState(${Boolean(first.checked)});

  return (
    <Checkbox
      label=${JSON.stringify(first.label)}
      checked={checked}
      onChange={setChecked}${modeProp}${accentProp}${activeProp}${spacingProp}${disabledProp}
    />
  );
}`;
  }
  if (config.kind === "radio") {
    return `import { useState } from 'react';
import { RadioGroup } from 'slightly-ios';

export function RadioExample() {
  const [choice, setChoice] = useState(${JSON.stringify(config.radioValue)});

  return (
    <RadioGroup
      value={choice}
      onChange={setChoice}
      orientation="${config.radioOrientation}"
      options={${JSON.stringify(config.radioOptions.map((o) => ({ id: o.id, label: o.label })))}}
      ${[modeProp, accentProp, activeProp, spacingProp, disabledProp].join("").trimStart()}
    />
  );
}`;
  }
  return `import { useState } from 'react';
import { Checkbox, RadioGroup } from 'slightly-ios';

export function FormSelectionExample() {
  const [enabled, setEnabled] = useState(true);
  const [surface, setSurface] = useState(${JSON.stringify(config.radioValue)});

  return (
    <div className="flex flex-col gap-3">
      <Checkbox
        label=${JSON.stringify(config.checkboxItems[0]?.label ?? "Label")}
        checked={enabled}
        onChange={setEnabled}${modeProp}${accentProp}${activeProp}${spacingProp}${disabledProp}
      />
      <RadioGroup
        value={surface}
        onChange={setSurface}
        orientation="${config.radioOrientation}"
        options={${JSON.stringify(config.radioOptions.map((o) => ({ id: o.id, label: o.label })))}}
      />
    </div>
  );
}`;
}
function generateSelectionControlsCssTokens(config) {
  const colors = FIGMA_SELECTION_CONTROLS_COLORS[config.mode];
  const accentHex = SELECTION_ACCENT_COLORS[config.accent][config.mode];
  const spacing = clampSelectionSpacing(config.spacing);
  return `/* Slightly iOS Checkboxes & Radio Buttons \u2014 Figma Nodes 63:2207 & 63:2217 (${config.mode}) */
:root {
  --si-selection-size: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.controlSize}px;
  --si-checkbox-radius: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkboxRadius}px;
  --si-checkmark-width: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkmarkWidth}px;
  --si-checkmark-height: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkmarkHeight}px;
  --si-radio-radius: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.radioRadius}px;
  --si-radio-dot-size: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.radioDotSize}px;
  --si-selection-spacing: ${spacing}px;
  --si-selection-font-size: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.fontSize}px;
  --si-selection-line-height: ${FIGMA_SELECTION_CONTROLS_DIMENSIONS.lineHeight}px;

  /* Mode Colors */
  --si-selection-accent: ${accentHex};
  --si-selection-label: ${colors.labelPrimary};
  --si-selection-unchecked-bg: ${colors.uncheckedBg};
  --si-selection-unchecked-border: ${colors.uncheckedBorder};
}`;
}
var SELECTION_CONTROLS_TOKEN_CATALOG = Object.freeze([
  {
    id: "sc-checkbox-box",
    category: "Checkbox",
    figmaProperty: "Checkboxes/Width \xB7 Checkboxes/Radius (63:2207)",
    cssVar: "--si-selection-size / --si-checkbox-radius",
    lightValue: "16\xD716px \xB7 r:5.5px (0.60 smooth)",
    darkValue: "16\xD716px \xB7 r:5.5px (0.60 smooth)",
    note: "Square rounded control supporting Off, On (checked), and Mixed (indeterminate)"
  },
  {
    id: "sc-checkmark-glyph",
    category: "Checkbox",
    figmaProperty: "Checkboxes/Width & Height - Checkmark",
    cssVar: "--si-checkmark-width / height",
    lightValue: "9.31\xD78.93px \xB7 #FFFFFF",
    darkValue: "9.31\xD78.93px \xB7 #FFFFFF",
    note: "Crisp centered white checkmark vector inside tinted Accents/Blue background"
  },
  {
    id: "sc-radio-box",
    category: "Radio Button",
    figmaProperty: "Radio Button/Width \xB7 Width - Dot (63:2217)",
    cssVar: "--si-radio-radius / --si-radio-dot-size",
    lightValue: "16\xD716px circle \xB7 4.8\xD74.8px white dot",
    darkValue: "16\xD716px circle \xB7 4.8\xD74.8px white dot",
    note: "Circular selection button with 4.8px center dot and arrow-key RadioGroup roving"
  },
  {
    id: "sc-spacing-type",
    category: "Typography",
    figmaProperty: "Radio Button/Spacing \xB7 Labels/Primary",
    cssVar: "--si-selection-spacing / font-size",
    lightValue: "3px gap \xB7 SF Pro 510 \xB7 13/16px",
    darkValue: "3px gap \xB7 SF Pro 510 \xB7 13/16px",
    note: "Compact inline label spacing aligned vertically to the 16px indicator"
  },
  {
    id: "sc-colors",
    category: "Colors",
    figmaProperty: "Accents/Blue \xB7 Unchecked Border \xB7 Inactive",
    cssVar: "--si-selection-accent / unchecked-bg",
    lightValue: "#0088FF \xB7 Unchecked #FFF + 0.16 rim",
    darkValue: "#0A84FF \xB7 Unchecked 0.08 + 0.24 rim",
    note: "Active window blue tint transitions to neutral gray when active={false}"
  }
]);

// src/design-system/notification/notificationTokens.ts
var FIGMA_NOTIFICATION_GLASS_DEFAULTS = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.4,
  splay: 0.2,
  surfaceOpacity: 0.56
});
var FIGMA_NOTIFICATION_DIMENSIONS = Object.freeze({
  defaultWidth: 386,
  minWidth: 280,
  maxWidth: 460,
  minHeight: 66,
  padding: 14,
  itemSpacing: 10,
  cornerRadius: 24,
  glassRadius: 23,
  iconSize: 38.33,
  iconRadius: 9,
  attachmentSize: 32,
  attachmentRadius: 6
});
var FIGMA_NOTIFICATION_COLORS = Object.freeze({
  light: Object.freeze({
    title: "#111318",
    message: "#272B36",
    time: "rgba(60, 60, 67, 0.70)",
    iconBg: "linear-gradient(145deg, #0A84FF 0%, #0066CC 100%)",
    stackBg: "rgba(255, 255, 255, 0.46)",
    stackBorder: "rgba(0, 0, 0, 0.08)"
  }),
  dark: Object.freeze({
    title: "#FFFFFF",
    message: "rgba(255, 255, 255, 0.88)",
    time: "rgba(235, 235, 245, 0.62)",
    iconBg: "linear-gradient(145deg, #0A84FF 0%, #0055B8 100%)",
    stackBg: "rgba(38, 38, 44, 0.58)",
    stackBorder: "rgba(255, 255, 255, 0.14)"
  })
});
var FIGMA_NOTIFICATION_DEFAULTS = Object.freeze({
  title: "Messages",
  message: "Design review starts in 10 minutes.",
  time: "9:41 AM",
  appName: "Messages",
  iconPreset: "message",
  showImage: false,
  stack: 1,
  mode: "light",
  width: 386,
  cornerRadius: 24,
  dismissible: true,
  glass: { ...FIGMA_NOTIFICATION_GLASS_DEFAULTS }
});
function clampNotificationWidth(width) {
  if (!Number.isFinite(width)) return FIGMA_NOTIFICATION_DIMENSIONS.defaultWidth;
  return Math.round(
    Math.min(
      FIGMA_NOTIFICATION_DIMENSIONS.maxWidth,
      Math.max(FIGMA_NOTIFICATION_DIMENSIONS.minWidth, width)
    )
  );
}
function clampNotificationRadius(radius) {
  if (!Number.isFinite(radius)) return FIGMA_NOTIFICATION_DIMENSIONS.cornerRadius;
  return Math.round(Math.min(34, Math.max(12, radius)));
}
function clampNotificationStack(stack) {
  if (!Number.isFinite(stack) || stack <= 1) return 1;
  if (stack >= 3) return 3;
  return 2;
}
function generateNotificationJsx(config) {
  const width = clampNotificationWidth(config.width);
  const radius = clampNotificationRadius(config.cornerRadius);
  const props = [
    `title=${JSON.stringify(config.title)}`,
    `message=${JSON.stringify(config.message)}`,
    `time=${JSON.stringify(config.time)}`
  ];
  if (config.iconPreset !== "message") props.push(`iconPreset="${config.iconPreset}"`);
  if (config.showImage) props.push(`showImage`);
  if (config.stack !== 1) props.push(`stack={${config.stack}}`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (width !== FIGMA_NOTIFICATION_DIMENSIONS.defaultWidth) props.push(`width={${width}}`);
  if (radius !== FIGMA_NOTIFICATION_DIMENSIONS.cornerRadius) props.push(`cornerRadius={${radius}}`);
  if (!config.dismissible) props.push(`dismissible={false}`);
  return `import { Notification } from 'slightly-ios';

export function NotificationExample() {
  return (
    <Notification
      ${props.join("\n      ")}
      onDismiss={() => console.log('Dismissed')}
    />
  );
}`;
}
function generateNotificationCssTokens(config) {
  const colors = FIGMA_NOTIFICATION_COLORS[config.mode];
  const width = clampNotificationWidth(config.width);
  const radius = clampNotificationRadius(config.cornerRadius);
  return `/* Slightly iOS Notification \u2014 Figma Node 63:3645 ("Notification - Collapsed", ${config.mode}) */
:root {
  --si-notification-width: ${width}px;
  --si-notification-min-height: ${FIGMA_NOTIFICATION_DIMENSIONS.minHeight}px;
  --si-notification-padding: ${FIGMA_NOTIFICATION_DIMENSIONS.padding}px;
  --si-notification-gap: ${FIGMA_NOTIFICATION_DIMENSIONS.itemSpacing}px;
  --si-notification-radius: ${radius}px;
  --si-notification-icon-size: 38.33px;
  --si-notification-attachment-size: 32px;

  /* Clear Glass Material */
  --si-notification-frost: ${config.glass.frost}px;
  --si-notification-refraction: ${config.glass.refraction};
  --si-notification-depth: ${config.glass.depth}px;
  --si-notification-dispersion: ${config.glass.dispersion};

  /* Typography & Mode Colors */
  --si-notification-title-color: ${colors.title};
  --si-notification-message-color: ${colors.message};
  --si-notification-time-color: ${colors.time};
}`;
}
var NOTIFICATION_TOKEN_CATALOG = Object.freeze([
  {
    id: "nt-box",
    category: "Geometry",
    figmaProperty: "Notification - Collapsed (63:3645)",
    cssVar: "--si-notification-width / min-height",
    lightValue: "386\xD766.33px \xB7 r:24px (glass 23px)",
    darkValue: "386\xD766.33px \xB7 r:24px (glass 23px)",
    note: "14px outer padding and 10px horizontal itemSpacing between icon and content"
  },
  {
    id: "nt-slots",
    category: "Geometry",
    figmaProperty: "Icon & Image Attachment",
    cssVar: "--si-notification-icon-size / attachment-size",
    lightValue: "38.33\xD738.33px icon \xB7 32\xD732px (r:6px) image",
    darkValue: "38.33\xD738.33px icon \xB7 32\xD732px (r:6px) image",
    note: "Optional 32\xD732px trailing attachment thumbnail stacked 5.5px below timestamp"
  },
  {
    id: "nt-glass",
    category: "Clear Glass",
    figmaProperty: "Clear Glass (I63:3645;5914:25733)",
    cssVar: "--si-notification-frost / depth",
    lightValue: "frost 6px \xB7 refraction 0.7 \xB7 depth 30 \xB7 intensity 0.4",
    darkValue: "frost 6px \xB7 refraction 0.7 \xB7 depth 30 \xB7 intensity 0.4",
    note: "Clear Liquid Glass surface with splay 0.2, dispersion 0.2, and inner specular rim"
  },
  {
    id: "nt-type",
    category: "Typography",
    figmaProperty: "Title \xB7 Description \xB7 Time",
    cssVar: "--si-sf-pro",
    lightValue: "15/17px 590 \xB7 15/18px 400 \xB7 15/17px 400",
    darkValue: "15/17px 590 \xB7 15/18px 400 \xB7 15/17px 400",
    note: "Title and message use -0.23px tracking; right-aligned Time uses 0px tracking"
  },
  {
    id: "nt-colors",
    category: "Colors",
    figmaProperty: "Labels & Stack Layers",
    cssVar: "--si-notification-title-color / time-color",
    lightValue: "#111318 \xB7 #272B36 \xB7 rgba(60,60,67,0.70)",
    darkValue: "#FFFFFF \xB7 rgba(255,255,255,0.88) \xB7 0.62 white",
    note: "Supports 1\u20133 stacked notification cards peeking behind the primary banner"
  }
]);

// src/design-system/spinner/spinnerTokens.ts
var SPINNER_SIZE_METRICS = Object.freeze({
  small: Object.freeze({
    id: "small",
    label: "Small (16px)",
    boxSize: 16,
    bladeWidth: 2.3,
    bladeLength: 5.8,
    bladeRadius: 1.5,
    gap: 6,
    labelFontSize: 13,
    labelLineHeight: 18
  }),
  medium: Object.freeze({
    id: "medium",
    label: "Medium (24px)",
    boxSize: 24,
    bladeWidth: 3.4,
    bladeLength: 8.8,
    bladeRadius: 2.5,
    gap: 7,
    labelFontSize: 15,
    labelLineHeight: 20
  }),
  large: Object.freeze({
    id: "large",
    label: "Large (35px)",
    boxSize: 35,
    bladeWidth: 5,
    bladeLength: 13,
    bladeRadius: 4,
    gap: 8,
    labelFontSize: 17,
    labelLineHeight: 22
  })
});
var SPINNER_BLADE_OPACITIES = Object.freeze([
  1,
  0.87,
  0.75,
  0.63,
  0.51,
  0.39,
  0.27,
  0.15
]);
var FIGMA_SPINNER_COLORS = Object.freeze({
  light: Object.freeze({
    blade: "rgba(60, 60, 67, 0.60)",
    label: "rgba(60, 60, 67, 0.60)"
  }),
  dark: Object.freeze({
    blade: "rgba(235, 235, 245, 0.65)",
    label: "rgba(235, 235, 245, 0.65)"
  })
});
var FIGMA_SPINNER_DEFAULTS = Object.freeze({
  size: "large",
  showLabel: false,
  label: "Status...",
  mode: "light",
  paused: false,
  customColor: "#0088FF",
  useCustomColor: false
});
function getSpinnerBladeGeometries(size) {
  const m = SPINNER_SIZE_METRICS[size];
  const center = m.boxSize / 2;
  return SPINNER_BLADE_OPACITIES.map((opacity, index) => ({
    angle: index * 45,
    opacity,
    x: center - m.bladeWidth / 2,
    y: 0,
    width: m.bladeWidth,
    height: m.bladeLength,
    rx: m.bladeRadius,
    cx: center,
    cy: center
  }));
}
function generateSpinnerJsx(config) {
  const props = [];
  if (config.size !== "large") props.push(`size="${config.size}"`);
  if (config.showLabel) {
    props.push(`showLabel`);
    if (config.label !== "Status...") props.push(`label=${JSON.stringify(config.label)}`);
  }
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (config.paused) props.push(`paused`);
  if (config.useCustomColor) props.push(`color="${config.customColor}"`);
  return `import { Spinner } from 'slightly-ios';

export function SpinnerExample() {
  return (
    <Spinner${props.length ? `
      ${props.join("\n      ")}
    ` : " "}/>
  );
}`;
}
function generateSpinnerCssTokens(config) {
  const m = SPINNER_SIZE_METRICS[config.size];
  const colors = FIGMA_SPINNER_COLORS[config.mode];
  const resolvedBladeColor = config.useCustomColor ? config.customColor : colors.blade;
  return `/* Slightly iOS Spinner \u2014 Figma Node 63:3583 (${m.label}, ${config.mode}) */
:root {
  --si-spinner-size: ${m.boxSize}px;
  --si-spinner-blade-width: ${m.bladeWidth}px;
  --si-spinner-blade-length: ${m.bladeLength}px;
  --si-spinner-blade-radius: ${m.bladeRadius}px;
  --si-spinner-gap: ${m.gap}px;
  --si-spinner-blade-color: ${resolvedBladeColor};
  --si-spinner-label-color: ${colors.label};
}`;
}
var SPINNER_TOKEN_CATALOG = Object.freeze([
  {
    id: "sp-frame",
    category: "Geometry",
    figmaProperty: "Spinner (I63:3583;10434:8232)",
    cssVar: "--si-spinner-size",
    lightValue: "35\xD735px (Large) \xB7 24px (Med) \xB7 16px (Small)",
    darkValue: "35\xD735px (Large) \xB7 24px (Med) \xB7 16px (Small)",
    note: "8 radial capsule blades spaced every 45\xB0 around the optical center"
  },
  {
    id: "sp-blades",
    category: "Geometry",
    figmaProperty: "Blades (0\xB0..315\xB0)",
    cssVar: "--si-spinner-blade-width / length / radius",
    lightValue: "5\xD713px \xB7 r:4px (Large)",
    darkValue: "5\xD713px \xB7 r:4px (Large)",
    note: "Opacities [1.0, 0.87, 0.75, 0.63, 0.51, 0.39, 0.27, 0.15]"
  },
  {
    id: "sp-motion",
    category: "Animation",
    figmaProperty: "Stepped Activity Rotation",
    cssVar: "siSpinStep",
    lightValue: "0.8s steps(8, end) infinite",
    darkValue: "0.8s steps(8, end) infinite",
    note: "Discrete 8-tick rotation honoring prefers-reduced-motion: reduce"
  },
  {
    id: "sp-label",
    category: "Typography",
    figmaProperty: "Body/Regular \xB7 Label",
    cssVar: "--si-spinner-gap",
    lightValue: "SF Pro 400 \xB7 17/22px \xB7 -0.43px \xB7 8px gap",
    darkValue: "SF Pro 400 \xB7 17/22px \xB7 -0.43px \xB7 8px gap",
    note: "Optional status text aligned horizontally beside spinner"
  },
  {
    id: "sp-colors",
    category: "Colors",
    figmaProperty: "Labels/Secondary",
    cssVar: "--si-spinner-blade-color / label-color",
    lightValue: "rgba(60, 60, 67, 0.60)",
    darkValue: "rgba(235, 235, 245, 0.65)",
    note: "Supports optional custom tint overrides via color prop"
  }
]);

// src/design-system/progress-bar/progressBarTokens.ts
var PROGRESS_BAR_ACCENTS = Object.freeze({
  blue: Object.freeze({ light: "#0088FF", dark: "#0A84FF", label: "System Blue" }),
  green: Object.freeze({ light: "#34C759", dark: "#30D158", label: "System Green" }),
  indigo: Object.freeze({ light: "#5856D6", dark: "#5E5CE6", label: "System Indigo" }),
  orange: Object.freeze({ light: "#FF9500", dark: "#FF9F0A", label: "System Orange" }),
  pink: Object.freeze({ light: "#FF2D55", dark: "#FF375F", label: "System Pink" })
});
var FIGMA_PROGRESS_BAR_DIMENSIONS = Object.freeze({
  defaultWidth: 402,
  minWidth: 160,
  maxWidth: 520,
  paddingVertical: 20,
  paddingHorizontal: 16,
  itemSpacing: 3,
  trackHeight: 4,
  cornerRadius: 100,
  minVisibleFillWidth: 6
});
var FIGMA_PROGRESS_BAR_COLORS = Object.freeze({
  light: Object.freeze({
    label: "#000000",
    secondary: "rgba(60, 60, 67, 0.60)",
    track: "rgba(120, 120, 128, 0.20)"
  }),
  dark: Object.freeze({
    label: "#FFFFFF",
    secondary: "rgba(235, 235, 245, 0.65)",
    track: "rgba(120, 120, 128, 0.34)"
  })
});
var FIGMA_PROGRESS_BAR_DEFAULTS = Object.freeze({
  value: 58,
  max: 100,
  indeterminate: false,
  showLabel: true,
  label: "Loading...",
  showPercent: false,
  accent: "blue",
  mode: "light",
  width: 402
});
function clampProgressWidth(width) {
  if (!Number.isFinite(width)) return FIGMA_PROGRESS_BAR_DIMENSIONS.defaultWidth;
  return Math.round(
    Math.min(
      FIGMA_PROGRESS_BAR_DIMENSIONS.maxWidth,
      Math.max(FIGMA_PROGRESS_BAR_DIMENSIONS.minWidth, width)
    )
  );
}
function clampProgressValue(value, max = 100) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  if (!Number.isFinite(value)) return 0;
  return Math.min(safeMax, Math.max(0, value));
}
function progressToPercent(value, max = 100) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const clamped = clampProgressValue(value, safeMax);
  return Math.round(clamped / safeMax * 1e3) / 10;
}
function generateProgressBarJsx(config) {
  const width = clampProgressWidth(config.width);
  const props = [];
  if (config.indeterminate) {
    props.push(`indeterminate`);
  } else {
    props.push(`value={${config.value}}`);
    if (config.max !== 100) props.push(`max={${config.max}}`);
  }
  if (config.showLabel) {
    props.push(`showLabel`);
    if (config.label !== "Loading...") props.push(`label=${JSON.stringify(config.label)}`);
  }
  if (config.showPercent && !config.indeterminate) props.push(`showPercent`);
  if (config.accent !== "blue") props.push(`accent="${config.accent}"`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (width !== FIGMA_PROGRESS_BAR_DIMENSIONS.defaultWidth) props.push(`width={${width}}`);
  return `import { ProgressBar } from 'slightly-ios';

export function ProgressBarExample() {
  return (
    <ProgressBar
      ${props.join("\n      ")}
    />
  );
}`;
}
function generateProgressBarCssTokens(config) {
  const colors = FIGMA_PROGRESS_BAR_COLORS[config.mode];
  const accentColor = PROGRESS_BAR_ACCENTS[config.accent][config.mode];
  const width = clampProgressWidth(config.width);
  return `/* Slightly iOS ProgressBar \u2014 Figma Node 63:3544 ("Progress Bar - Determinate Linear", ${config.mode}) */
:root {
  --si-progress-width: ${width}px;
  --si-progress-padding-y: ${FIGMA_PROGRESS_BAR_DIMENSIONS.paddingVertical}px;
  --si-progress-padding-x: ${FIGMA_PROGRESS_BAR_DIMENSIONS.paddingHorizontal}px;
  --si-progress-gap: ${FIGMA_PROGRESS_BAR_DIMENSIONS.itemSpacing}px;
  --si-progress-track-height: ${FIGMA_PROGRESS_BAR_DIMENSIONS.trackHeight}px;
  --si-progress-radius: ${FIGMA_PROGRESS_BAR_DIMENSIONS.cornerRadius}px;

  /* Mode Colors */
  --si-progress-label-color: ${colors.label};
  --si-progress-track-color: ${colors.track};
  --si-progress-fill-color: ${accentColor};
}`;
}
var PROGRESS_BAR_TOKEN_CATALOG = Object.freeze([
  {
    id: "pb-wrapper",
    category: "Geometry",
    figmaProperty: "Progress Bar - Determinate Linear (63:3544)",
    cssVar: "--si-progress-width / padding-x / padding-y",
    lightValue: "402\xD744px \xB7 pad 20px 16px \xB7 gap 3px",
    darkValue: "402\xD744px \xB7 pad 20px 16px \xB7 gap 3px",
    note: "Horizontal Margin variable (16px) insets the 370px inner track"
  },
  {
    id: "pb-track",
    category: "Geometry",
    figmaProperty: "Track & Filled (I63:3544;9:56180)",
    cssVar: "--si-progress-track-height / radius",
    lightValue: "4px tall \xB7 r:100px pill \xB7 min cap 6px",
    darkValue: "4px tall \xB7 r:100px pill \xB7 min cap 6px",
    note: "Smoothly transitions width on determinate updates or slides in indeterminate mode"
  },
  {
    id: "pb-label",
    category: "Typography",
    figmaProperty: "Body/Regular \xB7 Label",
    cssVar: "--si-sf-pro",
    lightValue: "SF Pro 400 \xB7 17/22px \xB7 -0.43px",
    darkValue: "SF Pro 400 \xB7 17/22px \xB7 -0.43px",
    note: 'Optional "Loading..." heading with optional tabular percentage readout'
  },
  {
    id: "pb-colors",
    category: "Colors",
    figmaProperty: "Fills/Primary (0.20) & Accents/Blue",
    cssVar: "--si-progress-track-color / fill-color",
    lightValue: "Track 0.20 \xB7 Fill #0088FF \xB7 Label #000",
    darkValue: "Track 0.34 \xB7 Fill #0A84FF \xB7 Label #FFF",
    note: "Supports 5 iOS system accents (blue, green, indigo, orange, pink)"
  }
]);

// src/design-system/tooltip/tooltipTokens.ts
var FIGMA_TOOLTIP_DIMENSIONS = Object.freeze({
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
  blurRadius: 20
});
var FIGMA_TOOLTIP_COLORS = Object.freeze({
  light: Object.freeze({
    background: "rgba(236, 236, 236, 0.88)",
    border: "rgba(255, 255, 255, 0.55)",
    label: "#1A1A1A",
    shortcut: "rgba(26, 26, 26, 0.58)",
    shadow: "0 2px 8px rgba(0, 0, 0, 0.20), 0 0 2px rgba(0, 0, 0, 0.40)"
  }),
  dark: Object.freeze({
    background: "rgba(44, 44, 48, 0.88)",
    border: "rgba(255, 255, 255, 0.16)",
    label: "rgba(255, 255, 255, 0.92)",
    shortcut: "rgba(235, 235, 245, 0.62)",
    shadow: "0 3px 10px rgba(0, 0, 0, 0.45), 0 0 2px rgba(0, 0, 0, 0.65)"
  })
});
var FIGMA_TOOLTIP_DEFAULTS = Object.freeze({
  label: "Tooltip",
  shortcut: "\u2318K",
  showShortcut: false,
  placement: "top",
  mode: "light",
  delayMs: 250,
  alwaysVisiblePreview: true
});
function clampTooltipDelay(delayMs) {
  if (!Number.isFinite(delayMs)) return 250;
  return Math.round(Math.min(1500, Math.max(0, delayMs)));
}
function generateTooltipJsx(config) {
  const props = [`label=${JSON.stringify(config.label)}`];
  if (config.showShortcut && config.shortcut.trim()) {
    props.push(`shortcut=${JSON.stringify(config.shortcut)}`);
  }
  if (config.placement !== "top") props.push(`placement="${config.placement}"`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (clampTooltipDelay(config.delayMs) !== 250) {
    props.push(`delayMs={${clampTooltipDelay(config.delayMs)}}`);
  }
  return `import { Button, Tooltip } from 'slightly-ios';

export function TooltipExample() {
  return (
    <Tooltip
      ${props.join("\n      ")}
    >
      <Button label="Inspect" symbol="sparkles" labelStyle="title-and-icon" />
    </Tooltip>
  );
}`;
}
function generateTooltipCssTokens(config) {
  const colors = FIGMA_TOOLTIP_COLORS[config.mode];
  return `/* Slightly iOS Tooltip \u2014 Figma Node 63:3470 ("Tooltip", ${config.mode}) */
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
var TOOLTIP_TOKEN_CATALOG = Object.freeze([
  {
    id: "tt-box",
    category: "Geometry",
    figmaProperty: "Tooltip (63:3470)",
    cssVar: "--si-tooltip-padding / radius",
    lightValue: "min 49\xD718px \xB7 pad 3/6/2/6px \xB7 r:6px",
    darkValue: "min 49\xD718px \xB7 pad 3/6/2/6px \xB7 r:6px",
    note: "Hug-sized floating capsule anchored 8px off target element"
  },
  {
    id: "tt-material",
    category: "Material",
    figmaProperty: "Materials/Ultrathick & Inner Stroke",
    cssVar: "--si-tooltip-blur / shadow",
    lightValue: "blur(20\u201360px) \xB7 0.6px stroke \xB7 dual shadow",
    darkValue: "blur(20\u201360px) \xB7 0.6px stroke \xB7 dual shadow",
    note: "0 2px 8px (0.20) + 0 0 2px (0.40) crisp hairline shadow"
  },
  {
    id: "tt-type",
    category: "Typography",
    figmaProperty: "Label (I63:3470;4331:12213)",
    cssVar: "--si-tooltip-font-size / line-height",
    lightValue: "SF Pro 510 \xB7 11/13px \xB7 0px tracking",
    darkValue: "SF Pro 510 \xB7 11/13px \xB7 0px tracking",
    note: "Optional keyboard shortcut hint rendered inline with tabular styling"
  },
  {
    id: "tt-colors",
    category: "Colors",
    figmaProperty: "Labels - Vibrant/Primary",
    cssVar: "--si-tooltip-bg / text",
    lightValue: "rgba(236,236,236,0.88) \xB7 #1A1A1A",
    darkValue: "rgba(44,44,48,0.88) \xB7 rgba(255,255,255,0.92)",
    note: "Vibrant Ultrathick translucent backing adapts to light and dark surfaces"
  }
]);

// src/design-system/popover/popoverTokens.ts
var FIGMA_POPOVER_DIMENSIONS = Object.freeze({
  defaultWidth: 200,
  defaultHeight: 200,
  minSize: 150,
  maxWidth: 360,
  maxHeight: 340,
  cornerRadius: 38,
  arrowDepth: 13,
  arrowSpan: 56,
  blurRadius: 68
});
var FIGMA_POPOVER_COLORS = Object.freeze({
  light: Object.freeze({
    materialBg: "rgba(255, 255, 255, 0.84)",
    materialBorder: "rgba(0, 0, 0, 0.08)",
    title: "#111318",
    subtitle: "rgba(60, 60, 67, 0.65)",
    divider: "rgba(60, 60, 67, 0.14)",
    shadow: "0 14px 48px rgba(0, 0, 0, 0.24), 0 0 0 0.5px rgba(0, 0, 0, 0.06)"
  }),
  dark: Object.freeze({
    materialBg: "rgba(42, 42, 46, 0.84)",
    materialBorder: "rgba(255, 255, 255, 0.16)",
    title: "#FFFFFF",
    subtitle: "rgba(235, 235, 245, 0.65)",
    divider: "rgba(255, 255, 255, 0.12)",
    shadow: "0 16px 54px rgba(0, 0, 0, 0.52), 0 0 0 0.5px rgba(255, 255, 255, 0.14)"
  })
});
var FIGMA_POPOVER_DEFAULTS = Object.freeze({
  title: "Sort Options",
  subtitle: "iPad Popover \xB7 Materials/Thick",
  edge: "leading",
  arrowPosition: "start",
  showArrow: true,
  mode: "light",
  width: 220,
  height: 200,
  cornerRadius: 38
});
function clampPopoverDimension(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.round(Math.min(max, Math.max(min, value)));
}
function clampPopoverRadius(radius) {
  if (!Number.isFinite(radius)) return FIGMA_POPOVER_DIMENSIONS.cornerRadius;
  return Math.round(Math.min(44, Math.max(16, radius)));
}
function generatePopoverJsx(config) {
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
  const props = [`edge="${config.edge}"`];
  if (config.arrowPosition !== "start") props.push(`arrowPosition="${config.arrowPosition}"`);
  if (!config.showArrow) props.push(`showArrow={false}`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (width !== 200) props.push(`width={${width}}`);
  if (height !== 200) props.push(`height={${height}}`);
  if (radius !== 38) props.push(`cornerRadius={${radius}}`);
  return `import { Popover } from 'slightly-ios';

export function PopoverExample() {
  return (
    <Popover
      ${props.join("\n      ")}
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
function generatePopoverCssTokens(config) {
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
  return `/* Slightly iOS Popover \u2014 Figma Node 63:3429 ("Popovers (iPad Only)", ${config.mode}) */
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
var POPOVER_TOKEN_CATALOG = Object.freeze([
  {
    id: "pv-box",
    category: "Geometry",
    figmaProperty: "Popovers (iPad Only) (63:3429)",
    cssVar: "--si-popover-width / height / radius",
    lightValue: "200\xD7200px \xB7 Popover Corner Radius 38px",
    darkValue: "200\xD7200px \xB7 Popover Corner Radius 38px",
    note: "Generous iPadOS concentric corner radius (0.60 smoothing)"
  },
  {
    id: "pv-arrow",
    category: "Arrow",
    figmaProperty: "Arrow (I63:3429;5433:21553)",
    cssVar: "--si-popover-arrow-depth / span",
    lightValue: "13\xD756px curved pointer \xB7 Edge: Leading (Top)",
    darkValue: "13\xD756px curved pointer \xB7 Edge: Leading (Top)",
    note: "Supports leading, trailing, top, and bottom anchor edges with start/center/end offset"
  },
  {
    id: "pv-material",
    category: "Material",
    figmaProperty: "Materials/Thick",
    cssVar: "--si-popover-blur / shadow",
    lightValue: "blur(68px) \xB7 0 14px 48px rgba(0,0,0,0.24)",
    darkValue: "blur(68px) \xB7 0 16px 54px rgba(0,0,0,0.52)",
    note: "Unified Thick material surface across both card body and directional arrow"
  },
  {
    id: "pv-colors",
    category: "Colors",
    figmaProperty: "Mode Fill & Border",
    cssVar: "--si-popover-bg / border",
    lightValue: "rgba(255,255,255,0.84) \xB7 border 0.08",
    darkValue: "rgba(42,42,46,0.84) \xB7 border 0.16",
    note: "Supports standalone inline display or interactive trigger anchor with Esc/outside close"
  }
]);

// src/design-system/sheet/sheetTokens.ts
var FIGMA_SHEET_DIMENSIONS = Object.freeze({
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
  toolbarButtonSize: 44
});
var FIGMA_SHEET_COLORS = Object.freeze({
  light: Object.freeze({
    background: "#FFFFFF",
    title: "#1A1A1A",
    subtitle: "#727272",
    grabber: "#CCCCCC",
    toolbarHairline: "rgba(60, 60, 67, 0.14)",
    closeBg: "rgba(247, 247, 247, 0.92)",
    closeBorder: "rgba(0, 0, 0, 0.08)",
    closeIcon: "#1A1A1A",
    accentBg: "#0088FF",
    accentIcon: "#FFFFFF",
    searchBg: "rgba(118, 118, 128, 0.12)",
    shadow: "0 15px 75px rgba(0, 0, 0, 0.18)"
  }),
  dark: Object.freeze({
    background: "#1C1C1E",
    title: "#FFFFFF",
    subtitle: "rgba(235, 235, 245, 0.62)",
    grabber: "rgba(235, 235, 245, 0.32)",
    toolbarHairline: "rgba(255, 255, 255, 0.12)",
    closeBg: "rgba(44, 44, 48, 0.92)",
    closeBorder: "rgba(255, 255, 255, 0.14)",
    closeIcon: "#FFFFFF",
    accentBg: "#0A84FF",
    accentIcon: "#FFFFFF",
    searchBg: "rgba(118, 118, 128, 0.24)",
    shadow: "0 18px 75px rgba(0, 0, 0, 0.52)"
  })
});
var FIGMA_SHEET_DEFAULTS = Object.freeze({
  title: "Inspector Sheet",
  subtitle: "iPad Modal Presentation",
  showSubtitle: true,
  showGrabber: true,
  showSearch: false,
  searchQuery: "",
  sizePreset: "compact",
  dockedBottom: false,
  mode: "light",
  width: 460,
  height: 350,
  cornerRadius: 32
});
function clampSheetWidth(width) {
  if (!Number.isFinite(width)) return FIGMA_SHEET_DIMENSIONS.compactWidth;
  return Math.round(
    Math.min(FIGMA_SHEET_DIMENSIONS.maxWidth, Math.max(FIGMA_SHEET_DIMENSIONS.minWidth, width))
  );
}
function clampSheetHeight(height) {
  if (!Number.isFinite(height)) return FIGMA_SHEET_DIMENSIONS.compactHeight;
  return Math.round(
    Math.min(
      FIGMA_SHEET_DIMENSIONS.maxHeight,
      Math.max(FIGMA_SHEET_DIMENSIONS.minHeight, height)
    )
  );
}
function clampSheetRadius(radius) {
  if (!Number.isFinite(radius)) return FIGMA_SHEET_DIMENSIONS.cornerRadius;
  return Math.round(Math.min(40, Math.max(12, radius)));
}
function generateSheetJsx(config) {
  const width = clampSheetWidth(config.width);
  const height = clampSheetHeight(config.height);
  const props = [`title=${JSON.stringify(config.title)}`];
  if (config.showSubtitle) props.push(`subtitle=${JSON.stringify(config.subtitle)}`);
  if (!config.showGrabber) props.push(`showGrabber={false}`);
  if (config.showSearch) props.push(`showSearch`);
  if (config.dockedBottom) props.push(`dockedBottom`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (width !== FIGMA_SHEET_DIMENSIONS.compactWidth) props.push(`width={${width}}`);
  if (height !== FIGMA_SHEET_DIMENSIONS.compactHeight) props.push(`height={${height}}`);
  return `import { Sheet } from 'slightly-ios';

export function SheetExample() {
  return (
    <Sheet
      ${props.join("\n      ")}
      onClose={() => console.log('Close sheet')}
      onConfirm={() => console.log('Confirm sheet')}
    >
      <div className="p-4 text-sm">Modal sheet content goes here.</div>
    </Sheet>
  );
}`;
}
function generateSheetCssTokens(config) {
  const colors = FIGMA_SHEET_COLORS[config.mode];
  const width = clampSheetWidth(config.width);
  const height = clampSheetHeight(config.height);
  const radius = clampSheetRadius(config.cornerRadius);
  return `/* Slightly iOS Sheet \u2014 Figma Node 63:3266 ("Sheet - iPad", ${config.mode}) */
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
var SHEET_TOKEN_CATALOG = Object.freeze([
  {
    id: "sh-frame",
    category: "Geometry",
    figmaProperty: "Sheet - iPad (63:3266)",
    cssVar: "--si-sheet-modal-width / height",
    lightValue: "936\xD7852px (iPad) \xB7 460\xD7350px (compact) \xB7 r:32px",
    darkValue: "936\xD7852px (iPad) \xB7 460\xD7350px (compact) \xB7 r:32px",
    note: "Top & Bottom Sheet Radius 32px with 0 15px 75px rgba(0,0,0,0.18) elevation shadow"
  },
  {
    id: "sh-grabber",
    category: "Grabber & Toolbar",
    figmaProperty: "Grabber & Toolbar - Top",
    cssVar: "--si-sheet-grabber-width / toolbar-height",
    lightValue: "60\xD74px grabber (top 6px) \xB7 54px toolbar",
    darkValue: "60\xD74px grabber (top 6px) \xB7 54px toolbar",
    note: "10px L/R/B toolbar padding with 44\xD744px leading Close and trailing Prominent orbs"
  },
  {
    id: "sh-type",
    category: "Typography",
    figmaProperty: "Subheadline/Semibold & Caption 1/Medium",
    cssVar: "--si-sf-pro",
    lightValue: "Title 15/20px 590 \xB7 Subtitle 12/16px 510",
    darkValue: "Title 15/20px 590 \xB7 Subtitle 12/16px 510",
    note: "Centered two-line header stack with -0.23px Title tracking"
  },
  {
    id: "sh-colors",
    category: "Colors",
    figmaProperty: "Backgrounds/Primary - Elevated & Accents/Blue",
    cssVar: "--si-sheet-bg / accent",
    lightValue: "#FFFFFF \xB7 Grabber #CCC \xB7 Accent #0088FF",
    darkValue: "#1C1C1E \xB7 Grabber 0.32 \xB7 Accent #0A84FF",
    note: "Includes SheetModal overlay wrapper with Esc and backdrop click dismissal"
  }
]);

// src/design-system/alert/alertTokens.ts
var FIGMA_ALERT_DIMENSIONS = Object.freeze({
  defaultWidth: 300,
  minWidth: 260,
  maxWidth: 380,
  padding: 14,
  cornerRadius: 34,
  headerPadding: "8px 8px 24px 8px",
  headerGap: 10,
  fieldGroupRadius: 26,
  fieldRowHeight: 52,
  fieldPaddingX: 16,
  fieldBottomGap: 19,
  actionHeight: 48,
  actionGap: 8
});
var FIGMA_ALERT_COLORS = Object.freeze({
  light: Object.freeze({
    title: "#000000",
    message: "#000000",
    fillSecondary: "rgba(120, 120, 128, 0.16)",
    fillSecondaryHover: "rgba(120, 120, 128, 0.24)",
    separator: "rgba(60, 60, 67, 0.18)",
    placeholder: "rgba(60, 60, 67, 0.30)",
    accentBlue: "#0088FF",
    accentBlueHover: "#0077E6",
    destructiveText: "rgb(255, 56, 60)",
    cancelText: "#000000"
  }),
  dark: Object.freeze({
    title: "#FFFFFF",
    message: "rgba(255, 255, 255, 0.88)",
    fillSecondary: "rgba(120, 120, 128, 0.28)",
    fillSecondaryHover: "rgba(120, 120, 128, 0.38)",
    separator: "rgba(255, 255, 255, 0.16)",
    placeholder: "rgba(235, 235, 245, 0.36)",
    accentBlue: "#0A84FF",
    accentBlueHover: "#2995FF",
    destructiveText: "#FF453A",
    cancelText: "#FFFFFF"
  })
});
var FIGMA_ALERT_DEFAULTS = Object.freeze({
  title: "A Short Title Is Best",
  message: "A message should be a short, complete sentence.",
  showMessage: true,
  showTextField: false,
  secondField: false,
  fields: [
    { id: "field-1", placeholder: "Username", value: "studio@slightly.dev", type: "text" },
    { id: "field-2", placeholder: "Passcode", value: "", type: "password" }
  ],
  buttonLayout: "stacked",
  actions: [
    { id: "act-default", label: "Default", role: "default" },
    { id: "act-destructive", label: "Destructive", role: "destructive" },
    { id: "act-cancel", label: "Cancel", role: "cancel" }
  ],
  mode: "light",
  width: 300,
  cornerRadius: 34,
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
function clampAlertWidth(width) {
  if (!Number.isFinite(width)) return FIGMA_ALERT_DIMENSIONS.defaultWidth;
  return Math.round(
    Math.min(FIGMA_ALERT_DIMENSIONS.maxWidth, Math.max(FIGMA_ALERT_DIMENSIONS.minWidth, width))
  );
}
function clampAlertRadius(radius) {
  if (!Number.isFinite(radius)) return FIGMA_ALERT_DIMENSIONS.cornerRadius;
  return Math.round(Math.min(44, Math.max(16, radius)));
}
function addAlertAction(actions) {
  const nextIndex = actions.length + 1;
  return [
    ...actions,
    {
      id: `alert-action-${Date.now()}-${nextIndex}`,
      label: `Option ${nextIndex}`,
      role: "cancel"
    }
  ];
}
function updateAlertAction(actions, id, patch) {
  return actions.map((item) => item.id === id ? { ...item, ...patch } : item);
}
function removeAlertAction(actions, id) {
  if (actions.length <= 1) return actions;
  return actions.filter((item) => item.id !== id);
}
function moveAlertAction(actions, id, direction) {
  const idx = actions.findIndex((item) => item.id === id);
  if (idx === -1) return actions;
  const targetIdx = direction === "up" ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= actions.length) return actions;
  const copy = [...actions];
  const [moved] = copy.splice(idx, 1);
  copy.splice(targetIdx, 0, moved);
  return copy;
}
function generateAlertJsx(config) {
  const props = [`title=${JSON.stringify(config.title)}`];
  if (config.showMessage) props.push(`message=${JSON.stringify(config.message)}`);
  else props.push(`showMessage={false}`);
  if (config.showTextField) {
    const activeFields = config.secondField ? config.fields.slice(0, 2) : config.fields.slice(0, 1);
    props.push(`showTextField`);
    if (config.secondField) props.push(`secondField`);
    props.push(`fields={${JSON.stringify(activeFields)}}`);
  }
  if (config.buttonLayout !== "stacked") props.push(`buttonLayout="${config.buttonLayout}"`);
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (clampAlertWidth(config.width) !== 300) props.push(`width={${clampAlertWidth(config.width)}}`);
  const actionsStr = JSON.stringify(config.actions, null, 2).replace(/\n/g, "\n      ");
  return `import { Alert } from 'slightly-ios';

export function AlertExample() {
  return (
    <Alert
      ${props.join("\n      ")}
      actions={${actionsStr}}
      onAction={(action, fieldValues) => console.log(action.label, fieldValues)}
    />
  );
}`;
}
function generateAlertCssTokens(config) {
  const colors = FIGMA_ALERT_COLORS[config.mode];
  const width = clampAlertWidth(config.width);
  const radius = clampAlertRadius(config.cornerRadius);
  return `/* Slightly iOS Alert \u2014 Figma Node 63:2771 ("Alert", ${config.mode}) */
:root {
  --si-alert-width: ${width}px;
  --si-alert-radius: ${radius}px;
  --si-alert-padding: ${FIGMA_ALERT_DIMENSIONS.padding}px;
  --si-alert-field-radius: ${FIGMA_ALERT_DIMENSIONS.fieldGroupRadius}px;
  --si-alert-field-height: ${FIGMA_ALERT_DIMENSIONS.fieldRowHeight}px;
  --si-alert-action-height: ${FIGMA_ALERT_DIMENSIONS.actionHeight}px;
  --si-alert-action-gap: ${FIGMA_ALERT_DIMENSIONS.actionGap}px;

  /* Mode Colors */
  --si-alert-title-color: ${colors.title};
  --si-alert-fill-secondary: ${colors.fillSecondary};
  --si-alert-accent-blue: ${colors.accentBlue};
  --si-alert-destructive: ${colors.destructiveText};
}`;
}
var ALERT_TOKEN_CATALOG = Object.freeze([
  {
    id: "al-dialog",
    category: "Geometry",
    figmaProperty: "Alert (63:2771)",
    cssVar: "--si-alert-width / radius / padding",
    lightValue: "300px wide \xB7 r:34px \xB7 14px pad \xB7 Medium Glass",
    darkValue: "300px wide \xB7 r:34px \xB7 14px pad \xB7 Medium Glass",
    note: "Frost 16px, depth 30px, 0.7 surface opacity, 0 8px 48px ambient shadow"
  },
  {
    id: "al-fields",
    category: "Text Fields",
    figmaProperty: "Text Field (I63:2771;12616:1055)",
    cssVar: "--si-alert-field-radius / height",
    lightValue: "r:26px \xB7 52px rows \xB7 16px inset \xB7 19px bottom gap",
    darkValue: "r:26px \xB7 52px rows \xB7 16px inset \xB7 19px bottom gap",
    note: "Grouped 1 or 2 text fields separated by a 1px hairline and 17/20px SF Pro 510"
  },
  {
    id: "al-actions",
    category: "Actions",
    figmaProperty: "Button Roles (I63:2771;537:39280)",
    cssVar: "--si-alert-action-height / gap",
    lightValue: "48px pill (r:100) \xB7 8px gap \xB7 stacked / side-by-side",
    darkValue: "48px pill (r:100) \xB7 8px gap \xB7 stacked / side-by-side",
    note: "Default prominent blue pill, Destructive red label, and Cancel secondary pill"
  },
  {
    id: "al-colors",
    category: "Colors",
    figmaProperty: "Accents/Blue \xB7 Fills/Secondary \xB7 Labels",
    cssVar: "--si-alert-accent-blue / destructive",
    lightValue: "#0088FF \xB7 Fill 0.16 \xB7 Destructive rgb(255,56,60)",
    darkValue: "#0A84FF \xB7 Fill 0.28 \xB7 Destructive #FF453A",
    note: 'Interactive AlertModal wrapper supports role="alertdialog", Esc, and field readout'
  }
]);

// src/design-system/color-scheme/colorSchemeTokens.ts
var FIGMA_COLOR_SCHEME_FRAME_ID = "63:3754";
var FIGMA_COLOR_SCHEME_GROUPS = Object.freeze([
  {
    id: "accents",
    label: "Accents",
    figmaFrameName: "Accents",
    figmaFrameId: "63:3700",
    description: "12 vibrant system tint & semantic accent colors"
  },
  {
    id: "backgrounds",
    label: "Backgrounds",
    figmaFrameName: "Backgrounds",
    figmaFrameId: "63:3741",
    description: "Primary, secondary, tertiary, and elevated base surfaces"
  },
  {
    id: "backgrounds-grouped",
    label: "Backgrounds - Grouped",
    figmaFrameName: "Backgrounds - Grouped",
    figmaFrameId: "63:3778",
    description: "Grouped inset list & table surface hierarchy"
  },
  {
    id: "fills",
    label: "Fills",
    figmaFrameName: "Fills",
    figmaFrameId: "63:3808",
    description: "Translucent shape & control fills across 4 opacity steps"
  },
  {
    id: "fills-vibrant",
    label: "Fills - Vibrant",
    figmaFrameName: "Fills - Vibrant",
    figmaFrameId: "63:3830",
    description: "Solid vibrant fills tuned for materials & glass backdrops"
  },
  {
    id: "grays",
    label: "Grays",
    figmaFrameName: "Grays",
    figmaFrameId: "63:3846",
    description: "Black, White, and calibrated Gray 1\u20136 neutral scale"
  },
  {
    id: "labels",
    label: "Labels",
    figmaFrameName: "Labels",
    figmaFrameId: "63:3878",
    description: "4-level typographic ink hierarchy (Primary to Quaternary)"
  },
  {
    id: "labels-vibrant",
    label: "Labels - Vibrant",
    figmaFrameName: "Labels - Vibrant",
    figmaFrameId: "63:3902",
    description: "Opaque vibrant label inks for frosted glass & vibrancy layers"
  },
  {
    id: "overlays",
    label: "Overlays",
    figmaFrameName: "Overlays",
    figmaFrameId: "63:3922",
    description: "Modal & sheet presentation dimming scrims"
  },
  {
    id: "separators",
    label: "Separators",
    figmaFrameName: "Separators",
    figmaFrameId: "63:3934",
    description: "Opaque, non-opaque hairline, and vibrant divider strokes"
  },
  {
    id: "miscellaneous",
    label: "Miscellaneous",
    figmaFrameName: "Miscellaneous",
    figmaFrameId: "63:3945",
    description: "Segmented control active pill & tab bar selection tint"
  },
  {
    id: "misc-buttons",
    label: "Miscellaneous / Buttons",
    figmaFrameName: "Miscellaneous/Buttons",
    figmaFrameId: "63:3953",
    description: "Destructive tinted button background fill"
  },
  {
    id: "misc-toggle",
    label: "Miscellaneous / Toggle",
    figmaFrameName: "Miscellaneous/Toggle",
    figmaFrameId: "63:3959",
    description: "Accessibility off-state toggle label ink"
  },
  {
    id: "misc-sidebar",
    label: "Miscellaneous / Sidebar",
    figmaFrameName: "Miscellaneous/Sidebar",
    figmaFrameId: "63:3964",
    description: "Active and inactive desktop sidebar window backgrounds"
  },
  {
    id: "kit",
    label: "Kit",
    figmaFrameName: "Kit",
    figmaFrameId: "63:3973",
    description: "Design system kit link highlight token"
  }
]);
function toHexByte(n) {
  return Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0").toUpperCase();
}
function rgbaToHex(tuple) {
  const base = `#${toHexByte(tuple.r)}${toHexByte(tuple.g)}${toHexByte(tuple.b)}`;
  if (tuple.a >= 0.999) return base;
  return `${base}${toHexByte(tuple.a * 255)}`;
}
function rgbaToCssString(tuple) {
  const r = Math.round(tuple.r);
  const g = Math.round(tuple.g);
  const b = Math.round(tuple.b);
  if (tuple.a >= 0.999) {
    return `rgb(${r}, ${g}, ${b})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${Number(tuple.a.toFixed(2))})`;
}
var RAW_COLOR_SEEDS = [
  // 1. Accents (12) — Figma 63:3700
  {
    id: "accents-red",
    group: "accents",
    groupLabel: "Accents",
    name: "Red",
    figmaVariable: "Accents/Red",
    figmaVariableId: "13276:58",
    figmaNodeId: "63:3695",
    cssVar: "--si-color-accents-red",
    light: { r: 255, g: 56, b: 60, a: 1 },
    dark: { r: 255, g: 69, b: 58, a: 1 },
    usage: "Destructive actions, critical badges, and error alerts"
  },
  {
    id: "accents-orange",
    group: "accents",
    groupLabel: "Accents",
    name: "Orange",
    figmaVariable: "Accents/Orange",
    figmaVariableId: "13276:59",
    figmaNodeId: "63:3699",
    cssVar: "--si-color-accents-orange",
    light: { r: 255, g: 141, b: 40, a: 1 },
    dark: { r: 255, g: 159, b: 10, a: 1 },
    usage: "Warm accent controls, warnings, and slider presets"
  },
  {
    id: "accents-yellow",
    group: "accents",
    groupLabel: "Accents",
    name: "Yellow",
    figmaVariable: "Accents/Yellow",
    figmaVariableId: "13276:60",
    figmaNodeId: "63:3704",
    cssVar: "--si-color-accents-yellow",
    light: { r: 255, g: 204, b: 0, a: 1 },
    dark: { r: 255, g: 214, b: 10, a: 1 },
    usage: "Window minimize traffic light, favorites, and caution states"
  },
  {
    id: "accents-green",
    group: "accents",
    groupLabel: "Accents",
    name: "Green",
    figmaVariable: "Accents/Green",
    figmaVariableId: "13276:61",
    figmaNodeId: "63:3708",
    cssVar: "--si-color-accents-green",
    light: { r: 52, g: 199, b: 89, a: 1 },
    dark: { r: 48, g: 209, b: 88, a: 1 },
    usage: "Active toggle switch track, zoom control, and success states"
  },
  {
    id: "accents-mint",
    group: "accents",
    groupLabel: "Accents",
    name: "Mint",
    figmaVariable: "Accents/Mint",
    figmaVariableId: "13276:62",
    figmaNodeId: "63:3712",
    cssVar: "--si-color-accents-mint",
    light: { r: 0, g: 200, b: 179, a: 1 },
    dark: { r: 99, g: 230, b: 226, a: 1 },
    usage: "Fresh system tint and health/media categorization"
  },
  {
    id: "accents-teal",
    group: "accents",
    groupLabel: "Accents",
    name: "Teal",
    figmaVariable: "Accents/Teal",
    figmaVariableId: "13276:63",
    figmaNodeId: "63:3716",
    cssVar: "--si-color-accents-teal",
    light: { r: 0, g: 195, b: 208, a: 1 },
    dark: { r: 64, g: 200, b: 224, a: 1 },
    usage: "Secondary cool tint and spatial indicators"
  },
  {
    id: "accents-cyan",
    group: "accents",
    groupLabel: "Accents",
    name: "Cyan",
    figmaVariable: "Accents/Cyan",
    figmaVariableId: "13276:64",
    figmaNodeId: "63:3720",
    cssVar: "--si-color-accents-cyan",
    light: { r: 0, g: 192, b: 232, a: 1 },
    dark: { r: 100, g: 210, b: 255, a: 1 },
    usage: "Info highlights and optical dispersion accents"
  },
  {
    id: "accents-blue",
    group: "accents",
    groupLabel: "Accents",
    name: "Blue",
    figmaVariable: "Accents/Blue",
    figmaVariableId: "13276:45",
    figmaNodeId: "63:3724",
    cssVar: "--si-color-accents-blue",
    light: { r: 0, g: 136, b: 255, a: 1 },
    dark: { r: 10, g: 132, b: 255, a: 1 },
    usage: "Primary interactive accent across buttons, sliders, links, and focus states"
  },
  {
    id: "accents-indigo",
    group: "accents",
    groupLabel: "Accents",
    name: "Indigo",
    figmaVariable: "Accents/Indigo",
    figmaVariableId: "13276:66",
    figmaNodeId: "63:3725",
    cssVar: "--si-color-accents-indigo",
    light: { r: 97, g: 85, b: 245, a: 1 },
    dark: { r: 94, g: 92, b: 230, a: 1 },
    usage: "Alternative accent preset and deep creative tint"
  },
  {
    id: "accents-purple",
    group: "accents",
    groupLabel: "Accents",
    name: "Purple",
    figmaVariable: "Accents/Purple",
    figmaVariableId: "13276:67",
    figmaNodeId: "63:3729",
    cssVar: "--si-color-accents-purple",
    light: { r: 203, g: 48, b: 224, a: 1 },
    dark: { r: 191, g: 90, b: 242, a: 1 },
    usage: "Rich categorical accent and badge highlight"
  },
  {
    id: "accents-pink",
    group: "accents",
    groupLabel: "Accents",
    name: "Pink",
    figmaVariable: "Accents/Pink",
    figmaVariableId: "13276:68",
    figmaNodeId: "63:3733",
    cssVar: "--si-color-accents-pink",
    light: { r: 255, g: 45, b: 85, a: 1 },
    dark: { r: 255, g: 55, b: 95, a: 1 },
    usage: "Expressive accent preset for controls and media likes"
  },
  {
    id: "accents-brown",
    group: "accents",
    groupLabel: "Accents",
    name: "Brown",
    figmaVariable: "Accents/Brown",
    figmaVariableId: "13276:65",
    figmaNodeId: "63:3737",
    cssVar: "--si-color-accents-brown",
    light: { r: 172, g: 127, b: 94, a: 1 },
    dark: { r: 172, g: 142, b: 104, a: 1 },
    usage: "Warm neutral accent for folders and tags"
  },
  // 2. Backgrounds (6) — Figma 63:3741
  {
    id: "backgrounds-primary",
    group: "backgrounds",
    groupLabel: "Backgrounds",
    name: "Primary",
    figmaVariable: "Backgrounds/Primary",
    figmaVariableId: "13301:49",
    figmaNodeId: "63:3742",
    cssVar: "--si-color-bg-primary",
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 0, g: 0, b: 0, a: 1 },
    usage: "Base canvas and primary view background"
  },
  {
    id: "backgrounds-secondary",
    group: "backgrounds",
    groupLabel: "Backgrounds",
    name: "Secondary",
    figmaVariable: "Backgrounds/Secondary",
    figmaVariableId: "13301:55",
    figmaNodeId: "63:3758",
    cssVar: "--si-color-bg-secondary",
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: "Content layered directly above primary background"
  },
  {
    id: "backgrounds-tertiary",
    group: "backgrounds",
    groupLabel: "Backgrounds",
    name: "Tertiary",
    figmaVariable: "Backgrounds/Tertiary",
    figmaVariableId: "13301:52",
    figmaNodeId: "63:3762",
    cssVar: "--si-color-bg-tertiary",
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: "Nested surface cards layered on top of secondary background"
  },
  {
    id: "backgrounds-primary-elevated",
    group: "backgrounds",
    groupLabel: "Backgrounds",
    name: "Primary - Elevated",
    figmaVariable: "Backgrounds/Primary - Elevated",
    figmaVariableId: "13301:66",
    figmaNodeId: "63:3766",
    cssVar: "--si-color-bg-primary-elevated",
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: "Elevated sheet and popover primary surface"
  },
  {
    id: "backgrounds-secondary-elevated",
    group: "backgrounds",
    groupLabel: "Backgrounds",
    name: "Secondary - Elevated",
    figmaVariable: "Backgrounds/Secondary - Elevated",
    figmaVariableId: "13301:68",
    figmaNodeId: "63:3770",
    cssVar: "--si-color-bg-secondary-elevated",
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: "Elevated modal secondary container fill"
  },
  {
    id: "backgrounds-tertiary-elevated",
    group: "backgrounds",
    groupLabel: "Backgrounds",
    name: "Tertiary - Elevated",
    figmaVariable: "Backgrounds/Tertiary - Elevated",
    figmaVariableId: "13301:70",
    figmaNodeId: "63:3774",
    cssVar: "--si-color-bg-tertiary-elevated",
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 58, g: 58, b: 60, a: 1 },
    usage: "Elevated nested well or raised card inside a sheet"
  },
  // 3. Backgrounds - Grouped (6) — Figma 63:3778
  {
    id: "backgrounds-grouped-primary",
    group: "backgrounds-grouped",
    groupLabel: "Backgrounds - Grouped",
    name: "Primary",
    figmaVariable: "Backgrounds \u2013 Grouped/Primary",
    figmaVariableId: "13301:58",
    figmaNodeId: "63:3779",
    cssVar: "--si-color-bg-grouped-primary",
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 0, g: 0, b: 0, a: 1 },
    usage: "Grouped settings view outer backdrop"
  },
  {
    id: "backgrounds-grouped-secondary",
    group: "backgrounds-grouped",
    groupLabel: "Backgrounds - Grouped",
    name: "Secondary",
    figmaVariable: "Backgrounds \u2013 Grouped/Secondary",
    figmaVariableId: "13301:61",
    figmaNodeId: "63:3788",
    cssVar: "--si-color-bg-grouped-secondary",
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: "Inset grouped cell / card background"
  },
  {
    id: "backgrounds-grouped-tertiary",
    group: "backgrounds-grouped",
    groupLabel: "Backgrounds - Grouped",
    name: "Tertiary",
    figmaVariable: "Backgrounds \u2013 Grouped/Tertiary",
    figmaVariableId: "13301:64",
    figmaNodeId: "63:3792",
    cssVar: "--si-color-bg-grouped-tertiary",
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: "Sub-container inside a grouped cell"
  },
  {
    id: "backgrounds-grouped-primary-elevated",
    group: "backgrounds-grouped",
    groupLabel: "Backgrounds - Grouped",
    name: "Primary - Elevated",
    figmaVariable: "Backgrounds \u2013 Grouped/Primary - Elevated",
    figmaVariableId: "13301:72",
    figmaNodeId: "63:3796",
    cssVar: "--si-color-bg-grouped-primary-elevated",
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: "Grouped backdrop inside elevated modal sheets"
  },
  {
    id: "backgrounds-grouped-secondary-elevated",
    group: "backgrounds-grouped",
    groupLabel: "Backgrounds - Grouped",
    name: "Secondary - Elevated",
    figmaVariable: "Backgrounds \u2013 Grouped/Secondary - Elevated",
    figmaVariableId: "13301:74",
    figmaNodeId: "63:3800",
    cssVar: "--si-color-bg-grouped-secondary-elevated",
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: "Grouped row cards inside elevated modal sheets"
  },
  {
    id: "backgrounds-grouped-tertiary-elevated",
    group: "backgrounds-grouped",
    groupLabel: "Backgrounds - Grouped",
    name: "Tertiary - Elevated",
    figmaVariable: "Backgrounds \u2013 Grouped/Tertiary - Elevated",
    figmaVariableId: "13301:76",
    figmaNodeId: "63:3804",
    cssVar: "--si-color-bg-grouped-tertiary-elevated",
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 58, g: 58, b: 60, a: 1 },
    usage: "Nested well inside an elevated grouped row"
  },
  // 4. Fills (4) — Figma 63:3808
  {
    id: "fills-primary",
    group: "fills",
    groupLabel: "Fills",
    name: "Primary",
    figmaVariable: "Fills/Primary",
    figmaVariableId: "13297:126",
    figmaNodeId: "63:3809",
    cssVar: "--si-color-fills-primary",
    light: { r: 120, g: 120, b: 120, a: 0.2 },
    dark: { r: 120, g: 120, b: 128, a: 0.36 },
    usage: "Fill for thin and small shapes like slider tracks and icons"
  },
  {
    id: "fills-secondary",
    group: "fills",
    groupLabel: "Fills",
    name: "Secondary",
    figmaVariable: "Fills/Secondary",
    figmaVariableId: "13297:132",
    figmaNodeId: "63:3818",
    cssVar: "--si-color-fills-secondary",
    light: { r: 120, g: 120, b: 128, a: 0.16 },
    dark: { r: 120, g: 120, b: 128, a: 0.32 },
    usage: "Default pill fill for Action Sheet, Alert, and Toggle off-state"
  },
  {
    id: "fills-tertiary",
    group: "fills",
    groupLabel: "Fills",
    name: "Tertiary",
    figmaVariable: "Fills/Tertiary",
    figmaVariableId: "13297:136",
    figmaNodeId: "63:3822",
    cssVar: "--si-color-fills-tertiary",
    light: { r: 118, g: 118, b: 128, a: 0.12 },
    dark: { r: 118, g: 118, b: 128, a: 0.24 },
    usage: "Segmented control track, search bar field, and large shape fills"
  },
  {
    id: "fills-quaternary",
    group: "fills",
    groupLabel: "Fills",
    name: "Quaternary",
    figmaVariable: "Fills/Quaternary",
    figmaVariableId: "13297:134",
    figmaNodeId: "63:3826",
    cssVar: "--si-color-fills-quaternary",
    light: { r: 116, g: 116, b: 128, a: 0.08 },
    dark: { r: 118, g: 118, b: 128, a: 0.18 },
    usage: "Subtle hover states and large low-contrast container fills"
  },
  // 5. Fills - Vibrant (3) — Figma 63:3830
  {
    id: "fills-vibrant-primary",
    group: "fills-vibrant",
    groupLabel: "Fills - Vibrant",
    name: "Primary",
    figmaVariable: "Fills - Vibrant/Primary",
    figmaVariableId: "13297:140",
    figmaNodeId: "63:3831",
    cssVar: "--si-color-fills-vibrant-primary",
    light: { r: 204, g: 204, b: 204, a: 1 },
    dark: { r: 61, g: 61, b: 61, a: 1 },
    usage: "Primary vibrant fill on blurred and material surfaces"
  },
  {
    id: "fills-vibrant-secondary",
    group: "fills-vibrant",
    groupLabel: "Fills - Vibrant",
    name: "Secondary",
    figmaVariable: "Fills - Vibrant/Secondary",
    figmaVariableId: "13297:141",
    figmaNodeId: "63:3838",
    cssVar: "--si-color-fills-vibrant-secondary",
    light: { r: 224, g: 224, b: 224, a: 1 },
    dark: { r: 51, g: 51, b: 51, a: 1 },
    usage: "Secondary vibrant fill inside Liquid Glass containers"
  },
  {
    id: "fills-vibrant-tertiary",
    group: "fills-vibrant",
    groupLabel: "Fills - Vibrant",
    name: "Tertiary",
    figmaVariable: "Fills - Vibrant/Tertiary",
    figmaVariableId: "13297:142",
    figmaNodeId: "63:3842",
    cssVar: "--si-color-fills-vibrant-tertiary",
    light: { r: 237, g: 237, b: 237, a: 1 },
    dark: { r: 38, g: 38, b: 38, a: 1 },
    usage: "Subtle vibrant fill for large frosted surface wells"
  },
  // 6. Grays (8) — Figma 63:3846
  {
    id: "grays-black",
    group: "grays",
    groupLabel: "Grays",
    name: "Black",
    figmaVariable: "Grays/Black",
    figmaVariableId: "13276:69",
    figmaNodeId: "63:3847",
    cssVar: "--si-color-grays-black",
    light: { r: 0, g: 0, b: 0, a: 1 },
    dark: { r: 0, g: 0, b: 0, a: 1 },
    usage: "Pure black reference value"
  },
  {
    id: "grays-white",
    group: "grays",
    groupLabel: "Grays",
    name: "White",
    figmaVariable: "Grays/White",
    figmaVariableId: "13276:70",
    figmaNodeId: "63:3853",
    cssVar: "--si-color-grays-white",
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 255, g: 255, b: 255, a: 1 },
    usage: "Pure white reference value"
  },
  {
    id: "grays-gray",
    group: "grays",
    groupLabel: "Grays",
    name: "Gray",
    figmaVariable: "Grays/Gray",
    figmaVariableId: "13276:71",
    figmaNodeId: "63:3854",
    cssVar: "--si-color-grays-gray",
    light: { r: 142, g: 142, b: 147, a: 1 },
    dark: { r: 142, g: 142, b: 147, a: 1 },
    usage: "Base neutral system gray across Light and Dark"
  },
  {
    id: "grays-gray-2",
    group: "grays",
    groupLabel: "Grays",
    name: "Gray 2",
    figmaVariable: "Grays/Gray 2",
    figmaVariableId: "13276:72",
    figmaNodeId: "63:3858",
    cssVar: "--si-color-grays-gray-2",
    light: { r: 174, g: 174, b: 178, a: 1 },
    dark: { r: 99, g: 99, b: 102, a: 1 },
    usage: "Neutral step 2 for disabled glyphs and secondary borders"
  },
  {
    id: "grays-gray-3",
    group: "grays",
    groupLabel: "Grays",
    name: "Gray 3",
    figmaVariable: "Grays/Gray 3",
    figmaVariableId: "13276:73",
    figmaNodeId: "63:3862",
    cssVar: "--si-color-grays-gray-3",
    light: { r: 199, g: 199, b: 204, a: 1 },
    dark: { r: 72, g: 72, b: 74, a: 1 },
    usage: "Neutral step 3 for control outlines and track borders"
  },
  {
    id: "grays-gray-4",
    group: "grays",
    groupLabel: "Grays",
    name: "Gray 4",
    figmaVariable: "Grays/Gray 4",
    figmaVariableId: "13276:74",
    figmaNodeId: "63:3866",
    cssVar: "--si-color-grays-gray-4",
    light: { r: 209, g: 209, b: 214, a: 1 },
    dark: { r: 58, g: 58, b: 60, a: 1 },
    usage: "Neutral step 4 for muted dividers and surface chrome"
  },
  {
    id: "grays-gray-5",
    group: "grays",
    groupLabel: "Grays",
    name: "Gray 5",
    figmaVariable: "Grays/Gray 5",
    figmaVariableId: "13276:75",
    figmaNodeId: "63:3870",
    cssVar: "--si-color-grays-gray-5",
    light: { r: 229, g: 229, b: 234, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: "Neutral step 5 for subtle containers and hover chips"
  },
  {
    id: "grays-gray-6",
    group: "grays",
    groupLabel: "Grays",
    name: "Gray 6",
    figmaVariable: "Grays/Gray 6",
    figmaVariableId: "13276:76",
    figmaNodeId: "63:3874",
    cssVar: "--si-color-grays-gray-6",
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: "Lightest neutral step matching Secondary Background"
  },
  // 7. Labels (4) — Figma 63:3878
  {
    id: "labels-primary",
    group: "labels",
    groupLabel: "Labels",
    name: "Primary",
    figmaVariable: "Labels/Primary",
    figmaVariableId: "13297:124",
    figmaNodeId: "63:3879",
    cssVar: "--si-color-labels-primary",
    light: { r: 0, g: 0, b: 0, a: 1 },
    dark: { r: 255, g: 255, b: 255, a: 1 },
    usage: "Primary text, titles, and active icons"
  },
  {
    id: "labels-secondary",
    group: "labels",
    groupLabel: "Labels",
    name: "Secondary",
    figmaVariable: "Labels/Secondary",
    figmaVariableId: "13297:122",
    figmaNodeId: "63:3890",
    cssVar: "--si-color-labels-secondary",
    light: { r: 60, g: 60, b: 67, a: 0.6 },
    dark: { r: 235, g: 235, b: 245, a: 0.6 },
    usage: "Subtitles, supporting descriptions, and metadata"
  },
  {
    id: "labels-tertiary",
    group: "labels",
    groupLabel: "Labels",
    name: "Tertiary",
    figmaVariable: "Labels/Tertiary",
    figmaVariableId: "13297:128",
    figmaNodeId: "63:3894",
    cssVar: "--si-color-labels-tertiary",
    light: { r: 60, g: 60, b: 67, a: 0.3 },
    dark: { r: 235, g: 235, b: 245, a: 0.3 },
    usage: "Placeholder text and disabled labels"
  },
  {
    id: "labels-quaternary",
    group: "labels",
    groupLabel: "Labels",
    name: "Quaternary",
    figmaVariable: "Labels/Quaternary",
    figmaVariableId: "13297:130",
    figmaNodeId: "63:3898",
    cssVar: "--si-color-labels-quaternary",
    light: { r: 60, g: 60, b: 67, a: 0.18 },
    dark: { r: 235, g: 235, b: 245, a: 0.18 },
    usage: "Watermarks and lowest-emphasis decorative glyphs"
  },
  // 8. Labels - Vibrant (4) — Figma 63:3902
  {
    id: "labels-vibrant-primary",
    group: "labels-vibrant",
    groupLabel: "Labels - Vibrant",
    name: "Primary",
    figmaVariable: "Labels - Vibrant/Primary",
    figmaVariableId: "13297:137",
    figmaNodeId: "63:3903",
    cssVar: "--si-color-labels-vibrant-primary",
    light: { r: 26, g: 26, b: 26, a: 1 },
    dark: { r: 255, g: 255, b: 255, a: 1 },
    usage: "Primary text placed directly over frosted glass materials"
  },
  {
    id: "labels-vibrant-secondary",
    group: "labels-vibrant",
    groupLabel: "Labels - Vibrant",
    name: "Secondary",
    figmaVariable: "Labels - Vibrant/Secondary",
    figmaVariableId: "13297:138",
    figmaNodeId: "63:3910",
    cssVar: "--si-color-labels-vibrant-secondary",
    light: { r: 114, g: 114, b: 114, a: 1 },
    dark: { r: 161, g: 161, b: 166, a: 1 },
    usage: "Secondary text placed over blurred glass materials"
  },
  {
    id: "labels-vibrant-tertiary",
    group: "labels-vibrant",
    groupLabel: "Labels - Vibrant",
    name: "Tertiary",
    figmaVariable: "Labels - Vibrant/Tertiary",
    figmaVariableId: "13297:139",
    figmaNodeId: "63:3914",
    cssVar: "--si-color-labels-vibrant-tertiary",
    light: { r: 191, g: 191, b: 191, a: 1 },
    dark: { r: 110, g: 110, b: 115, a: 1 },
    usage: "Tertiary label ink inside vibrant vibrancy containers"
  },
  {
    id: "labels-vibrant-quaternary",
    group: "labels-vibrant",
    groupLabel: "Labels - Vibrant",
    name: "Quaternary",
    figmaVariable: "Labels - Vibrant/Quaternary",
    figmaVariableId: "13297:143",
    figmaNodeId: "63:3918",
    cssVar: "--si-color-labels-vibrant-quaternary",
    light: { r: 217, g: 217, b: 217, a: 1 },
    dark: { r: 72, g: 72, b: 74, a: 1 },
    usage: "Quaternary decorative label ink inside vibrant containers"
  },
  // 9. Overlays (2) — Figma 63:3922
  {
    id: "overlays-default",
    group: "overlays",
    groupLabel: "Overlays",
    name: "Default",
    figmaVariable: "Overlays/Default",
    figmaVariableId: "13276:82",
    figmaNodeId: "63:3923",
    cssVar: "--si-color-overlays-default",
    light: { r: 0, g: 0, b: 0, a: 0.2 },
    dark: { r: 0, g: 0, b: 0, a: 0.45 },
    usage: "Standard modal backdrop scrim behind Sheets and Alerts"
  },
  {
    id: "overlays-activity-view-controller",
    group: "overlays",
    groupLabel: "Overlays",
    name: "Activity View Controller",
    figmaVariable: "Overlays/Activity View Controller",
    figmaVariableId: "13276:90",
    figmaNodeId: "63:3930",
    cssVar: "--si-color-overlays-activity-view-controller",
    light: { r: 0, g: 0, b: 0, a: 0.2 },
    dark: { r: 0, g: 0, b: 0, a: 0.45 },
    usage: "Share sheet & Action Sheet presentation backdrop scrim"
  },
  // 10. Separators (3) — Figma 63:3934
  {
    id: "separators-opaque",
    group: "separators",
    groupLabel: "Separators",
    name: "Opaque",
    figmaVariable: "Separators/Opaque",
    figmaVariableId: "13295:32",
    figmaNodeId: "63:3935",
    cssVar: "--si-color-separators-opaque",
    light: { r: 198, g: 198, b: 200, a: 1 },
    dark: { r: 56, g: 56, b: 58, a: 1 },
    usage: "Solid 1px divider where transparency is not desired"
  },
  {
    id: "separators-non-opaque",
    group: "separators",
    groupLabel: "Separators",
    name: "Non-opaque",
    figmaVariable: "Separators/Non-opaque",
    figmaVariableId: "13295:30",
    figmaNodeId: "63:3940",
    cssVar: "--si-color-separators-non-opaque",
    light: { r: 0, g: 0, b: 0, a: 0.12 },
    dark: { r: 255, g: 255, b: 255, a: 0.16 },
    usage: "Translucent hairline divider inside menus, lists, and alerts"
  },
  {
    id: "separators-vibrant",
    group: "separators",
    groupLabel: "Separators",
    name: "Vibrant",
    figmaVariable: "Separators/Vibrant",
    figmaVariableId: "13276:99",
    figmaNodeId: "63:3944",
    cssVar: "--si-color-separators-vibrant",
    light: { r: 230, g: 230, b: 230, a: 1 },
    dark: { r: 58, g: 58, b: 60, a: 1 },
    usage: "Vibrant hairline divider inside frosted glass overlays"
  },
  // 11. Miscellaneous (2) — Figma 63:3945
  {
    id: "misc-segmented-selected-fill",
    group: "miscellaneous",
    groupLabel: "Miscellaneous",
    name: "Segmented Control - Selected Fill",
    figmaVariable: "Miscellaneous/Segmented Control - Selected Fill",
    figmaVariableId: "13276:110",
    figmaNodeId: "63:3946",
    cssVar: "--si-color-misc-segmented-selected-fill",
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 99, g: 99, b: 102, a: 1 },
    usage: "Active sliding pill fill inside Segmented Control"
  },
  {
    id: "misc-tab-bar-selection",
    group: "miscellaneous",
    groupLabel: "Miscellaneous",
    name: "Tab Bar Selection",
    figmaVariable: "Miscellaneous/Tab Bar Selection",
    figmaVariableId: "13276:120",
    figmaNodeId: "63:3952",
    cssVar: "--si-color-misc-tab-bar-selection",
    light: { r: 0, g: 136, b: 255, a: 1 },
    dark: { r: 10, g: 132, b: 255, a: 1 },
    usage: "Active icon and label tint in Tab Bar"
  },
  // 12. Miscellaneous/Buttons (1) — Figma 63:3953
  {
    id: "misc-buttons-bg-destructive",
    group: "misc-buttons",
    groupLabel: "Miscellaneous / Buttons",
    name: "BG - Destructive",
    figmaVariable: "Miscellaneous/Buttons/BG - Destructive",
    figmaVariableId: "13276:102",
    figmaNodeId: "63:3954",
    cssVar: "--si-color-misc-buttons-bg-destructive",
    light: { r: 255, g: 56, b: 60, a: 0.14 },
    dark: { r: 255, g: 69, b: 58, a: 0.24 },
    usage: "Tinted destructive button background fill"
  },
  // 13. Miscellaneous/Toggle (1) — Figma 63:3959
  {
    id: "misc-toggle-ax-label-off",
    group: "misc-toggle",
    groupLabel: "Miscellaneous / Toggle",
    name: "AX Label - Off",
    figmaVariable: "Miscellaneous/Toggle/AX Label - Off",
    figmaVariableId: "13276:121",
    figmaNodeId: "63:3960",
    cssVar: "--si-color-misc-toggle-ax-label-off",
    light: { r: 179, g: 179, b: 179, a: 1 },
    dark: { r: 142, g: 142, b: 147, a: 1 },
    usage: "Accessibility O/I off-glyph stroke inside Toggle Switch"
  },
  // 14. Miscellaneous/Sidebar (2) — Figma 63:3964
  {
    id: "misc-sidebar-bg-active",
    group: "misc-sidebar",
    groupLabel: "Miscellaneous / Sidebar",
    name: "Sidebar - BG - Active",
    figmaVariable: "Miscellaneous/Sidebar/Sidebar - BG - Active",
    figmaVariableId: "13276:122",
    figmaNodeId: "63:3965",
    cssVar: "--si-color-misc-sidebar-bg-active",
    light: { r: 218, g: 230, b: 242, a: 1 },
    dark: { r: 31, g: 48, b: 68, a: 1 },
    usage: "Selected sidebar item & focused desktop sidebar tint"
  },
  {
    id: "misc-sidebar-bg-inactive",
    group: "misc-sidebar",
    groupLabel: "Miscellaneous / Sidebar",
    name: "Sidebar - BG - Inactive",
    figmaVariable: "Miscellaneous/Sidebar/Sidebar - BG - Inactive",
    figmaVariableId: "13276:123",
    figmaNodeId: "63:3969",
    cssVar: "--si-color-misc-sidebar-bg-inactive",
    light: { r: 237, g: 244, b: 250, a: 1 },
    dark: { r: 26, g: 35, b: 46, a: 1 },
    usage: "Unfocused desktop sidebar window background fill"
  },
  // 15. Kit (1) — Figma 63:3973
  {
    id: "kit-link",
    group: "kit",
    groupLabel: "Kit",
    name: "Link",
    figmaVariable: "Link",
    figmaVariableId: "12492:100",
    figmaNodeId: "63:3974",
    cssVar: "--si-color-kit-link",
    light: { r: 152, g: 204, b: 255, a: 1 },
    dark: { r: 102, g: 178, b: 255, a: 1 },
    usage: "Kit annotation & cross-reference highlight token"
  }
];
var FIGMA_COLOR_SCHEME_TOKENS = Object.freeze(
  RAW_COLOR_SEEDS.map(
    (seed) => Object.freeze({
      ...seed,
      light: Object.freeze({ ...seed.light }),
      dark: Object.freeze({ ...seed.dark }),
      lightHex: rgbaToHex(seed.light),
      darkHex: rgbaToHex(seed.dark),
      lightCss: rgbaToCssString(seed.light),
      darkCss: rgbaToCssString(seed.dark)
    })
  )
);
function buildModePalette(mode) {
  const get = (id) => {
    const token = FIGMA_COLOR_SCHEME_TOKENS.find((t) => t.id === id);
    if (!token) throw new Error(`Missing color scheme token: ${id}`);
    return mode === "dark" ? token.darkCss : token.lightCss;
  };
  return Object.freeze({
    accents: Object.freeze({
      red: get("accents-red"),
      orange: get("accents-orange"),
      yellow: get("accents-yellow"),
      green: get("accents-green"),
      mint: get("accents-mint"),
      teal: get("accents-teal"),
      cyan: get("accents-cyan"),
      blue: get("accents-blue"),
      indigo: get("accents-indigo"),
      purple: get("accents-purple"),
      pink: get("accents-pink"),
      brown: get("accents-brown")
    }),
    backgrounds: Object.freeze({
      primary: get("backgrounds-primary"),
      secondary: get("backgrounds-secondary"),
      tertiary: get("backgrounds-tertiary"),
      primaryElevated: get("backgrounds-primary-elevated"),
      secondaryElevated: get("backgrounds-secondary-elevated"),
      tertiaryElevated: get("backgrounds-tertiary-elevated")
    }),
    backgroundsGrouped: Object.freeze({
      primary: get("backgrounds-grouped-primary"),
      secondary: get("backgrounds-grouped-secondary"),
      tertiary: get("backgrounds-grouped-tertiary"),
      primaryElevated: get("backgrounds-grouped-primary-elevated"),
      secondaryElevated: get("backgrounds-grouped-secondary-elevated"),
      tertiaryElevated: get("backgrounds-grouped-tertiary-elevated")
    }),
    fills: Object.freeze({
      primary: get("fills-primary"),
      secondary: get("fills-secondary"),
      tertiary: get("fills-tertiary"),
      quaternary: get("fills-quaternary")
    }),
    fillsVibrant: Object.freeze({
      primary: get("fills-vibrant-primary"),
      secondary: get("fills-vibrant-secondary"),
      tertiary: get("fills-vibrant-tertiary")
    }),
    grays: Object.freeze({
      black: get("grays-black"),
      white: get("grays-white"),
      gray: get("grays-gray"),
      gray2: get("grays-gray-2"),
      gray3: get("grays-gray-3"),
      gray4: get("grays-gray-4"),
      gray5: get("grays-gray-5"),
      gray6: get("grays-gray-6")
    }),
    labels: Object.freeze({
      primary: get("labels-primary"),
      secondary: get("labels-secondary"),
      tertiary: get("labels-tertiary"),
      quaternary: get("labels-quaternary")
    }),
    labelsVibrant: Object.freeze({
      primary: get("labels-vibrant-primary"),
      secondary: get("labels-vibrant-secondary"),
      tertiary: get("labels-vibrant-tertiary"),
      quaternary: get("labels-vibrant-quaternary")
    }),
    overlays: Object.freeze({
      default: get("overlays-default"),
      activityViewController: get("overlays-activity-view-controller")
    }),
    separators: Object.freeze({
      opaque: get("separators-opaque"),
      nonOpaque: get("separators-non-opaque"),
      vibrant: get("separators-vibrant")
    }),
    miscellaneous: Object.freeze({
      segmentedControlSelectedFill: get("misc-segmented-selected-fill"),
      tabBarSelection: get("misc-tab-bar-selection"),
      destructiveButtonBg: get("misc-buttons-bg-destructive"),
      toggleAxLabelOff: get("misc-toggle-ax-label-off"),
      sidebarBgActive: get("misc-sidebar-bg-active"),
      sidebarBgInactive: get("misc-sidebar-bg-inactive")
    }),
    kit: Object.freeze({
      link: get("kit-link")
    })
  });
}
var FIGMA_COLOR_SCHEME_PALETTE = Object.freeze({
  light: buildModePalette("light"),
  dark: buildModePalette("dark")
});
var FIGMA_COLOR_SCHEME_DEFAULTS = Object.freeze({
  selectedTokenId: "accents-blue",
  groupFilter: "all",
  searchQuery: "",
  surface: "light",
  stageView: "palette",
  format: "hex",
  swatchSize: 72,
  showVariableNames: true,
  showAlphaCheckerboard: true,
  showContrastBadges: true
});
function clampColorSchemeSwatchSize(size) {
  if (!Number.isFinite(size)) return FIGMA_COLOR_SCHEME_DEFAULTS.swatchSize;
  return Math.round(Math.min(112, Math.max(48, size)));
}
function getColorSchemeToken(idOrVariable) {
  const needle = idOrVariable.trim().toLowerCase();
  return FIGMA_COLOR_SCHEME_TOKENS.find(
    (t) => t.id === needle || t.figmaVariable.toLowerCase() === needle || t.cssVar.toLowerCase() === needle
  ) ?? FIGMA_COLOR_SCHEME_TOKENS[0];
}
function getColorSchemeGroup(groupId) {
  return FIGMA_COLOR_SCHEME_GROUPS.find((g) => g.id === groupId) ?? FIGMA_COLOR_SCHEME_GROUPS[0];
}
function filterColorSchemeTokens(query, groupFilter = "all") {
  const q = query.trim().toLowerCase();
  return FIGMA_COLOR_SCHEME_TOKENS.filter((token) => {
    if (groupFilter !== "all" && token.group !== groupFilter) return false;
    if (!q) return true;
    return token.name.toLowerCase().includes(q) || token.groupLabel.toLowerCase().includes(q) || token.figmaVariable.toLowerCase().includes(q) || token.cssVar.toLowerCase().includes(q) || token.lightHex.toLowerCase().includes(q) || token.darkHex.toLowerCase().includes(q) || token.figmaNodeId.toLowerCase().includes(q);
  });
}
function resolveColorSchemeValue(token, mode) {
  return mode === "dark" ? token.darkCss : token.lightCss;
}
function formatColorTokenValue(token, mode, format) {
  if (format === "css-var") return `var(${token.cssVar})`;
  if (format === "rgba") return mode === "dark" ? token.darkCss : token.lightCss;
  return mode === "dark" ? token.darkHex : token.lightHex;
}
function compositeOver(fg, bg) {
  const a = Math.max(0, Math.min(1, fg.a));
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a)
  };
}
function relativeLuminance(rgb) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(rgb.r);
  const g = toLinear(rgb.g);
  const b = toLinear(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function computeContrastRatio(foreground, background = { r: 255, g: 255, b: 255, a: 1 }) {
  const composited = compositeOver(foreground, background);
  const l1 = relativeLuminance(composited);
  const l2 = relativeLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round((lighter + 0.05) / (darker + 0.05) * 100) / 100;
}
function getWcagGrade(ratio) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Large";
  return "Low";
}
function generateColorSchemeCssVariables(options = {}) {
  const includeDark = options.includeDarkBlock ?? true;
  const lines = [
    `/* Slightly iOS Color Scheme \u2014 Figma Node ${FIGMA_COLOR_SCHEME_FRAME_ID} (${FIGMA_COLOR_SCHEME_TOKENS.length} Variables) */`,
    `:root {`
  ];
  let currentGroup = null;
  for (const token of FIGMA_COLOR_SCHEME_TOKENS) {
    if (token.groupLabel !== currentGroup) {
      if (currentGroup !== null) lines.push("");
      lines.push(`  /* ${token.groupLabel} */`);
      currentGroup = token.groupLabel;
    }
    lines.push(`  ${token.cssVar}: ${token.lightCss};`);
  }
  lines.push(`}`);
  if (includeDark) {
    lines.push("");
    lines.push(`.dark, [data-theme="dark"] {`);
    currentGroup = null;
    for (const token of FIGMA_COLOR_SCHEME_TOKENS) {
      if (token.groupLabel !== currentGroup) {
        if (currentGroup !== null) lines.push("");
        lines.push(`  /* ${token.groupLabel} (Dark) */`);
        currentGroup = token.groupLabel;
      }
      lines.push(`  ${token.cssVar}: ${token.darkCss};`);
    }
    lines.push(`}`);
  }
  return lines.join("\n");
}
function generateColorSchemeJsx(config) {
  const selected = getColorSchemeToken(config.selectedTokenId);
  const mode = config.surface === "dark" ? "dark" : "light";
  const swatchSize = clampColorSchemeSwatchSize(config.swatchSize);
  const props = [`mode="${mode}"`];
  if (config.surface === "glass") props.push(`surface="glass"`);
  if (config.groupFilter !== "all") props.push(`group="${config.groupFilter}"`);
  if (config.format !== "hex") props.push(`format="${config.format}"`);
  if (swatchSize !== FIGMA_COLOR_SCHEME_DEFAULTS.swatchSize) {
    props.push(`swatchSize={${swatchSize}}`);
  }
  if (!config.showVariableNames) props.push(`showLabels={false}`);
  return `import { ColorScheme, ColorSwatch, FIGMA_COLOR_SCHEME_PALETTE } from 'slightly-ios';

export function BrandPalettePreview() {
  const primaryBlue = FIGMA_COLOR_SCHEME_PALETTE.${mode}.accents.blue;

  return (
    <div style={{ color: primaryBlue }}>
      <ColorSwatch
        tokenId="${selected.id}"
        mode="${mode}"
        format="${config.format}"
      />
      <ColorScheme ${props.join(" ")} />
    </div>
  );
}`;
}
var COLOR_SCHEME_TOKEN_CATALOG = Object.freeze(
  FIGMA_COLOR_SCHEME_TOKENS.map((t) => ({
    id: t.id,
    category: t.group,
    categoryLabel: t.groupLabel,
    figmaVariable: t.figmaVariable,
    figmaNodeId: t.figmaNodeId,
    figmaVariableId: t.figmaVariableId,
    cssVar: t.cssVar,
    lightValue: `${t.lightHex} (${t.lightCss})`,
    darkValue: `${t.darkHex} (${t.darkCss})`,
    note: t.usage
  }))
);

// src/design-system/text-field/textFieldTokens.ts
var TEXT_FIELD_VARIANT_METRICS = Object.freeze({
  grouped: Object.freeze({
    id: "grouped",
    figmaNodeId: "63:3997",
    label: "Grouped Stack",
    subtitle: "52px rows in r:26px Fills/Secondary capsule",
    defaultWidth: 272,
    minWidth: 180,
    maxWidth: 480,
    rowHeight: 52,
    cornerRadius: 26,
    paddingLeft: 16,
    paddingRight: 16,
    fontSize: 17,
    lineHeight: 20,
    letterSpacing: -0.43,
    fontWeight: 510,
    supportsSecondField: true,
    supportsTopSeparator: false,
    supportsShowText: false
  }),
  "list-row": Object.freeze({
    id: "list-row",
    figmaNodeId: "63:4009",
    label: "List Row",
    subtitle: "402\xD752px full-width field with top separator",
    defaultWidth: 402,
    minWidth: 200,
    maxWidth: 540,
    rowHeight: 52,
    cornerRadius: 0,
    paddingLeft: 16,
    paddingRight: 16,
    fontSize: 17,
    lineHeight: 20,
    letterSpacing: -0.43,
    fontWeight: 510,
    supportsSecondField: false,
    supportsTopSeparator: true,
    supportsShowText: false
  }),
  compact: Object.freeze({
    id: "compact",
    figmaNodeId: "63:4014",
    label: "Compact Field",
    subtitle: "120\xD724px desktop bezel \xB7 r:6px \xB7 8px inset",
    defaultWidth: 120,
    minWidth: 84,
    maxWidth: 320,
    rowHeight: 24,
    cornerRadius: 6,
    paddingLeft: 8,
    paddingRight: 8,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: -0.08,
    fontWeight: 400,
    supportsSecondField: false,
    supportsTopSeparator: false,
    supportsShowText: true
  })
});
var FIGMA_TEXT_FIELD_ARCHETYPES = Object.freeze({
  grouped: {
    id: "grouped",
    figmaNodeId: "63:3997",
    label: "Grouped Stack",
    summary: "272\xD7104px \xB7 r:26px \xB7 Dual 52px rows",
    patch: {
      variant: "grouped",
      width: 272,
      secondField: true,
      showTopSeparator: false,
      showText: true
    }
  },
  "list-row": {
    id: "list-row",
    figmaNodeId: "63:4009",
    label: "List Row",
    summary: "402\xD752px \xB7 1px Separators/Vibrant",
    patch: {
      variant: "list-row",
      width: 402,
      secondField: false,
      showTopSeparator: true,
      showText: true
    }
  },
  compact: {
    id: "compact",
    figmaNodeId: "63:4014",
    label: "Compact Field",
    summary: "120\xD724px \xB7 r:6px \xB7 Desktop inset",
    patch: {
      variant: "compact",
      width: 120,
      secondField: false,
      showTopSeparator: false,
      showText: true
    }
  }
});
var FIGMA_TEXT_FIELD_COLORS = Object.freeze({
  light: Object.freeze({
    groupedFill: "rgba(120, 120, 128, 0.16)",
    // Fills/Secondary
    compactFill: "#FFFFFF",
    compactShadow: "0 0 0 1px rgba(0, 0, 0, 0.08)",
    compactFocusShadow: "0 0 0 1px rgba(0, 136, 255, 0.85), 0 0 0 3.5px rgba(0, 136, 255, 0.22)",
    groupedFocusRing: "rgba(0, 136, 255, 0.22)",
    listFocusBg: "rgba(0, 136, 255, 0.04)",
    separator: "#E6E6E6",
    // Separators/Vibrant
    text: "#000000",
    // Labels/Primary
    placeholder: "rgba(60, 60, 67, 0.30)",
    // Labels/Tertiary
    accent: "#0088FF",
    // Accents/Blue
    clearBg: "rgba(120, 120, 128, 0.24)",
    clearIcon: "#FFFFFF"
  }),
  dark: Object.freeze({
    groupedFill: "rgba(120, 120, 128, 0.32)",
    // Fills/Secondary (Dark)
    compactFill: "rgba(255, 255, 255, 0.08)",
    compactShadow: "0 0 0 1px rgba(255, 255, 255, 0.14)",
    compactFocusShadow: "0 0 0 1px rgba(10, 132, 255, 0.90), 0 0 0 3.5px rgba(10, 132, 255, 0.28)",
    groupedFocusRing: "rgba(10, 132, 255, 0.32)",
    listFocusBg: "rgba(10, 132, 255, 0.08)",
    separator: "rgba(255, 255, 255, 0.14)",
    // Separators/Vibrant (Dark)
    text: "#FFFFFF",
    // Labels/Primary (Dark)
    placeholder: "rgba(235, 235, 245, 0.30)",
    // Labels/Tertiary (Dark)
    accent: "#0A84FF",
    // Accents/Blue (Dark)
    clearBg: "rgba(235, 235, 245, 0.26)",
    clearIcon: "#1C1C1E"
  })
});
var FIGMA_TEXT_FIELD_DEFAULTS = Object.freeze({
  variant: "grouped",
  mode: "light",
  width: 272,
  value: "Value",
  placeholder: "Email or username",
  secondField: true,
  secondaryValue: "",
  secondaryPlaceholder: "Password or note",
  showText: true,
  showTopSeparator: true,
  showClearButton: true,
  secure: false,
  disabled: false
});
function clampTextFieldWidth(width, variant = "grouped") {
  const metrics = TEXT_FIELD_VARIANT_METRICS[variant];
  if (!Number.isFinite(width)) return metrics.defaultWidth;
  return Math.round(Math.min(metrics.maxWidth, Math.max(metrics.minWidth, width)));
}
function resolveTextFieldContainerHeight(variant, rowCount = 1) {
  const metrics = TEXT_FIELD_VARIANT_METRICS[variant];
  if (variant !== "grouped") return metrics.rowHeight;
  const clampedRows = Math.max(1, Math.min(4, Math.round(rowCount)));
  return clampedRows * metrics.rowHeight;
}
function resolveTextFieldVisualState(value, focused, disabled, showText = true) {
  if (disabled) return "disabled";
  if (focused) return "focused";
  if (!showText) return "idle";
  return value.length > 0 ? "value-entered" : "placeholder";
}
function generateTextFieldJsx(config) {
  const metrics = TEXT_FIELD_VARIANT_METRICS[config.variant];
  const width = clampTextFieldWidth(config.width, config.variant);
  const props = [];
  if (config.variant !== FIGMA_TEXT_FIELD_DEFAULTS.variant) {
    props.push(`variant="${config.variant}"`);
  }
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (width !== metrics.defaultWidth) props.push(`width={${width}}`);
  props.push(`value={value}`);
  props.push(`onChange={setValue}`);
  if (config.placeholder !== FIGMA_TEXT_FIELD_DEFAULTS.placeholder) {
    props.push(`placeholder=${JSON.stringify(config.placeholder)}`);
  }
  if (config.variant === "grouped") {
    if (!config.secondField) {
      props.push(`secondField={false}`);
    } else {
      props.push(`secondField`);
      props.push(`secondaryValue={secondaryValue}`);
      props.push(`onSecondaryChange={setSecondaryValue}`);
      if (config.secondaryPlaceholder !== FIGMA_TEXT_FIELD_DEFAULTS.secondaryPlaceholder) {
        props.push(`secondaryPlaceholder=${JSON.stringify(config.secondaryPlaceholder)}`);
      }
    }
  }
  if (config.variant === "list-row" && !config.showTopSeparator) {
    props.push(`showTopSeparator={false}`);
  }
  if (config.variant === "compact" && !config.showText) {
    props.push(`showText={false}`);
  }
  if (!config.showClearButton) props.push(`showClearButton={false}`);
  if (config.secure) props.push(`secure`);
  if (config.disabled) props.push(`disabled`);
  const hasSecond = config.variant === "grouped" && config.secondField;
  return `import { useState } from 'react';
import { TextField } from 'slightly-ios';

export function TextFieldExample() {
  const [value, setValue] = useState(${JSON.stringify(config.value)});${hasSecond ? `
  const [secondaryValue, setSecondaryValue] = useState(${JSON.stringify(
    config.secondaryValue
  )});` : ""}

  return (
    <TextField
      ${props.join("\n      ")}
    />
  );
}`;
}
function generateTextFieldCssTokens(config) {
  const metrics = TEXT_FIELD_VARIANT_METRICS[config.variant];
  const palette = FIGMA_TEXT_FIELD_COLORS[config.mode];
  const width = clampTextFieldWidth(config.width, config.variant);
  const height = config.variant === "grouped" ? resolveTextFieldContainerHeight("grouped", config.secondField ? 2 : 1) : metrics.rowHeight;
  return `/* Slightly iOS Text Field (${metrics.label}) \u2014 Figma ${metrics.figmaNodeId} (${config.mode}) */
:root {
  --si-text-field-width: ${width}px;
  --si-text-field-height: ${height}px;
  --si-text-field-row-height: ${metrics.rowHeight}px;
  --si-text-field-radius: ${metrics.cornerRadius}px;
  --si-text-field-inset-left: ${metrics.paddingLeft}px;
  --si-text-field-inset-right: ${metrics.paddingRight}px;
  --si-text-field-font-size: ${metrics.fontSize}px;
  --si-text-field-line-height: ${metrics.lineHeight}px;
  --si-text-field-font-weight: ${metrics.fontWeight};
  --si-text-field-letter-spacing: ${metrics.letterSpacing}px;
  --si-text-field-fill: ${config.variant === "grouped" ? palette.groupedFill : config.variant === "compact" ? palette.compactFill : "transparent"};
  --si-text-field-separator: ${palette.separator};
  --si-text-field-text: ${palette.text};
  --si-text-field-placeholder: ${palette.placeholder};
}`;
}
var TEXT_FIELD_TOKEN_CATALOG = Object.freeze([
  {
    category: "Geometry",
    figmaVariable: "Grouped Fields Container",
    figmaNodeId: "63:3997",
    lightValue: "272\xD7104px \xB7 r:26px (smoothing 0.6)",
    darkValue: "272\xD7104px \xB7 r:26px (smoothing 0.6)",
    note: "Dual 52px stacked rows with overflow clip and 19px bottom spacing"
  },
  {
    category: "Geometry",
    figmaVariable: "List-Row Field Dimensions",
    figmaNodeId: "63:4009",
    lightValue: "402\xD752px \xB7 r:0px",
    darkValue: "402\xD752px \xB7 r:0px",
    note: "Full-width borderless row field for sheets and grouped forms"
  },
  {
    category: "Insets & Variants",
    figmaVariable: "Global/Height & Global/Radius",
    figmaNodeId: "63:4014",
    lightValue: "120\xD724px \xB7 r:6px",
    darkValue: "120\xD724px \xB7 r:6px",
    note: "Compact desktop bezel bound to Global/Height (24) & Global/Radius (6)"
  },
  {
    category: "Insets & Variants",
    figmaVariable: "Fields/Inset - Left & Right",
    figmaNodeId: "63:4014",
    lightValue: "8px L / 8px R (16px on 52px rows)",
    darkValue: "8px L / 8px R (16px on 52px rows)",
    note: "Horizontal content inset for compact (8px) and iOS rows (16px)"
  },
  {
    category: "Colors",
    figmaVariable: "Fills/Secondary",
    figmaNodeId: "13276:77",
    lightValue: "rgba(120, 120, 128, 0.16)",
    darkValue: "rgba(120, 120, 128, 0.32)",
    note: "Grouped Text Field capsule background fill"
  },
  {
    category: "Colors",
    figmaVariable: "Separators/Vibrant",
    figmaNodeId: "13276:99",
    lightValue: "#E6E6E6",
    darkValue: "rgba(255, 255, 255, 0.14)",
    note: "1px top hairline divider inside grouped and list-row fields"
  },
  {
    category: "Colors",
    figmaVariable: "Labels/Primary",
    figmaNodeId: "13276:46",
    lightValue: "#000000",
    darkValue: "#FFFFFF",
    note: "Entered value ink color (State: Value Entered)"
  },
  {
    category: "Colors",
    figmaVariable: "Labels/Tertiary",
    figmaNodeId: "13279:5",
    lightValue: "rgba(60, 60, 67, 0.30)",
    darkValue: "rgba(235, 235, 245, 0.30)",
    note: "Placeholder text ink color (State: Placeholder)"
  },
  {
    category: "Colors",
    figmaVariable: "Compact Border Shadow & Fill",
    figmaNodeId: "63:4014",
    lightValue: "#FFFFFF + 0 0 0 1px rgba(0,0,0,0.08)",
    darkValue: "rgba(255,255,255,0.08) + 0 0 0 1px rgba(255,255,255,0.14)",
    note: "Crisp desktop 1px spread drop shadow border + white fill"
  },
  {
    category: "Typography",
    figmaVariable: "Value Text Style (52px Rows)",
    figmaNodeId: "63:3997",
    lightValue: "SF Pro 17/20px \xB7 w510 \xB7 -0.43px",
    darkValue: "SF Pro 17/20px \xB7 w510 \xB7 -0.43px",
    note: "Medium 510 weight matching iOS Alert & Grouped Text Field input rows"
  },
  {
    category: "Typography",
    figmaVariable: "Value Text Style (Compact)",
    figmaNodeId: "63:4014",
    lightValue: "SF Pro 13/16px \xB7 w400 \xB7 -0.08px",
    darkValue: "SF Pro 13/16px \xB7 w400 \xB7 -0.08px",
    note: "Desktop compact input scale matching 24px control height"
  }
]);

// src/design-system/toolbars/toolbarsTokens.ts
var FIGMA_TOOLBAR_GLASS_MATERIAL = Object.freeze({
  light: Object.freeze({
    cornerRadius: 1e3,
    cornerSmoothing: 0.6000000238418579,
    backdropFilter: "blur(6px) saturate(1.735)",
    fills: Object.freeze([
      { color: "rgb(0, 0, 0)", opacity: 0.25, blendMode: "normal" },
      { color: "rgb(255, 255, 255)", opacity: 0.25, blendMode: "normal" },
      { color: "#444444", opacity: 0.6000000238418579, blendMode: "plus-lighter" },
      { color: "#F8F8F8", opacity: 0.20000000298023224, blendMode: "luminosity" }
    ]),
    dropShadows: Object.freeze([
      "0px 8px 15px 0px rgba(0, 0, 0, 0.02)",
      "0px 0px 0px 0.5px #E8E8E8",
      "-1.25px 0px 0px -0.75px #D0D0D0",
      "1.25px 0px 0px -0.75px #D0D0D0"
    ]),
    innerShadows: Object.freeze([
      { shadow: "inset 0px 40px 30px -40px #E6E6E6", blendMode: "plus-darker" },
      { shadow: "inset 0px -40px 10px -40px #282828", blendMode: "plus-lighter" },
      { shadow: "inset 0px 40px 10px -40px #282828", blendMode: "plus-lighter" }
    ])
  }),
  dark: Object.freeze({
    cornerRadius: 1e3,
    cornerSmoothing: 0.6000000238418579,
    backdropFilter: "blur(6px) saturate(1.735)",
    fills: Object.freeze([
      { color: "rgb(28, 28, 30)", opacity: 0.65, blendMode: "normal" },
      { color: "rgb(56, 56, 60)", opacity: 0.28, blendMode: "plus-lighter" }
    ]),
    dropShadows: Object.freeze([
      "0px 8px 15px 0px rgba(0, 0, 0, 0.28)",
      "0px 0px 0px 0.5px rgba(255, 255, 255, 0.16)",
      "-1.25px 0px 0px -0.75px rgba(255, 255, 255, 0.12)",
      "1.25px 0px 0px -0.75px rgba(255, 255, 255, 0.12)"
    ]),
    innerShadows: Object.freeze([
      { shadow: "inset 0px 40px 30px -40px rgba(0, 0, 0, 0.35)", blendMode: "plus-darker" },
      { shadow: "inset 0px -40px 10px -40px rgba(255, 255, 255, 0.16)", blendMode: "plus-lighter" },
      { shadow: "inset 0px 40px 10px -40px rgba(255, 255, 255, 0.2)", blendMode: "plus-lighter" }
    ])
  })
});
var FIGMA_TOOLBAR_METRICS = Object.freeze({
  height: 36,
  cornerRadius: 1e3,
  button: Object.freeze({
    figmaNodeId: "65:1206",
    width: 36,
    height: 36,
    padding: 4,
    innerWidth: 28,
    innerHeight: 28,
    innerPaddingX: 4,
    innerRadius: 100,
    symbolWidth: 20,
    symbolHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510
  }),
  buttonGroup: Object.freeze({
    figmaNodeId: "65:1290",
    defaultWidth: 100,
    height: 36,
    padding: 4,
    gap: 4,
    innerHeight: 28,
    itemWidth: 28,
    itemHeight: 28,
    itemPaddingX: 4,
    itemRadius: 100,
    symbolWidth: 20,
    symbolHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510
  }),
  popupButton: Object.freeze({
    figmaNodeId: "65:1372",
    defaultWidth: 63,
    height: 36,
    paddingTop: 6.5,
    paddingBottom: 7.5,
    paddingLeft: 8,
    paddingRight: 8,
    gap: 2,
    labelHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
    indicatorWidth: 10,
    indicatorHeight: 22,
    indicatorWeight: 590
  }),
  pullDownButton: Object.freeze({
    figmaNodeId: "65:1446",
    defaultWidth: 50,
    height: 36,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 8,
    paddingRight: 8,
    gap: 2,
    symbolWidth: 20,
    symbolHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
    indicatorWidth: 12,
    indicatorHeight: 22,
    indicatorWeight: 590
  }),
  segmentedControl: Object.freeze({
    figmaNodeId: "65:1554",
    defaultWidth: 145,
    height: 36,
    padding: 4,
    gap: 0,
    itemWidth: 32,
    itemHeight: 28,
    itemPaddingX: 4,
    itemRadius: 100,
    symbolWidth: 24,
    symbolHeight: 22,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: 510,
    separatorBoxWidth: 3,
    separatorBoxHeight: 20,
    separatorPadX: 1,
    separatorLineWidth: 1,
    separatorLineHeight: 20
  })
});
var FIGMA_TOOLBAR_COLORS = Object.freeze({
  light: Object.freeze({
    vibrantPrimary: "#1A1A1A",
    vibrantQuaternary: "#D9D9D9",
    selectedFill: "#E6E6E6",
    menuSolidBg: "#FFFFFF",
    menuActiveBg: "#0088FF",
    menuActiveFg: "#FFFFFF"
  }),
  dark: Object.freeze({
    vibrantPrimary: "#FFFFFF",
    vibrantQuaternary: "rgba(255, 255, 255, 0.2)",
    selectedFill: "rgba(255, 255, 255, 0.22)",
    menuSolidBg: "#1C1C1E",
    menuActiveBg: "#0A84FF",
    menuActiveFg: "#FFFFFF"
  })
});
var DEFAULT_TOOLBAR_GROUP_ITEMS = Object.freeze([
  { id: "tb-g-1", label: "Back", symbol: "command" },
  { id: "tb-g-2", label: "Edit", symbol: "sparkles" },
  { id: "tb-g-3", label: "Share", symbol: "share" }
]);
var DEFAULT_TOOLBAR_POPUP_OPTIONS = Object.freeze([
  { id: "label", label: "Label" },
  { id: "icons-only", label: "Icons Only" },
  { id: "icons-and-text", label: "Icons and Text" }
]);
var DEFAULT_TOOLBAR_PULLDOWN_OPTIONS = Object.freeze([
  { id: "new-tab", label: "New Item" },
  { id: "duplicate", label: "Duplicate" },
  { id: "export", label: "Export PDF" }
]);
var DEFAULT_TOOLBAR_SEGMENTED_ITEMS = Object.freeze([
  { id: "seg-1", label: "View 1", symbol: "command" },
  { id: "seg-2", label: "View 2", symbol: "sparkles" },
  { id: "seg-3", label: "View 3", symbol: "layers" },
  { id: "seg-4", label: "View 4", symbol: "sliders" }
]);
var FIGMA_TOOLBARS_DEFAULTS = Object.freeze({
  mode: "light",
  activeElement: "all",
  buttonSymbol: "command",
  buttonGroupItems: DEFAULT_TOOLBAR_GROUP_ITEMS.map((item) => ({ ...item })),
  popupValue: "label",
  popupOptions: DEFAULT_TOOLBAR_POPUP_OPTIONS.map((opt) => ({ ...opt })),
  pullDownSymbol: "command",
  pullDownOptions: DEFAULT_TOOLBAR_PULLDOWN_OPTIONS.map((opt) => ({ ...opt })),
  segmentedValue: "seg-3",
  segmentedItems: DEFAULT_TOOLBAR_SEGMENTED_ITEMS.map((item) => ({ ...item }))
});
function isToolbarSeparatorVisible(sepIndex, selectedIndex) {
  if (selectedIndex < 0) return true;
  return sepIndex !== selectedIndex - 1 && sepIndex !== selectedIndex;
}
function resolveToolbarButtonGroupWidth(count) {
  const safeCount = Math.max(1, count);
  const m = FIGMA_TOOLBAR_METRICS.buttonGroup;
  return m.padding * 2 + safeCount * m.itemWidth + (safeCount - 1) * m.gap;
}
function resolveToolbarSegmentedWidth(count) {
  const safeCount = Math.max(1, count);
  const m = FIGMA_TOOLBAR_METRICS.segmentedControl;
  return m.padding * 2 + safeCount * m.itemWidth + (safeCount - 1) * m.separatorBoxWidth;
}
var TOOLBARS_TOKEN_CATALOG = Object.freeze([
  {
    id: "tb-button",
    category: "Geometry",
    figmaProperty: "Toolbar Button (65:1206)",
    cssVar: "--si-tb-button-size",
    lightValue: "36\xD736px \xB7 pad:4px \xB7 inner 28\xD728px r:100",
    darkValue: "36\xD736px \xB7 pad:4px \xB7 inner 28\xD728px r:100",
    note: "Single icon toolbar orb with 20\xD722px SF Pro 510 symbol."
  },
  {
    id: "tb-button-group",
    category: "Geometry",
    figmaProperty: "Toolbar Button Group (65:1290)",
    cssVar: "--si-tb-group-gap",
    lightValue: "100\xD736px (3\xD728px + 4px gap + 4px pad)",
    darkValue: "100\xD736px (3\xD728px + 4px gap + 4px pad)",
    note: "Horizontal slot of 28\xD728px action buttons inside 36px Liquid Glass capsule."
  },
  {
    id: "tb-popup-button",
    category: "Geometry",
    figmaProperty: "Toolbar Pop-Up Button (65:1372)",
    cssVar: "--si-tb-popup-pad",
    lightValue: "63\xD736px \xB7 pad 6.5px 8px 7.5px 8px \xB7 gap 2px",
    darkValue: "63\xD736px \xB7 pad 6.5px 8px 7.5px 8px \xB7 gap 2px",
    note: "Label (13/22px SF Pro 510) + 10\xD722px chevron indicator (SF Pro 590)."
  },
  {
    id: "tb-pulldown-button",
    category: "Geometry",
    figmaProperty: "Toolbar Pull Down Button (65:1446)",
    cssVar: "--si-tb-pulldown-pad",
    lightValue: "50\xD736px \xB7 pad 0 8px \xB7 gap 2px",
    darkValue: "50\xD736px \xB7 pad 0 8px \xB7 gap 2px",
    note: "20\xD722px symbol (SF Pro 510) + 12\xD722px down chevron (SF Pro 590)."
  },
  {
    id: "tb-segmented",
    category: "Geometry",
    figmaProperty: "Toolbar Segmented Control (65:1554)",
    cssVar: "--si-tb-seg-width",
    lightValue: "145\xD736px \xB7 32\xD728px items \xB7 3\xD720px (1px) sep",
    darkValue: "145\xD736px \xB7 32\xD728px items \xB7 3\xD720px (1px) sep",
    note: "Hides adjacent 1\xD720px dividers when Next to Selected = True; active pill #E6E6E6."
  },
  {
    id: "tb-glass-blur",
    category: "Liquid Glass",
    figmaProperty: "Liquid Glass / Frost - Regular",
    cssVar: "--si-tb-glass-filter",
    lightValue: "blur(6px) \xB7 refract 0.7 \xB7 depth 30 \xB7 disp 0.2 \xB7 splay 0.2",
    darkValue: "blur(6px) \xB7 refract 0.7 \xB7 depth 30 \xB7 disp 0.2 \xB7 splay 0.2",
    note: "Exact 4-fill stack (0.25 black, 0.25 white, 0.6 #444444 dodge, 0.2 #F8F8F8 luminosity) + 3 inner shadows."
  },
  {
    id: "tb-drop-shadows",
    category: "Liquid Glass",
    figmaProperty: "Fill + Shadow (4311:12241)",
    cssVar: "--si-tb-shadow",
    lightValue: "0 8 15 rgba(0,0,0,0.02), 0 0 0 0.5 #E8E8E8, \xB11.25 0 0 -0.75 #D0D0D0",
    darkValue: "Calibrated dark shadow + hairline rim",
    note: "Exact four drop shadow vectors from Figma without extra glow."
  },
  {
    id: "tb-colors",
    category: "Color",
    figmaProperty: "Labels - Vibrant & Fills - Vibrant",
    cssVar: "--si-tb-fg / --si-tb-selected / --si-tb-sep",
    lightValue: "Primary #1A1A1A \xB7 Selected #E6E6E6 \xB7 Sep #D9D9D9",
    darkValue: "Primary #FFFFFF \xB7 Selected 22% \xB7 Sep 20%",
    note: "Uses plus-darker (LINEAR_BURN) compositing in Light mode."
  },
  {
    id: "tb-typography",
    category: "Typography",
    figmaProperty: "SF Pro 13px / 22px",
    cssVar: "--si-tb-font-size",
    lightValue: "13px / 22px \xB7 510 (Label/Symbol) \xB7 590 (Indicator)",
    darkValue: "13px / 22px \xB7 510 (Label/Symbol) \xB7 590 (Indicator)",
    note: "0px tracking across all XL toolbar controls."
  }
]);
function generateToolbarsJsx(config) {
  const modeProp = config.mode !== "light" ? ` mode="${config.mode}"` : "";
  if (config.activeElement === "button") {
    return `import { ToolbarButton } from 'slightly-ios';

export function ExampleToolbarButton() {
  return <ToolbarButton symbol="${config.buttonSymbol}"${modeProp} onClick={() => {}} />;
}`;
  }
  if (config.activeElement === "button-group") {
    return `import { ToolbarButtonGroup } from 'slightly-ios';

export function ExampleToolbarButtonGroup() {
  return (
    <ToolbarButtonGroup${modeProp}
      items={${JSON.stringify(
      config.buttonGroupItems.map((i) => ({ id: i.id, label: i.label, symbol: i.symbol }))
    )}}
      onSelect={(item) => console.log('Toolbar action:', item.label)}
    />
  );
}`;
  }
  if (config.activeElement === "pop-up-button") {
    return `import { useState } from 'react';
import { ToolbarPopupButton } from 'slightly-ios';

export function ExampleToolbarPopupButton() {
  const [value, setValue] = useState(${JSON.stringify(config.popupValue)});

  return (
    <ToolbarPopupButton${modeProp}
      value={value}
      onChange={setValue}
      options={${JSON.stringify(config.popupOptions)}}
    />
  );
}`;
  }
  if (config.activeElement === "pull-down-button") {
    return `import { ToolbarPullDownButton } from 'slightly-ios';

export function ExampleToolbarPullDownButton() {
  return (
    <ToolbarPullDownButton${modeProp}
      symbol="${config.pullDownSymbol}"
      options={${JSON.stringify(config.pullDownOptions)}}
      onSelect={(option) => console.log('Pull down action:', option.label)}
    />
  );
}`;
  }
  if (config.activeElement === "segmented-control") {
    return `import { useState } from 'react';
import { ToolbarSegmentedControl } from 'slightly-ios';

export function ExampleToolbarSegmentedControl() {
  const [value, setValue] = useState(${JSON.stringify(config.segmentedValue)});

  return (
    <ToolbarSegmentedControl${modeProp}
      value={value}
      onChange={setValue}
      items={${JSON.stringify(
      config.segmentedItems.map((i) => ({ id: i.id, label: i.label, symbol: i.symbol }))
    )}}
    />
  );
}`;
  }
  return `import { useState } from 'react';
import {
  ToolbarButton,
  ToolbarButtonGroup,
  ToolbarPopupButton,
  ToolbarPullDownButton,
  ToolbarSegmentedControl,
} from 'slightly-ios';

export function ExampleToolbarCluster() {
  const [popupValue, setPopupValue] = useState(${JSON.stringify(config.popupValue)});
  const [segmentValue, setSegmentValue] = useState(${JSON.stringify(config.segmentedValue)});

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToolbarButton symbol="${config.buttonSymbol}"${modeProp} />
      <ToolbarButtonGroup${modeProp} />
      <ToolbarPopupButton${modeProp} value={popupValue} onChange={setPopupValue} />
      <ToolbarPullDownButton${modeProp} symbol="${config.pullDownSymbol}" />
      <ToolbarSegmentedControl${modeProp} value={segmentValue} onChange={setSegmentValue} />
    </div>
  );
}`;
}
function generateToolbarsCssTokens(config) {
  const m = FIGMA_TOOLBAR_METRICS;
  const c = FIGMA_TOOLBAR_COLORS[config.mode];
  const glass = FIGMA_TOOLBAR_GLASS_MATERIAL[config.mode];
  return `/* Slightly iOS Toolbars \u2014 Figma 65:1206 \xB7 65:1290 \xB7 65:1372 \xB7 65:1446 \xB7 65:1554 (${config.mode}) */
:root {
  --si-tb-height: ${m.height}px;
  --si-tb-radius: ${m.cornerRadius}px;
  --si-tb-pad: ${m.button.padding}px;
  --si-tb-item-height: ${m.button.innerHeight}px;
  --si-tb-item-radius: ${m.button.innerRadius}px;
  --si-tb-font-size: ${m.button.fontSize}px;
  --si-tb-line-height: ${m.button.lineHeight}px;
  --si-tb-font-weight: ${m.button.fontWeight};
  --si-tb-fg: ${c.vibrantPrimary};
  --si-tb-selected-bg: ${c.selectedFill};
  --si-tb-separator-bg: ${c.vibrantQuaternary};
  --si-tb-glass-filter: ${glass.backdropFilter};
  --si-tb-shadow: ${glass.dropShadows.join(", ")};
}`;
}

// src/design-system/menu/menuTokens.ts
var FIGMA_MENU_METRICS = Object.freeze({
  width: 244,
  defaultHeight: 284,
  paddingTop: 5,
  paddingRight: 12,
  paddingBottom: 5,
  paddingLeft: 12,
  gap: 0,
  cornerRadius: 12,
  innerWidth: 220,
  itemHeight: 24,
  itemGap: 8,
  symbolBoxWidth: 12,
  symbolBoxHeight: 24,
  shortcutKeyWidth: 12,
  shortcutKeyHeight: 16,
  shortcutGap: 1,
  separatorHeight: 11,
  separatorLineWidth: 222.666,
  separatorLineOffsetX: -1.333,
  separatorLineTop: 5,
  headerHeight: 25,
  headerTop: 5,
  hoverBgWidth: 234,
  hoverBgOffsetX: -7,
  hoverBgRadius: 8,
  chevronBoxWidth: 12,
  chevronBoxHeight: 24,
  fontSize: 13,
  lineHeight: 16,
  itemFontWeight: 510,
  headerFontWeight: 700,
  chevronFontWeight: 700
});
var FIGMA_MENU_GLASS_MATERIAL = {
  light: {
    cornerRadius: 12,
    backdropFilter: "blur(25px) saturate(1.735)",
    fills: [
      { color: "rgb(217, 217, 217)", opacity: 0.55, blendMode: "luminosity" },
      { color: "rgb(217, 217, 217)", opacity: 0.4, blendMode: "normal" }
    ],
    dropShadows: [
      "0 8px 48px 0 rgba(0, 0, 0, 0.25)",
      "0 0 0 0.5px rgb(219, 219, 219)",
      "-1.25px 0 0 -0.75px rgb(219, 219, 219)",
      "1.25px 0 0 -0.75px rgb(219, 219, 219)"
    ],
    innerShadows: [
      { shadow: "inset 0 0 0 0.5px rgb(38, 38, 38)", blendMode: "plus-lighter" },
      { shadow: "inset 0 -40px 10px -40px rgb(13, 13, 13)", blendMode: "plus-lighter" },
      { shadow: "inset 0 40px 10px -40px rgb(13, 13, 13)", blendMode: "plus-lighter" }
    ]
  },
  dark: {
    cornerRadius: 12,
    backdropFilter: "blur(25px) saturate(1.735)",
    fills: [
      { color: "rgb(44, 44, 46)", opacity: 0.62, blendMode: "luminosity" },
      { color: "rgb(34, 34, 36)", opacity: 0.54, blendMode: "normal" }
    ],
    dropShadows: [
      "0 10px 48px 0 rgba(0, 0, 0, 0.52)",
      "0 0 0 0.5px rgba(255, 255, 255, 0.14)"
    ],
    innerShadows: [
      { shadow: "inset 0 0 0 0.5px rgba(255, 255, 255, 0.18)", blendMode: "plus-lighter" },
      { shadow: "inset 0 40px 10px -40px rgba(255, 255, 255, 0.12)", blendMode: "plus-lighter" }
    ]
  }
};
var FIGMA_MENU_COLORS = {
  light: {
    vibrantPrimary: "#1A1A1A",
    vibrantSecondary: "#727272",
    vibrantTertiary: "#BFBFBF",
    separatorFill: "#E6E6E6",
    hoverBgFill: "#E6E6E6",
    submenuPanelBg: "rgba(235, 235, 235, 0.94)"
  },
  dark: {
    vibrantPrimary: "#FFFFFF",
    vibrantSecondary: "rgba(235, 235, 245, 0.62)",
    vibrantTertiary: "rgba(235, 235, 245, 0.34)",
    separatorFill: "rgba(255, 255, 255, 0.14)",
    hoverBgFill: "rgba(255, 255, 255, 0.14)",
    submenuPanelBg: "rgba(42, 42, 44, 0.94)"
  }
};
var DEFAULT_MENU_ENTRIES = [
  { type: "item", id: "cut", label: "Cut", shortcut: "\u2318X", showShortcut: true, state: "idle" },
  { type: "item", id: "copy", label: "Copy", shortcut: "\u2318C", showShortcut: true, state: "idle" },
  { type: "item", id: "paste", label: "Paste", shortcut: "\u2318V", showShortcut: true, state: "idle" },
  {
    type: "item",
    id: "duplicate",
    label: "Duplicate",
    shortcut: "\u2318D",
    showShortcut: true,
    state: "idle"
  },
  { type: "separator", id: "sep-1" },
  { type: "header", id: "header-1", label: "Header" },
  {
    type: "item",
    id: "item-symbol",
    label: "Item with Symbol",
    symbol: "command",
    showSymbol: true,
    preserveSymbolSpace: true,
    showShortcut: false,
    state: "idle"
  },
  { type: "separator", id: "sep-2" },
  {
    type: "item",
    id: "copy-style",
    label: "Copy Style",
    shortcut: "\u2318C",
    showShortcut: true,
    state: "idle"
  },
  {
    type: "item",
    id: "paste-style",
    label: "Paste Style",
    shortcut: "\u2318V",
    showShortcut: true,
    state: "disabled"
  },
  {
    type: "item",
    id: "all-shortcuts",
    label: "All Shortcuts",
    shortcut: "\u2318A",
    showShortcut: true,
    state: "idle"
  },
  { type: "separator", id: "sep-3" },
  {
    type: "submenu",
    id: "cities",
    label: "Cities",
    state: "hover",
    items: [
      { id: "sf", label: "San Francisco", shortcut: "\u23181" },
      { id: "cupertino", label: "Cupertino", shortcut: "\u23182" },
      { id: "tokyo", label: "Tokyo", shortcut: "\u23183" },
      { id: "london", label: "London", shortcut: "\u23184" }
    ]
  }
];
var FIGMA_MENU_DEFAULTS = {
  mode: "light",
  width: FIGMA_MENU_METRICS.width,
  entries: DEFAULT_MENU_ENTRIES.map(
    (entry) => entry.type === "submenu" ? { ...entry, items: entry.items.map((item) => ({ ...item })) } : { ...entry }
  )
};
var MENU_TOKEN_CATALOG = [
  {
    figmaVariable: "Menu / Container",
    category: "Layout",
    figmaValue: "244 \xD7 284px \xB7 pad 5/12 \xB7 gap 0",
    propOrCss: "width: 244px; padding: 5px 12px",
    notes: "Fixed 244px width, hugs 220px wide Items slot with 5px top/bottom padding."
  },
  {
    figmaVariable: "BG / Fill + Shadow",
    category: "Glass",
    figmaValue: "r 12px \xB7 #D9D9D9 (0.55 lum / 0.40 norm)",
    propOrCss: "border-radius: 12px; box-shadow: 0 8px 48px rgba(0,0,0,0.25)",
    notes: "Two layered #D9D9D9 fills plus 48px drop shadow and 3 #DBDBDB rim shadows."
  },
  {
    figmaVariable: "BG / Glass Effect",
    category: "Glass",
    figmaValue: "GLASS radius 25px \xB7 3 plus-lighter insets",
    propOrCss: "backdrop-filter: blur(25px) saturate(1.735)",
    notes: "Uses exact visible inner shadows (#262626 0.5px, #0D0D0D top/bottom); hidden shadow omitted."
  },
  {
    figmaVariable: "Menu/Height & Width - Symbol",
    category: "Items",
    figmaValue: "24px height \xB7 12\xD724px symbol \xB7 8px gap",
    propOrCss: "--si-menu-row-height: 24px",
    notes: "Compact macOS pull-down row rhythm with 8px gap between symbol, label, and shortcut."
  },
  {
    figmaVariable: "Menu/Font Size",
    category: "Typography",
    figmaValue: "13px \xB7 SF Pro 510 (Items) / 700 (Header)",
    propOrCss: "font-size: 13px; line-height: 16px",
    notes: "Shortcuts use 12\xD716px cells with 1px gap in Tertiary #BFBFBF."
  },
  {
    figmaVariable: "Separators & Hover BG",
    category: "Color",
    figmaValue: "#E6E6E6 linear-burn (222.67\xD71px / 234\xD724px r 8px)",
    propOrCss: "background-color: #E6E6E6",
    notes: "Separators overhang 1.333px horizontally; hover pill overhangs 7px horizontally."
  }
];
function clampMenuWidth(width) {
  if (!Number.isFinite(width)) return FIGMA_MENU_METRICS.width;
  return Math.round(Math.max(196, Math.min(360, width)));
}
function splitMenuShortcutTokens(shortcut) {
  if (!shortcut) return [];
  return Array.from(shortcut.trim()).filter((ch) => ch.trim().length > 0);
}
function addMenuDemoItem(entries) {
  const nextIndex = entries.filter((e) => e.type === "item").length + 1;
  return [
    ...entries,
    {
      type: "item",
      id: `menu-item-${Date.now()}-${nextIndex}`,
      label: `Action ${nextIndex}`,
      shortcut: `\u2318${nextIndex <= 9 ? nextIndex : "K"}`,
      showShortcut: true,
      state: "idle"
    }
  ];
}
function addMenuSeparator(entries) {
  return [
    ...entries,
    {
      type: "separator",
      id: `sep-${Date.now()}`
    }
  ];
}
function updateMenuRow(entries, id, patch) {
  return entries.map((entry) => {
    if (entry.id !== id || entry.type === "separator") return entry;
    return { ...entry, ...patch };
  });
}
function removeMenuRow(entries, id) {
  return entries.filter((entry) => entry.id !== id);
}
function moveMenuRow(entries, id, direction) {
  const idx = entries.findIndex((e) => e.id === id);
  if (idx === -1) return entries;
  const target = direction === "up" ? idx - 1 : idx + 1;
  if (target < 0 || target >= entries.length) return entries;
  const copy = [...entries];
  const [moved] = copy.splice(idx, 1);
  copy.splice(target, 0, moved);
  return copy;
}
function generateMenuJsx(config = FIGMA_MENU_DEFAULTS) {
  const safeWidth = clampMenuWidth(config.width);
  const props = [];
  if (config.mode !== "light") props.push(`mode="${config.mode}"`);
  if (safeWidth !== FIGMA_MENU_METRICS.width) props.push(`width={${safeWidth}}`);
  const entriesCode = JSON.stringify(config.entries, null, 2).split("\n").map((line) => `      ${line}`).join("\n");
  return `import { Menu } from 'slightly-ios';

export function EditorMenu() {
  return (
    <Menu${props.length ? `
      ${props.join("\n      ")}` : ""}
      entries={
${entriesCode}
      }
      onSelect={(event) => console.log('Selected:', event.label)}
    />
  );
}`;
}
function generateMenuCssTokens(config = FIGMA_MENU_DEFAULTS) {
  const safeWidth = clampMenuWidth(config.width);
  const colors = FIGMA_MENU_COLORS[config.mode];
  const mat = FIGMA_MENU_GLASS_MATERIAL[config.mode];
  return `:root {
  --si-menu-width: ${safeWidth}px;
  --si-menu-padding-y: ${FIGMA_MENU_METRICS.paddingTop}px;
  --si-menu-padding-x: ${FIGMA_MENU_METRICS.paddingLeft}px;
  --si-menu-radius: ${mat.cornerRadius}px;
  --si-menu-backdrop-filter: ${mat.backdropFilter};
  --si-menu-row-height: ${FIGMA_MENU_METRICS.itemHeight}px;
  --si-menu-separator-height: ${FIGMA_MENU_METRICS.separatorHeight}px;
  --si-menu-header-height: ${FIGMA_MENU_METRICS.headerHeight}px;
  --si-menu-hover-radius: ${FIGMA_MENU_METRICS.hoverBgRadius}px;
  --si-menu-text-primary: ${colors.vibrantPrimary};
  --si-menu-text-secondary: ${colors.vibrantSecondary};
  --si-menu-text-tertiary: ${colors.vibrantTertiary};
  --si-menu-separator: ${colors.separatorFill};
  --si-menu-hover-bg: ${colors.hoverBgFill};
}`;
}

// src/design-system/tokens.ts
var SLIGHTLY_IOS_COMPONENTS = Object.freeze([
  "action-sheet",
  "context-menu",
  "slider",
  "toggle-switch",
  "tab-bar",
  "typography",
  "segmented-control",
  "window",
  "button",
  "scrollbar",
  "combo-box",
  "search-bar",
  "stepper",
  "popup-button",
  "selection-controls",
  "notification",
  "spinner",
  "progress-bar",
  "tooltip",
  "popover",
  "sheet",
  "alert",
  "color-scheme",
  "text-field",
  "toolbars",
  "menu"
]);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ALERT_TOKEN_CATALOG,
  BUTTON_ACCENT_COLORS,
  BUTTON_DESTRUCTIVE_COLOR,
  BUTTON_SIZE_METRICS,
  BUTTON_TOKEN_CATALOG,
  COLOR_SCHEME_TOKEN_CATALOG,
  COMBO_BOX_TOKEN_CATALOG,
  CONTEXT_MENU_TOKEN_CATALOG,
  DEFAULT_CHECKBOX_ITEMS,
  DEFAULT_COMBO_BOX_OPTIONS,
  DEFAULT_CUSTOM_WINDOW_BOUNDS,
  DEFAULT_MENU_ENTRIES,
  DEFAULT_POPUP_BUTTON_OPTIONS,
  DEFAULT_RADIO_OPTIONS,
  DEFAULT_TOOLBAR_GROUP_ITEMS,
  DEFAULT_TOOLBAR_POPUP_OPTIONS,
  DEFAULT_TOOLBAR_PULLDOWN_OPTIONS,
  DEFAULT_TOOLBAR_SEGMENTED_ITEMS,
  FIGMA_ACTION_SHEET_DEFAULTS,
  FIGMA_ALERT_COLORS,
  FIGMA_ALERT_DEFAULTS,
  FIGMA_ALERT_DIMENSIONS,
  FIGMA_BUTTON_ARCHETYPES,
  FIGMA_BUTTON_DEFAULTS,
  FIGMA_BUTTON_GLASS_DEFAULTS,
  FIGMA_COLOR_SCHEME_DEFAULTS,
  FIGMA_COLOR_SCHEME_FRAME_ID,
  FIGMA_COLOR_SCHEME_GROUPS,
  FIGMA_COLOR_SCHEME_PALETTE,
  FIGMA_COLOR_SCHEME_TOKENS,
  FIGMA_COMBO_BOX_COLORS,
  FIGMA_COMBO_BOX_DEFAULTS,
  FIGMA_COMBO_BOX_DIMENSIONS,
  FIGMA_COMBO_BOX_GLASS_DEFAULTS,
  FIGMA_CONTEXT_MENU_DEFAULTS,
  FIGMA_GLASS_DEFAULTS,
  FIGMA_MENU_COLORS,
  FIGMA_MENU_DEFAULTS,
  FIGMA_MENU_GLASS_MATERIAL,
  FIGMA_MENU_METRICS,
  FIGMA_NOTIFICATION_COLORS,
  FIGMA_NOTIFICATION_DEFAULTS,
  FIGMA_NOTIFICATION_DIMENSIONS,
  FIGMA_NOTIFICATION_GLASS_DEFAULTS,
  FIGMA_POPOVER_COLORS,
  FIGMA_POPOVER_DEFAULTS,
  FIGMA_POPOVER_DIMENSIONS,
  FIGMA_POPUP_BUTTON_ARCHETYPES,
  FIGMA_POPUP_BUTTON_COLORS,
  FIGMA_POPUP_BUTTON_DEFAULTS,
  FIGMA_POPUP_BUTTON_GLASS_DEFAULTS,
  FIGMA_PROGRESS_BAR_COLORS,
  FIGMA_PROGRESS_BAR_DEFAULTS,
  FIGMA_PROGRESS_BAR_DIMENSIONS,
  FIGMA_SCROLLBAR_ARCHETYPES,
  FIGMA_SCROLLBAR_COLORS,
  FIGMA_SCROLLBAR_DEFAULTS,
  FIGMA_SCROLLBAR_DIMENSIONS,
  FIGMA_SEARCH_BAR_ARCHETYPES,
  FIGMA_SEARCH_BAR_COLORS,
  FIGMA_SEARCH_BAR_DEFAULTS,
  FIGMA_SEARCH_BAR_GLASS_DEFAULTS,
  FIGMA_SEGMENTED_CONTROL_COLORS,
  FIGMA_SEGMENTED_CONTROL_DEFAULTS,
  FIGMA_SELECTION_CONTROLS_COLORS,
  FIGMA_SELECTION_CONTROLS_DEFAULTS,
  FIGMA_SELECTION_CONTROLS_DIMENSIONS,
  FIGMA_SF_PRO_STACK,
  FIGMA_SHEET_COLORS,
  FIGMA_SHEET_DEFAULTS,
  FIGMA_SHEET_DIMENSIONS,
  FIGMA_SLIDER_DEFAULTS,
  FIGMA_SPINNER_COLORS,
  FIGMA_SPINNER_DEFAULTS,
  FIGMA_STEPPER_ARCHETYPES,
  FIGMA_STEPPER_COLORS,
  FIGMA_STEPPER_DEFAULTS,
  FIGMA_STEPPER_GLASS_DEFAULTS,
  FIGMA_TAB_BAR_DEFAULTS,
  FIGMA_TAB_BAR_GLASS_DEFAULTS,
  FIGMA_TEXT_FIELD_ARCHETYPES,
  FIGMA_TEXT_FIELD_COLORS,
  FIGMA_TEXT_FIELD_DEFAULTS,
  FIGMA_TOGGLE_SWITCH_DEFAULTS,
  FIGMA_TOKEN_CATALOG,
  FIGMA_TOOLBARS_DEFAULTS,
  FIGMA_TOOLBAR_COLORS,
  FIGMA_TOOLBAR_GLASS_MATERIAL,
  FIGMA_TOOLBAR_METRICS,
  FIGMA_TOOLTIP_COLORS,
  FIGMA_TOOLTIP_DEFAULTS,
  FIGMA_TOOLTIP_DIMENSIONS,
  FIGMA_TYPOGRAPHY_DEFAULTS,
  FIGMA_TYPOGRAPHY_SCALES,
  FIGMA_TYPOGRAPHY_STYLES,
  FIGMA_WINDOW_COLORS,
  FIGMA_WINDOW_DEFAULTS,
  FIGMA_WINDOW_DIMENSIONS,
  MENU_TOKEN_CATALOG,
  NOTIFICATION_TOKEN_CATALOG,
  POPOVER_TOKEN_CATALOG,
  POPUP_BUTTON_TOKEN_CATALOG,
  POPUP_BUTTON_VARIANT_METRICS,
  PROGRESS_BAR_ACCENTS,
  PROGRESS_BAR_TOKEN_CATALOG,
  SCROLLBAR_TOKEN_CATALOG,
  SEARCH_BAR_TOKEN_CATALOG,
  SEARCH_BAR_VARIANT_METRICS,
  SEGMENTED_CONTROL_SIZE_METRICS,
  SEGMENTED_CONTROL_TOKEN_CATALOG,
  SELECTION_ACCENT_COLORS,
  SELECTION_CONTROLS_TOKEN_CATALOG,
  SHEET_TOKEN_CATALOG,
  SLIDER_ACCENT_COLORS,
  SLIDER_SYMBOL_PRESETS,
  SLIDER_TOKEN_CATALOG,
  SLIGHTLY_IOS_COMPONENTS,
  SPINNER_BLADE_OPACITIES,
  SPINNER_SIZE_METRICS,
  SPINNER_TOKEN_CATALOG,
  STEPPER_TOKEN_CATALOG,
  STEPPER_VARIANT_METRICS,
  TAB_BAR_TOKEN_CATALOG,
  TEXT_FIELD_TOKEN_CATALOG,
  TEXT_FIELD_VARIANT_METRICS,
  TOGGLE_ACCENT_COLORS,
  TOGGLE_SWITCH_TOKEN_CATALOG,
  TOOLBARS_TOKEN_CATALOG,
  TOOLTIP_TOKEN_CATALOG,
  TYPOGRAPHY_TOKEN_CATALOG,
  WINDOW_TOKEN_CATALOG,
  addActionItem,
  addAlertAction,
  addCheckboxItem,
  addComboBoxOption,
  addMenuDemoItem,
  addMenuEntry,
  addMenuSeparator,
  addPopupOption,
  addRadioOption,
  addSegmentOption,
  addTabItem,
  clampAlertRadius,
  clampAlertWidth,
  clampButtonLabel,
  clampColorSchemeSwatchSize,
  clampComboBoxWidth,
  clampMenuWidth,
  clampNotificationRadius,
  clampNotificationStack,
  clampNotificationWidth,
  clampPopoverDimension,
  clampPopoverRadius,
  clampPopupButtonWidth,
  clampProgressValue,
  clampProgressWidth,
  clampScrollbarLength,
  clampScrollbarPageScale,
  clampScrollbarProgress,
  clampSearchBarWidth,
  clampSegmentWidth,
  clampSelectionSpacing,
  clampSheetHeight,
  clampSheetRadius,
  clampSheetWidth,
  clampSliderValue,
  clampStepperValue,
  clampStepperWidth,
  clampTextFieldWidth,
  clampTooltipDelay,
  clampTypographyScaleFactor,
  clampWindowHeight,
  clampWindowRadius,
  clampWindowWidth,
  computeContrastRatio,
  computeScrollbarGeometry,
  computeScrollbarThumbMetrics,
  filterColorSchemeTokens,
  filterComboBoxOptions,
  filterTypographyStyles,
  formatColorTokenValue,
  formatLetterSpacing,
  formatScrollbarPageLabel,
  formatScrollbarPositionLabel,
  generateActionSheetCssTokens,
  generateActionSheetJsx,
  generateAlertCssTokens,
  generateAlertJsx,
  generateButtonCssTokens,
  generateButtonJsx,
  generateColorSchemeCssVariables,
  generateColorSchemeJsx,
  generateComboBoxCssTokens,
  generateComboBoxJsx,
  generateContextMenuCssTokens,
  generateContextMenuJsx,
  generateMenuCssTokens,
  generateMenuJsx,
  generateNotificationCssTokens,
  generateNotificationJsx,
  generatePopoverCssTokens,
  generatePopoverJsx,
  generatePopupButtonCssTokens,
  generatePopupButtonJsx,
  generateProgressBarCssTokens,
  generateProgressBarJsx,
  generateScrollbarCssTokens,
  generateScrollbarJsx,
  generateSearchBarCssTokens,
  generateSearchBarJsx,
  generateSegmentedControlCssTokens,
  generateSegmentedControlJsx,
  generateSelectionControlsCssTokens,
  generateSelectionControlsJsx,
  generateSheetCssTokens,
  generateSheetJsx,
  generateSliderCssTokens,
  generateSliderJsx,
  generateSpinnerCssTokens,
  generateSpinnerJsx,
  generateStepperCssTokens,
  generateStepperJsx,
  generateTabBarCssTokens,
  generateTabBarJsx,
  generateTextFieldCssTokens,
  generateTextFieldJsx,
  generateToggleSwitchCssTokens,
  generateToggleSwitchJsx,
  generateToolbarsCssTokens,
  generateToolbarsJsx,
  generateTooltipCssTokens,
  generateTooltipJsx,
  generateTypographyCssTokens,
  generateTypographyJsx,
  generateWindowCssTokens,
  generateWindowJsx,
  getAvailableVariantsForScale,
  getColorSchemeGroup,
  getColorSchemeToken,
  getSpinnerBladeGeometries,
  getStepPrecision,
  getTypographyCssStyle,
  getTypographyScaleSpec,
  getTypographyStyle,
  getWcagGrade,
  hasCustomButtonGlass,
  hasCustomGlassTokens,
  hasCustomTabBarGlass,
  isGlassButtonStyle,
  isToolbarSeparatorVisible,
  mapFigmaGlassToLiquidGlass,
  mapFigmaGlassToNativeBlur,
  moveActionItem,
  moveAlertAction,
  moveComboBoxOption,
  moveMenuEntry,
  moveMenuRow,
  movePopupOption,
  moveSegmentOption,
  moveTabItem,
  progressToPercent,
  removeActionItem,
  removeAlertAction,
  removeCheckboxItem,
  removeComboBoxOption,
  removeMenuEntry,
  removeMenuRow,
  removePopupOption,
  removeRadioOption,
  removeSegmentOption,
  removeTabItem,
  resolveButtonAccentColors,
  resolveCheckboxNextState,
  resolveColorSchemeValue,
  resolveNextHighlightIndex,
  resolveNextPopupOptionIndex,
  resolveNextRadioOptionId,
  resolveScrollbarProgressFromPointer,
  resolveSearchBarTotalWidth,
  resolveSegmentIndexFromRatio,
  resolveTextFieldContainerHeight,
  resolveTextFieldVisualState,
  resolveToggleNextChecked,
  resolveToolbarButtonGroupWidth,
  resolveToolbarSegmentedWidth,
  resolveTypographyColorValue,
  resolveVariantForScale,
  resolveWindowSize,
  rgbaToCssString,
  rgbaToHex,
  roundToStepPrecision,
  setSegmentCount,
  setTabBarCount,
  sliderValueToPercent,
  snapSliderValue,
  splitMenuShortcutTokens,
  stepStepperValue,
  toggleCheckboxItem,
  updateActionItem,
  updateAlertAction,
  updateComboBoxOption,
  updateControlAction,
  updateMenuEntry,
  updateMenuRow,
  updatePopupOption,
  updateSegmentOption,
  updateTabItem
});
//# sourceMappingURL=tokens.cjs.map
