/**
 * Slightly iOS App Icon Design Tokens, HIG Geometry, SVG Compiler & Code Generators (Zero-React)
 *
 * Grounded in Apple Human Interface Guidelines — App Icons:
 * https://developer.apple.com/design/human-interface-guidelines/app-icons
 */

export type AppIconAppearance = 'default' | 'dark' | 'tinted' | 'clear';
export type AppIconFrame = 'macos-electron' | 'ios-masked' | 'ios-unmasked';
export type AppIconPresetId = 'cobalt' | 'graphite' | 'sunset' | 'emerald' | 'violet' | 'amber' | 'custom';
export type AppIconForegroundKind = 'symbol' | 'monogram' | 'image';
export type AppIconSymbolName =
  | 'sparkles'
  | 'layers'
  | 'command'
  | 'compass'
  | 'bolt'
  | 'aperture'
  | 'music'
  | 'terminal';

export interface AppIconConfig {
  appName: string;
  appearance: AppIconAppearance;
  frame: AppIconFrame;
  preset: AppIconPresetId;
  backgroundTop: string;
  backgroundBottom: string;
  accentColor: string;
  foregroundColor: string;
  foregroundKind: AppIconForegroundKind;
  symbol: AppIconSymbolName;
  monogram: string;
  customImageUrl: string;
  imageScale: number;
  glassRim: boolean;
  specularIntensity: number;
  foregroundShadow: boolean;
  showGrid: boolean;
}

export interface AppIconDimensionsSpec {
  canvasSize: number;
  macOsIconSize: number;
  macOsMargin: number;
  iosIconSize: number;
  squircleCornerRatio: number;
  opticalSafeCircleDiameter: number;
  innerKeylineCircleDiameter: number;
  outerKeylineCircleDiameter: number;
  macOsDropShadow: {
    dy: number;
    blur: number;
    opacity: number;
  };
}

export interface AppIconPresetSpec {
  id: Exclude<AppIconPresetId, 'custom'>;
  label: string;
  backgroundTop: string;
  backgroundBottom: string;
  accentColor: string;
  foregroundColor: string;
}

export interface AppIconIconsetEntry {
  filename: string;
  size: number;
  scale: 1 | 2;
  pointSize: number;
}

export interface AppIconTokenSpecItem {
  higToken: string;
  category: 'Geometry' | 'Appearance' | 'Liquid Glass' | 'Packaging';
  exactValue: string;
  propOrCss: string;
  notes: string;
}

export const APP_ICON_DIMENSIONS: AppIconDimensionsSpec = Object.freeze({
  canvasSize: 1024,
  macOsIconSize: 824,
  macOsMargin: 100,
  iosIconSize: 1024,
  squircleCornerRatio: 0.225,
  opticalSafeCircleDiameter: 624,
  innerKeylineCircleDiameter: 442,
  outerKeylineCircleDiameter: 884,
  macOsDropShadow: Object.freeze({
    dy: 10,
    blur: 14,
    opacity: 0.28,
  }),
});

export const APP_ICON_ELECTRON_SIZES = Object.freeze([
  16, 32, 64, 128, 256, 512, 1024,
] as const);

export const APP_ICON_ICONSET_ENTRIES: readonly AppIconIconsetEntry[] = Object.freeze([
  { filename: 'icon_16x16.png', size: 16, scale: 1, pointSize: 16 },
  { filename: 'icon_16x16@2x.png', size: 32, scale: 2, pointSize: 16 },
  { filename: 'icon_32x32.png', size: 32, scale: 1, pointSize: 32 },
  { filename: 'icon_32x32@2x.png', size: 64, scale: 2, pointSize: 32 },
  { filename: 'icon_128x128.png', size: 128, scale: 1, pointSize: 128 },
  { filename: 'icon_128x128@2x.png', size: 256, scale: 2, pointSize: 128 },
  { filename: 'icon_256x256.png', size: 256, scale: 1, pointSize: 256 },
  { filename: 'icon_256x256@2x.png', size: 512, scale: 2, pointSize: 256 },
  { filename: 'icon_512x512.png', size: 512, scale: 1, pointSize: 512 },
  { filename: 'icon_512x512@2x.png', size: 1024, scale: 2, pointSize: 512 },
]);

export const APP_ICON_PRESETS: Record<
  Exclude<AppIconPresetId, 'custom'>,
  AppIconPresetSpec
