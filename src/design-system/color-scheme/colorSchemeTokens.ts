import type { SlightlySurfaceMode } from '../shared/glassTokens';

export type ColorSchemeMode = SlightlySurfaceMode;
export type ColorSchemeSurface = 'light' | 'dark' | 'glass';
export type ColorSchemeStageView = 'palette' | 'semantic';
export type ColorSchemeFormat = 'hex' | 'rgba' | 'css-var';

export type ColorSchemeGroupId =
  | 'accents'
  | 'backgrounds'
  | 'backgrounds-grouped'
  | 'fills'
  | 'fills-vibrant'
  | 'grays'
  | 'labels'
  | 'labels-vibrant'
  | 'overlays'
  | 'separators'
  | 'miscellaneous'
  | 'misc-buttons'
  | 'misc-toggle'
  | 'misc-sidebar'
  | 'kit';

export interface RgbaTuple {
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly a: number;
}

export interface ColorSchemeTokenSpec {
  readonly id: string;
  readonly group: ColorSchemeGroupId;
  readonly groupLabel: string;
  readonly name: string;
  readonly figmaVariable: string;
  readonly figmaVariableId: string;
  readonly figmaNodeId: string;
  readonly cssVar: string;
  readonly light: RgbaTuple;
  readonly dark: RgbaTuple;
  readonly lightHex: string;
  readonly darkHex: string;
  readonly lightCss: string;
  readonly darkCss: string;
  readonly usage: string;
}

export interface ColorSchemeGroupSpec {
  readonly id: ColorSchemeGroupId;
  readonly label: string;
  readonly figmaFrameName: string;
  readonly figmaFrameId: string;
  readonly description: string;
}

export interface ColorSchemeConfig {
  selectedTokenId: string;
  groupFilter: 'all' | ColorSchemeGroupId;
  searchQuery: string;
  surface: ColorSchemeSurface;
  stageView: ColorSchemeStageView;
  format: ColorSchemeFormat;
  swatchSize: number;
  showVariableNames: boolean;
  showAlphaCheckerboard: boolean;
  showContrastBadges: boolean;
}

export const FIGMA_COLOR_SCHEME_FRAME_ID = '63:3754';

export const FIGMA_COLOR_SCHEME_GROUPS: readonly ColorSchemeGroupSpec[] = Object.freeze([
  {
    id: 'accents',
    label: 'Accents',
    figmaFrameName: 'Accents',
    figmaFrameId: '63:3700',
    description: '12 vibrant system tint & semantic accent colors',
  },
  {
    id: 'backgrounds',
    label: 'Backgrounds',
    figmaFrameName: 'Backgrounds',
    figmaFrameId: '63:3741',
    description: 'Primary, secondary, tertiary, and elevated base surfaces',
  },
  {
    id: 'backgrounds-grouped',
    label: 'Backgrounds - Grouped',
    figmaFrameName: 'Backgrounds - Grouped',
    figmaFrameId: '63:3778',
    description: 'Grouped inset list & table surface hierarchy',
  },
  {
    id: 'fills',
    label: 'Fills',
    figmaFrameName: 'Fills',
    figmaFrameId: '63:3808',
    description: 'Translucent shape & control fills across 4 opacity steps',
  },
  {
    id: 'fills-vibrant',
    label: 'Fills - Vibrant',
    figmaFrameName: 'Fills - Vibrant',
    figmaFrameId: '63:3830',
    description: 'Solid vibrant fills tuned for materials & glass backdrops',
  },
  {
    id: 'grays',
    label: 'Grays',
    figmaFrameName: 'Grays',
    figmaFrameId: '63:3846',
    description: 'Black, White, and calibrated Gray 1–6 neutral scale',
  },
  {
    id: 'labels',
    label: 'Labels',
    figmaFrameName: 'Labels',
    figmaFrameId: '63:3878',
    description: '4-level typographic ink hierarchy (Primary to Quaternary)',
  },
  {
    id: 'labels-vibrant',
    label: 'Labels - Vibrant',
    figmaFrameName: 'Labels - Vibrant',
    figmaFrameId: '63:3902',
    description: 'Opaque vibrant label inks for frosted glass & vibrancy layers',
  },
  {
    id: 'overlays',
    label: 'Overlays',
    figmaFrameName: 'Overlays',
    figmaFrameId: '63:3922',
    description: 'Modal & sheet presentation dimming scrims',
  },
  {
    id: 'separators',
    label: 'Separators',
    figmaFrameName: 'Separators',
    figmaFrameId: '63:3934',
    description: 'Opaque, non-opaque hairline, and vibrant divider strokes',
  },
  {
    id: 'miscellaneous',
    label: 'Miscellaneous',
    figmaFrameName: 'Miscellaneous',
    figmaFrameId: '63:3945',
    description: 'Segmented control active pill & tab bar selection tint',
  },
  {
    id: 'misc-buttons',
    label: 'Miscellaneous / Buttons',
    figmaFrameName: 'Miscellaneous/Buttons',
    figmaFrameId: '63:3953',
    description: 'Destructive tinted button background fill',
  },
  {
    id: 'misc-toggle',
    label: 'Miscellaneous / Toggle',
    figmaFrameName: 'Miscellaneous/Toggle',
    figmaFrameId: '63:3959',
    description: 'Accessibility off-state toggle label ink',
  },
  {
    id: 'misc-sidebar',
    label: 'Miscellaneous / Sidebar',
    figmaFrameName: 'Miscellaneous/Sidebar',
    figmaFrameId: '63:3964',
    description: 'Active and inactive desktop sidebar window backgrounds',
  },
  {
    id: 'kit',
    label: 'Kit',
    figmaFrameName: 'Kit',
    figmaFrameId: '63:3973',
    description: 'Design system kit link highlight token',
  },
]);

