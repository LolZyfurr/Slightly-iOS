/* Slightly iOS Design System v1.0.0 | https://github.com/YOUR_GITHUB_USER/slightly-ios */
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

// src/design-system/index.ts
var index_exports = {};
__export(index_exports, {
  ActionSheet: () => ActionSheet,
  ActionSheetModal: () => ActionSheetModal,
  CONTEXT_MENU_ICONS: () => CONTEXT_MENU_ICONS,
  CONTEXT_MENU_TOKEN_CATALOG: () => CONTEXT_MENU_TOKEN_CATALOG,
  ContextMenu: () => ContextMenu,
  ContextMenuOverlay: () => ContextMenuOverlay,
  FIGMA_ACTION_SHEET_DEFAULTS: () => FIGMA_ACTION_SHEET_DEFAULTS,
  FIGMA_CONTEXT_MENU_DEFAULTS: () => FIGMA_CONTEXT_MENU_DEFAULTS,
  FIGMA_GLASS_DEFAULTS: () => FIGMA_GLASS_DEFAULTS,
  FIGMA_SEGMENTED_CONTROL_COLORS: () => FIGMA_SEGMENTED_CONTROL_COLORS,
  FIGMA_SEGMENTED_CONTROL_DEFAULTS: () => FIGMA_SEGMENTED_CONTROL_DEFAULTS,
  FIGMA_SF_PRO_STACK: () => FIGMA_SF_PRO_STACK,
  FIGMA_SLIDER_DEFAULTS: () => FIGMA_SLIDER_DEFAULTS,
  FIGMA_TAB_BAR_DEFAULTS: () => FIGMA_TAB_BAR_DEFAULTS,
  FIGMA_TAB_BAR_GLASS_DEFAULTS: () => FIGMA_TAB_BAR_GLASS_DEFAULTS,
  FIGMA_TOGGLE_SWITCH_DEFAULTS: () => FIGMA_TOGGLE_SWITCH_DEFAULTS,
  FIGMA_TOKEN_CATALOG: () => FIGMA_TOKEN_CATALOG,
  FIGMA_TYPOGRAPHY_DEFAULTS: () => FIGMA_TYPOGRAPHY_DEFAULTS,
  FIGMA_TYPOGRAPHY_SCALES: () => FIGMA_TYPOGRAPHY_SCALES,
  FIGMA_TYPOGRAPHY_STYLES: () => FIGMA_TYPOGRAPHY_STYLES,
  FIGMA_WINDOW_COLORS: () => FIGMA_WINDOW_COLORS,
  FIGMA_WINDOW_DEFAULTS: () => FIGMA_WINDOW_DEFAULTS,
  FIGMA_WINDOW_DIMENSIONS: () => FIGMA_WINDOW_DIMENSIONS,
  LIQUID_GLASS_DEFAULTS: () => DEFAULTS,
  LIQUID_GLASS_ENGINE: () => engine,
  LiquidGlassSurface: () => LiquidGlassSurface,
  SEGMENTED_CONTROL_SIZE_METRICS: () => SEGMENTED_CONTROL_SIZE_METRICS,
  SEGMENTED_CONTROL_TOKEN_CATALOG: () => SEGMENTED_CONTROL_TOKEN_CATALOG,
  SLIDER_ACCENT_COLORS: () => SLIDER_ACCENT_COLORS,
  SLIDER_SYMBOL_PRESETS: () => SLIDER_SYMBOL_PRESETS,
  SLIDER_TOKEN_CATALOG: () => SLIDER_TOKEN_CATALOG,
  SLIGHTLY_IOS_COMPONENTS: () => SLIGHTLY_IOS_COMPONENTS,
  SegmentedControl: () => SegmentedControl,
  Slider: () => Slider,
  TAB_BAR_ICONS: () => TAB_BAR_ICONS,
  TAB_BAR_TOKEN_CATALOG: () => TAB_BAR_TOKEN_CATALOG,
  TOGGLE_ACCENT_COLORS: () => TOGGLE_ACCENT_COLORS,
  TOGGLE_SWITCH_TOKEN_CATALOG: () => TOGGLE_SWITCH_TOKEN_CATALOG,
  TYPOGRAPHY_TOKEN_CATALOG: () => TYPOGRAPHY_TOKEN_CATALOG,
  TabBar: () => TabBar,
  ToggleSwitch: () => ToggleSwitch,
  Typography: () => Typography,
  WINDOW_TOKEN_CATALOG: () => WINDOW_TOKEN_CATALOG,
  Window: () => Window,
  addActionItem: () => addActionItem,
  addMenuEntry: () => addMenuEntry,
  addSegmentOption: () => addSegmentOption,
  addTabItem: () => addTabItem,
  clampSegmentWidth: () => clampSegmentWidth,
  clampSliderValue: () => clampSliderValue,
  clampTypographyScaleFactor: () => clampTypographyScaleFactor,
  clampWindowHeight: () => clampWindowHeight,
  clampWindowRadius: () => clampWindowRadius,
  clampWindowWidth: () => clampWindowWidth,
  computeScrollbarThumbMetrics: () => computeScrollbarThumbMetrics,
  createGlass: () => createGlass,
  createSpring: () => createSpring,
  filterTypographyStyles: () => filterTypographyStyles,
  formatLetterSpacing: () => formatLetterSpacing,
  generateActionSheetCssTokens: () => generateActionSheetCssTokens,
  generateActionSheetJsx: () => generateActionSheetJsx,
  generateContextMenuCssTokens: () => generateContextMenuCssTokens,
  generateContextMenuJsx: () => generateContextMenuJsx,
  generateSegmentedControlCssTokens: () => generateSegmentedControlCssTokens,
  generateSegmentedControlJsx: () => generateSegmentedControlJsx,
  generateSliderCssTokens: () => generateSliderCssTokens,
  generateSliderJsx: () => generateSliderJsx,
  generateTabBarCssTokens: () => generateTabBarCssTokens,
  generateTabBarJsx: () => generateTabBarJsx,
  generateToggleSwitchCssTokens: () => generateToggleSwitchCssTokens,
  generateToggleSwitchJsx: () => generateToggleSwitchJsx,
  generateTypographyCssTokens: () => generateTypographyCssTokens,
  generateTypographyJsx: () => generateTypographyJsx,
  generateWindowCssTokens: () => generateWindowCssTokens,
  generateWindowJsx: () => generateWindowJsx,
  getAvailableVariantsForScale: () => getAvailableVariantsForScale,
  getTypographyCssStyle: () => getTypographyCssStyle,
  getTypographyScaleSpec: () => getTypographyScaleSpec,
  getTypographyStyle: () => getTypographyStyle,
  hasCustomGlassTokens: () => hasCustomGlassTokens,
  hasCustomTabBarGlass: () => hasCustomTabBarGlass,
  mapFigmaGlassToLiquidGlass: () => mapFigmaGlassToLiquidGlass,
  moveActionItem: () => moveActionItem,
  moveMenuEntry: () => moveMenuEntry,
  moveSegmentOption: () => moveSegmentOption,
  moveTabItem: () => moveTabItem,
  reducedMotion: () => reducedMotion,
  removeActionItem: () => removeActionItem,
  removeMenuEntry: () => removeMenuEntry,
  removeSegmentOption: () => removeSegmentOption,
  removeTabItem: () => removeTabItem,
  renderLensMap: () => renderLensMap,
  resolveSegmentIndexFromRatio: () => resolveSegmentIndexFromRatio,
  resolveToggleNextChecked: () => resolveToggleNextChecked,
  resolveTypographyColorValue: () => resolveTypographyColorValue,
  resolveVariantForScale: () => resolveVariantForScale,
  setSegmentCount: () => setSegmentCount,
  setTabBarCount: () => setTabBarCount,
  sliderValueToPercent: () => sliderValueToPercent,
  snapSliderValue: () => snapSliderValue,
  updateActionItem: () => updateActionItem,
  updateControlAction: () => updateControlAction,
  updateMenuEntry: () => updateMenuEntry,
  updateSegmentOption: () => updateSegmentOption,
  updateTabItem: () => updateTabItem
});
module.exports = __toCommonJS(index_exports);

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
function mapFigmaGlassToLiquidGlass(tokens, width, height, cornerRadius) {
  const safeW = Math.max(40, width);
  const safeH = Math.max(40, height);
  const minHalf = Math.min(safeW, safeH) / 2;
  const refractionNorm = clamp(tokens.refraction, 0, 1);
  const depthPx = clamp(tokens.depth, 0, 80);
  const splayNorm = clamp(tokens.splay, 0, 1);
  const dispersionNorm = clamp(tokens.dispersion, 0, 1);
  const frostPx = clamp(tokens.frost, 0, 40);
  const lightIntensityNorm = clamp(tokens.lightIntensity, 0, 1);
  const refractionPx = roundTo(clamp(refractionNorm * depthPx * 1.15, 0, 56), 2);
  const bezelFraction = roundTo(clamp(depthPx * (1 + splayNorm * 0.75) / minHalf, 0.08, 0.92), 3);
  const curvature = roundTo(clamp(4.6 - splayNorm * 2.4, 2, 6), 2);
  const ior = roundTo(clamp(1.38 + refractionNorm * 0.24, 1.1, 2), 3);
  const chroma = roundTo(clamp(dispersionNorm * 0.85, 0, 0.85), 3);
  const blur = roundTo(frostPx * 0.45, 2);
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
    specular,
    specularWidth: 2.2,
    lightAngle: roundTo(rawAngle, 1)
  };
}
function hasCustomGlassTokens(glass) {
  return glass.frost !== FIGMA_GLASS_DEFAULTS.frost || glass.refraction !== FIGMA_GLASS_DEFAULTS.refraction || glass.depth !== FIGMA_GLASS_DEFAULTS.depth || glass.dispersion !== FIGMA_GLASS_DEFAULTS.dispersion || glass.lightAngle !== FIGMA_GLASS_DEFAULTS.lightAngle || glass.lightIntensity !== FIGMA_GLASS_DEFAULTS.lightIntensity || glass.splay !== FIGMA_GLASS_DEFAULTS.splay || glass.surfaceOpacity !== FIGMA_GLASS_DEFAULTS.surfaceOpacity;
}