> = Object.freeze({
  cobalt: {
    id: 'cobalt',
    label: 'System Blue',
    backgroundTop: '#42B9FF',
    backgroundBottom: '#0066FF',
    accentColor: '#0A84FF',
    foregroundColor: '#FFFFFF',
  },
  graphite: {
    id: 'graphite',
    label: 'Pro Graphite',
    backgroundTop: '#545866',
    backgroundBottom: '#1C1E26',
    accentColor: '#64D2FF',
    foregroundColor: '#FFFFFF',
  },
  sunset: {
    id: 'sunset',
    label: 'Vibrant Coral',
    backgroundTop: '#FF8D47',
    backgroundBottom: '#FF2D55',
    accentColor: '#FF375F',
    foregroundColor: '#FFFFFF',
  },
  emerald: {
    id: 'emerald',
    label: 'Mint Studio',
    backgroundTop: '#34D399',
    backgroundBottom: '#059669',
    accentColor: '#30D158',
    foregroundColor: '#FFFFFF',
  },
  violet: {
    id: 'violet',
    label: 'Indigo Glass',
    backgroundTop: '#9F8BFF',
    backgroundBottom: '#5856D6',
    accentColor: '#BF5AF2',
    foregroundColor: '#FFFFFF',
  },
  amber: {
    id: 'amber',
    label: 'Solar Amber',
    backgroundTop: '#FFD60A',
    backgroundBottom: '#FF9500',
    accentColor: '#FF9F0A',
    foregroundColor: '#FFFFFF',
  },
});

export const APP_ICON_SYMBOL_OPTIONS: ReadonlyArray<{
  id: AppIconSymbolName;
  label: string;
}> = Object.freeze([
  { id: 'sparkles', label: 'Sparkles' },
  { id: 'layers', label: 'Layers' },
  { id: 'command', label: 'Command' },
  { id: 'compass', label: 'Compass' },
  { id: 'bolt', label: 'Bolt' },
  { id: 'aperture', label: 'Aperture' },
  { id: 'music', label: 'Audio' },
  { id: 'terminal', label: 'Terminal' },
]);

export const FIGMA_APP_ICON_DEFAULTS: AppIconConfig = Object.freeze({
  appName: 'Slightly Studio',
  appearance: 'default',
  frame: 'macos-electron',
  preset: 'cobalt',
  backgroundTop: APP_ICON_PRESETS.cobalt.backgroundTop,
  backgroundBottom: APP_ICON_PRESETS.cobalt.backgroundBottom,
  accentColor: APP_ICON_PRESETS.cobalt.accentColor,
  foregroundColor: APP_ICON_PRESETS.cobalt.foregroundColor,
  foregroundKind: 'symbol',
  symbol: 'sparkles',
  monogram: 'Si',
  customImageUrl: '',
  imageScale: 0.72,
  glassRim: true,
  specularIntensity: 0.72,
  foregroundShadow: true,
  showGrid: false,
});

export const APP_ICON_TOKEN_CATALOG: readonly AppIconTokenSpecItem[] = Object.freeze([
  {
    higToken: 'HIG/Canvas/Master',
    category: 'Geometry',
    exactValue: '1024 × 1024 px',
    propOrCss: '--si-icon-canvas-size: 1024px',
    notes: 'Master asset artwork dimensions across iOS, iPadOS, macOS, and Electron.',
  },
  {
    higToken: 'HIG/macOS/DockFrame',
    category: 'Geometry',
    exactValue: '824 × 824 px (100px margin)',
    propOrCss: 'frame="macos-electron"',
    notes: 'Centered squircle inside 1024px canvas so Electron Dock icons match Finder & Safari.',
  },
  {
    higToken: 'HIG/Corner/ContinuousSquircle',
    category: 'Geometry',
    exactValue: '22.5% corner ratio (r≈185.4px @ 824px)',
    propOrCss: '--si-icon-squircle-ratio: 0.225',
    notes: 'Smooth G2 cubic continuous corner curve; never use harsh circular quarter-arcs.',
  },
  {
    higToken: 'HIG/iOS/UnmaskedSource',
    category: 'Geometry',
    exactValue: '1024 × 1024 px · 0px corner radius',
    propOrCss: 'frame="ios-unmasked"',
    notes: 'Full-bleed square source required by Xcode Asset Catalogs so iOS applies the hardware mask.',
  },
  {
    higToken: 'HIG/Grid/SafeCircle',
    category: 'Geometry',
    exactValue: '624px diameter optical safe zone',
    propOrCss: 'showGrid={true}',
    notes: 'Keep primary focal glyphs inside the 624px safe circle for clarity down to 16×16px.',
  },
  {
    higToken: 'HIG/Appearance/Modes',
    category: 'Appearance',
    exactValue: 'default | dark | tinted | clear',
    propOrCss: 'appearance',
    notes: 'Supports iOS/macOS Light Default, Dark metallic, Tinted accent monochrome, and Clear Glass.',
  },
  {
    higToken: 'HIG/LiquidGlass/SpecularRim',
    category: 'Liquid Glass',
    exactValue: 'Top rim #FFFFFF 0.62 -> 0.14 stroke · 1.8px',
    propOrCss: 'glassRim={true}',
    notes: 'Directional upper-edge refraction rim giving layered depth to Liquid Glass icons.',
  },
  {
    higToken: 'HIG/macOS/DockShadow',
    category: 'Liquid Glass',
    exactValue: 'dy: 10px · blur: 14px · rgba(0,0,0,0.28)',
    propOrCss: '--si-icon-macos-shadow',
    notes: 'Standard downward macOS icon elevation shadow baked cleanly inside the 100px transparent margin.',
  },
  {
    higToken: 'Electron/Icons/MultiSize',
    category: 'Packaging',
    exactValue: '16, 32, 64, 128, 256, 512, 1024 px',
    propOrCss: 'APP_ICON_ELECTRON_SIZES',
    notes: 'Includes icon.iconset/ (@1x/@2x PNGs) for macOS .icns and build/icon.png for BrowserWindow & electron-builder.',
  },
]);