function toHexByte(n: number): string {
  return Math.max(0, Math.min(255, Math.round(n)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();
}

export function rgbaToHex(tuple: RgbaTuple): string {
  const base = `#${toHexByte(tuple.r)}${toHexByte(tuple.g)}${toHexByte(tuple.b)}`;
  if (tuple.a >= 0.999) return base;
  return `${base}${toHexByte(tuple.a * 255)}`;
}

export function rgbaToCssString(tuple: RgbaTuple): string {
  const r = Math.round(tuple.r);
  const g = Math.round(tuple.g);
  const b = Math.round(tuple.b);
  if (tuple.a >= 0.999) {
    return `rgb(${r}, ${g}, ${b})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${Number(tuple.a.toFixed(2))})`;
}

interface RawColorSeed {
  id: string;
  group: ColorSchemeGroupId;
  groupLabel: string;
  name: string;
  figmaVariable: string;
  figmaVariableId: string;
  figmaNodeId: string;
  cssVar: string;
  light: RgbaTuple;
  dark: RgbaTuple;
  usage: string;
}

const RAW_COLOR_SEEDS: readonly RawColorSeed[] = [
  // 1. Accents (12) — Figma 63:3700
  {
    id: 'accents-red',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Red',
    figmaVariable: 'Accents/Red',
    figmaVariableId: '13276:58',
    figmaNodeId: '63:3695',
    cssVar: '--si-color-accents-red',
    light: { r: 255, g: 56, b: 60, a: 1 },
    dark: { r: 255, g: 69, b: 58, a: 1 },
    usage: 'Destructive actions, critical badges, and error alerts',
  },
  {
    id: 'accents-orange',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Orange',
    figmaVariable: 'Accents/Orange',
    figmaVariableId: '13276:59',
    figmaNodeId: '63:3699',
    cssVar: '--si-color-accents-orange',
    light: { r: 255, g: 141, b: 40, a: 1 },
    dark: { r: 255, g: 159, b: 10, a: 1 },
    usage: 'Warm accent controls, warnings, and slider presets',
  },
  {
    id: 'accents-yellow',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Yellow',
    figmaVariable: 'Accents/Yellow',
    figmaVariableId: '13276:60',
    figmaNodeId: '63:3704',
    cssVar: '--si-color-accents-yellow',
    light: { r: 255, g: 204, b: 0, a: 1 },
    dark: { r: 255, g: 214, b: 10, a: 1 },
    usage: 'Window minimize traffic light, favorites, and caution states',
  },
  {
    id: 'accents-green',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Green',
    figmaVariable: 'Accents/Green',
    figmaVariableId: '13276:61',
    figmaNodeId: '63:3708',
    cssVar: '--si-color-accents-green',
    light: { r: 52, g: 199, b: 89, a: 1 },
    dark: { r: 48, g: 209, b: 88, a: 1 },
    usage: 'Active toggle switch track, zoom control, and success states',
  },
  {
    id: 'accents-mint',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Mint',
    figmaVariable: 'Accents/Mint',
    figmaVariableId: '13276:62',
    figmaNodeId: '63:3712',
    cssVar: '--si-color-accents-mint',
    light: { r: 0, g: 200, b: 179, a: 1 },
    dark: { r: 99, g: 230, b: 226, a: 1 },
    usage: 'Fresh system tint and health/media categorization',
  },
  {
    id: 'accents-teal',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Teal',
    figmaVariable: 'Accents/Teal',
    figmaVariableId: '13276:63',
    figmaNodeId: '63:3716',
    cssVar: '--si-color-accents-teal',
    light: { r: 0, g: 195, b: 208, a: 1 },
    dark: { r: 64, g: 200, b: 224, a: 1 },
    usage: 'Secondary cool tint and spatial indicators',
  },
  {
    id: 'accents-cyan',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Cyan',
    figmaVariable: 'Accents/Cyan',
    figmaVariableId: '13276:64',
    figmaNodeId: '63:3720',
    cssVar: '--si-color-accents-cyan',
    light: { r: 0, g: 192, b: 232, a: 1 },
    dark: { r: 100, g: 210, b: 255, a: 1 },
    usage: 'Info highlights and optical dispersion accents',
  },
  {
    id: 'accents-blue',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Blue',
    figmaVariable: 'Accents/Blue',
    figmaVariableId: '13276:45',
    figmaNodeId: '63:3724',
    cssVar: '--si-color-accents-blue',
    light: { r: 0, g: 136, b: 255, a: 1 },
    dark: { r: 10, g: 132, b: 255, a: 1 },
    usage: 'Primary interactive accent across buttons, sliders, links, and focus states',
  },
  {
    id: 'accents-indigo',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Indigo',
    figmaVariable: 'Accents/Indigo',
    figmaVariableId: '13276:66',
    figmaNodeId: '63:3725',
    cssVar: '--si-color-accents-indigo',
    light: { r: 97, g: 85, b: 245, a: 1 },
    dark: { r: 94, g: 92, b: 230, a: 1 },
    usage: 'Alternative accent preset and deep creative tint',
  },
  {
    id: 'accents-purple',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Purple',
    figmaVariable: 'Accents/Purple',
    figmaVariableId: '13276:67',
    figmaNodeId: '63:3729',
    cssVar: '--si-color-accents-purple',
    light: { r: 203, g: 48, b: 224, a: 1 },
    dark: { r: 191, g: 90, b: 242, a: 1 },
    usage: 'Rich categorical accent and badge highlight',
  },
  {
    id: 'accents-pink',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Pink',
    figmaVariable: 'Accents/Pink',
    figmaVariableId: '13276:68',
    figmaNodeId: '63:3733',
    cssVar: '--si-color-accents-pink',
    light: { r: 255, g: 45, b: 85, a: 1 },
    dark: { r: 255, g: 55, b: 95, a: 1 },
    usage: 'Expressive accent preset for controls and media likes',
  },
  {
    id: 'accents-brown',
    group: 'accents',
    groupLabel: 'Accents',
    name: 'Brown',
    figmaVariable: 'Accents/Brown',
    figmaVariableId: '13276:65',
    figmaNodeId: '63:3737',
    cssVar: '--si-color-accents-brown',
    light: { r: 172, g: 127, b: 94, a: 1 },
    dark: { r: 172, g: 142, b: 104, a: 1 },
    usage: 'Warm neutral accent for folders and tags',
  },

  // 2. Backgrounds (6) — Figma 63:3741
  {
    id: 'backgrounds-primary',
    group: 'backgrounds',
    groupLabel: 'Backgrounds',
    name: 'Primary',
    figmaVariable: 'Backgrounds/Primary',
    figmaVariableId: '13301:49',
    figmaNodeId: '63:3742',
    cssVar: '--si-color-bg-primary',
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 0, g: 0, b: 0, a: 1 },
    usage: 'Base canvas and primary view background',
  },
  {
    id: 'backgrounds-secondary',
    group: 'backgrounds',
    groupLabel: 'Backgrounds',
    name: 'Secondary',
    figmaVariable: 'Backgrounds/Secondary',
    figmaVariableId: '13301:55',
    figmaNodeId: '63:3758',
    cssVar: '--si-color-bg-secondary',
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: 'Content layered directly above primary background',
  },
  {
    id: 'backgrounds-tertiary',
    group: 'backgrounds',
    groupLabel: 'Backgrounds',
    name: 'Tertiary',
    figmaVariable: 'Backgrounds/Tertiary',
    figmaVariableId: '13301:52',
    figmaNodeId: '63:3762',
    cssVar: '--si-color-bg-tertiary',
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: 'Nested surface cards layered on top of secondary background',
  },
  {
    id: 'backgrounds-primary-elevated',
    group: 'backgrounds',
    groupLabel: 'Backgrounds',
    name: 'Primary - Elevated',
    figmaVariable: 'Backgrounds/Primary - Elevated',
    figmaVariableId: '13301:66',
    figmaNodeId: '63:3766',
    cssVar: '--si-color-bg-primary-elevated',
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: 'Elevated sheet and popover primary surface',
  },
  {
    id: 'backgrounds-secondary-elevated',
    group: 'backgrounds',
    groupLabel: 'Backgrounds',
    name: 'Secondary - Elevated',
    figmaVariable: 'Backgrounds/Secondary - Elevated',
    figmaVariableId: '13301:68',
    figmaNodeId: '63:3770',
    cssVar: '--si-color-bg-secondary-elevated',
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: 'Elevated modal secondary container fill',
  },
  {
    id: 'backgrounds-tertiary-elevated',
    group: 'backgrounds',
    groupLabel: 'Backgrounds',
    name: 'Tertiary - Elevated',
    figmaVariable: 'Backgrounds/Tertiary - Elevated',
    figmaVariableId: '13301:70',
    figmaNodeId: '63:3774',
    cssVar: '--si-color-bg-tertiary-elevated',
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 58, g: 58, b: 60, a: 1 },
    usage: 'Elevated nested well or raised card inside a sheet',
  },

  // 3. Backgrounds - Grouped (6) — Figma 63:3778
  {
    id: 'backgrounds-grouped-primary',
    group: 'backgrounds-grouped',
    groupLabel: 'Backgrounds - Grouped',
    name: 'Primary',
    figmaVariable: 'Backgrounds – Grouped/Primary',
    figmaVariableId: '13301:58',
    figmaNodeId: '63:3779',
    cssVar: '--si-color-bg-grouped-primary',
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 0, g: 0, b: 0, a: 1 },
    usage: 'Grouped settings view outer backdrop',
  },
  {
    id: 'backgrounds-grouped-secondary',
    group: 'backgrounds-grouped',
    groupLabel: 'Backgrounds - Grouped',
    name: 'Secondary',
    figmaVariable: 'Backgrounds – Grouped/Secondary',
    figmaVariableId: '13301:61',
    figmaNodeId: '63:3788',
    cssVar: '--si-color-bg-grouped-secondary',
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: 'Inset grouped cell / card background',
  },
  {
    id: 'backgrounds-grouped-tertiary',
    group: 'backgrounds-grouped',
    groupLabel: 'Backgrounds - Grouped',
    name: 'Tertiary',
    figmaVariable: 'Backgrounds – Grouped/Tertiary',
    figmaVariableId: '13301:64',
    figmaNodeId: '63:3792',
    cssVar: '--si-color-bg-grouped-tertiary',
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: 'Sub-container inside a grouped cell',
  },
  {
    id: 'backgrounds-grouped-primary-elevated',
    group: 'backgrounds-grouped',
    groupLabel: 'Backgrounds - Grouped',
    name: 'Primary - Elevated',
    figmaVariable: 'Backgrounds – Grouped/Primary - Elevated',
    figmaVariableId: '13301:72',
    figmaNodeId: '63:3796',
    cssVar: '--si-color-bg-grouped-primary-elevated',
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: 'Grouped backdrop inside elevated modal sheets',
  },
  {
    id: 'backgrounds-grouped-secondary-elevated',
    group: 'backgrounds-grouped',
    groupLabel: 'Backgrounds - Grouped',
    name: 'Secondary - Elevated',
    figmaVariable: 'Backgrounds – Grouped/Secondary - Elevated',
    figmaVariableId: '13301:74',
    figmaNodeId: '63:3800',
    cssVar: '--si-color-bg-grouped-secondary-elevated',
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: 'Grouped row cards inside elevated modal sheets',
  },
  {
    id: 'backgrounds-grouped-tertiary-elevated',
    group: 'backgrounds-grouped',
    groupLabel: 'Backgrounds - Grouped',
    name: 'Tertiary - Elevated',
    figmaVariable: 'Backgrounds – Grouped/Tertiary - Elevated',
    figmaVariableId: '13301:76',
    figmaNodeId: '63:3804',
    cssVar: '--si-color-bg-grouped-tertiary-elevated',
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 58, g: 58, b: 60, a: 1 },
    usage: 'Nested well inside an elevated grouped row',
  },

  // 4. Fills (4) — Figma 63:3808
  {
    id: 'fills-primary',
    group: 'fills',
    groupLabel: 'Fills',
    name: 'Primary',
    figmaVariable: 'Fills/Primary',
    figmaVariableId: '13297:126',
    figmaNodeId: '63:3809',
    cssVar: '--si-color-fills-primary',
    light: { r: 120, g: 120, b: 120, a: 0.2 },
    dark: { r: 120, g: 120, b: 128, a: 0.36 },
    usage: 'Fill for thin and small shapes like slider tracks and icons',
  },
  {
    id: 'fills-secondary',
    group: 'fills',
    groupLabel: 'Fills',
    name: 'Secondary',
    figmaVariable: 'Fills/Secondary',
    figmaVariableId: '13297:132',
    figmaNodeId: '63:3818',
    cssVar: '--si-color-fills-secondary',
    light: { r: 120, g: 120, b: 128, a: 0.16 },
    dark: { r: 120, g: 120, b: 128, a: 0.32 },
    usage: 'Default pill fill for Action Sheet, Alert, and Toggle off-state',
  },
  {
    id: 'fills-tertiary',
    group: 'fills',
    groupLabel: 'Fills',
    name: 'Tertiary',
    figmaVariable: 'Fills/Tertiary',
    figmaVariableId: '13297:136',
    figmaNodeId: '63:3822',
    cssVar: '--si-color-fills-tertiary',
    light: { r: 118, g: 118, b: 128, a: 0.12 },
    dark: { r: 118, g: 118, b: 128, a: 0.24 },
    usage: 'Segmented control track, search bar field, and large shape fills',
  },
  {
    id: 'fills-quaternary',
    group: 'fills',
    groupLabel: 'Fills',
    name: 'Quaternary',
    figmaVariable: 'Fills/Quaternary',
    figmaVariableId: '13297:134',
    figmaNodeId: '63:3826',
    cssVar: '--si-color-fills-quaternary',
    light: { r: 116, g: 116, b: 128, a: 0.08 },
    dark: { r: 118, g: 118, b: 128, a: 0.18 },
    usage: 'Subtle hover states and large low-contrast container fills',
  },

  // 5. Fills - Vibrant (3) — Figma 63:3830
  {
    id: 'fills-vibrant-primary',
    group: 'fills-vibrant',
    groupLabel: 'Fills - Vibrant',
    name: 'Primary',
    figmaVariable: 'Fills - Vibrant/Primary',
    figmaVariableId: '13297:140',
    figmaNodeId: '63:3831',
    cssVar: '--si-color-fills-vibrant-primary',
    light: { r: 204, g: 204, b: 204, a: 1 },
    dark: { r: 61, g: 61, b: 61, a: 1 },
    usage: 'Primary vibrant fill on blurred and material surfaces',
  },
  {
    id: 'fills-vibrant-secondary',
    group: 'fills-vibrant',
    groupLabel: 'Fills - Vibrant',
    name: 'Secondary',
    figmaVariable: 'Fills - Vibrant/Secondary',
    figmaVariableId: '13297:141',
    figmaNodeId: '63:3838',
    cssVar: '--si-color-fills-vibrant-secondary',
    light: { r: 224, g: 224, b: 224, a: 1 },
    dark: { r: 51, g: 51, b: 51, a: 1 },
    usage: 'Secondary vibrant fill inside Liquid Glass containers',
  },
  {
    id: 'fills-vibrant-tertiary',
    group: 'fills-vibrant',
    groupLabel: 'Fills - Vibrant',
    name: 'Tertiary',
    figmaVariable: 'Fills - Vibrant/Tertiary',
    figmaVariableId: '13297:142',
    figmaNodeId: '63:3842',
    cssVar: '--si-color-fills-vibrant-tertiary',
    light: { r: 237, g: 237, b: 237, a: 1 },
    dark: { r: 38, g: 38, b: 38, a: 1 },
    usage: 'Subtle vibrant fill for large frosted surface wells',
  },

  // 6. Grays (8) — Figma 63:3846
  {
    id: 'grays-black',
    group: 'grays',
    groupLabel: 'Grays',
    name: 'Black',
    figmaVariable: 'Grays/Black',
    figmaVariableId: '13276:69',
    figmaNodeId: '63:3847',
    cssVar: '--si-color-grays-black',
    light: { r: 0, g: 0, b: 0, a: 1 },
    dark: { r: 0, g: 0, b: 0, a: 1 },
    usage: 'Pure black reference value',
  },
  {
    id: 'grays-white',
    group: 'grays',
    groupLabel: 'Grays',
    name: 'White',
    figmaVariable: 'Grays/White',
    figmaVariableId: '13276:70',
    figmaNodeId: '63:3853',
    cssVar: '--si-color-grays-white',
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 255, g: 255, b: 255, a: 1 },
    usage: 'Pure white reference value',
  },
  {
    id: 'grays-gray',
    group: 'grays',
    groupLabel: 'Grays',
    name: 'Gray',
    figmaVariable: 'Grays/Gray',
    figmaVariableId: '13276:71',
    figmaNodeId: '63:3854',
    cssVar: '--si-color-grays-gray',
    light: { r: 142, g: 142, b: 147, a: 1 },
    dark: { r: 142, g: 142, b: 147, a: 1 },
    usage: 'Base neutral system gray across Light and Dark',
  },
  {
    id: 'grays-gray-2',
    group: 'grays',
    groupLabel: 'Grays',
    name: 'Gray 2',
    figmaVariable: 'Grays/Gray 2',
    figmaVariableId: '13276:72',
    figmaNodeId: '63:3858',
    cssVar: '--si-color-grays-gray-2',
    light: { r: 174, g: 174, b: 178, a: 1 },
    dark: { r: 99, g: 99, b: 102, a: 1 },
    usage: 'Neutral step 2 for disabled glyphs and secondary borders',
  },
  {
    id: 'grays-gray-3',
    group: 'grays',
    groupLabel: 'Grays',
    name: 'Gray 3',
    figmaVariable: 'Grays/Gray 3',
    figmaVariableId: '13276:73',
    figmaNodeId: '63:3862',
    cssVar: '--si-color-grays-gray-3',
    light: { r: 199, g: 199, b: 204, a: 1 },
    dark: { r: 72, g: 72, b: 74, a: 1 },
    usage: 'Neutral step 3 for control outlines and track borders',
  },
  {
    id: 'grays-gray-4',
    group: 'grays',
    groupLabel: 'Grays',
    name: 'Gray 4',
    figmaVariable: 'Grays/Gray 4',
    figmaVariableId: '13276:74',
    figmaNodeId: '63:3866',
    cssVar: '--si-color-grays-gray-4',
    light: { r: 209, g: 209, b: 214, a: 1 },
    dark: { r: 58, g: 58, b: 60, a: 1 },
    usage: 'Neutral step 4 for muted dividers and surface chrome',
  },
  {
    id: 'grays-gray-5',
    group: 'grays',
    groupLabel: 'Grays',
    name: 'Gray 5',
    figmaVariable: 'Grays/Gray 5',
    figmaVariableId: '13276:75',
    figmaNodeId: '63:3870',
    cssVar: '--si-color-grays-gray-5',
    light: { r: 229, g: 229, b: 234, a: 1 },
    dark: { r: 44, g: 44, b: 46, a: 1 },
    usage: 'Neutral step 5 for subtle containers and hover chips',
  },
  {
    id: 'grays-gray-6',
    group: 'grays',
    groupLabel: 'Grays',
    name: 'Gray 6',
    figmaVariable: 'Grays/Gray 6',
    figmaVariableId: '13276:76',
    figmaNodeId: '63:3874',
    cssVar: '--si-color-grays-gray-6',
    light: { r: 242, g: 242, b: 247, a: 1 },
    dark: { r: 28, g: 28, b: 30, a: 1 },
    usage: 'Lightest neutral step matching Secondary Background',
  },

  // 7. Labels (4) — Figma 63:3878
  {
    id: 'labels-primary',
    group: 'labels',
    groupLabel: 'Labels',
    name: 'Primary',
    figmaVariable: 'Labels/Primary',
    figmaVariableId: '13297:124',
    figmaNodeId: '63:3879',
    cssVar: '--si-color-labels-primary',
    light: { r: 0, g: 0, b: 0, a: 1 },
    dark: { r: 255, g: 255, b: 255, a: 1 },
    usage: 'Primary text, titles, and active icons',
  },
  {
    id: 'labels-secondary',
    group: 'labels',
    groupLabel: 'Labels',
    name: 'Secondary',
    figmaVariable: 'Labels/Secondary',
    figmaVariableId: '13297:122',
    figmaNodeId: '63:3890',
    cssVar: '--si-color-labels-secondary',
    light: { r: 60, g: 60, b: 67, a: 0.6 },
    dark: { r: 235, g: 235, b: 245, a: 0.6 },
    usage: 'Subtitles, supporting descriptions, and metadata',
  },
  {
    id: 'labels-tertiary',
    group: 'labels',
    groupLabel: 'Labels',
    name: 'Tertiary',
    figmaVariable: 'Labels/Tertiary',
    figmaVariableId: '13297:128',
    figmaNodeId: '63:3894',
    cssVar: '--si-color-labels-tertiary',
    light: { r: 60, g: 60, b: 67, a: 0.3 },
    dark: { r: 235, g: 235, b: 245, a: 0.3 },
    usage: 'Placeholder text and disabled labels',
  },
  {
    id: 'labels-quaternary',
    group: 'labels',
    groupLabel: 'Labels',
    name: 'Quaternary',
    figmaVariable: 'Labels/Quaternary',
    figmaVariableId: '13297:130',
    figmaNodeId: '63:3898',
    cssVar: '--si-color-labels-quaternary',
    light: { r: 60, g: 60, b: 67, a: 0.18 },
    dark: { r: 235, g: 235, b: 245, a: 0.18 },
    usage: 'Watermarks and lowest-emphasis decorative glyphs',
  },

  // 8. Labels - Vibrant (4) — Figma 63:3902
  {
    id: 'labels-vibrant-primary',
    group: 'labels-vibrant',
    groupLabel: 'Labels - Vibrant',
    name: 'Primary',
    figmaVariable: 'Labels - Vibrant/Primary',
    figmaVariableId: '13297:137',
    figmaNodeId: '63:3903',
    cssVar: '--si-color-labels-vibrant-primary',
    light: { r: 26, g: 26, b: 26, a: 1 },
    dark: { r: 255, g: 255, b: 255, a: 1 },
    usage: 'Primary text placed directly over frosted glass materials',
  },
  {
    id: 'labels-vibrant-secondary',
    group: 'labels-vibrant',
    groupLabel: 'Labels - Vibrant',
    name: 'Secondary',
    figmaVariable: 'Labels - Vibrant/Secondary',
    figmaVariableId: '13297:138',
    figmaNodeId: '63:3910',
    cssVar: '--si-color-labels-vibrant-secondary',
    light: { r: 114, g: 114, b: 114, a: 1 },
    dark: { r: 161, g: 161, b: 166, a: 1 },
    usage: 'Secondary text placed over blurred glass materials',
  },
  {
    id: 'labels-vibrant-tertiary',
    group: 'labels-vibrant',
    groupLabel: 'Labels - Vibrant',
    name: 'Tertiary',
    figmaVariable: 'Labels - Vibrant/Tertiary',
    figmaVariableId: '13297:139',
    figmaNodeId: '63:3914',
    cssVar: '--si-color-labels-vibrant-tertiary',
    light: { r: 191, g: 191, b: 191, a: 1 },
    dark: { r: 110, g: 110, b: 115, a: 1 },
    usage: 'Tertiary label ink inside vibrant vibrancy containers',
  },
  {
    id: 'labels-vibrant-quaternary',
    group: 'labels-vibrant',
    groupLabel: 'Labels - Vibrant',
    name: 'Quaternary',
    figmaVariable: 'Labels - Vibrant/Quaternary',
    figmaVariableId: '13297:143',
    figmaNodeId: '63:3918',
    cssVar: '--si-color-labels-vibrant-quaternary',
    light: { r: 217, g: 217, b: 217, a: 1 },
    dark: { r: 72, g: 72, b: 74, a: 1 },
    usage: 'Quaternary decorative label ink inside vibrant containers',
  },

  // 9. Overlays (2) — Figma 63:3922
  {
    id: 'overlays-default',
    group: 'overlays',
    groupLabel: 'Overlays',
    name: 'Default',
    figmaVariable: 'Overlays/Default',
    figmaVariableId: '13276:82',
    figmaNodeId: '63:3923',
    cssVar: '--si-color-overlays-default',
    light: { r: 0, g: 0, b: 0, a: 0.2 },
    dark: { r: 0, g: 0, b: 0, a: 0.45 },
    usage: 'Standard modal backdrop scrim behind Sheets and Alerts',
  },
  {
    id: 'overlays-activity-view-controller',
    group: 'overlays',
    groupLabel: 'Overlays',
    name: 'Activity View Controller',
    figmaVariable: 'Overlays/Activity View Controller',
    figmaVariableId: '13276:90',
    figmaNodeId: '63:3930',
    cssVar: '--si-color-overlays-activity-view-controller',
    light: { r: 0, g: 0, b: 0, a: 0.2 },
    dark: { r: 0, g: 0, b: 0, a: 0.45 },
    usage: 'Share sheet & Action Sheet presentation backdrop scrim',
  },

  // 10. Separators (3) — Figma 63:3934
  {
    id: 'separators-opaque',
    group: 'separators',
    groupLabel: 'Separators',
    name: 'Opaque',
    figmaVariable: 'Separators/Opaque',
    figmaVariableId: '13295:32',
    figmaNodeId: '63:3935',
    cssVar: '--si-color-separators-opaque',
    light: { r: 198, g: 198, b: 200, a: 1 },
    dark: { r: 56, g: 56, b: 58, a: 1 },
    usage: 'Solid 1px divider where transparency is not desired',
  },
  {
    id: 'separators-non-opaque',
    group: 'separators',
    groupLabel: 'Separators',
    name: 'Non-opaque',
    figmaVariable: 'Separators/Non-opaque',
    figmaVariableId: '13295:30',
    figmaNodeId: '63:3940',
    cssVar: '--si-color-separators-non-opaque',
    light: { r: 0, g: 0, b: 0, a: 0.12 },
    dark: { r: 255, g: 255, b: 255, a: 0.16 },
    usage: 'Translucent hairline divider inside menus, lists, and alerts',
  },
  {
    id: 'separators-vibrant',
    group: 'separators',
    groupLabel: 'Separators',
    name: 'Vibrant',
    figmaVariable: 'Separators/Vibrant',
    figmaVariableId: '13276:99',
    figmaNodeId: '63:3944',
    cssVar: '--si-color-separators-vibrant',
    light: { r: 230, g: 230, b: 230, a: 1 },
    dark: { r: 58, g: 58, b: 60, a: 1 },
    usage: 'Vibrant hairline divider inside frosted glass overlays',
  },

  // 11. Miscellaneous (2) — Figma 63:3945
  {
    id: 'misc-segmented-selected-fill',
    group: 'miscellaneous',
    groupLabel: 'Miscellaneous',
    name: 'Segmented Control - Selected Fill',
    figmaVariable: 'Miscellaneous/Segmented Control - Selected Fill',
    figmaVariableId: '13276:110',
    figmaNodeId: '63:3946',
    cssVar: '--si-color-misc-segmented-selected-fill',
    light: { r: 255, g: 255, b: 255, a: 1 },
    dark: { r: 99, g: 99, b: 102, a: 1 },
    usage: 'Active sliding pill fill inside Segmented Control',
  },
  {
    id: 'misc-tab-bar-selection',
    group: 'miscellaneous',
    groupLabel: 'Miscellaneous',
    name: 'Tab Bar Selection',
    figmaVariable: 'Miscellaneous/Tab Bar Selection',
    figmaVariableId: '13276:120',
    figmaNodeId: '63:3952',
    cssVar: '--si-color-misc-tab-bar-selection',
    light: { r: 0, g: 136, b: 255, a: 1 },
    dark: { r: 10, g: 132, b: 255, a: 1 },
    usage: 'Active icon and label tint in Tab Bar',
  },

  // 12. Miscellaneous/Buttons (1) — Figma 63:3953
  {
    id: 'misc-buttons-bg-destructive',
    group: 'misc-buttons',
    groupLabel: 'Miscellaneous / Buttons',
    name: 'BG - Destructive',
    figmaVariable: 'Miscellaneous/Buttons/BG - Destructive',
    figmaVariableId: '13276:102',
    figmaNodeId: '63:3954',
    cssVar: '--si-color-misc-buttons-bg-destructive',
    light: { r: 255, g: 56, b: 60, a: 0.14 },
    dark: { r: 255, g: 69, b: 58, a: 0.24 },
    usage: 'Tinted destructive button background fill',
  },

  // 13. Miscellaneous/Toggle (1) — Figma 63:3959
  {
    id: 'misc-toggle-ax-label-off',
    group: 'misc-toggle',
    groupLabel: 'Miscellaneous / Toggle',
    name: 'AX Label - Off',
    figmaVariable: 'Miscellaneous/Toggle/AX Label - Off',
    figmaVariableId: '13276:121',
    figmaNodeId: '63:3960',
    cssVar: '--si-color-misc-toggle-ax-label-off',
    light: { r: 179, g: 179, b: 179, a: 1 },
    dark: { r: 142, g: 142, b: 147, a: 1 },
    usage: 'Accessibility O/I off-glyph stroke inside Toggle Switch',
  },

  // 14. Miscellaneous/Sidebar (2) — Figma 63:3964
  {
    id: 'misc-sidebar-bg-active',
    group: 'misc-sidebar',
    groupLabel: 'Miscellaneous / Sidebar',
    name: 'Sidebar - BG - Active',
    figmaVariable: 'Miscellaneous/Sidebar/Sidebar - BG - Active',
    figmaVariableId: '13276:122',
    figmaNodeId: '63:3965',
    cssVar: '--si-color-misc-sidebar-bg-active',
    light: { r: 218, g: 230, b: 242, a: 1 },
    dark: { r: 31, g: 48, b: 68, a: 1 },
    usage: 'Selected sidebar item & focused desktop sidebar tint',
  },
  {
    id: 'misc-sidebar-bg-inactive',
    group: 'misc-sidebar',
    groupLabel: 'Miscellaneous / Sidebar',
    name: 'Sidebar - BG - Inactive',
    figmaVariable: 'Miscellaneous/Sidebar/Sidebar - BG - Inactive',
    figmaVariableId: '13276:123',
    figmaNodeId: '63:3969',
    cssVar: '--si-color-misc-sidebar-bg-inactive',
    light: { r: 237, g: 244, b: 250, a: 1 },
    dark: { r: 26, g: 35, b: 46, a: 1 },
    usage: 'Unfocused desktop sidebar window background fill',
  },

  // 15. Kit (1) — Figma 63:3973
  {
    id: 'kit-link',
    group: 'kit',
    groupLabel: 'Kit',
    name: 'Link',
    figmaVariable: 'Link',
    figmaVariableId: '12492:100',
    figmaNodeId: '63:3974',
    cssVar: '--si-color-kit-link',
    light: { r: 152, g: 204, b: 255, a: 1 },
    dark: { r: 102, g: 178, b: 255, a: 1 },
    usage: 'Kit annotation & cross-reference highlight token',
  },
];

