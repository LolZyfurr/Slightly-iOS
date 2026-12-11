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

// src/design-system/tokens.ts
var tokens_exports = {};
__export(tokens_exports, {
  CONTEXT_MENU_TOKEN_CATALOG: () => CONTEXT_MENU_TOKEN_CATALOG,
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
  SEGMENTED_CONTROL_SIZE_METRICS: () => SEGMENTED_CONTROL_SIZE_METRICS,
  SEGMENTED_CONTROL_TOKEN_CATALOG: () => SEGMENTED_CONTROL_TOKEN_CATALOG,
  SLIDER_ACCENT_COLORS: () => SLIDER_ACCENT_COLORS,
  SLIDER_SYMBOL_PRESETS: () => SLIDER_SYMBOL_PRESETS,
  SLIDER_TOKEN_CATALOG: () => SLIDER_TOKEN_CATALOG,
  SLIGHTLY_IOS_COMPONENTS: () => SLIGHTLY_IOS_COMPONENTS,
  TAB_BAR_TOKEN_CATALOG: () => TAB_BAR_TOKEN_CATALOG,
  TOGGLE_ACCENT_COLORS: () => TOGGLE_ACCENT_COLORS,
  TOGGLE_SWITCH_TOKEN_CATALOG: () => TOGGLE_SWITCH_TOKEN_CATALOG,
  TYPOGRAPHY_TOKEN_CATALOG: () => TYPOGRAPHY_TOKEN_CATALOG,
  WINDOW_TOKEN_CATALOG: () => WINDOW_TOKEN_CATALOG,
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
  removeActionItem: () => removeActionItem,
  removeMenuEntry: () => removeMenuEntry,
  removeSegmentOption: () => removeSegmentOption,
  removeTabItem: () => removeTabItem,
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CONTEXT_MENU_TOKEN_CATALOG,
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
  SEGMENTED_CONTROL_SIZE_METRICS,
  SEGMENTED_CONTROL_TOKEN_CATALOG,
  SLIDER_ACCENT_COLORS,
  SLIDER_SYMBOL_PRESETS,
  SLIDER_TOKEN_CATALOG,
  SLIGHTLY_IOS_COMPONENTS,
  TAB_BAR_TOKEN_CATALOG,
  TOGGLE_ACCENT_COLORS,
  TOGGLE_SWITCH_TOKEN_CATALOG,
  TYPOGRAPHY_TOKEN_CATALOG,
  WINDOW_TOKEN_CATALOG,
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
  removeActionItem,
  removeMenuEntry,
  removeSegmentOption,
  removeTabItem,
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
//# sourceMappingURL=tokens.cjs.map