export function clampIconDimension(size: number): number {
  if (!Number.isFinite(size)) return 128;
  return Math.min(1024, Math.max(16, Math.round(size)));
}

export function clampSpecularIntensity(val: number): number {
  if (!Number.isFinite(val)) return 0.72;
  return Math.min(1, Math.max(0, Number(val.toFixed(2))));
}

export function clampImageScale(val: number): number {
  if (!Number.isFinite(val)) return 0.72;
  return Math.min(1, Math.max(0.35, Number(val.toFixed(2))));
}

export function sanitizeHexColor(color: string, fallback: string): string {
  const trimmed = color.trim();
  if (/^#[0-9a-f]{6}$/i.test(trimmed)) return trimmed.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
    const [, r, g, b] = trimmed.toUpperCase();
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return fallback;
}

export function resolveAppIconBounds(frame: AppIconFrame): {
  x: number;
  y: number;
  size: number;
  cornerRadius: number;
  isUnmasked: boolean;
  includeMacShadow: boolean;
} {
  if (frame === 'macos-electron') {
    return {
      x: APP_ICON_DIMENSIONS.macOsMargin,
      y: APP_ICON_DIMENSIONS.macOsMargin,
      size: APP_ICON_DIMENSIONS.macOsIconSize,
      cornerRadius: APP_ICON_DIMENSIONS.macOsIconSize * APP_ICON_DIMENSIONS.squircleCornerRatio,
      isUnmasked: false,
      includeMacShadow: true,
    };
  }
  if (frame === 'ios-unmasked') {
    return {
      x: 0,
      y: 0,
      size: APP_ICON_DIMENSIONS.iosIconSize,
      cornerRadius: 0,
      isUnmasked: true,
      includeMacShadow: false,
    };
  }
  return {
    x: 0,
    y: 0,
    size: APP_ICON_DIMENSIONS.iosIconSize,
    cornerRadius: APP_ICON_DIMENSIONS.iosIconSize * APP_ICON_DIMENSIONS.squircleCornerRatio,
    isUnmasked: false,
    includeMacShadow: false,
  };
}

/**
 * Generates an Apple-style continuous-curvature squircle SVG path centered at (x, y) with width/height `size`.
 * Uses smooth superellipse-calibrated cubic transitions rather than rigid circular arcs.
 */
export function buildAppleSquirclePath(
  x: number,
  y: number,
  size: number,
  cornerRatio = APP_ICON_DIMENSIONS.squircleCornerRatio
): string {
  if (cornerRatio <= 0) {
    const x2 = (x + size).toFixed(2);
    const y2 = (y + size).toFixed(2);
    return `M ${x.toFixed(2)} ${y.toFixed(2)} L ${x2} ${y.toFixed(2)} L ${x2} ${y2} L ${x.toFixed(2)} ${y2} Z`;
  }

  const r = size * Math.min(0.45, Math.max(0.05, cornerRatio));
  // Smooth continuous squircle transition: curve starts at 1.28 * r from corner,
  // with Bezier handles placed at ~0.34 * r from corner vertex.
  const c = Math.min(size * 0.46, r * 1.28);
  const h = r * 0.34;
  const f = (n: number) => n.toFixed(2);

  const right = x + size;
  const bottom = y + size;

  return [
    `M ${f(x + c)} ${f(y)}`,
    `L ${f(right - c)} ${f(y)}`,
    `C ${f(right - h)} ${f(y)}, ${f(right)} ${f(y + h)}, ${f(right)} ${f(y + c)}`,
    `L ${f(right)} ${f(bottom - c)}`,
    `C ${f(right)} ${f(bottom - h)}, ${f(right - h)} ${f(bottom)}, ${f(right - c)} ${f(bottom)}`,
    `L ${f(x + c)} ${f(bottom)}`,
    `C ${f(x + h)} ${f(bottom)}, ${f(x)} ${f(bottom - h)}, ${f(x)} ${f(bottom - c)}`,
    `L ${f(x)} ${f(y + c)}`,
    `C ${f(x)} ${f(y + h)}, ${f(x + h)} ${f(y)}, ${f(x + c)} ${f(y)}`,
    'Z',
  ].join(' ');
}

export interface ResolvedAppIconPalette {
  bgTop: string;
  bgBottom: string;
  bgOpacity: number;
  foregroundFill: string;
  foregroundOpacity: number;
  radialTintColor: string;
  radialTintOpacity: number;
  rimTopColor: string;
  rimBottomColor: string;
  rimOpacity: number;
  specularOpacity: number;
  borderStroke: string;
  borderOpacity: number;
}

export function resolveAppIconPalette(config: AppIconConfig): ResolvedAppIconPalette {
  const top = sanitizeHexColor(config.backgroundTop, '#42B9FF');
  const bottom = sanitizeHexColor(config.backgroundBottom, '#0066FF');
  const accent = sanitizeHexColor(config.accentColor, '#0A84FF');
  const fg = sanitizeHexColor(config.foregroundColor, '#FFFFFF');
  const spec = clampSpecularIntensity(config.specularIntensity);

  if (config.appearance === 'dark') {
    return {
      bgTop: '#262830',
      bgBottom: '#0F1014',
      bgOpacity: 1,
      foregroundFill: accent,
      foregroundOpacity: 1,
      radialTintColor: accent,
      radialTintOpacity: 0.24,
      rimTopColor: '#FFFFFF',
      rimBottomColor: accent,
      rimOpacity: 0.34,
      specularOpacity: spec * 0.52,
      borderStroke: '#FFFFFF',
      borderOpacity: 0.14,
    };
  }

  if (config.appearance === 'tinted') {
    return {
      bgTop: '#1E2027',
      bgBottom: '#0D0E12',
      bgOpacity: 1,
      foregroundFill: accent,
      foregroundOpacity: 0.96,
      radialTintColor: top,
      radialTintOpacity: 0.36,
      rimTopColor: accent,
      rimBottomColor: '#FFFFFF',
      rimOpacity: 0.48,
      specularOpacity: spec * 0.58,
      borderStroke: accent,
      borderOpacity: 0.28,
    };
  }

  if (config.appearance === 'clear') {
    return {
      bgTop: '#FFFFFF',
      bgBottom: '#DCE7F7',
      bgOpacity: 0.32,
      foregroundFill: '#FFFFFF',
      foregroundOpacity: 0.95,
      radialTintColor: '#FFFFFF',
      radialTintOpacity: 0.42,
      rimTopColor: '#FFFFFF',
      rimBottomColor: '#FFFFFF',
      rimOpacity: 0.78,
      specularOpacity: spec * 0.85,
      borderStroke: '#FFFFFF',
      borderOpacity: 0.58,
    };
  }

  // Default Light / Full Color HIG Appearance
  return {
    bgTop: top,
    bgBottom: bottom,
    bgOpacity: 1,
    foregroundFill: fg,
    foregroundOpacity: 1,
    radialTintColor: '#FFFFFF',
    radialTintOpacity: 0.22,
    rimTopColor: '#FFFFFF',
    rimBottomColor: '#FFFFFF',
    rimOpacity: 0.62,
    specularOpacity: spec,
    borderStroke: '#FFFFFF',
    borderOpacity: 0.24,
  };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Pure SVG geometric paths authored on a centered 24×24 optical viewBox.
 * Every stroke/fill uses crisp rounded caps & Apple HIG proportions.
 */
export function renderIconSymbolMarkup(symbol: AppIconSymbolName, color: string): string {
  const c = escapeXml(color);
  switch (symbol) {
    case 'sparkles':
      return [
        `<path d="M12 2.4L14.2 8.9L20.7 11.1L14.2 13.3L12 19.8L9.8 13.3L3.3 11.1L9.8 8.9L12 2.4Z" fill="${c}"/>`,
        `<path d="M19 16L19.85 18.15L22 19L19.85 19.85L19 22L18.15 19.85L16 19L18.15 18.15L19 16Z" fill="${c}" opacity="0.92"/>`,
        `<circle cx="5.2" cy="5.2" r="1.4" fill="${c}" opacity="0.88"/>`,
      ].join('');
    case 'layers':
      return [
        `<path d="M12 3.2L21 7.8L12 12.4L3 7.8L12 3.2Z" fill="${c}"/>`,
        `<path d="M4.2 12.2L12 16.2L19.8 12.2" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>`,
        `<path d="M4.2 16.4L12 20.4L19.8 16.4" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>`,
      ].join('');
    case 'command':
      return `<path d="M17.5 15.5H15.5V8.5H17.5C19.16 8.5 20.5 7.16 20.5 5.5C20.5 3.84 19.16 2.5 17.5 2.5C15.84 2.5 14.5 3.84 14.5 5.5V7.5H9.5V5.5C9.5 3.84 8.16 2.5 6.5 2.5C4.84 2.5 3.5 3.84 3.5 5.5C3.5 7.16 4.84 8.5 6.5 8.5H8.5V15.5H6.5C4.84 15.5 3.5 16.84 3.5 18.5C3.5 20.16 4.84 21.5 6.5 21.5C8.16 21.5 9.5 20.16 9.5 18.5V16.5H14.5V18.5C14.5 20.16 15.84 21.5 17.5 21.5C19.16 21.5 20.5 20.16 20.5 18.5C20.5 16.84 19.16 15.5 17.5 15.5Z" fill="none" stroke="${c}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'compass':
      return [
        `<circle cx="12" cy="12" r="8.8" fill="none" stroke="${c}" stroke-width="2.15"/>`,
        `<path d="M15.4 8.6L13.5 13.5L8.6 15.4L10.5 10.5L15.4 8.6Z" fill="${c}"/>`,
      ].join('');
    case 'bolt':
      return `<path d="M13.2 2.4L4.8 13.1H11.5L10.6 21.6L19.2 10.6H12.4L13.2 2.4Z" fill="${c}"/>`;
    case 'aperture':
      return [
        `<circle cx="12" cy="12" r="8.8" fill="none" stroke="${c}" stroke-width="2.1"/>`,
        `<path d="M14.3 8L19.4 17M9.7 8H20.3M7.4 12L12.7 2.8M9.7 16L4.6 7M14.3 16H3.7M16.6 12L11.3 21.2" fill="none" stroke="${c}" stroke-width="1.85" stroke-linecap="round"/>`,
      ].join('');
    case 'music':
      return [
        `<path d="M9.5 16.5V5.7L19 3.8V14.5" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
        `<circle cx="6.8" cy="17.2" r="2.9" fill="${c}"/>`,
        `<circle cx="16.3" cy="15.2" r="2.9" fill="${c}"/>`,
      ].join('');
    case 'terminal':
      return [
        `<rect x="3" y="4.2" width="18" height="15.6" rx="3.4" fill="none" stroke="${c}" stroke-width="2.1"/>`,
        `<path d="M7.2 9.4L10.4 12.2L7.2 15" fill="none" stroke="${c}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>`,
        `<path d="M12.3 15H16.8" fill="none" stroke="${c}" stroke-width="2.15" stroke-linecap="round"/>`,
      ].join('');
  }
}

export interface GenerateAppIconSvgOptions {
  /** Overrides `config.showGrid` so exports never accidentally embed HIG guides. */
  includeGrid?: boolean;
  /** Unique prefix for gradient/filter/clipPath IDs when embedding multiple SVGs inline. */
  idPrefix?: string;
  /** Output width/height attribute on root `<svg>` (viewBox remains 0 0 1024 1024). */
  renderSize?: number;
}

/**
 * Compiles a complete standalone 1024×1024 SVG matching Apple HIG App Icon geometry,
 * appearances, Liquid Glass rim lighting, and Electron/macOS Dock margins.
 */
export function generateAppIconSvg(
  config: AppIconConfig,
  options: GenerateAppIconSvgOptions = {}
): string {
  const {
    includeGrid = config.showGrid,
    idPrefix = 'si-icon',
    renderSize = 1024,
  } = options;

  const bounds = resolveAppIconBounds(config.frame);
  const palette = resolveAppIconPalette(config);
  const ratio = bounds.isUnmasked ? 0 : APP_ICON_DIMENSIONS.squircleCornerRatio;
  const clipPathD = buildAppleSquirclePath(bounds.x, bounds.y, bounds.size, ratio);

  // Subtle inset rim path inside bounds
  const rimInset = bounds.isUnmasked ? 1.5 : 2;
  const rimPathD = buildAppleSquirclePath(
    bounds.x + rimInset,
    bounds.y + rimInset,
    bounds.size - rimInset * 2,
    bounds.isUnmasked ? 0 : ratio
  );

  const bgGradId = `${idPrefix}-bg`;
  const radialId = `${idPrefix}-radial`;
  const rimGradId = `${idPrefix}-rim`;
  const clipId = `${idPrefix}-clip`;
  const dockShadowId = `${idPrefix}-dock-shadow`;
  const fgShadowId = `${idPrefix}-fg-shadow`;

  const cx = 512;
  const cy = 512;
  const iconSize = bounds.size;

  // Symbol scaling centered inside the 624px HIG optical safe zone
  const glyphBoxSize = iconSize * 0.52;
  const glyphScale = glyphBoxSize / 24;
  const glyphX = cx - glyphBoxSize / 2;
  const glyphY = cy - glyphBoxSize / 2;

  const monogramText = (config.monogram || 'Si').trim().slice(0, 3) || 'Si';
  const monogramFontSize =
    monogramText.length <= 1
      ? iconSize * 0.44
      : monogramText.length === 2
        ? iconSize * 0.36
        : iconSize * 0.27;

  const imgScale = clampImageScale(config.imageScale);
  const imgBox = iconSize * imgScale;
  const imgX = cx - imgBox / 2;
  const imgY = cy - imgBox / 2;

  let foregroundMarkup = '';
  const fgFilterAttr = config.foregroundShadow ? ` filter="url(#${fgShadowId})"` : '';

  if (config.foregroundKind === 'image' && config.customImageUrl.trim()) {
    foregroundMarkup = `<g${fgFilterAttr}><image href="${escapeXml(
      config.customImageUrl.trim()
    )}" x="${imgX.toFixed(2)}" y="${imgY.toFixed(2)}" width="${imgBox.toFixed(2)}" height="${imgBox.toFixed(
      2
    )}" preserveAspectRatio="xMidYMid meet"/></g>`;
  } else if (config.foregroundKind === 'monogram') {
    foregroundMarkup = `<text x="${cx}" y="${(cy + monogramFontSize * 0.35).toFixed(
      2
    )}" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif" font-weight="700" font-size="${monogramFontSize.toFixed(
      1
    )}" letter-spacing="-0.03em" fill="${escapeXml(palette.foregroundFill)}" fill-opacity="${
      palette.foregroundOpacity
    }"${fgFilterAttr}>${escapeXml(monogramText)}</text>`;
  } else {
    foregroundMarkup = `<g transform="translate(${glyphX.toFixed(2)}, ${glyphY.toFixed(
      2
    )}) scale(${glyphScale.toFixed(4)})" opacity="${palette.foregroundOpacity}"${fgFilterAttr}>${renderIconSymbolMarkup(
      config.symbol,
      palette.foregroundFill
    )}</g>`;
  }

  const defsParts = [
    `<linearGradient id="${bgGradId}" x1="50%" y1="0%" x2="50%" y2="100%">`,
    `<stop offset="0%" stop-color="${escapeXml(palette.bgTop)}" stop-opacity="${palette.bgOpacity}"/>`,
    `<stop offset="100%" stop-color="${escapeXml(palette.bgBottom)}" stop-opacity="${palette.bgOpacity}"/>`,
    `</linearGradient>`,
    `<radialGradient id="${radialId}" cx="50%" cy="18%" r="72%">`,
    `<stop offset="0%" stop-color="${escapeXml(palette.radialTintColor)}" stop-opacity="${palette.radialTintOpacity}"/>`,
    `<stop offset="100%" stop-color="${escapeXml(palette.radialTintColor)}" stop-opacity="0"/>`,
    `</radialGradient>`,
    `<linearGradient id="${rimGradId}" x1="50%" y1="0%" x2="50%" y2="100%">`,
    `<stop offset="0%" stop-color="${escapeXml(palette.rimTopColor)}" stop-opacity="${palette.rimOpacity}"/>`,
    `<stop offset="48%" stop-color="${escapeXml(palette.rimTopColor)}" stop-opacity="0.12"/>`,
    `<stop offset="100%" stop-color="${escapeXml(palette.rimBottomColor)}" stop-opacity="${(
      palette.rimOpacity * 0.35
    ).toFixed(2)}"/>`,
    `</linearGradient>`,
    `<clipPath id="${clipId}"><path d="${clipPathD}"/></clipPath>`,
    `<filter id="${dockShadowId}" x="-18%" y="-14%" width="136%" height="142%">`,
    `<feDropShadow dx="0" dy="${APP_ICON_DIMENSIONS.macOsDropShadow.dy}" stdDeviation="${APP_ICON_DIMENSIONS.macOsDropShadow.blur}" flood-color="#000000" flood-opacity="${APP_ICON_DIMENSIONS.macOsDropShadow.opacity}"/>`,
    `</filter>`,
    `<filter id="${fgShadowId}" x="-20%" y="-20%" width="140%" height="145%">`,
    `<feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#000000" flood-opacity="${
      config.appearance === 'clear' ? '0.20' : '0.24'
    }"/>`,
    `</filter>`,
  ];

  const specularArc =
    palette.specularOpacity > 0.01
      ? `<ellipse cx="${cx}" cy="${(bounds.y + iconSize * 0.1).toFixed(1)}" rx="${(
          iconSize * 0.44
        ).toFixed(1)}" ry="${(iconSize * 0.24).toFixed(1)}" fill="#FFFFFF" opacity="${(
          palette.specularOpacity * 0.26
        ).toFixed(3)}"/>`
      : '';

  const glassRimStroke = config.glassRim
    ? `<path d="${rimPathD}" fill="none" stroke="url(#${rimGradId})" stroke-width="${
        bounds.size === 824 ? '5' : '6'
      }"/>`
    : `<path d="${rimPathD}" fill="none" stroke="${escapeXml(
        palette.borderStroke
      )}" stroke-opacity="${palette.borderOpacity}" stroke-width="2"/>`;

  const gridOverlay = includeGrid
    ? `<g opacity="0.58" pointer-events="none">
        <rect x="100" y="100" width="824" height="824" rx="185" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="10 8"/>
        <circle cx="512" cy="512" r="${APP_ICON_DIMENSIONS.outerKeylineCircleDiameter / 2}" fill="none" stroke="#FFFFFF" stroke-opacity="0.48" stroke-width="1.5"/>
        <circle cx="512" cy="512" r="${APP_ICON_DIMENSIONS.opticalSafeCircleDiameter / 2}" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2" stroke-dasharray="8 6"/>
        <circle cx="512" cy="512" r="${APP_ICON_DIMENSIONS.innerKeylineCircleDiameter / 2}" fill="none" stroke="#FFFFFF" stroke-opacity="0.48" stroke-width="1.5"/>
        <line x1="0" y1="512" x2="1024" y2="512" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.5"/>
        <line x1="512" y1="0" x2="512" y2="1024" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.5"/>
        <line x1="0" y1="0" x2="1024" y2="1024" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.5"/>
        <line x1="1024" y1="0" x2="0" y2="1024" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.5"/>
      </g>`
    : '';

  const outerGroupFilter = bounds.includeMacShadow ? ` filter="url(#${dockShadowId})"` : '';

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${renderSize}" height="${renderSize}" viewBox="0 0 1024 1024" fill="none">`,
    `<defs>${defsParts.join('')}</defs>`,
    `<g${outerGroupFilter}>`,
    `<g clip-path="url(#${clipId})">`,
    `<rect x="${bounds.x}" y="${bounds.y}" width="${bounds.size}" height="${bounds.size}" fill="url(#${bgGradId})"/>`,
    `<rect x="${bounds.x}" y="${bounds.y}" width="${bounds.size}" height="${bounds.size}" fill="url(#${radialId})"/>`,
    specularArc,
    foregroundMarkup,
    glassRimStroke,
    `</g>`,
    `</g>`,
    gridOverlay,
    `</svg>`,
  ].join('');
}