/** Complete 59 Color Scheme tokens extracted from Slightly iOS Figma node 63:3754. */
export const FIGMA_COLOR_SCHEME_TOKENS: readonly ColorSchemeTokenSpec[] = Object.freeze(
  RAW_COLOR_SEEDS.map((seed) =>
    Object.freeze({
      ...seed,
      light: Object.freeze({ ...seed.light }),
      dark: Object.freeze({ ...seed.dark }),
      lightHex: rgbaToHex(seed.light),
      darkHex: rgbaToHex(seed.dark),
      lightCss: rgbaToCssString(seed.light),
      darkCss: rgbaToCssString(seed.dark),
    })
  )
);

function buildModePalette(mode: ColorSchemeMode) {
  const get = (id: string) => {
    const token = FIGMA_COLOR_SCHEME_TOKENS.find((t) => t.id === id);
    if (!token) throw new Error(`Missing color scheme token: ${id}`);
    return mode === 'dark' ? token.darkCss : token.lightCss;
  };

  return Object.freeze({
    accents: Object.freeze({
      red: get('accents-red'),
      orange: get('accents-orange'),
      yellow: get('accents-yellow'),
      green: get('accents-green'),
      mint: get('accents-mint'),
      teal: get('accents-teal'),
      cyan: get('accents-cyan'),
      blue: get('accents-blue'),
      indigo: get('accents-indigo'),
      purple: get('accents-purple'),
      pink: get('accents-pink'),
      brown: get('accents-brown'),
    }),
    backgrounds: Object.freeze({
      primary: get('backgrounds-primary'),
      secondary: get('backgrounds-secondary'),
      tertiary: get('backgrounds-tertiary'),
      primaryElevated: get('backgrounds-primary-elevated'),
      secondaryElevated: get('backgrounds-secondary-elevated'),
      tertiaryElevated: get('backgrounds-tertiary-elevated'),
    }),
    backgroundsGrouped: Object.freeze({
      primary: get('backgrounds-grouped-primary'),
      secondary: get('backgrounds-grouped-secondary'),
      tertiary: get('backgrounds-grouped-tertiary'),
      primaryElevated: get('backgrounds-grouped-primary-elevated'),
      secondaryElevated: get('backgrounds-grouped-secondary-elevated'),
      tertiaryElevated: get('backgrounds-grouped-tertiary-elevated'),
    }),
    fills: Object.freeze({
      primary: get('fills-primary'),
      secondary: get('fills-secondary'),
      tertiary: get('fills-tertiary'),
      quaternary: get('fills-quaternary'),
    }),
    fillsVibrant: Object.freeze({
      primary: get('fills-vibrant-primary'),
      secondary: get('fills-vibrant-secondary'),
      tertiary: get('fills-vibrant-tertiary'),
    }),
    grays: Object.freeze({
      black: get('grays-black'),
      white: get('grays-white'),
      gray: get('grays-gray'),
      gray2: get('grays-gray-2'),
      gray3: get('grays-gray-3'),
      gray4: get('grays-gray-4'),
      gray5: get('grays-gray-5'),
      gray6: get('grays-gray-6'),
    }),
    labels: Object.freeze({
      primary: get('labels-primary'),
      secondary: get('labels-secondary'),
      tertiary: get('labels-tertiary'),
      quaternary: get('labels-quaternary'),
    }),
    labelsVibrant: Object.freeze({
      primary: get('labels-vibrant-primary'),
      secondary: get('labels-vibrant-secondary'),
      tertiary: get('labels-vibrant-tertiary'),
      quaternary: get('labels-vibrant-quaternary'),
    }),
    overlays: Object.freeze({
      default: get('overlays-default'),
      activityViewController: get('overlays-activity-view-controller'),
    }),
    separators: Object.freeze({
      opaque: get('separators-opaque'),
      nonOpaque: get('separators-non-opaque'),
      vibrant: get('separators-vibrant'),
    }),
    miscellaneous: Object.freeze({
      segmentedControlSelectedFill: get('misc-segmented-selected-fill'),
      tabBarSelection: get('misc-tab-bar-selection'),
      destructiveButtonBg: get('misc-buttons-bg-destructive'),
      toggleAxLabelOff: get('misc-toggle-ax-label-off'),
      sidebarBgActive: get('misc-sidebar-bg-active'),
      sidebarBgInactive: get('misc-sidebar-bg-inactive'),
    }),
    kit: Object.freeze({
      link: get('kit-link'),
    }),
  });
}