// src/design-system/action-sheet/figmaTokens.ts
var FIGMA_GLASS_DEFAULTS2 = Object.freeze({
  frost: 16,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.7
});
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
  glass: { ...FIGMA_GLASS_DEFAULTS2 }
});
var FIGMA_TOKEN_CATALOG = [
  {
    figmaVariable: "Liquid Glass/Frost - Medium",
    figmaValue: "16",
    propOrCss: "glass.frost",
    category: "Liquid Glass",
    notes: "Mapped to liquidglass.dev Gaussian frost diffusion (stdDeviation)."
  },
  {
    figmaVariable: "Liquid Glass/Refraction",
    figmaValue: "0.7",
    propOrCss: "glass.refraction",
    category: "Liquid Glass",
    notes: "Normalized bend strength scaled by depth into SVG displacement px."
  },
  {
    figmaVariable: "Liquid Glass/Depth - Medium and Large",
    figmaValue: "30",
    propOrCss: "glass.depth",
    category: "Liquid Glass",
    notes: "Controls optical bezel thickness and maximum rim bend distance."
  },
  {
    figmaVariable: "Liquid Glass/Dispersion",
    figmaValue: "0.2",
    propOrCss: "glass.dispersion",
    category: "Liquid Glass",
    notes: "RGB chromatic aberration fringe along the curved glass rim."
  },
  {
    figmaVariable: "Liquid Glass/Light Angle",
    figmaValue: "0\xB0",
    propOrCss: "glass.lightAngle",
    category: "Liquid Glass",
    notes: "Directional angle for the specular rim highlight pass."
  },
  {
    figmaVariable: "Liquid Glass/Splay - Medium and Large",
    figmaValue: "0.2",
    propOrCss: "glass.splay",
    category: "Liquid Glass",
    notes: "Softens bezel profile curvature exponent in the lens height map."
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
function clamp2(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
function roundTo2(value, decimals) {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
function mapFigmaGlassToLiquidGlass2(tokens, width, height, cornerRadius) {
  const safeW = Math.max(40, width);
  const safeH = Math.max(40, height);
  const minHalf = Math.min(safeW, safeH) / 2;
  const refractionNorm = clamp2(tokens.refraction, 0, 1);
  const depthPx = clamp2(tokens.depth, 0, 80);
  const splayNorm = clamp2(tokens.splay, 0, 1);
  const dispersionNorm = clamp2(tokens.dispersion, 0, 1);
  const frostPx = clamp2(tokens.frost, 0, 40);
  const lightIntensityNorm = clamp2(tokens.lightIntensity, 0, 1);
  const refractionPx = roundTo2(clamp2(refractionNorm * depthPx * 1.15, 0, 56), 2);
  const bezelFraction = roundTo2(clamp2(depthPx * (1 + splayNorm * 0.75) / minHalf, 0.08, 0.92), 3);
  const curvature = roundTo2(clamp2(4.6 - splayNorm * 2.4, 2, 6), 2);
  const ior = roundTo2(clamp2(1.38 + refractionNorm * 0.24, 1.1, 2), 3);
  const chroma = roundTo2(clamp2(dispersionNorm * 0.85, 0, 0.85), 3);
  const blur = roundTo2(frostPx * 0.45, 2);
  const specular = roundTo2(clamp2(lightIntensityNorm * 2.4, 0, 1), 3);
  const rawAngle = ((tokens.lightAngle - 90 + 180) % 360 + 360) % 360 - 180;
  return {
    radius: clamp2(cornerRadius, 0, minHalf),
    refraction: refractionPx,
    bezel: bezelFraction,
    curvature,
    ior,
    chroma,
    blur,
    specular,
    specularWidth: 2.2,
    lightAngle: roundTo2(rawAngle, 1)
  };
}
function escapeJsxString(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
}
function hasCustomGlass(glass) {
  return glass.frost !== FIGMA_GLASS_DEFAULTS2.frost || glass.refraction !== FIGMA_GLASS_DEFAULTS2.refraction || glass.depth !== FIGMA_GLASS_DEFAULTS2.depth || glass.dispersion !== FIGMA_GLASS_DEFAULTS2.dispersion || glass.lightAngle !== FIGMA_GLASS_DEFAULTS2.lightAngle || glass.lightIntensity !== FIGMA_GLASS_DEFAULTS2.lightIntensity || glass.splay !== FIGMA_GLASS_DEFAULTS2.splay || glass.surfaceOpacity !== FIGMA_GLASS_DEFAULTS2.surfaceOpacity;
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
    notes: "250px menu surface with 34px corner radius, 10px top/bottom padding, liquidglass.dev optics."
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
  const uid2 = `${kind}-${Date.now()}-${entries.length + 1}`;
  if (kind === "separator") {
    return [...entries, { type: "separator", id: uid2 }];
  }
  if (kind === "submenu") {
    return [
      ...entries,
      {
        type: "submenu",
        id: uid2,
        label: "More Options",
        showSymbol: false,
        state: "default",
        items: [
          { id: `${uid2}-1`, label: "Option A", icon: "star" },
          { id: `${uid2}-2`, label: "Option B", icon: "copy" }
        ]
      }
    ];
  }
  return [
    ...entries,
    {
      type: "item",
      id: uid2,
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
    figmaValue: "52px \xD7 32px \xB7 liquidglass.dev refraction",
    propOrCss: 'state="active" / glass',
    category: "Knob & Glass",
    notes: "On drag or Active state, the thumb lifts into an optical Liquid Glass capsule refracting the track."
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
    figmaValue: "48px \xD7 30px \xB7 liquidglass.dev refraction",
    propOrCss: 'state="active" / glass',
    category: "Knob & Glass",
    notes: "On pointer press, drag, or Active state, lifts into a translucent Liquid Glass optical pill."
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
    notes: "Shared liquidglass.dev edge lens parameters mapped to a 1000px full-capsule rim."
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
    const parts = [
      `id: "${escapeStr2(item.id)}"`,
      `label: "${escapeStr2(item.label)}"`,
      `icon: "${item.icon}"`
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
  cornerRadius: 16,
  showScrollbar: true,
  electronDragRegion: true,
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
function clampWindowWidth(width) {
  if (!Number.isFinite(width)) return 840;
  return Math.round(Math.min(1080, Math.max(320, width)));
}
function clampWindowHeight(height) {
  if (!Number.isFinite(height)) return 400;
  return Math.round(Math.min(720, Math.max(220, height)));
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
function generateWindowJsx(config) {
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
      ${props.join("\n      ")}
      onClose={() => window.electronAPI?.close()}
      onMinimize={() => window.electronAPI?.minimize()}
      onZoom={() => window.electronAPI?.toggleMaximize()}
    >
      <p>Window content slot (20px Figma padding)</p>
    </Window>
  );
}`;
}
function generateWindowCssTokens(config) {
  const palette = FIGMA_WINDOW_COLORS[config.mode];
  return `/* Slightly iOS Window \u2014 Figma Node 56:5129 ("Windows - Composed", ${config.mode}) */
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
    note: "Primary window canvas fill; switchable to liquidglass.dev vibrancy"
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

// src/design-system/tokens.ts
var SLIGHTLY_IOS_COMPONENTS = Object.freeze([
  "action-sheet",
  "context-menu",
  "slider",
  "toggle-switch",
  "tab-bar",
  "typography",
  "segmented-control",
  "window"
]);

// src/design-system/action-sheet/ActionSheet.tsx
var import_react2 = require("react");

// src/design-system/action-sheet/LiquidGlassSurface.tsx
var import_react = require("react");

// src/lib/liquid-glass.js
var NS = "http://www.w3.org/2000/svg";
var XLINK = "http://www.w3.org/1999/xlink";
var NEUTRAL = 128;
var MAP_CACHE_SIZE = 48;
var DEFAULTS = Object.freeze({
  // Lens rectangle in CSS px, relative to the filtered element's border box.
  x: 0,
  y: 0,
  width: 120,
  height: 64,
  radius: 32,
  // Optics.
  refraction: 18,
  // maximum bend at the rim, CSS px
  bezel: 0.6,
  // curved rim width as a fraction of the lens half-size (min side); 1 = full dome
  curvature: 4,
  // rim profile exponent: 2 = circular, 4 = squircle-like, higher = steeper rim
  ior: 1.5,
  // index of refraction; shapes how quickly the bend fades from the rim inward
  invert: false,
  // false = convex lens (magnifies), true = concave (content pushed outward)
  chroma: 0.12,
  // colour fringe; blue bends (1 + chroma)x as far as red. 0 skips the extra passes
  blur: 0,
  // frost, CSS px
  specular: 0.45,
  // rim highlight 0..1. 0 skips the pass
  specularWidth: 2,
  // rim highlight width, CSS px
  lightAngle: -120,
  // degrees; 0 = light from the right, -90 = from the top. The lit rim is brightest, the far rim reflects dimly
  mapScale: 0
  // map pixels per CSS px; 0 = devicePixelRatio capped at 2
});
var MAP_KEYS = ["width", "height", "radius", "bezel", "curvature", "ior", "invert", "specular", "specularWidth", "lightAngle"];
var engine = detectEngine();
function detectEngine() {
  if (typeof navigator === "undefined") return "unknown";
  const brands = navigator.userAgentData?.brands;
  if (brands?.some((b) => /Chromium/.test(b.brand))) return "blink";
  const ua = navigator.userAgent;
  if (/Firefox\//.test(ua)) return "gecko";
  if (/AppleWebKit\//.test(ua) && !/Chrome\/|Chromium\/|Edg\//.test(ua)) return "webkit";
  return /Chrome\//.test(ua) ? "blink" : "unknown";
}
var profileCache = /* @__PURE__ */ new Map();
function profileTable(curvature, ior) {
  const key = `${curvature}|${ior}`;
  let table = profileCache.get(key);
  if (table) return table;
  const N = 512;
  table = new Float32Array(N + 1);
  let max = 0;
  for (let i = 0; i <= N; i++) {
    const s = Math.min(i / N, 1 - 1e-6);
    const a = Math.pow(1 - s, curvature);
    const slope = Math.pow(1 - s, curvature - 1) * Math.pow(Math.max(1 - a, 1e-9), 1 / curvature - 1);
    const theta = Math.atan(slope);
    const refracted = Math.asin(Math.sin(theta) / ior);
    const bend = Math.tan(theta - refracted);
    table[i] = bend;
    if (bend > max) max = bend;
  }
  for (let i = 0; i <= N; i++) table[i] /= max || 1;
  table[N] = 0;
  profileCache.set(key, table);
  return table;
}
function renderLensMap(options = {}, scale = 1) {
  const p = { ...DEFAULTS, ...options };
  const w = Math.max(2, Math.round(p.width * scale));
  const h = Math.max(2, Math.round(p.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(w, h);
  const px = image.data;
  const sx = p.width / w;
  const sy = p.height / h;
  const hw = p.width / 2;
  const hh = p.height / 2;
  const r = Math.max(0, Math.min(p.radius, hw, hh));
  const bezel = Math.max(0.5, p.bezel * Math.min(hw, hh));
  const table = profileTable(p.curvature, p.ior);
  const N = table.length - 1;
  const rimWidth = Math.max(0.5, p.specularWidth);
  const aa = Math.max(sx, sy);
  const angle = p.lightAngle * Math.PI / 180;
  const lx = Math.cos(angle);
  const ly = Math.sin(angle);
  const dir = p.invert ? -1 : 1;
  const qw = Math.ceil(w / 2);
  const qh = Math.ceil(h / 2);
  for (let j = 0; j < qh; j++) {
    const y = (j + 0.5) * sy - hh;
    for (let i = 0; i < qw; i++) {
      const x = (i + 0.5) * sx - hw;
      const qx = -x - (hw - r);
      const qy = -y - (hh - r);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const corner = Math.hypot(ox, oy);
      const dist = corner + Math.min(Math.max(qx, qy), 0) - r;
      const alpha = Math.min(1, Math.max(0, 0.5 - dist / aa));
      if (alpha <= 0) continue;
      let nx;
      let ny;
      if (qx > 0 && qy > 0) {
        nx = ox / corner;
        ny = oy / corner;
      } else if (qx > qy) {
        nx = 1;
        ny = 0;
      } else {
        nx = 0;
        ny = 1;
      }
      const inset = Math.max(0, -dist);
      const s = inset / bezel;
      const m = s >= 1 ? 0 : table[Math.min(N, Math.round(s * N))];
      const bx = Math.round(127 * m * nx * dir);
      const by = Math.round(127 * m * ny * dir);
      const crisp = Math.max(0, 1 - inset / rimWidth);
      const glow = Math.max(0, 1 - inset / (rimWidth * 5));
      const rim = p.specular * (crisp * crisp + 0.3 * glow * glow);
      const a = Math.round(alpha * 255);
      const i2 = w - 1 - i;
      const j2 = h - 1 - j;
      write(px, (j * w + i) * 4, NEUTRAL + bx, NEUTRAL + by, rimLight(rim, -nx * lx - ny * ly), a);
      if (i2 !== i) write(px, (j * w + i2) * 4, NEUTRAL - bx, NEUTRAL + by, rimLight(rim, nx * lx - ny * ly), a);
      if (j2 !== j) write(px, (j2 * w + i) * 4, NEUTRAL + bx, NEUTRAL - by, rimLight(rim, -nx * lx + ny * ly), a);
      if (i2 !== i && j2 !== j) write(px, (j2 * w + i2) * 4, NEUTRAL - bx, NEUTRAL - by, rimLight(rim, nx * lx + ny * ly), a);
    }
  }
  ctx.putImageData(image, 0, 0);
  return { canvas, width: w, height: h, scale };
}
function rimLight(rim, facing) {
  const shade = 0.12 + 0.88 * (facing > 0 ? facing : -0.4 * facing);
  return NEUTRAL + Math.round(127 * Math.min(1, rim * shade));
}
function write(px, o, r, g, b, a) {
  px[o] = r;
  px[o + 1] = g;
  px[o + 2] = b;
  px[o + 3] = a;
}
var mapCache = /* @__PURE__ */ new Map();
function mapKeyOf(p, scale) {
  return MAP_KEYS.map((k) => p[k]).join("|") + "|" + scale;
}
function lensMap(p, scale, key) {
  let entry = mapCache.get(key);
  if (entry) {
    mapCache.delete(key);
  } else {
    const url = renderLensMap(p, scale).canvas.toDataURL("image/png");
    entry = { key, url, decoded: false, ready: null };
    const img = new Image();
    img.src = url;
    entry.ready = img.decode().catch(() => {
    }).then(() => {
      entry.decoded = true;
    });
    if (mapCache.size >= MAP_CACHE_SIZE) mapCache.delete(mapCache.keys().next().value);
  }
  mapCache.set(key, entry);
  return entry;
}
var svgRoot = null;
function defsNode() {
  if (svgRoot?.isConnected) return svgRoot.firstChild;
  svgRoot = document.createElementNS(NS, "svg");
  svgRoot.setAttribute("aria-hidden", "true");
  svgRoot.setAttribute("width", "0");
  svgRoot.setAttribute("height", "0");
  svgRoot.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
  svgRoot.appendChild(document.createElementNS(NS, "defs"));
  document.body.appendChild(svgRoot);
  return svgRoot.firstChild;
}
function node(name, attrs) {
  const n = document.createElementNS(NS, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
}
var CHANNELS = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function buildGraph(filter, p) {
  filter.replaceChildren();
  const lensRect = [];
  const add = (name, attrs, inLens) => {
    const n = node(name, attrs);
    filter.appendChild(n);
    if (inLens) lensRect.push(n);
    return n;
  };
  add("feFlood", { "flood-color": "rgb(128,128,128)", "flood-opacity": "1", result: "neutral" }, true);
  const image = add("feImage", { preserveAspectRatio: "none", result: "lensShape" }, true);
  add("feComposite", { in: "lensShape", in2: "neutral", operator: "over", result: "map" }, true);
  const aspect = engine === "webkit" ? add("feColorMatrix", { in: "map", type: "matrix", result: "bend" }, true) : null;
  const bendMap = aspect ? "bend" : "map";
  let source = "SourceGraphic";
  let blur = null;
  if (p.blur > 0) {
    blur = add("feGaussianBlur", { in: "SourceGraphic", result: "frosted" });
    source = "frosted";
  }
  const displace = [];
  if (p.chroma > 0) {
    CHANNELS.forEach((values, i) => {
      displace.push(add("feDisplacementMap", { in: source, in2: bendMap, xChannelSelector: "R", yChannelSelector: "G" }, true));
      add("feColorMatrix", { type: "matrix", values, result: `ch${i}` }, true);
    });
    add("feComposite", { in: "ch0", in2: "ch1", operator: "arithmetic", k1: 0, k2: 1, k3: 1, k4: 0, result: "rg" }, true);
    add("feComposite", { in: "rg", in2: "ch2", operator: "arithmetic", k1: 0, k2: 1, k3: 1, k4: 0, result: "refracted" }, true);
  } else {
    displace.push(
      add("feDisplacementMap", { in: source, in2: bendMap, xChannelSelector: "R", yChannelSelector: "G", result: "refracted" }, true)
    );
  }
  let lit = "refracted";
  if (p.specular > 0) {
    add("feColorMatrix", { in: "map", type: "matrix", values: `0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 2 0 ${-(2 * NEUTRAL) / 255}`, result: "rim" }, true);
    add("feComposite", { in: "rim", in2: "refracted", operator: "arithmetic", k1: 0, k2: 1, k3: 1, k4: 0, result: "lit" }, true);
    lit = "lit";
  }
  add("feComposite", { in: lit, in2: "lensShape", operator: "in", result: "lens" }, true);
  add("feComposite", { in: "SourceGraphic", in2: "lensShape", operator: "out", result: "outside" });
  add("feComposite", { in: "lens", in2: "outside", operator: "over" });
  return { image, aspect, blur, displace, lensRect };
}
function bendScale(px, w, h) {
  if (engine === "webkit") {
    const m = Math.min(w, h);
    return { scale: 2 * px / m, kx: m / w, ky: m / h };
  }
  if (engine === "gecko") return { scale: 2 * px / Math.sqrt((w * w + h * h) / 2), kx: 1, ky: 1 };
  return { scale: 2 * px / w, kx: 1, ky: 1 };
}
function setRect(n, x, y, w, h) {
  n.setAttribute("x", x);
  n.setAttribute("y", y);
  n.setAttribute("width", w);
  n.setAttribute("height", h);
}
var uid = 0;
function createGlass(target, options = {}) {
  const base = `lg${++uid}`;
  const mode = options.mode ?? "content";
  const fallback = options.fallback ?? "blur(12px) saturate(1.6)";
  const p = { ...DEFAULTS, ...pick(options) };
  const flags = { fit: !!options.fit, clip: !!options.clip, sync: !!options.sync, hidden: !!options.hidden };
  const useBackdropURL = mode === "backdrop" && engine === "blink";
  const active = mode !== "backdrop" || useBackdropURL;
  if (!active) {
    target.style.backdropFilter = fallback;
    target.style.webkitBackdropFilter = fallback;
  }
  const filter = node("filter", {
    filterUnits: "objectBoundingBox",
    x: 0,
    y: 0,
    width: 1,
    height: 1,
    primitiveUnits: "objectBoundingBox",
    // sRGB keeps 128 meaning "no bend"; the default linearRGB would shift every pixel.
    "color-interpolation-filters": "sRGB"
  });
  if (active) defsNode().appendChild(filter);
  let graph = null;
  let structure = "";
  let wanted = "";
  let requested = 0;
  let shown = { key: "", seq: -1 };
  let version = 0;
  let frame = 0;
  let settleTimers = [];
  let destroyed = false;
  let box = { width: target.offsetWidth, height: target.offsetHeight };
  const observer = active ? new ResizeObserver(() => {
    box = { width: target.offsetWidth, height: target.offsetHeight };
    schedule();
  }) : null;
  observer?.observe(target);
  function settle() {
    settleTimers.forEach(clearTimeout);
    settleTimers = [60, 250].map((ms) => setTimeout(schedule, ms));
  }
  function show(entry, seq) {
    if (seq <= shown.seq || !graph) return false;
    graph.image.setAttribute("href", entry.url);
    graph.image.setAttributeNS(XLINK, "xlink:href", entry.url);
    shown = { key: entry.key, seq };
    settle();
    return true;
  }
  function flush() {
    frame = 0;
    if (destroyed || !active) return;
    if (flags.hidden) {
      if (useBackdropURL) target.style.backdropFilter = "";
      else target.style.filter = "";
      if (flags.clip) target.style.clipPath = "inset(50%)";
      return;
    }
    const W = box.width;
    const H = box.height;
    if (W < 1 || H < 1) return;
    if (flags.fit) {
      p.x = 0;
      p.y = 0;
      p.width = W;
      p.height = H;
    }
    if (p.width < 1 || p.height < 1) return;
    const s = `${p.chroma > 0}|${p.blur > 0}|${p.specular > 0}`;
    if (s !== structure) {
      graph = buildGraph(filter, p);
      structure = s;
      shown = { key: "", seq: -1 };
      wanted = "";
    }
    const dpr = window.devicePixelRatio || 1;
    const scale = p.mapScale > 0 ? p.mapScale : Math.min(dpr, 2);
    const snap = (v) => Math.round(v * dpr) / dpr;
    const x = snap(p.x);
    const y = snap(p.y);
    const w = snap(p.width);
    const h = snap(p.height);
    const key = mapKeyOf(p, scale);
    if (wanted !== key) {
      wanted = key;
      const entry = lensMap(p, scale, key);
      const seq = ++requested;
      if (entry.decoded) show(entry, seq);
      else entry.ready.then(() => !destroyed && show(entry, seq) && schedule());
    }
    if (flags.clip) {
      const r = Math.min(p.radius, w / 2, h / 2);
      target.style.clipPath = `inset(${y}px ${W - x - w}px ${H - y - h}px ${x}px round ${r}px)`;
    }
    if (!shown.key) return;
    for (const n of graph.lensRect) setRect(n, x / W, y / H, w / W, h / H);
    const { scale: k, kx, ky } = bendScale(p.refraction, W, H);
    const scales = graph.displace.length === 3 ? [k, k * (1 + p.chroma / 2), k * (1 + p.chroma)] : [k];
    graph.displace.forEach((n, i) => n.setAttribute("scale", scales[i]));
    if (graph.aspect) {
      graph.aspect.setAttribute("values", `${kx} 0 0 0 ${(1 - kx) / 2}  0 ${ky} 0 0 ${(1 - ky) / 2}  0 0 1 0 0  0 0 0 1 0`);
    }
    if (graph.blur) {
      graph.blur.setAttribute("stdDeviation", `${p.blur / W} ${p.blur / H}`);
      const pad = Math.ceil(p.refraction * (1 + p.chroma) + 3 * p.blur);
      setRect(graph.blur, (x - pad) / W, (y - pad) / H, (w + 2 * pad) / W, (h + 2 * pad) / H);
    }
    filter.id = `${base}-v${++version}`;
    const ref = `url(#${filter.id})`;
    if (useBackdropURL) target.style.backdropFilter = ref;
    else target.style.filter = ref;
  }
  function schedule() {
    if (flags.sync) flush();
    else if (!frame) frame = requestAnimationFrame(flush);
  }
  schedule();
  return {
    /** Merge new lens geometry / optics. Moving the lens never regenerates the map. */
    update(next = {}) {
      const changes = pick(next);
      const hidden = next.hidden === void 0 ? flags.hidden : !!next.hidden;
      if (hidden === flags.hidden && Object.keys(changes).every((k) => changes[k] === p[k])) return;
      Object.assign(p, changes);
      flags.hidden = hidden;
      schedule();
    },
    /** Apply pending changes now (e.g. before measuring or taking a screenshot). */
    flush() {
      if (frame) cancelAnimationFrame(frame);
      flush();
    },
    get params() {
      return { ...p };
    },
    get filterId() {
      return filter.id;
    },
    destroy() {
      destroyed = true;
      if (frame) cancelAnimationFrame(frame);
      settleTimers.forEach(clearTimeout);
      observer?.disconnect();
      filter.remove();
      target.style.filter = "";
      target.style.backdropFilter = "";
      target.style.webkitBackdropFilter = "";
      if (flags.clip) target.style.clipPath = "";
    }
  };
}
function pick(o) {
  const out = {};
  for (const k in DEFAULTS) if (o[k] !== void 0) out[k] = o[k];
  return out;
}
var reducedMotion = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
function createSpring(initial, onUpdate, { stiffness = 520, damping = 38, mass = 1 } = {}) {
  let value = initial;
  let velocity = 0;
  let target = initial;
  let frame = 0;
  let last = 0;
  function step(now) {
    let remaining = Math.min(0.1, (now - last) / 1e3 || 1 / 60);
    last = now;
    while (remaining > 1e-6) {
      const dt = Math.min(1 / 120, remaining);
      const force = -stiffness * (value - target) - damping * velocity;
      velocity += force / mass * dt;
      value += velocity * dt;
      remaining -= dt;
    }
    if (Math.abs(velocity) < 0.01 && Math.abs(value - target) < 0.01) {
      value = target;
      velocity = 0;
      frame = 0;
      onUpdate(value, 0);
      return;
    }
    onUpdate(value, velocity);
    frame = requestAnimationFrame(step);
  }
  return {
    set(next, { immediate = false } = {}) {
      target = next;
      if (immediate || reducedMotion.matches) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        value = next;
        velocity = 0;
        onUpdate(value, 0);
        return;
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    },
    get value() {
      return value;
    },
    get target() {
      return target;
    },
    stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

// src/design-system/action-sheet/LiquidGlassSurface.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? import_react.useLayoutEffect : import_react.useEffect;
var BLEED = 6;
var LiquidGlassSurface = ({
  cornerRadius = 34,
  mode = "light",
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  className = "",
  style,
  children
}) => {
  const hostRef = (0, import_react.useRef)(null);
  const filterLayerRef = (0, import_react.useRef)(null);
  const copyWrapperRef = (0, import_react.useRef)(null);
  const glassInstanceRef = (0, import_react.useRef)(null);
  const [size, setSize] = (0, import_react.useState)({ width: 300, height: 296 });
  const resolvedGlass = {
    ...FIGMA_GLASS_DEFAULTS2,
    ...glass
  };
  const hasBackdropCopy = Boolean(backdropRef?.current);
  useIsomorphicLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const updateSize = () => {
      const w = Math.round(host.offsetWidth);
      const h = Math.round(host.offsetHeight);
      if (w > 0 && h > 0) {
        setSize((prev) => prev.width === w && prev.height === h ? prev : { width: w, height: h });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);
  (0, import_react.useEffect)(() => {
    const wrapper = copyWrapperRef.current;
    const source = backdropRef?.current;
    if (!wrapper) return;
    if (!source) {
      wrapper.replaceChildren();
      return;
    }
    const clone = source.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    clone.style.position = "absolute";
    clone.style.inset = "0";
    clone.style.width = "100%";
    clone.style.height = "100%";
    clone.style.margin = "0";
    clone.style.pointerEvents = "none";
    clone.style.userSelect = "none";
    wrapper.replaceChildren(clone);
  }, [backdropRef, backdropRevision, hasBackdropCopy]);
  useIsomorphicLayoutEffect(() => {
    const align = () => {
      const layer = filterLayerRef.current;
      const wrapper = copyWrapperRef.current;
      const source = backdropRef?.current;
      if (!layer || !wrapper || !source) return;
      const lr = layer.getBoundingClientRect();
      const sr = source.getBoundingClientRect();
      wrapper.style.width = `${sr.width}px`;
      wrapper.style.height = `${sr.height}px`;
      wrapper.style.transform = `translate3d(${sr.left - lr.left}px, ${sr.top - lr.top}px, 0)`;
    };
    align();
    const onViewportChange = () => align();
    window.addEventListener("resize", onViewportChange, { passive: true });
    window.addEventListener("scroll", onViewportChange, { passive: true, capture: true });
    let ro = null;
    if (backdropRef?.current) {
      ro = new ResizeObserver(align);
      ro.observe(backdropRef.current);
    }
    return () => {
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
      ro?.disconnect();
    };
  }, [backdropRef, backdropRevision, positionKey, size.width, size.height]);
  (0, import_react.useEffect)(() => {
    const layer = filterLayerRef.current;
    if (!layer) return;
    const optics = mapFigmaGlassToLiquidGlass2(resolvedGlass, size.width, size.height, cornerRadius);
    const useCopyMode = Boolean(backdropRef?.current);
    if (!glassInstanceRef.current) {
      glassInstanceRef.current = createGlass(layer, {
        mode: useCopyMode ? "filter" : "backdrop",
        x: BLEED,
        y: BLEED,
        width: size.width,
        height: size.height,
        clip: true,
        ...optics,
        chroma: useCopyMode ? optics.chroma : 0,
        fallback: `blur(${resolvedGlass.frost}px) saturate(1.75)`
      });
    } else {
      glassInstanceRef.current.update({
        x: BLEED,
        y: BLEED,
        width: size.width,
        height: size.height,
        ...optics,
        chroma: useCopyMode ? optics.chroma : 0
      });
    }
  }, [
    size.width,
    size.height,
    cornerRadius,
    resolvedGlass.frost,
    resolvedGlass.refraction,
    resolvedGlass.depth,
    resolvedGlass.dispersion,
    resolvedGlass.lightAngle,
    resolvedGlass.lightIntensity,
    resolvedGlass.splay,
    backdropRef,
    hasBackdropCopy
  ]);
  (0, import_react.useEffect)(() => {
    return () => {
      glassInstanceRef.current?.destroy();
      glassInstanceRef.current = null;
    };
  }, [hasBackdropCopy]);
  const isDark = mode === "dark";
  const r = Math.min(cornerRadius, size.width / 2, size.height / 2);
  const outerShadow = isDark ? "0 12px 48px rgba(0, 0, 0, 0.55), 0 0 0 0.5px rgba(255, 255, 255, 0.18), -1.25px 0 0 -0.75px rgba(255, 255, 255, 0.14), 1.25px 0 0 -0.75px rgba(255, 255, 255, 0.14)" : "0 8px 48px rgba(0, 0, 0, 0.25), 0 0 0 0.5px rgba(219, 219, 219, 0.85), -1.25px 0 0 -0.75px rgba(219, 219, 219, 0.6), 1.25px 0 0 -0.75px rgba(219, 219, 219, 0.6)";
  const innerRimGlow = isDark ? "inset 0 1px 0.5px rgba(255, 255, 255, 0.24), inset 0 -1px 0.5px rgba(255, 255, 255, 0.12), inset 0 12px 24px -18px rgba(255, 255, 255, 0.18), inset 0 -12px 24px -18px rgba(255, 255, 255, 0.14)" : "inset 0 1px 0.5px rgba(255, 255, 255, 0.85), inset 0 -1px 0.5px rgba(255, 255, 255, 0.55), inset 0 12px 24px -18px rgba(255, 255, 255, 0.45), inset 0 -12px 24px -18px rgba(255, 255, 255, 0.35)";
  const primarySurfaceBg = isDark ? `rgba(28, 28, 32, ${Math.max(0.18, resolvedGlass.surfaceOpacity * 0.92)})` : `rgba(255, 255, 255, ${resolvedGlass.surfaceOpacity})`;
  const secondaryVeilBg = isDark ? "rgba(12, 12, 16, 0.16)" : "rgba(191, 191, 191, 0.1)";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      ref: hostRef,
      "data-slightly-ios": "glass-surface",
      className: `relative isolate ${className}`,
      style: {
        borderRadius: `${r}px`,
        ...style
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0",
            style: {
              borderRadius: `${r}px`,
              boxShadow: outerShadow
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute overflow-visible",
            style: {
              inset: `-${BLEED}px`,
              zIndex: 0
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                ref: filterLayerRef,
                className: "absolute inset-0 overflow-hidden",
                style: {
                  willChange: "filter"
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "div",
                  {
                    ref: copyWrapperRef,
                    className: "pointer-events-none absolute left-0 top-0",
                    style: {
                      transformOrigin: "0 0"
                    }
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0",
            style: {
              zIndex: 1,
              borderRadius: `${r}px`,
              backgroundColor: primarySurfaceBg
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0",
            style: {
              zIndex: 1,
              borderRadius: `${r}px`,
              backgroundColor: secondaryVeilBg,
              mixBlendMode: isDark ? "normal" : "darken"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0",
            style: {
              zIndex: 2,
              borderRadius: `${r}px`,
              boxShadow: innerRimGlow
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative", style: { zIndex: 3 }, children })
      ]
    }
  );
};

// src/design-system/action-sheet/ActionSheet.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var ActionSheet = ({
  title = FIGMA_ACTION_SHEET_DEFAULTS.title,
  message = FIGMA_ACTION_SHEET_DEFAULTS.message,
  showMessage = FIGMA_ACTION_SHEET_DEFAULTS.showMessage,
  actions = FIGMA_ACTION_SHEET_DEFAULTS.actions,
  onAction,
  mode = FIGMA_ACTION_SHEET_DEFAULTS.mode,
  width = FIGMA_ACTION_SHEET_DEFAULTS.width,
  cornerRadius = FIGMA_ACTION_SHEET_DEFAULTS.cornerRadius,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  className = ""
}) => {
  const titleId = (0, import_react2.useId)();
  const descId = (0, import_react2.useId)();
  const isDark = mode === "dark";
  const hasTitle = title.trim().length > 0;
  const hasMessage = showMessage && message.trim().length > 0;
  const hasHeader = hasTitle || hasMessage;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "div",
    {
      role: "dialog",
      "aria-modal": "false",
      "aria-labelledby": hasTitle ? titleId : void 0,
      "aria-describedby": hasMessage ? descId : void 0,
      "aria-label": !hasTitle ? "Action Sheet" : void 0,
      "data-testid": "slightly-ios-action-sheet",
      "data-mode": mode,
      className: `font-sf-pro select-none ${className}`,
      style: {
        width: `${width}px`,
        maxWidth: "100%"
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        LiquidGlassSurface,
        {
          cornerRadius,
          mode,
          glass,
          backdropRef,
          backdropRevision,
          positionKey,
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col", style: { padding: "14px" }, children: [
            hasHeader && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "div",
              {
                className: "flex flex-col text-left",
                style: {
                  paddingTop: "8px",
                  paddingRight: "8px",
                  paddingBottom: "24px",
                  paddingLeft: "8px",
                  gap: "10px"
                },
                children: [
                  hasTitle && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "h2",
                    {
                      id: titleId,
                      className: "m-0 break-words",
                      style: {
                        fontFamily: "var(--si-sf-pro)",
                        fontWeight: 590,
                        fontSize: "17px",
                        lineHeight: "22px",
                        letterSpacing: "-0.43px",
                        color: isDark ? "#FFFFFF" : "#000000"
                      },
                      children: title
                    }
                  ),
                  hasMessage && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "p",
                    {
                      id: descId,
                      className: "m-0 break-words",
                      style: {
                        fontFamily: "var(--si-sf-pro)",
                        fontWeight: 400,
                        fontSize: "17px",
                        lineHeight: "22px",
                        letterSpacing: "-0.43px",
                        color: isDark ? "rgba(255, 255, 255, 0.88)" : "#000000"
                      },
                      children: message
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex flex-col", style: { gap: "8px" }, children: actions.map((action) => {
              const isDestructive = action.role === "destructive";
              const labelColor = isDestructive ? isDark ? "#FF453A" : "rgb(255, 56, 60)" : isDark ? "#FFFFFF" : "#000000";
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  type: "button",
                  disabled: action.disabled,
                  onClick: () => onAction?.(action),
                  className: `group relative flex w-full items-center justify-center overflow-hidden rounded-full border-0 transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-45 ${isDark ? "focus-visible:outline-white" : "focus-visible:outline-black"}`,
                  style: {
                    height: "48px",
                    padding: "13px 16px",
                    borderRadius: "100px",
                    cursor: action.disabled ? "not-allowed" : "pointer"
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "span",
                      {
                        "aria-hidden": "true",
                        className: `pointer-events-none absolute inset-0 rounded-full transition-colors duration-150 ${isDark ? "bg-[rgba(120,120,128,0.32)] group-hover:bg-[rgba(120,120,128,0.44)] group-active:bg-[rgba(120,120,128,0.52)]" : "bg-[rgba(120,120,128,0.16)] group-hover:bg-[rgba(120,120,128,0.24)] group-active:bg-[rgba(120,120,128,0.3)]"}`,
                        style: {
                          mixBlendMode: isDark ? "normal" : "plus-darker"
                        }
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "span",
                      {
                        className: "relative z-10 truncate",
                        style: {
                          fontFamily: "var(--si-sf-pro)",
                          fontWeight: 590,
                          fontSize: "17px",
                          lineHeight: "22px",
                          letterSpacing: "-0.43px",
                          color: labelColor
                        },
                        children: action.label
                      }
                    )
                  ]
                },
                action.id
              );
            }) })
          ] })
        }
      )
    }
  );
};
var ActionSheetModal = ({
  open,
  onClose,
  closeOnAction = true,
  onAction,
  ...sheetProps
}) => {
  (0, import_react2.useEffect)(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      "data-testid": "action-sheet-modal-overlay",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "div",
          {
            onClick: onClose,
            "aria-hidden": "true",
            className: "absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity duration-150"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "div",
          {
            className: "relative z-10 animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]",
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              ActionSheet,
              {
                ...sheetProps,
                onAction: (action) => {
                  onAction?.(action);
                  if (closeOnAction) onClose();
                }
              }
            )
          }
        )
      ]
    }
  );
};

// src/design-system/context-menu/ContextMenu.tsx
var import_react3 = require("react");
var import_lucide_react = require("lucide-react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var CONTEXT_MENU_ICONS = [
  { id: "star", label: "Star" },
  { id: "sparkles", label: "Sparkles" },
  { id: "copy", label: "Copy" },
  { id: "share", label: "Share" },
  { id: "pencil", label: "Edit" },
  { id: "pin", label: "Pin" },
  { id: "bookmark", label: "Bookmark" },
  { id: "folder", label: "Folder" },
  { id: "download", label: "Download" },
  { id: "trash", label: "Trash" }
];
function MenuIcon({
  name,
  size = 16,
  strokeWidth = 1.85,
  className = ""
}) {
  const props = { size, strokeWidth, className, "aria-hidden": true };
  switch (name) {
    case "copy":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Copy, { ...props });
    case "share":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Share, { ...props });
    case "trash":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Trash2, { ...props });
    case "pencil":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Pencil, { ...props });
    case "pin":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Pin, { ...props });
    case "folder":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Folder, { ...props });
    case "download":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Download, { ...props });
    case "bookmark":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Bookmark, { ...props });
    case "sparkles":
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Sparkles, { ...props });
    case "star":
    default:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Star, { ...props });
  }
}
var ContextMenu = ({
  mode = FIGMA_CONTEXT_MENU_DEFAULTS.mode,
  alignment = FIGMA_CONTEXT_MENU_DEFAULTS.alignment,
  side = FIGMA_CONTEXT_MENU_DEFAULTS.side,
  showContentArea = FIGMA_CONTEXT_MENU_DEFAULTS.showContentArea,
  contentLabel = FIGMA_CONTEXT_MENU_DEFAULTS.contentLabel,
  children,
  menuWidth = FIGMA_CONTEXT_MENU_DEFAULTS.menuWidth,
  cornerRadius = FIGMA_CONTEXT_MENU_DEFAULTS.cornerRadius,
  showControlGroup = FIGMA_CONTEXT_MENU_DEFAULTS.showControlGroup,
  menuHasSelection = FIGMA_CONTEXT_MENU_DEFAULTS.menuHasSelection,
  controlActions = FIGMA_CONTEXT_MENU_DEFAULTS.controlActions,
  entries = FIGMA_CONTEXT_MENU_DEFAULTS.entries,
  glass,
  onSelect,
  backdropRef,
  backdropRevision,
  positionKey,
  className = ""
}) => {
  const [openSubmenuId, setOpenSubmenuId] = (0, import_react3.useState)(null);
  const isDark = mode === "dark";
  const primaryLabelColor = isDark ? "#FFFFFF" : "rgb(26, 26, 26)";
  const secondaryLabelColor = isDark ? "rgba(255, 255, 255, 0.6)" : "rgb(114, 114, 114)";
  const disabledLabelColor = isDark ? "rgba(255, 255, 255, 0.32)" : "rgb(191, 191, 191)";
  const disabledSubColor = isDark ? "rgba(255, 255, 255, 0.22)" : "rgb(217, 217, 217)";
  const destructiveColor = isDark ? "#FF453A" : "rgb(255, 56, 60)";
  const separatorColor = isDark ? "rgba(255, 255, 255, 0.14)" : "rgb(230, 230, 230)";
  const controlSelectedBg = isDark ? "rgba(255, 255, 255, 0.14)" : "rgb(237, 237, 237)";
  const containerFlexClass = alignment === "horizontal" ? side === "trailing" ? "flex-row-reverse items-start" : "flex-row items-start" : side === "trailing" ? "flex-col items-end" : "flex-col items-start";
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      "data-testid": "slightly-ios-context-menu",
      "data-mode": mode,
      "data-alignment": alignment,
      "data-side": side,
      className: `font-sf-pro inline-flex max-w-full select-none ${containerFlexClass} ${className}`,
      style: { gap: "16px" },
      children: [
        showContentArea && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "div",
          {
            "data-testid": "context-menu-content-area",
            className: "flex shrink-0 items-center justify-center overflow-hidden",
            style: {
              width: alignment === "horizontal" ? "240px" : "351px",
              maxWidth: "100%",
              height: "160px",
              borderRadius: "30px",
              backgroundColor: isDark ? "#1C1C1E" : "#FFFFFF",
              boxShadow: isDark ? "0 0 32px rgba(0, 0, 0, 0.45), inset 0 0 0 0.5px rgba(255, 255, 255, 0.12)" : "0 0 32px rgba(0, 0, 0, 0.2)"
            },
            children: children ?? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "span",
              {
                style: {
                  fontFamily: "var(--si-sf-pro)",
                  fontWeight: 400,
                  fontSize: "17px",
                  lineHeight: "22px",
                  letterSpacing: "-0.43px",
                  color: isDark ? "rgba(255, 255, 255, 0.6)" : "rgba(0, 0, 0, 0.6)"
                },
                children: contentLabel
              }
            )
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "div",
          {
            role: "menu",
            "aria-label": "Context Menu",
            "data-testid": "context-menu-surface",
            style: {
              width: `${menuWidth}px`,
              maxWidth: "100%"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              LiquidGlassSurface,
              {
                cornerRadius,
                mode,
                glass,
                backdropRef,
                backdropRevision,
                positionKey: `${positionKey ?? ""}-${alignment}-${side}-${openSubmenuId ?? ""}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col", style: { paddingTop: "10px", paddingBottom: "10px" }, children: [
                  showControlGroup && controlActions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                    "div",
                    {
                      className: "flex w-full items-center",
                      style: {
                        paddingLeft: "10px",
                        paddingRight: "10px",
                        gap: "6px"
                      },
                      children: controlActions.map((ctrl) => {
                        const color = ctrl.destructive ? destructiveColor : primaryLabelColor;
                        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                          "button",
                          {
                            type: "button",
                            role: "menuitem",
                            onClick: () => onSelect?.({
                              id: ctrl.id,
                              label: ctrl.label,
                              source: "control",
                              destructive: ctrl.destructive
                            }),
                            className: `group relative flex flex-1 flex-col items-center justify-start overflow-hidden border-0 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 active:scale-[0.97] ${isDark ? "focus-visible:outline-white" : "focus-visible:outline-black"}`,
                            style: {
                              height: "56px",
                              paddingTop: "6px",
                              paddingBottom: "6px",
                              paddingLeft: "4px",
                              paddingRight: "4px",
                              gap: "5px",
                              borderRadius: "20px",
                              cursor: "pointer"
                            },
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                "span",
                                {
                                  "aria-hidden": "true",
                                  className: `pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-150 ${ctrl.selected ? "opacity-100" : "opacity-0 group-hover:opacity-65"}`,
                                  style: {
                                    backgroundColor: controlSelectedBg,
                                    mixBlendMode: isDark ? "normal" : "plus-darker"
                                  }
                                }
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                "span",
                                {
                                  className: "relative z-10 flex w-full items-center justify-center",
                                  style: { height: "22px", color },
                                  children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(MenuIcon, { name: ctrl.icon, size: 16, strokeWidth: 1.9 })
                                }
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                "span",
                                {
                                  className: "relative z-10 w-full truncate text-center",
                                  style: {
                                    fontFamily: "var(--si-sf-pro)",
                                    fontWeight: 510,
                                    fontSize: "12px",
                                    lineHeight: "18px",
                                    color
                                  },
                                  children: ctrl.label
                                }
                              )
                            ]
                          },
                          ctrl.id
                        );
                      })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                    "div",
                    {
                      className: "flex w-full flex-col",
                      style: {
                        paddingLeft: "16px",
                        paddingRight: "16px"
                      },
                      children: entries.map((entry) => {
                        if (entry.type === "separator") {
                          return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                            "div",
                            {
                              role: "separator",
                              style: {
                                paddingTop: "10px",
                                paddingBottom: "10px",
                                paddingLeft: "8px",
                                paddingRight: "8px"
                              },
                              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                "div",
                                {
                                  style: {
                                    height: "1px",
                                    width: "100%",
                                    backgroundColor: separatorColor,
                                    mixBlendMode: isDark ? "normal" : "plus-darker"
                                  }
                                }
                              )
                            },
                            entry.id
                          );
                        }
                        if (entry.type === "submenu") {
                          const isDisabled2 = entry.state === "disabled";
                          const isOpen = openSubmenuId === entry.id;
                          const rowColor2 = isDisabled2 ? disabledLabelColor : primaryLabelColor;
                          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                              "button",
                              {
                                type: "button",
                                role: "menuitem",
                                "aria-haspopup": "menu",
                                "aria-expanded": isOpen,
                                disabled: isDisabled2,
                                onClick: () => {
                                  if (isDisabled2) return;
                                  setOpenSubmenuId((prev) => prev === entry.id ? null : entry.id);
                                },
                                className: `group flex w-full items-center rounded-xl border-0 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 ${isDisabled2 ? "cursor-not-allowed" : isDark ? "cursor-pointer hover:bg-white/10 focus-visible:outline-white" : "cursor-pointer hover:bg-black/[0.06] focus-visible:outline-black"}`,
                                style: {
                                  paddingLeft: "6px",
                                  paddingRight: "8px",
                                  gap: "6px"
                                },
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-1 items-center", style: { gap: "8px" }, children: [
                                    menuHasSelection && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "flex w-4 shrink-0 items-center justify-center" }),
                                    entry.showSymbol && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                      "span",
                                      {
                                        className: "flex shrink-0 items-center justify-center",
                                        style: { width: "28px", height: "20px", color: rowColor2 },
                                        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(MenuIcon, { name: entry.icon ?? "folder", size: 17, strokeWidth: 1.8 })
                                      }
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                                      "div",
                                      {
                                        className: "flex min-w-0 flex-1 flex-col justify-center",
                                        style: { paddingTop: "10px", paddingBottom: "10px", gap: "2px" },
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                            "span",
                                            {
                                              className: "truncate",
                                              style: {
                                                fontFamily: "var(--si-sf-pro)",
                                                fontWeight: 400,
                                                fontSize: "17px",
                                                lineHeight: "20px",
                                                letterSpacing: "-0.43px",
                                                color: rowColor2
                                              },
                                              children: entry.label
                                            }
                                          ),
                                          entry.showSubtitle && entry.subtitle && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                            "span",
                                            {
                                              className: "truncate",
                                              style: {
                                                fontFamily: "var(--si-sf-pro)",
                                                fontWeight: 400,
                                                fontSize: "13px",
                                                lineHeight: "18px",
                                                color: isDisabled2 ? disabledSubColor : secondaryLabelColor
                                              },
                                              children: entry.subtitle
                                            }
                                          )
                                        ]
                                      }
                                    )
                                  ] }),
                                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                    import_lucide_react.ChevronRight,
                                    {
                                      size: 15,
                                      strokeWidth: 2.5,
                                      "aria-hidden": "true",
                                      className: `shrink-0 transition-transform duration-150 ${isOpen ? "rotate-90" : ""}`,
                                      style: { color: rowColor2 }
                                    }
                                  )
                                ]
                              }
                            ),
                            isOpen && entry.items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                              "div",
                              {
                                role: "menu",
                                "aria-label": `${entry.label} items`,
                                className: `mb-1 ml-3 mt-0.5 flex flex-col rounded-2xl p-1 ${isDark ? "bg-white/8" : "bg-black/[0.045]"}`,
                                children: entry.items.map((sub) => {
                                  const subColor2 = sub.destructive ? destructiveColor : primaryLabelColor;
                                  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                                    "button",
                                    {
                                      type: "button",
                                      role: "menuitem",
                                      onClick: () => onSelect?.({
                                        id: sub.id,
                                        label: `${entry.label} / ${sub.label}`,
                                        source: "submenu-item",
                                        destructive: sub.destructive
                                      }),
                                      className: `flex w-full items-center gap-2 rounded-xl border-0 px-2.5 py-2 text-left transition-colors ${isDark ? "hover:bg-white/10" : "hover:bg-black/[0.06]"}`,
                                      style: { cursor: "pointer" },
                                      children: [
                                        sub.icon && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { color: subColor2 }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(MenuIcon, { name: sub.icon, size: 15, strokeWidth: 1.85 }) }),
                                        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                          "span",
                                          {
                                            className: "truncate",
                                            style: {
                                              fontFamily: "var(--si-sf-pro)",
                                              fontWeight: 400,
                                              fontSize: "15px",
                                              lineHeight: "18px",
                                              letterSpacing: "-0.3px",
                                              color: subColor2
                                            },
                                            children: sub.label
                                          }
                                        )
                                      ]
                                    },
                                    sub.id
                                  );
                                })
                              }
                            )
                          ] }, entry.id);
                        }
                        const isDisabled = entry.state === "disabled";
                        const isDestructive = entry.state === "destructive";
                        const rowColor = isDisabled ? disabledLabelColor : isDestructive ? destructiveColor : primaryLabelColor;
                        const subColor = isDisabled ? disabledSubColor : secondaryLabelColor;
                        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                          "button",
                          {
                            type: "button",
                            role: "menuitem",
                            disabled: isDisabled,
                            onClick: () => {
                              if (isDisabled) return;
                              onSelect?.({
                                id: entry.id,
                                label: entry.label,
                                source: "item",
                                destructive: isDestructive
                              });
                            },
                            className: `group flex w-full items-center rounded-xl border-0 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 ${isDisabled ? "cursor-not-allowed" : isDark ? "cursor-pointer hover:bg-white/10 focus-visible:outline-white" : "cursor-pointer hover:bg-black/[0.06] focus-visible:outline-black"}`,
                            style: {
                              paddingLeft: "6px",
                              paddingRight: "8px",
                              gap: "6px"
                            },
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-1 items-center", style: { gap: "8px" }, children: [
                                menuHasSelection && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                  "span",
                                  {
                                    className: "flex w-4 shrink-0 items-center justify-center",
                                    style: { color: rowColor },
                                    children: entry.checked && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Check, { size: 14, strokeWidth: 2.4, "aria-hidden": "true" })
                                  }
                                ),
                                entry.showSymbol && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                  "span",
                                  {
                                    className: "flex shrink-0 items-center justify-center",
                                    style: { width: "28px", height: "20px", color: rowColor },
                                    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(MenuIcon, { name: entry.icon ?? "sparkles", size: 17, strokeWidth: 1.8 })
                                  }
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                                  "div",
                                  {
                                    className: "flex min-w-0 flex-1 flex-col justify-center",
                                    style: { paddingTop: "10px", paddingBottom: "10px", gap: "2px" },
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                        "span",
                                        {
                                          className: "truncate",
                                          style: {
                                            fontFamily: "var(--si-sf-pro)",
                                            fontWeight: 400,
                                            fontSize: "17px",
                                            lineHeight: "20px",
                                            letterSpacing: "-0.43px",
                                            color: rowColor
                                          },
                                          children: entry.label
                                        }
                                      ),
                                      entry.showSubtitle && entry.subtitle && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                        "span",
                                        {
                                          className: "truncate",
                                          style: {
                                            fontFamily: "var(--si-sf-pro)",
                                            fontWeight: 400,
                                            fontSize: "13px",
                                            lineHeight: "18px",
                                            color: subColor
                                          },
                                          children: entry.subtitle
                                        }
                                      )
                                    ]
                                  }
                                )
                              ] }),
                              entry.showShortcut && entry.shortcut && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                                "span",
                                {
                                  className: "shrink-0 font-sf-pro",
                                  style: {
                                    fontWeight: 510,
                                    fontSize: "15px",
                                    lineHeight: "20px",
                                    color: subColor
                                  },
                                  children: entry.shortcut
                                }
                              )
                            ]
                          },
                          entry.id
                        );
                      })
                    }
                  )
                ] })
              }
            )
          }
        )
      ]
    }
  );
};
var ContextMenuOverlay = ({
  open,
  onClose,
  closeOnSelect = true,
  onSelect,
  ...menuProps
}) => {
  (0, import_react3.useEffect)(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      "data-testid": "context-menu-modal-overlay",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "div",
          {
            onClick: onClose,
            "aria-hidden": "true",
            className: "absolute inset-0 bg-black/30 backdrop-blur-[4px] transition-opacity duration-150"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "relative z-10 animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          ContextMenu,
          {
            ...menuProps,
            onSelect: (ev) => {
              onSelect?.(ev);
              if (closeOnSelect) onClose();
            }
          }
        ) })
      ]
    }
  );
};

// src/design-system/slider/Slider.tsx
var import_react4 = require("react");
var import_lucide_react2 = require("lucide-react");
var import_jsx_runtime4 = require("react/jsx-runtime");
function renderSymbolPair(preset) {
  const iconProps = { size: 17, strokeWidth: 2, "aria-hidden": true };
  switch (preset) {
    case "volume":
      return { min: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.Volume1, { ...iconProps }), max: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.Volume2, { ...iconProps }) };
    case "zoom":
      return { min: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.ZoomOut, { ...iconProps }), max: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.ZoomIn, { ...iconProps }) };
    case "contrast":
      return { min: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.Minus, { ...iconProps }), max: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.Plus, { ...iconProps }) };
    case "brightness":
    default:
      return { min: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.SunDim, { ...iconProps }), max: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react2.Sun, { ...iconProps }) };
  }
}
var Slider = ({
  value = FIGMA_SLIDER_DEFAULTS.value,
  onChange,
  min = FIGMA_SLIDER_DEFAULTS.min,
  max = FIGMA_SLIDER_DEFAULTS.max,
  step = FIGMA_SLIDER_DEFAULTS.step,
  mode = FIGMA_SLIDER_DEFAULTS.mode,
  width = FIGMA_SLIDER_DEFAULTS.width,
  state = FIGMA_SLIDER_DEFAULTS.state,
  showTicks = FIGMA_SLIDER_DEFAULTS.showTicks,
  tickCount = FIGMA_SLIDER_DEFAULTS.tickCount,
  snapToTicks = FIGMA_SLIDER_DEFAULTS.snapToTicks,
  showSymbols = FIGMA_SLIDER_DEFAULTS.showSymbols,
  symbolPreset = FIGMA_SLIDER_DEFAULTS.symbolPreset,
  minSymbol,
  maxSymbol,
  showSeparator = FIGMA_SLIDER_DEFAULTS.showSeparator,
  accent = FIGMA_SLIDER_DEFAULTS.accent,
  disabled = FIGMA_SLIDER_DEFAULTS.disabled,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  ariaLabel = "Slider",
  className = ""
}) => {
  const trackContainerRef = (0, import_react4.useRef)(null);
  const [isDragging, setIsDragging] = (0, import_react4.useState)(false);
  const isDark = mode === "dark";
  const isActiveGlass = !disabled && (isDragging || state === "active");
  const percent = sliderValueToPercent(value, min, max);
  const separatorColor = isDark ? "rgba(255, 255, 255, 0.14)" : "rgb(230, 230, 230)";
  const symbolColor = isDark ? "rgba(235, 235, 245, 0.6)" : "rgba(60, 60, 67, 0.6)";
  const trackBg = isDark ? "rgba(120, 120, 128, 0.36)" : "rgba(120, 120, 128, 0.2)";
  const tickColor = isDark ? "rgba(235, 235, 245, 0.22)" : "rgba(60, 60, 67, 0.18)";
  const accentColor = isDark ? SLIDER_ACCENT_COLORS[accent].dark : SLIDER_ACCENT_COLORS[accent].light;
  const symbols = renderSymbolPair(symbolPreset);
  const safeTickCount = Math.max(2, Math.min(11, Math.round(tickCount)));
  const KNOB_IDLE_W = 38;
  const KNOB_IDLE_H = 24;
  const KNOB_ACTIVE_W = 50;
  const KNOB_ACTIVE_H = 32;
  const updateFromClientX = (clientX) => {
    const el = trackContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const usableStart = rect.left + KNOB_IDLE_W / 2;
    const usableWidth = Math.max(1, rect.width - KNOB_IDLE_W);
    const ratio = Math.min(1, Math.max(0, (clientX - usableStart) / usableWidth));
    const raw = min + ratio * (max - min);
    const next = snapSliderValue(raw, min, max, step, snapToTicks, safeTickCount);
    onChange?.(next);
  };
  const handlePointerDown = (e) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };
  const handlePointerMove = (e) => {
    if (!isDragging || disabled) return;
    updateFromClientX(e.clientX);
  };
  const handlePointerUp = () => {
    if (isDragging) {
      setIsDragging(false);
    }
  };
  const handleKeyDown = (e) => {
    if (disabled) return;
    const tickStep = snapToTicks && safeTickCount >= 2 ? (max - min) / (safeTickCount - 1) : step;
    const largeStep = Math.max(tickStep, (max - min) / 10);
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = value + tickStep;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = value - tickStep;
    else if (e.key === "PageUp") next = value + largeStep;
    else if (e.key === "PageDown") next = value - largeStep;
    else if (e.key === "Home") next = min;
    else if (e.key === "End") next = max;
    if (next !== null) {
      e.preventDefault();
      onChange?.(snapSliderValue(next, min, max, step, snapToTicks, safeTickCount));
    }
  };
  const knobLeftCalc = `calc(${KNOB_IDLE_W / 2}px + (100% - ${KNOB_IDLE_W}px) * ${percent / 100})`;
  const activeGlassTokens = {
    frost: 4,
    refraction: 0.9,
    depth: 14,
    dispersion: 0.35,
    lightAngle: 30,
    lightIntensity: 0.38,
    splay: 0.35,
    surfaceOpacity: 0.22,
    ...glass
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "div",
    {
      "data-testid": "slightly-ios-slider",
      "data-mode": mode,
      "data-state": isActiveGlass ? "active" : "idle",
      "data-disabled": disabled ? "true" : "false",
      className: `font-sf-pro flex flex-col select-none ${disabled ? "opacity-45" : ""} ${className}`,
      style: {
        width: `${width}px`,
        maxWidth: "100%",
        height: "52px",
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingBottom: "1px"
      },
      children: [
        showSeparator && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "div",
          {
            "aria-hidden": "true",
            style: {
              height: "1px",
              width: "100%",
              backgroundColor: separatorColor,
              mixBlendMode: isDark ? "normal" : "plus-darker",
              flexShrink: 0
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "div",
          {
            className: "flex flex-1 items-center",
            style: {
              height: "50px",
              gap: "12px"
            },
            children: [
              showSymbols && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  tabIndex: -1,
                  disabled,
                  "aria-label": "Set minimum value",
                  onClick: () => !disabled && onChange?.(min),
                  className: "flex shrink-0 items-center justify-center border-0 bg-transparent transition-opacity hover:opacity-85 disabled:cursor-not-allowed",
                  style: {
                    width: "32px",
                    height: "50px",
                    color: symbolColor,
                    cursor: disabled ? "not-allowed" : "pointer"
                  },
                  children: minSymbol ?? symbols.min
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                "div",
                {
                  ref: trackContainerRef,
                  role: "slider",
                  tabIndex: disabled ? -1 : 0,
                  "aria-label": ariaLabel,
                  "aria-valuemin": min,
                  "aria-valuemax": max,
                  "aria-valuenow": value,
                  "aria-disabled": disabled || void 0,
                  onPointerDown: handlePointerDown,
                  onPointerMove: handlePointerMove,
                  onPointerUp: handlePointerUp,
                  onPointerCancel: handlePointerUp,
                  onKeyDown: handleKeyDown,
                  className: `relative flex h-full min-w-0 flex-1 items-center focus-visible:outline-2 focus-visible:outline-offset-2 ${isDark ? "focus-visible:outline-white" : "focus-visible:outline-[#111318]"}`,
                  style: {
                    touchAction: "none",
                    cursor: disabled ? "not-allowed" : isDragging ? "grabbing" : "pointer",
                    borderRadius: "12px"
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "div",
                      {
                        className: "relative w-full overflow-hidden",
                        style: {
                          height: "6px",
                          borderRadius: "3px",
                          backgroundColor: trackBg
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                          "div",
                          {
                            "data-testid": "slider-track-fill",
                            style: {
                              position: "absolute",
                              left: 0,
                              top: 0,
                              bottom: 0,
                              width: percent <= 0 ? "0px" : knobLeftCalc,
                              borderRadius: "3px",
                              backgroundColor: accentColor,
                              transition: isDragging ? "none" : "width 140ms cubic-bezier(0.16, 1, 0.3, 1)"
                            }
                          }
                        )
                      }
                    ),
                    showTicks && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "div",
                      {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute flex items-center justify-between",
                        style: {
                          left: "16px",
                          right: "16px",
                          top: "calc(50% + 7px)",
                          height: "4px"
                        },
                        children: Array.from({ length: safeTickCount }, (_, idx) => {
                          const tickRatio = idx / (safeTickCount - 1);
                          const passed = percent / 100 >= tickRatio - 1e-3 && percent > 0;
                          return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                            "span",
                            {
                              style: {
                                width: "4px",
                                height: "4px",
                                borderRadius: "9999px",
                                backgroundColor: passed ? accentColor : tickColor,
                                opacity: passed ? 0.55 : 1,
                                transition: "background-color 140ms ease, opacity 140ms ease"
                              }
                            },
                            idx
                          );
                        })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "div",
                      {
                        "data-testid": "slider-knob",
                        style: {
                          position: "absolute",
                          left: knobLeftCalc,
                          top: "50%",
                          width: `${isActiveGlass ? KNOB_ACTIVE_W : KNOB_IDLE_W}px`,
                          height: `${isActiveGlass ? KNOB_ACTIVE_H : KNOB_IDLE_H}px`,
                          transform: "translate(-50%, -50%)",
                          transition: isDragging ? "width 160ms cubic-bezier(0.22, 1, 0.36, 1), height 160ms cubic-bezier(0.22, 1, 0.36, 1)" : "left 140ms cubic-bezier(0.16, 1, 0.3, 1), width 180ms cubic-bezier(0.22, 1, 0.36, 1), height 180ms cubic-bezier(0.22, 1, 0.36, 1)",
                          zIndex: 10
                        },
                        children: isActiveGlass ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                          LiquidGlassSurface,
                          {
                            cornerRadius: 100,
                            mode,
                            glass: activeGlassTokens,
                            backdropRef,
                            backdropRevision,
                            positionKey: `${positionKey ?? ""}-${Math.round(percent)}`,
                            className: "h-full w-full",
                            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "h-full w-full" })
                          }
                        ) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                          "div",
                          {
                            style: {
                              width: "100%",
                              height: "100%",
                              borderRadius: "100px",
                              backgroundColor: "#FFFFFF",
                              boxShadow: "0 6px 13px rgba(0, 0, 0, 0.12), 0 0.5px 4px rgba(0, 0, 0, 0.12)"
                            }
                          }
                        )
                      }
                    )
                  ]
                }
              ),
              showSymbols && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  tabIndex: -1,
                  disabled,
                  "aria-label": "Set maximum value",
                  onClick: () => !disabled && onChange?.(max),
                  className: "flex shrink-0 items-center justify-center border-0 bg-transparent transition-opacity hover:opacity-85 disabled:cursor-not-allowed",
                  style: {
                    width: "32px",
                    height: "50px",
                    color: symbolColor,
                    cursor: disabled ? "not-allowed" : "pointer"
                  },
                  children: maxSymbol ?? symbols.max
                }
              )
            ]
          }
        )
      ]
    }
  );
};

// src/design-system/toggle-switch/ToggleSwitch.tsx
var import_react5 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var ToggleSwitch = ({
  checked = FIGMA_TOGGLE_SWITCH_DEFAULTS.checked,
  onChange,
  disabled = !FIGMA_TOGGLE_SWITCH_DEFAULTS.enabled,
  mode = FIGMA_TOGGLE_SWITCH_DEFAULTS.mode,
  state = FIGMA_TOGGLE_SWITCH_DEFAULTS.state,
  showAxLabel = FIGMA_TOGGLE_SWITCH_DEFAULTS.showAxLabel,
  accent = FIGMA_TOGGLE_SWITCH_DEFAULTS.accent,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  ariaLabel = "Toggle switch",
  className = ""
}) => {
  const [isPressed, setIsPressed] = (0, import_react5.useState)(false);
  const dragStartRef = (0, import_react5.useRef)(null);
  const isDark = mode === "dark";
  const isActiveGlass = !disabled && (isPressed || state === "active");
  const onTrackColor = isDark ? TOGGLE_ACCENT_COLORS[accent].dark : TOGGLE_ACCENT_COLORS[accent].light;
  const offTrackColor = isDark ? "rgba(120, 120, 128, 0.34)" : "rgba(120, 120, 128, 0.18)";
  const axOffStroke = isDark ? "rgba(235, 235, 245, 0.55)" : "rgba(60, 60, 67, 0.45)";
  const knobWidth = isActiveGlass ? 46 : 38;
  const knobHeight = isActiveGlass ? 30 : 24;
  const knobLeft = checked ? isActiveGlass ? 20 : 24 : isActiveGlass ? -2 : 2;
  const activeGlassTokens = {
    frost: 4,
    refraction: 0.9,
    depth: 14,
    dispersion: 0.35,
    lightAngle: 30,
    lightIntensity: 0.4,
    splay: 0.35,
    surfaceOpacity: 0.24,
    ...glass
  };
  const commitToggle = (forced) => {
    const next = resolveToggleNextChecked(checked, !disabled, forced);
    if (next !== checked) {
      onChange?.(next);
    }
  };
  const handlePointerDown = (e) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPressed(true);
    dragStartRef.current = { x: e.clientX, moved: false };
  };
  const handlePointerMove = (e) => {
    if (!isPressed || !dragStartRef.current || disabled) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 10) {
      dragStartRef.current.moved = true;
      if (dx > 10 && !checked) commitToggle(true);
      else if (dx < -10 && checked) commitToggle(false);
    }
  };
  const handlePointerUp = () => {
    if (!isPressed) return;
    const wasSwipe = dragStartRef.current?.moved ?? false;
    setIsPressed(false);
    dragStartRef.current = null;
    if (!wasSwipe) {
      commitToggle();
    }
  };
  const handlePointerCancel = () => {
    setIsPressed(false);
    dragStartRef.current = null;
  };
  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      commitToggle();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      commitToggle(true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      commitToggle(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": checked,
      "aria-label": ariaLabel,
      "aria-disabled": disabled || void 0,
      disabled,
      "data-testid": "slightly-ios-toggle-switch",
      "data-checked": checked ? "true" : "false",
      "data-state": isActiveGlass ? "active" : "idle",
      "data-mode": mode,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerCancel,
      onKeyDown: handleKeyDown,
      className: `relative inline-flex shrink-0 items-center border-0 p-0 select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 ${disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"} ${isDark ? "focus-visible:outline-white" : "focus-visible:outline-[#111318]"} ${className}`,
      style: {
        width: "64px",
        height: "28px",
        borderRadius: "100px",
        backgroundColor: checked ? onTrackColor : offTrackColor,
        touchAction: "none"
      },
      children: [
        showAxLabel && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "span",
            {
              "aria-hidden": "true",
              "data-testid": "toggle-ax-on",
              className: "pointer-events-none absolute left-[2px] top-1/2 flex -translate-y-1/2 items-center justify-center transition-opacity duration-150",
              style: {
                width: "21px",
                height: "10px",
                opacity: checked ? 1 : 0
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "span",
                {
                  style: {
                    width: "1.5px",
                    height: "10px",
                    borderRadius: "1px",
                    backgroundColor: "#FFFFFF"
                  }
                }
              )
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "span",
            {
              "aria-hidden": "true",
              "data-testid": "toggle-ax-off",
              className: "pointer-events-none absolute right-[2px] top-1/2 flex -translate-y-1/2 items-center justify-center transition-opacity duration-150",
              style: {
                width: "21px",
                height: "10px",
                opacity: checked ? 0 : 1
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "span",
                {
                  style: {
                    width: "9px",
                    height: "9px",
                    borderRadius: "9999px",
                    border: `1.5px solid ${axOffStroke}`
                  }
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "span",
          {
            "data-testid": "toggle-knob",
            "aria-hidden": "true",
            style: {
              position: "absolute",
              left: `${knobLeft}px`,
              top: "50%",
              width: `${knobWidth}px`,
              height: `${knobHeight}px`,
              transform: "translateY(-50%)",
              transition: "left 200ms cubic-bezier(0.22, 1, 0.36, 1), width 180ms cubic-bezier(0.22, 1, 0.36, 1), height 180ms cubic-bezier(0.22, 1, 0.36, 1)",
              zIndex: 10
            },
            children: isActiveGlass ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              LiquidGlassSurface,
              {
                cornerRadius: 100,
                mode,
                glass: activeGlassTokens,
                backdropRef,
                backdropRevision,
                positionKey: `${positionKey ?? ""}-${checked ? "on" : "off"}`,
                className: "h-full w-full",
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "h-full w-full" })
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "span",
              {
                className: "block h-full w-full",
                style: {
                  borderRadius: "100px",
                  backgroundColor: "#FFFFFF",
                  boxShadow: "0 3px 8px rgba(0, 0, 0, 0.12), 0 1px 1px rgba(0, 0, 0, 0.08)"
                }
              }
            )
          }
        )
      ]
    }
  );
};

// src/design-system/tab-bar/TabBar.tsx
var import_lucide_react3 = require("lucide-react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var TAB_BAR_ICONS = [
  { id: "sparkles", label: "Sparkles" },
  { id: "home", label: "Home" },
  { id: "compass", label: "Explore" },
  { id: "layers", label: "Library" },
  { id: "bell", label: "Alerts" },
  { id: "bookmark", label: "Saved" },
  { id: "folder", label: "Files" },
  { id: "user", label: "Profile" },
  { id: "settings", label: "Settings" },
  { id: "star", label: "Favorites" }
];
function TabIcon({ name, size = 18 }) {
  const props = { size, strokeWidth: 2, "aria-hidden": true };
  switch (name) {
    case "home":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Home, { ...props });
    case "compass":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Compass, { ...props });
    case "layers":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Layers, { ...props });
    case "bell":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Bell, { ...props });
    case "bookmark":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Bookmark, { ...props });
    case "folder":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Folder, { ...props });
    case "user":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.User, { ...props });
    case "settings":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Settings, { ...props });
    case "star":
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Star, { ...props });
    case "sparkles":
    default:
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Sparkles, { ...props });
  }
}
var TabBar = ({
  orientation = FIGMA_TAB_BAR_DEFAULTS.orientation,
  mode = FIGMA_TAB_BAR_DEFAULTS.mode,
  type = FIGMA_TAB_BAR_DEFAULTS.type,
  minimized = FIGMA_TAB_BAR_DEFAULTS.minimized,
  activeId,
  items = FIGMA_TAB_BAR_DEFAULTS.items,
  onSelect,
  onSearchClick,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  ariaLabel = "Tab bar navigation",
  className = ""
}) => {
  const isDark = mode === "dark";
  const isVertical = orientation === "vertical";
  const resolvedActiveIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[resolvedActiveIndex] ?? items[0];
  const selectedColor = isDark ? "#0A84FF" : "#0088FF";
  const idleColor = isDark ? "#FFFFFF" : "rgb(26, 26, 26)";
  const selectionBg = isDark ? "rgba(255, 255, 255, 0.16)" : "rgb(237, 237, 237)";
  const mergedGlass = {
    ...FIGMA_TAB_BAR_GLASS_DEFAULTS,
    ...glass
  };
  const visibleItems = minimized && activeItem ? [activeItem] : items;
  const activeVisibleIndex = minimized ? 0 : resolvedActiveIndex;
  const horizontalTabWidth = visibleItems.length <= 2 ? 90 : visibleItems.length === 3 ? 82 : visibleItems.length === 4 ? 76 : 68;
  const horizontalPillHeight = minimized ? 50 : 62;
  const horizontalInnerHeight = minimized ? 42 : 54;
  const verticalTabSize = 48;
  const verticalGap = 2;
  const verticalPaddingY = minimized ? 4 : 6;
  const handleKeyDown = (e) => {
    if (minimized || visibleItems.length <= 1) return;
    const prevKey = isVertical ? "ArrowUp" : "ArrowLeft";
    const nextKey = isVertical ? "ArrowDown" : "ArrowRight";
    let nextIndex = null;
    if (e.key === nextKey) {
      nextIndex = (activeVisibleIndex + 1) % visibleItems.length;
    } else if (e.key === prevKey) {
      nextIndex = (activeVisibleIndex - 1 + visibleItems.length) % visibleItems.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = visibleItems.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const target = visibleItems[nextIndex];
      if (target) onSelect?.(target.id, target);
    }
  };
  const searchSize = isVertical ? 48 : horizontalPillHeight;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    "div",
    {
      "data-testid": "slightly-ios-tab-bar",
      "data-orientation": orientation,
      "data-mode": mode,
      "data-type": type,
      "data-minimized": minimized ? "true" : "false",
      className: `font-sf-pro inline-flex max-w-full items-center select-none ${isVertical ? "flex-col" : "flex-row"} ${className}`,
      style: { gap: "12px" },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          LiquidGlassSurface,
          {
            cornerRadius: 1e3,
            mode,
            glass: mergedGlass,
            backdropRef,
            backdropRevision,
            positionKey: `${positionKey ?? ""}-${orientation}-${minimized ? "min" : "full"}-${visibleItems.length}`,
            className: "max-w-full",
            children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
              "div",
              {
                role: "tablist",
                "aria-label": ariaLabel,
                "aria-orientation": orientation,
                onKeyDown: handleKeyDown,
                className: `relative flex items-center ${isVertical ? "flex-col" : "flex-row"}`,
                style: isVertical ? {
                  width: "48px",
                  paddingTop: `${verticalPaddingY}px`,
                  paddingBottom: `${verticalPaddingY}px`,
                  gap: `${verticalGap}px`
                } : {
                  height: `${horizontalPillHeight}px`,
                  paddingLeft: "4px",
                  paddingRight: "4px",
                  paddingTop: "4px",
                  paddingBottom: "4px"
                },
                children: [
                  !minimized && visibleItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "span",
                    {
                      "aria-hidden": "true",
                      "data-testid": "tab-bar-selection-pill",
                      className: "pointer-events-none absolute",
                      style: isVertical ? {
                        left: "2px",
                        width: "44px",
                        height: "52px",
                        top: `${verticalPaddingY - 2}px`,
                        borderRadius: "100px",
                        backgroundColor: selectionBg,
                        mixBlendMode: isDark ? "normal" : "plus-darker",
                        transform: `translate3d(0, ${activeVisibleIndex * (verticalTabSize + verticalGap)}px, 0)`,
                        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                      } : {
                        top: "4px",
                        height: `${horizontalInnerHeight}px`,
                        left: "4px",
                        width: `calc((100% - 8px) / ${visibleItems.length})`,
                        borderRadius: "100px",
                        backgroundColor: selectionBg,
                        mixBlendMode: isDark ? "normal" : "plus-darker",
                        transform: `translate3d(${activeVisibleIndex * 100}%, 0, 0)`,
                        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                      }
                    }
                  ),
                  visibleItems.map((item) => {
                    const isSelected = activeItem?.id === item.id;
                    const color = isSelected ? selectedColor : idleColor;
                    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": isSelected,
                        "aria-label": item.label,
                        tabIndex: isSelected ? 0 : -1,
                        onClick: () => onSelect?.(item.id, item),
                        className: `relative z-10 flex flex-col items-center justify-center border-0 bg-transparent transition-transform duration-150 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${isDark ? "focus-visible:outline-white" : "focus-visible:outline-[#111318]"}`,
                        style: isVertical ? {
                          width: `${verticalTabSize}px`,
                          height: `${verticalTabSize}px`,
                          borderRadius: "100px",
                          cursor: "pointer",
                          color
                        } : {
                          width: minimized ? "56px" : `${horizontalTabWidth}px`,
                          maxWidth: "100%",
                          flex: minimized ? "0 0 auto" : "1 1 0%",
                          height: `${horizontalInnerHeight}px`,
                          paddingTop: minimized ? "4px" : "6px",
                          paddingBottom: minimized ? "4px" : "7px",
                          paddingLeft: "6px",
                          paddingRight: "6px",
                          gap: "1px",
                          borderRadius: "100px",
                          cursor: "pointer",
                          color
                        },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                            "span",
                            {
                              className: "relative flex items-center justify-center",
                              style: { height: isVertical ? "28px" : minimized ? "24px" : "28px" },
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(TabIcon, { name: item.icon, size: isVertical ? 18 : 19 }),
                                item.badge && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                                  "span",
                                  {
                                    className: "absolute -right-2.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF383C] px-1 font-sf-pro text-[10px] font-semibold leading-none text-white tabular-nums",
                                    children: item.badge
                                  }
                                )
                              ]
                            }
                          ),
                          !isVertical && !minimized && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                            "span",
                            {
                              className: "w-full truncate text-center",
                              style: {
                                fontFamily: "var(--si-sf-pro)",
                                fontWeight: 590,
                                fontSize: "10px",
                                lineHeight: "12px",
                                letterSpacing: isSelected ? "-0.1px" : "0px",
                                color
                              },
                              children: item.label
                            }
                          )
                        ]
                      },
                      item.id
                    );
                  })
                ]
              }
            )
          }
        ),
        type === "search" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          LiquidGlassSurface,
          {
            cornerRadius: 1e3,
            mode,
            glass: mergedGlass,
            backdropRef,
            backdropRevision,
            positionKey: `${positionKey ?? ""}-search-${orientation}-${minimized ? "min" : "full"}`,
            children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "button",
              {
                type: "button",
                "data-testid": "tab-bar-search-button",
                "aria-label": "Search",
                onClick: () => onSearchClick?.(),
                className: `flex items-center justify-center border-0 bg-transparent transition-transform duration-150 active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${isDark ? "focus-visible:outline-white" : "focus-visible:outline-[#111318]"}`,
                style: {
                  width: `${searchSize}px`,
                  height: `${searchSize}px`,
                  borderRadius: "1000px",
                  cursor: "pointer",
                  color: idleColor
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Search, { size: isVertical ? 18 : 20, strokeWidth: 2.1, "aria-hidden": "true" })
              }
            )
          }
        )
      ]
    }
  );
};

