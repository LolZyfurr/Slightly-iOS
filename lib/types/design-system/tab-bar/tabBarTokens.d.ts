import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type TabBarMode = SlightlySurfaceMode;
export type TabBarOrientation = 'horizontal' | 'vertical';
export type TabBarType = 'default' | 'search';
export type TabBarIconSource = 'preset' | 'custom';
export type TabBarIconName = 'sparkles' | 'home' | 'compass' | 'layers' | 'bell' | 'bookmark' | 'folder' | 'user' | 'settings' | 'star';
export interface TabBarItem<TCustomIcon = string> {
    id: string;
    label: string;
    icon?: TabBarIconName;
    iconSource?: TabBarIconSource;
    customIcon?: TCustomIcon;
    badge?: string;
}
export interface TabBarConfig {
    mode: TabBarMode;
    orientation: TabBarOrientation;
    type: TabBarType;
    minimized: boolean;
    activeId: string;
    items: TabBarItem[];
    glass: FigmaGlassTokens;
}
/**
 * Exact Liquid Glass - Regular tokens from Slightly iOS Tab Bar Figma nodes
 * (50:1447 Horizontal & 50:1672 Vertical): Frost = 6 (crisper than Medium = 16).
 */
export declare const FIGMA_TAB_BAR_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
/**
 * Exact default values extracted from Slightly iOS Figma nodes 50:1447 & 50:1672.
 */
export declare const FIGMA_TAB_BAR_DEFAULTS: Readonly<TabBarConfig>;
export interface TabBarTokenReference {
    figmaVariable: string;
    figmaValue: string;
    propOrCss: string;
    category: 'Liquid Glass' | 'Horizontal (50:1447)' | 'Vertical (50:1672)' | 'Color';
    notes: string;
}
export declare const TAB_BAR_TOKEN_CATALOG: readonly TabBarTokenReference[];
export declare function hasCustomTabBarGlass(glass: FigmaGlassTokens): boolean;
export declare function setTabBarCount(items: TabBarItem[], targetCount: number, currentActiveId: string): {
    items: TabBarItem[];
    activeId: string;
};
export declare function updateTabItem(items: TabBarItem[], id: string, patch: Partial<Omit<TabBarItem, 'id'>>): TabBarItem[];
export declare function addTabItem(items: TabBarItem[]): TabBarItem[];
export declare function removeTabItem(items: TabBarItem[], id: string, activeId: string): {
    items: TabBarItem[];
    activeId: string;
};
export declare function moveTabItem(items: TabBarItem[], id: string, direction: 'up' | 'down'): TabBarItem[];
export declare function generateTabBarJsx(config: TabBarConfig): string;
export declare function generateTabBarCssTokens(config: TabBarConfig): string;