/** Structured, tree-shakeable Color Scheme palette for Light and Dark mode. */
export const FIGMA_COLOR_SCHEME_PALETTE = Object.freeze({
  light: buildModePalette('light'),
  dark: buildModePalette('dark'),
});

export const FIGMA_COLOR_SCHEME_DEFAULTS: Readonly<ColorSchemeConfig> =
  Object.freeze<ColorSchemeConfig>({
    selectedTokenId: 'accents-blue',
    groupFilter: 'all',
    searchQuery: '',
    surface: 'light',
    stageView: 'palette',
    format: 'hex',
    swatchSize: 72,
    showVariableNames: true,
    showAlphaCheckerboard: true,
    showContrastBadges: true,
  });

export function clampColorSchemeSwatchSize(size: number): number {
  if (!Number.isFinite(size)) return FIGMA_COLOR_SCHEME_DEFAULTS.swatchSize;
  return Math.round(Math.min(112, Math.max(48, size)));
}

export function getColorSchemeToken(idOrVariable: string): ColorSchemeTokenSpec {
  const needle = idOrVariable.trim().toLowerCase();
  return (
    FIGMA_COLOR_SCHEME_TOKENS.find(
      (t) =>
        t.id === needle ||
        t.figmaVariable.toLowerCase() === needle ||
        t.cssVar.toLowerCase() === needle
    ) ?? FIGMA_COLOR_SCHEME_TOKENS[0]
  );
}