// src/design-system/typography/Typography.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Typography({
  scale = "body",
  variant = "regular",
  as,
  color = "primary",
  mode = "light",
  align,
  tabularNums = false,
  truncate = false,
  scaleFactor = 1,
  className = "",
  style,
  children,
  "data-testid": dataTestId = "slightly-ios-typography"
}) {
  const spec = getTypographyStyle(scale, variant);
  const Tag = as ?? spec.defaultElement;
  const computedStyle = getTypographyCssStyle(spec.scale, spec.variant, {
    scaleFactor,
    color,
    mode,
    align,
    tabularNums
  });
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    Tag,
    {
      "data-testid": dataTestId,
      "data-scale": spec.scale,
      "data-variant": spec.variant,
      "data-figma-style": spec.figmaName,
      "data-mode": mode,
      className: `font-sf-pro m-0 ${truncate ? "truncate" : ""} ${className}`.trim(),
      style: { ...computedStyle, ...style },
      children
    }
  );
}

// src/design-system/segmented-control/SegmentedControl.tsx
var import_react6 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
function SegmentedControl({
  options,
  value,
  onChange,
  size = "large",
  mode = "light",
  surface = "standard",
  width = 370,
  fullWidth = false,
  disabled = false,
  glass = FIGMA_GLASS_DEFAULTS,
  backdropRef,
  backdropRevision,
  ariaLabel = "Segmented control",
  className = ""
}) {
  const trackRef = (0, import_react6.useRef)(null);
  const [dragging, setDragging] = (0, import_react6.useState)(false);
  const metrics = SEGMENTED_CONTROL_SIZE_METRICS[size];
  const palette = FIGMA_SEGMENTED_CONTROL_COLORS[mode];
  const safeCount = Math.max(1, options.length);
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.id === value)
  );
  const resolvedWidth = clampSegmentWidth(width);
  const selectByPointer = (0, import_react6.useCallback)(
    (clientX) => {
      if (disabled || !trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = (clientX - rect.left) / rect.width;
      const nextIdx = resolveSegmentIndexFromRatio(ratio, options.length);
      const nextOption = options[nextIdx];
      if (nextOption && !nextOption.disabled && nextOption.id !== value) {
        onChange(nextOption.id);
      }
    },
    [disabled, onChange, options, value]
  );
  const handlePointerDown = (e) => {
    if (disabled) return;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    selectByPointer(e.clientX);
  };
  const handlePointerMove = (e) => {
    if (!dragging || disabled) return;
    selectByPointer(e.clientX);
  };
  const handlePointerUp = (e) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };
  const handleKeyDown = (e, currentIndex) => {
    if (disabled) return;
    const enabledIndices = options.map((o, i) => o.disabled ? -1 : i).filter((i) => i !== -1);
    if (enabledIndices.length === 0) return;
    const pos = enabledIndices.indexOf(currentIndex);
    let nextIndex = null;
    if (e.key === "ArrowRight") {
      nextIndex = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (e.key === "ArrowLeft") {
      nextIndex = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === "Home") {
      nextIndex = enabledIndices[0];
    } else if (e.key === "End") {
      nextIndex = enabledIndices[enabledIndices.length - 1];
    }
    if (nextIndex !== null) {
      e.preventDefault();
      onChange(options[nextIndex].id);
    }
  };
  const totalGapPx = (safeCount - 1) * metrics.gap;
  const pillWidthCalc = `calc((100% - ${totalGapPx}px) / ${safeCount})`;
  const pillTranslateCalc = `calc(${activeIndex} * (100% + ${metrics.gap}px))`;
  const innerTrack = /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    "div",
    {
      ref: trackRef,
      role: "radiogroup",
      "aria-label": ariaLabel,
      "aria-disabled": disabled || void 0,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      className: "relative flex w-full select-none items-center touch-none",
      style: {
        padding: `${metrics.padding}px`,
        height: `${metrics.height}px`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "div",
        {
          className: "relative flex w-full items-center",
          style: {
            gap: `${metrics.gap}px`,
            height: `${metrics.pillHeight}px`
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "div",
              {
                "aria-hidden": "true",
                "data-testid": "segmented-control-indicator",
                className: "pointer-events-none absolute top-0 left-0 rounded-full",
                style: {
                  width: pillWidthCalc,
                  height: `${metrics.pillHeight}px`,
                  transform: `translate3d(${pillTranslateCalc}, 0, 0) scale(${dragging ? 1.02 : 1})`,
                  transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease, box-shadow 180ms ease",
                  backgroundColor: surface === "glass" ? mode === "dark" ? "rgba(255, 255, 255, 0.24)" : "rgba(255, 255, 255, 0.88)" : palette.selectedFill,
                  boxShadow: dragging && surface === "glass" ? "0 4px 20px rgba(0, 0, 0, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.7)" : palette.selectedShadow
                }
              }
            ),
            options.map((option, index) => {
              const isSelected = option.id === value;
              const isOptionDisabled = disabled || Boolean(option.disabled);
              return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  role: "radio",
                  "aria-checked": isSelected,
                  disabled: isOptionDisabled,
                  tabIndex: isSelected ? 0 : -1,
                  "data-testid": `segmented-option-${option.id}`,
                  "data-selected": isSelected ? "true" : "false",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!isOptionDisabled) onChange(option.id);
                  },
                  onKeyDown: (e) => handleKeyDown(e, index),
                  className: "font-sf-pro relative z-10 flex h-full min-w-0 flex-1 items-center justify-center rounded-full px-1.5 py-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF]/70 disabled:cursor-not-allowed",
                  style: {
                    color: palette.labelPrimary,
                    opacity: option.disabled && !disabled ? 0.38 : 1,
                    fontSize: `${metrics.fontSize}px`,
                    lineHeight: `${metrics.lineHeight}px`,
                    letterSpacing: `${metrics.letterSpacing}px`,
                    fontWeight: isSelected ? 590 : 510,
                    transition: "font-weight 140ms ease, opacity 140ms ease"
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "w-full truncate text-center", children: option.label })
                },
                option.id
              );
            })
          ]
        }
      )
    }
  );
  const containerStyle = {
    width: fullWidth ? "100%" : `${resolvedWidth}px`,
    maxWidth: "100%",
    height: `${metrics.height}px`,
    opacity: disabled ? 0.48 : 1
  };
  if (surface === "glass") {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "div",
      {
        "data-testid": "slightly-ios-segmented-control",
        "data-size": size,
        "data-mode": mode,
        "data-surface": "glass",
        "data-enabled": disabled ? "false" : "true",
        className: `inline-block transition-opacity ${className}`.trim(),
        style: containerStyle,
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          LiquidGlassSurface,
          {
            cornerRadius: 100,
            mode,
            glass,
            backdropRef,
            backdropRevision,
            className: "h-full w-full",
            children: innerTrack
          }
        )
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    "div",
    {
      "data-testid": "slightly-ios-segmented-control",
      "data-size": size,
      "data-mode": mode,
      "data-surface": "standard",
      "data-enabled": disabled ? "false" : "true",
      className: `inline-block overflow-hidden rounded-[100px] transition-[background-color,opacity] ${className}`.trim(),
      style: {
        ...containerStyle,
        backgroundColor: palette.trackFill
      },
      children: innerTrack
    }
  );
}