export function generateAppIconJsx(config: AppIconConfig): string {
  const lines = [
    `import { AppIcon } from 'slightly-ios';`,
    ``,
    `<AppIcon`,
    `  appName=${JSON.stringify(config.appName)}`,
    `  appearance="${config.appearance}"`,
    `  frame="${config.frame}"`,
    `  preset="${config.preset}"`,
  ];

  if (config.preset === 'custom') {
    lines.push(
      `  backgroundTop="${sanitizeHexColor(config.backgroundTop, '#42B9FF')}"`,
      `  backgroundBottom="${sanitizeHexColor(config.backgroundBottom, '#0066FF')}"`,
      `  accentColor="${sanitizeHexColor(config.accentColor, '#0A84FF')}"`,
      `  foregroundColor="${sanitizeHexColor(config.foregroundColor, '#FFFFFF')}"`
    );
  }

  lines.push(`  foregroundKind="${config.foregroundKind}"`);
  if (config.foregroundKind === 'symbol') {
    lines.push(`  symbol="${config.symbol}"`);
  } else if (config.foregroundKind === 'monogram') {
    lines.push(`  monogram=${JSON.stringify(config.monogram || 'Si')}`);
  } else if (config.customImageUrl.trim()) {
    lines.push(`  customImageUrl=${JSON.stringify(config.customImageUrl.trim())}`);
    lines.push(`  imageScale={${clampImageScale(config.imageScale)}}`);
  }

  if (!config.glassRim) lines.push(`  glassRim={false}`);
  if (!config.foregroundShadow) lines.push(`  foregroundShadow={false}`);
  if (config.specularIntensity !== 0.72) {
    lines.push(`  specularIntensity={${clampSpecularIntensity(config.specularIntensity)}}`);
  }
  lines.push(`  size={128}`);
  lines.push(`/>`);
  return lines.join('\n');
}

