import type { SlightlySurfaceMode } from '../shared/glassTokens';
export type ColorSchemeMode = SlightlySurfaceMode;
export type ColorSchemeSurface = 'light' | 'dark' | 'glass';
export type ColorSchemeStageView = 'palette' | 'semantic';
export type ColorSchemeFormat = 'hex' | 'rgba' | 'css-var';
export type ColorSchemeGroupId = 'accents' | 'backgrounds' | 'backgrounds-grouped' | 'fills' | 'fills-vibrant' | 'grays' | 'labels' | 'labels-vibrant' | 'overlays' | 'separators' | 'miscellaneous' | 'misc-buttons' | 'misc-toggle' | 'misc-sidebar' | 'kit';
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
export declare const FIGMA_COLOR_SCHEME_FRAME_ID = "63:3754";
export declare const FIGMA_COLOR_SCHEME_GROUPS: readonly ColorSchemeGroupSpec[];
export declare function rgbaToHex(tuple: RgbaTuple): string;
export declare function rgbaToCssString(tuple: RgbaTuple): string;
/** Complete 59 Color Scheme tokens extracted from Slightly iOS Figma node 63:3754. */
export declare const FIGMA_COLOR_SCHEME_TOKENS: readonly ColorSchemeTokenSpec[];
/** Structured, tree-shakeable Color Scheme palette for Light and Dark mode. */
export declare const FIGMA_COLOR_SCHEME_PALETTE: Readonly<{
    light: Readonly<{
        accents: Readonly<{
            red: string;
            orange: string;
            yellow: string;
            green: string;
            mint: string;
            teal: string;
            cyan: string;
            blue: string;
            indigo: string;
            purple: string;
            pink: string;
            brown: string;
        }>;
        backgrounds: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            primaryElevated: string;
            secondaryElevated: string;
            tertiaryElevated: string;
        }>;
        backgroundsGrouped: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            primaryElevated: string;
            secondaryElevated: string;
            tertiaryElevated: string;
        }>;
        fills: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            quaternary: string;
        }>;
        fillsVibrant: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
        }>;
        grays: Readonly<{
            black: string;
            white: string;
            gray: string;
            gray2: string;
            gray3: string;
            gray4: string;
            gray5: string;
            gray6: string;
        }>;
        labels: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            quaternary: string;
        }>;
        labelsVibrant: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            quaternary: string;
        }>;
        overlays: Readonly<{
            default: string;
            activityViewController: string;
        }>;
        separators: Readonly<{
            opaque: string;
            nonOpaque: string;
            vibrant: string;
        }>;
        miscellaneous: Readonly<{
            segmentedControlSelectedFill: string;
            tabBarSelection: string;
            destructiveButtonBg: string;
            toggleAxLabelOff: string;
            sidebarBgActive: string;
            sidebarBgInactive: string;
        }>;
        kit: Readonly<{
            link: string;
        }>;
    }>;
    dark: Readonly<{
        accents: Readonly<{
            red: string;
            orange: string;
            yellow: string;
            green: string;
            mint: string;
            teal: string;
            cyan: string;
            blue: string;
            indigo: string;
            purple: string;
            pink: string;
            brown: string;
        }>;
        backgrounds: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            primaryElevated: string;
            secondaryElevated: string;
            tertiaryElevated: string;
        }>;
        backgroundsGrouped: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            primaryElevated: string;
            secondaryElevated: string;
            tertiaryElevated: string;
        }>;
        fills: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            quaternary: string;
        }>;
        fillsVibrant: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
        }>;
        grays: Readonly<{
            black: string;
            white: string;
            gray: string;
            gray2: string;
            gray3: string;
            gray4: string;
            gray5: string;
            gray6: string;
        }>;
        labels: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            quaternary: string;
        }>;
        labelsVibrant: Readonly<{
            primary: string;
            secondary: string;
            tertiary: string;
            quaternary: string;
        }>;
        overlays: Readonly<{
            default: string;
            activityViewController: string;
        }>;
        separators: Readonly<{
            opaque: string;
            nonOpaque: string;
            vibrant: string;
        }>;
        miscellaneous: Readonly<{
            segmentedControlSelectedFill: string;
            tabBarSelection: string;
            destructiveButtonBg: string;
            toggleAxLabelOff: string;
            sidebarBgActive: string;
            sidebarBgInactive: string;
        }>;
        kit: Readonly<{
            link: string;
        }>;
    }>;
}>;
export declare const FIGMA_COLOR_SCHEME_DEFAULTS: Readonly<ColorSchemeConfig>;
export declare function clampColorSchemeSwatchSize(size: number): number;
export declare function getColorSchemeToken(idOrVariable: string): ColorSchemeTokenSpec;
export declare function getColorSchemeGroup(groupId: ColorSchemeGroupId): ColorSchemeGroupSpec;
export declare function filterColorSchemeTokens(query: string, groupFilter?: 'all' | ColorSchemeGroupId): ColorSchemeTokenSpec[];
export declare function resolveColorSchemeValue(token: ColorSchemeTokenSpec, mode: ColorSchemeMode): string;
export declare function formatColorTokenValue(token: ColorSchemeTokenSpec, mode: ColorSchemeMode, format: ColorSchemeFormat): string;
/**
 * Computes WCAG 2.1 contrast ratio of a color token over a solid background
 * (defaulting to Backgrounds/Primary for the active mode), compositing alpha first.
 */
export declare function computeContrastRatio(foreground: RgbaTuple, background?: RgbaTuple): number;
export declare function getWcagGrade(ratio: number): 'AAA' | 'AA' | 'AA Large' | 'Low';
export declare function generateColorSchemeCssVariables(options?: {
    includeDarkBlock?: boolean;
}): string;
export declare function generateColorSchemeJsx(config: ColorSchemeConfig): string;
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
export declare const COLOR_SCHEME_TOKEN_CATALOG: readonly ColorSchemeTokenSpecItem[];