// src/design-system/window/Window.tsx
var import_react7 = require("react");
var import_lucide_react4 = require("lucide-react");
var import_jsx_runtime9 = require("react/jsx-runtime");
var SYMBOL_ICONS = {
  document: import_lucide_react4.FileText,
  folder: import_lucide_react4.Folder,
  terminal: import_lucide_react4.Terminal,
  layers: import_lucide_react4.Layers,
  sparkles: import_lucide_react4.Sparkles
};
var TRAFFIC_LIGHT_STYLES = {
  close: {
    background: "radial-gradient(circle at 50% 30%, #FF827A 0%, #FA6157 62%, #E2483E 100%)",
    boxShadow: "0 1.5px 1px rgba(250, 129, 120, 0.15), inset 0 0 1px rgba(196, 0, 0, 0.55), inset 0 1px 2px rgba(255, 255, 255, 0.35)",
    glyphColor: "#5C0B06"
  },
  minimize: {
    background: "radial-gradient(circle at 50% 30%, #FFE07D 0%, #FFBD2E 62%, #E19E18 100%)",
    boxShadow: "0 1.5px 1px rgba(255, 215, 89, 0.15), inset 0 0 1px rgba(158, 10, 0, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.4)",
    glyphColor: "#6D4200"
  },
  zoom: {
    background: "radial-gradient(circle at 50% 30%, #86E676 0%, #28C840 62%, #19A82F 100%)",
    boxShadow: "0 1.5px 1px rgba(173, 227, 146, 0.15), inset 0 0 1px rgba(0, 86, 0, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.38)",
    glyphColor: "#004E0E"
  }
};
function Window({
  title = "Title",
  subtitle = "Subtitle",
  showSubtitle = false,
  edited = false,
  showSymbol = false,
  symbol = "document",
  mode = "light",
  active = true,
  windowType = "default-title",
  surface = "solid",
  width = 840,
  height = 400,
  cornerRadius = 16,
  showScrollbar = true,
  electronDragRegion = true,
  glass = FIGMA_GLASS_DEFAULTS,
  backdropRef,
  backdropRevision,
  sidebarContent,
  toolbarContent,
  onClose,
  onMinimize,
  onZoom,
  onTitleBarPointerDown,
  children,
  className = ""
}) {
  const scrollRef = (0, import_react7.useRef)(null);
  const [controlsHovered, setControlsHovered] = (0, import_react7.useState)(false);
  const [thumbMetrics, setThumbMetrics] = (0, import_react7.useState)({
    visible: false,
    thumbHeight: 0,
    thumbTop: 0
  });
  const palette = FIGMA_WINDOW_COLORS[mode];
  const resolvedRadius = clampWindowRadius(cornerRadius);
  const resolvedHeight = clampWindowHeight(height);
  const resolvedWidth = typeof width === "number" ? `${clampWindowWidth(width)}px` : width;
  const SymbolIcon = SYMBOL_ICONS[symbol] ?? import_lucide_react4.FileText;
  const isDark = mode === "dark";
  const showColoredControls = active || controlsHovered;
  const updateScrollbar = (0, import_react7.useCallback)(() => {
    const el = scrollRef.current;
    if (!el) return;
    const trackHeight = Math.max(0, el.clientHeight - 12);
    const next = computeScrollbarThumbMetrics(
      el.scrollTop,
      el.scrollHeight,
      el.clientHeight,
      trackHeight
    );
    setThumbMetrics(next);
  }, []);
  (0, import_react7.useEffect)(() => {
    updateScrollbar();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => updateScrollbar());
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateScrollbar, resolvedHeight, width, windowType, children]);
  const titleBarDragStyle = electronDragRegion ? { WebkitAppRegion: "drag" } : {};
  const noDragStyle = electronDragRegion ? { WebkitAppRegion: "no-drag" } : {};
  const renderTrafficLights = () => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    "div",
    {
      "data-testid": "window-traffic-lights",
      onMouseEnter: () => setControlsHovered(true),
      onMouseLeave: () => setControlsHovered(false),
      style: noDragStyle,
      className: "flex shrink-0 items-center gap-[9px] pr-2",
      children: [
        {
          id: "close",
          label: "Close window",
          handler: onClose,
          icon: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react4.X, { className: "h-2.5 w-2.5 stroke-[2.6]", "aria-hidden": "true" })
        },
        {
          id: "minimize",
          label: "Minimize window",
          handler: onMinimize,
          icon: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react4.Minus, { className: "h-2.5 w-2.5 stroke-[2.6]", "aria-hidden": "true" })
        },
        {
          id: "zoom",
          label: "Zoom window",
          handler: onZoom,
          icon: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react4.Maximize2, { className: "h-2 w-2 stroke-[2.6]", "aria-hidden": "true" })
        }
      ].map((ctrl) => {
        const spec = TRAFFIC_LIGHT_STYLES[ctrl.id];
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            type: "button",
            "aria-label": ctrl.label,
            "data-testid": `window-control-${ctrl.id}`,
            onClick: (e) => {
              e.stopPropagation();
              ctrl.handler?.();
            },
            className: "flex h-[14px] w-[14px] items-center justify-center rounded-full transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0088FF]",
            style: showColoredControls ? {
              background: spec.background,
              boxShadow: spec.boxShadow,
              color: spec.glyphColor
            } : {
              backgroundColor: palette.inactiveControlFill,
              boxShadow: `inset 0 0 0 0.5px ${palette.inactiveControlBorder}`,
              color: "transparent"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "span",
              {
                className: "flex items-center justify-center transition-opacity duration-100",
                style: { opacity: controlsHovered ? 0.88 : 0 },
                children: ctrl.icon
              }
            )
          },
          ctrl.id
        );
      })
    }
  );
  const renderTitleBlock = () => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex min-w-0 items-center gap-[3px]", children: [
    showSymbol && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      SymbolIcon,
      {
        className: "h-[15px] w-[15px] shrink-0",
        style: { color: active ? palette.labelPrimary : palette.labelInactive },
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex min-w-0 flex-col justify-center gap-[1px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "div",
        {
          "data-testid": "window-title",
          className: "font-sf-pro truncate text-[13px] leading-[15px] font-bold",
          style: { color: active ? palette.labelPrimary : palette.labelInactive },
          children: title
        }
      ),
      (showSubtitle || edited) && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        "div",
        {
          "data-testid": "window-subtitle",
          className: "font-sf-pro flex items-center gap-[3px] truncate text-[11px] leading-[13px] font-[510]",
          style: { color: palette.subtitle },
          children: [
            showSubtitle && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "truncate", children: subtitle }),
            edited && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "shrink-0", children: "\u2014 Edited" })
          ]
        }
      )
    ] })
  ] });
  const titleBarHeight = windowType === "toolbar" ? 44 : showSubtitle || edited ? 38 : 32;
  const windowBody = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    "div",
    {
      className: "relative flex h-full w-full flex-col overflow-hidden",
      style: {
        borderRadius: `${resolvedRadius}px`,
        backgroundColor: surface === "glass" ? "transparent" : palette.windowBackground
      },
      children: [
        windowType !== "frameless" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "div",
          {
            "data-testid": "window-title-bar",
            onPointerDown: onTitleBarPointerDown,
            style: {
              minHeight: `${titleBarHeight}px`,
              backgroundColor: surface === "glass" ? isDark ? "rgba(24, 24, 28, 0.42)" : "rgba(255, 255, 255, 0.48)" : palette.titleBarFill,
              borderBottom: `0.67px solid ${palette.titleBarBorder}`,
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              ...titleBarDragStyle
            },
            className: "relative z-20 flex shrink-0 select-none items-center justify-between gap-4 px-2 py-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex min-w-0 items-center gap-4", children: [
                renderTrafficLights(),
                renderTitleBlock()
              ] }),
              windowType === "toolbar" && toolbarContent && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: noDragStyle, className: "flex shrink-0 items-center gap-2 pr-1", children: toolbarContent })
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "div",
          {
            "data-testid": "window-title-bar",
            onPointerDown: onTitleBarPointerDown,
            style: titleBarDragStyle,
            className: "absolute top-0 right-0 left-0 z-20 flex items-center justify-between px-3 py-2.5",
            children: renderTrafficLights()
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative flex min-h-0 flex-1 overflow-hidden", children: [
          windowType === "sidebar" && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "aside",
            {
              "data-testid": "window-sidebar",
              className: "hidden w-44 shrink-0 flex-col border-r p-3 sm:flex",
              style: {
                backgroundColor: surface === "glass" ? isDark ? "rgba(18, 18, 22, 0.35)" : "rgba(255, 255, 255, 0.38)" : palette.sidebarFill,
                borderColor: palette.titleBarBorder
              },
              children: sidebarContent
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "div",
            {
              ref: scrollRef,
              onScroll: updateScrollbar,
              "data-testid": "window-content-area",
              className: `min-w-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${windowType === "frameless" ? "px-5 pt-11 pb-5" : "p-5"}`,
              children
            }
          ),
          showScrollbar && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "div",
            {
              "aria-hidden": "true",
              "data-testid": "window-scrollbar",
              className: "pointer-events-none relative flex w-3 shrink-0 justify-center py-1.5",
              children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "relative h-full w-1.5", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "div",
                {
                  "data-testid": "window-scrollbar-thumb",
                  className: "absolute left-0 w-1.5 rounded-full transition-[height,opacity] duration-150",
                  style: {
                    backgroundColor: palette.scrollbarThumb,
                    height: thumbMetrics.visible ? `${thumbMetrics.thumbHeight}px` : "44%",
                    transform: `translateY(${thumbMetrics.visible ? thumbMetrics.thumbTop : 0}px)`,
                    opacity: thumbMetrics.visible ? 1 : 0.45
                  }
                }
              ) })
            }
          )
        ] })
      ]
    }
  );
  const outerShadow = active ? palette.shadowActive : palette.shadowInactive;
  if (surface === "glass") {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "section",
      {
        "aria-label": `${title} window`,
        "data-testid": "slightly-ios-window",
        "data-mode": mode,
        "data-active": active ? "true" : "false",
        "data-window-type": windowType,
        "data-surface": "glass",
        className: `relative max-w-full transition-shadow ${className}`.trim(),
        style: {
          width: resolvedWidth,
          height: `${resolvedHeight}px`,
          borderRadius: `${resolvedRadius}px`,
          boxShadow: outerShadow
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          LiquidGlassSurface,
          {
            cornerRadius: resolvedRadius,
            mode,
            glass,
            backdropRef,
            backdropRevision,
            className: "h-full w-full",
            children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: { height: `${resolvedHeight}px` }, children: windowBody })
          }
        )
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    "section",
    {
      "aria-label": `${title} window`,
      "data-testid": "slightly-ios-window",
      "data-mode": mode,
      "data-active": active ? "true" : "false",
      "data-window-type": windowType,
      "data-surface": "solid",
      className: `relative max-w-full overflow-hidden transition-shadow ${className}`.trim(),
      style: {
        width: resolvedWidth,
        height: `${resolvedHeight}px`,
        borderRadius: `${resolvedRadius}px`,
        boxShadow: outerShadow
      },
      children: windowBody
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ActionSheet,
  ActionSheetModal,
  CONTEXT_MENU_ICONS,
  CONTEXT_MENU_TOKEN_CATALOG,
  ContextMenu,
  ContextMenuOverlay,
  FIGMA_ACTION_SHEET_DEFAULTS,
  FIGMA_CONTEXT_MENU_DEFAULTS,
  FIGMA_GLASS_DEFAULTS,
  FIGMA_SEGMENTED_CONTROL_COLORS,
  FIGMA_SEGMENTED_CONTROL_DEFAULTS,
  FIGMA_SF_PRO_STACK,
  FIGMA_SLIDER_DEFAULTS,
  FIGMA_TAB_BAR_DEFAULTS,
  FIGMA_TAB_BAR_GLASS_DEFAULTS,
  FIGMA_TOGGLE_SWITCH_DEFAULTS,
  FIGMA_TOKEN_CATALOG,
  FIGMA_TYPOGRAPHY_DEFAULTS,
  FIGMA_TYPOGRAPHY_SCALES,
  FIGMA_TYPOGRAPHY_STYLES,
  FIGMA_WINDOW_COLORS,
  FIGMA_WINDOW_DEFAULTS,
  FIGMA_WINDOW_DIMENSIONS,
  LIQUID_GLASS_DEFAULTS,
  LIQUID_GLASS_ENGINE,
  LiquidGlassSurface,
  SEGMENTED_CONTROL_SIZE_METRICS,
  SEGMENTED_CONTROL_TOKEN_CATALOG,
  SLIDER_ACCENT_COLORS,
  SLIDER_SYMBOL_PRESETS,
  SLIDER_TOKEN_CATALOG,
  SLIGHTLY_IOS_COMPONENTS,
  SegmentedControl,
  Slider,
  TAB_BAR_ICONS,
  TAB_BAR_TOKEN_CATALOG,
  TOGGLE_ACCENT_COLORS,
  TOGGLE_SWITCH_TOKEN_CATALOG,
  TYPOGRAPHY_TOKEN_CATALOG,
  TabBar,
  ToggleSwitch,
  Typography,
  WINDOW_TOKEN_CATALOG,
  Window,
  addActionItem,
  addMenuEntry,
  addSegmentOption,
  addTabItem,
  clampSegmentWidth,
  clampSliderValue,
  clampTypographyScaleFactor,
  clampWindowHeight,
  clampWindowRadius,
  clampWindowWidth,
  computeScrollbarThumbMetrics,
  createGlass,
  createSpring,
  filterTypographyStyles,
  formatLetterSpacing,
  generateActionSheetCssTokens,
  generateActionSheetJsx,
  generateContextMenuCssTokens,
  generateContextMenuJsx,
  generateSegmentedControlCssTokens,
  generateSegmentedControlJsx,
  generateSliderCssTokens,
  generateSliderJsx,
  generateTabBarCssTokens,
  generateTabBarJsx,
  generateToggleSwitchCssTokens,
  generateToggleSwitchJsx,
  generateTypographyCssTokens,
  generateTypographyJsx,
  generateWindowCssTokens,
  generateWindowJsx,
  getAvailableVariantsForScale,
  getTypographyCssStyle,
  getTypographyScaleSpec,
  getTypographyStyle,
  hasCustomGlassTokens,
  hasCustomTabBarGlass,
  mapFigmaGlassToLiquidGlass,
  moveActionItem,
  moveMenuEntry,
  moveSegmentOption,
  moveTabItem,
  reducedMotion,
  removeActionItem,
  removeMenuEntry,
  removeSegmentOption,
  removeTabItem,
  renderLensMap,
  resolveSegmentIndexFromRatio,
  resolveToggleNextChecked,
  resolveTypographyColorValue,
  resolveVariantForScale,
  setSegmentCount,
  setTabBarCount,
  sliderValueToPercent,
  snapSliderValue,
  updateActionItem,
  updateControlAction,
  updateMenuEntry,
  updateSegmentOption,
  updateTabItem
});
//# sourceMappingURL=slightly-ios.cjs.map