export function getColorSchemeGroup(groupId: ColorSchemeGroupId): ColorSchemeGroupSpec {
  return (
    FIGMA_COLOR_SCHEME_GROUPS.find((g) => g.id === groupId) ?? FIGMA_COLOR_SCHEME_GROUPS[0]
  );
}

export function filterColorSchemeTokens(
  query: string,
  groupFilter: 'all' | ColorSchemeGroupId = 'all'
): ColorSchemeTokenSpec[] {
  const q = query.trim().toLowerCase();
  return FIGMA_COLOR_SCHEME_TOKENS.filter((token) => {
    if (groupFilter !== 'all' && token.group !== groupFilter) return false;
    if (!q) return true;
    return (
      token.name.toLowerCase().includes(q) ||
      token.groupLabel.toLowerCase().includes(q) ||
      token.figmaVariable.toLowerCase().includes(q) ||
      token.cssVar.toLowerCase().includes(q) ||
      token.lightHex.toLowerCase().includes(q) ||
      token.darkHex.toLowerCase().includes(q) ||
      token.figmaNodeId.toLowerCase().includes(q)
    );
  });
}

export function resolveColorSchemeValue(
  token: ColorSchemeTokenSpec,
  mode: ColorSchemeMode
): string {
  return mode === 'dark' ? token.darkCss : token.lightCss;
}