export function generateAppIconElectronCode(config: AppIconConfig): string {
  const safeName = config.appName.trim() || 'Slightly App';
  return [
    `import path from 'node:path';`,
    `import { app, BrowserWindow } from 'electron';`,
    `import { createSlightlyWindowOptions, getSlightlyElectronIconSpec } from 'slightly-ios/electron';`,
    ``,
    `// 1. Place the downloaded build/icon.png (1024x1024 macOS/Electron HIG master) in your repo`,
    `const iconPath = path.join(__dirname, '../build/icon.png');`,
    `const iconSpec = getSlightlyElectronIconSpec(); // macOS 824px squircle in 1024px canvas`,
    ``,
    `app.whenReady().then(() => {`,
    `  if (process.platform === 'darwin' && app.dock) {`,
    `    app.dock.setIcon(iconPath);`,
    `  }`,
    ``,
    `  const win = new BrowserWindow(`,
    `    createSlightlyWindowOptions({`,
    `      width: 1120,`,
    `      height: 720,`,
    `      mode: '${config.appearance === 'dark' || config.appearance === 'tinted' ? 'dark' : 'light'}',`,
    `      surface: 'solid',`,
    `      icon: iconPath,`,
    `    })`,
    `  );`,
    ``,
    `  win.setTitle(${JSON.stringify(safeName)});`,
    `});`,
  ].join('\n');
}

export function generateAppIconCssTokens(config: AppIconConfig): string {
  const bounds = resolveAppIconBounds(config.frame);
  const palette = resolveAppIconPalette(config);
  return [
    `:root {`,
    `  --si-icon-canvas-size: ${APP_ICON_DIMENSIONS.canvasSize}px;`,
    `  --si-icon-frame-size: ${bounds.size}px;`,
    `  --si-icon-frame-margin: ${bounds.x}px;`,
    `  --si-icon-corner-radius: ${bounds.cornerRadius.toFixed(1)}px;`,
    `  --si-icon-squircle-ratio: ${APP_ICON_DIMENSIONS.squircleCornerRatio};`,
    `  --si-icon-safe-circle: ${APP_ICON_DIMENSIONS.opticalSafeCircleDiameter}px;`,
    `  --si-icon-bg-top: ${palette.bgTop};`,
    `  --si-icon-bg-bottom: ${palette.bgBottom};`,
    `  --si-icon-fg-fill: ${palette.foregroundFill};`,
    `  --si-icon-specular-opacity: ${palette.specularOpacity};`,
    `  --si-icon-macos-shadow: 0px 10px 14px rgba(0, 0, 0, 0.28);`,
    `}`,
  ].join('\n');
}