export function formatColorTokenValue(
  token: ColorSchemeTokenSpec,
  mode: ColorSchemeMode,
  format: ColorSchemeFormat
): string {
  if (format === 'css-var') return `var(${token.cssVar})`;
  if (format === 'rgba') return mode === 'dark' ? token.darkCss : token.lightCss;
  return mode === 'dark' ? token.darkHex : token.lightHex;
}

function compositeOver(fg: RgbaTuple, bg: RgbaTuple): { r: number; g: number; b: number } {
  const a = Math.max(0, Math.min(1, fg.a));
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
  };
}

function relativeLuminance(rgb: { r: number; g: number; b: number }): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(rgb.r);
  const g = toLinear(rgb.g);
  const b = toLinear(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Computes WCAG 2.1 contrast ratio of a color token over a solid background
 * (defaulting to Backgrounds/Primary for the active mode), compositing alpha first.
 */
export function computeContrastRatio(
  foreground: RgbaTuple,
  background: RgbaTuple = { r: 255, g: 255, b: 255, a: 1 }
): number {
  const composited = compositeOver(foreground, background);
  const l1 = relativeLuminance(composited);
  const l2 = relativeLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function getWcagGrade(ratio: number): 'AAA' | 'AA' | 'AA Large' | 'Low' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Low';
}

export function generateColorSchemeCssVariables(
  options: { includeDarkBlock?: boolean } = {}
): string {
  const includeDark = options.includeDarkBlock ?? true;
  const lines: string[] = [
    `/* Slightly iOS Color Scheme — Figma Node ${FIGMA_COLOR_SCHEME_FRAME_ID} (${FIGMA_COLOR_SCHEME_TOKENS.length} Variables) */`,
    `:root {`,
  ];

  let currentGroup: string | null = null;
  for (const token of FIGMA_COLOR_SCHEME_TOKENS) {
    if (token.groupLabel !== currentGroup) {
      if (currentGroup !== null) lines.push('');
      lines.push(`  /* ${token.groupLabel} */`);
      currentGroup = token.groupLabel;
    }
    lines.push(`  ${token.cssVar}: ${token.lightCss};`);
  }
  lines.push(`}`);

  if (includeDark) {
    lines.push('');
    lines.push(`.dark, [data-theme="dark"] {`);
    currentGroup = null;
    for (const token of FIGMA_COLOR_SCHEME_TOKENS) {
      if (token.groupLabel !== currentGroup) {
        if (currentGroup !== null) lines.push('');
        lines.push(`  /* ${token.groupLabel} (Dark) */`);
        currentGroup = token.groupLabel;
      }
      lines.push(`  ${token.cssVar}: ${token.darkCss};`);
    }
    lines.push(`}`);
  }

  return lines.join('\n');
}

export function generateColorSchemeJsx(config: ColorSchemeConfig): string {
  const selected = getColorSchemeToken(config.selectedTokenId);
  const mode: ColorSchemeMode = config.surface === 'dark' ? 'dark' : 'light';
  const swatchSize = clampColorSchemeSwatchSize(config.swatchSize);

  const props: string[] = [`mode="${mode}"`];
  if (config.surface === 'glass') props.push(`surface="glass"`);
  if (config.groupFilter !== 'all') props.push(`group="${config.groupFilter}"`);
  if (config.format !== 'hex') props.push(`format="${config.format}"`);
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
      <ColorScheme ${props.join(' ')} />
    </div>
  );
}`;
}

export interface ColorSchemeTokenSpecItem {
  readonly id: string;
  readonly category: ColorSchemeGroupId;
  readonly categoryLabel: string;
  readonly figmaVariable: string;
  readonly figmaNodeId: string;
  readonly figmaVariableId: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const COLOR_SCHEME_TOKEN_CATALOG: readonly ColorSchemeTokenSpecItem[] = Object.freeze(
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
    note: t.usage,
  }))
);
