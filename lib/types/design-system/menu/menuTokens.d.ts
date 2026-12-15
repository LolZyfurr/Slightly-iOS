/**
 * Slightly iOS — Menu Component Tokens (Zero-React / Node-safe)
 *
 * Exact specification extracted from Figma menu_ea4a38ef.json:
 * - Menu Instance (65:723): 244 × 284px (FIXED × HUG), padding 5px 12px, itemSpacing 0
 * - BG (488:1829, Mode: Light), cornerRadius 12px, cornerSmoothing 0.6
 *   - Fill + Shadow: #D9D9D9 @ 0.55 luminosity, #D9D9D9 @ 0.40 normal
 *   - Drop shadows: 0 8px 48px rgba(0,0,0,0.25) + 3 #DBDBDB linear-burn rim shadows
 *   - Glass Effect: blur(25px) saturate(1.735), 3 visible plus-lighter inner shadows
 *     (hidden visible:false inner shadow is strictly excluded)
 * - Items (220px wide, 0px gap): Action items (24px), Separators (11px, 222.666px rule),
 *   Headers (25px), Item with Symbol (12×24px symbol), Disabled state (#BFBFBF),
 *   Submenu Hover BG (234×24px, left -7px, r: 8px, #E6E6E6 plus-darker)
 */
import type { CSSProperties } from 'react';
export type MenuMode = 'light' | 'dark';
export type MenuRowState = 'idle' | 'hover' | 'disabled';
export type MenuSymbolName = 'command' | 'copy' | 'scissors' | 'clipboard' | 'sparkles' | 'folder';
export interface MenuSubmenuItem {
    id: string;
    label: string;
    shortcut?: string;
    disabled?: boolean;
}
export interface MenuActionEntry {
    type: 'item';
    id: string;
    label: string;
    shortcut?: string;
    showShortcut?: boolean;
    symbol?: MenuSymbolName;
    showSymbol?: boolean;
    preserveSymbolSpace?: boolean;
    state?: MenuRowState;
    checked?: boolean;
}
export interface MenuSeparatorEntry {
    type: 'separator';
    id: string;
}
export interface MenuHeaderEntry {
    type: 'header';
    id: string;
    label: string;
    inset?: boolean;
}
export interface MenuSubmenuEntry {
    type: 'submenu';
    id: string;
    label: string;
    symbol?: MenuSymbolName;
    showSymbol?: boolean;
    preserveSymbolSpace?: boolean;
    state?: MenuRowState;
    items: MenuSubmenuItem[];
}
export type MenuEntry = MenuActionEntry | MenuSeparatorEntry | MenuHeaderEntry | MenuSubmenuEntry;
export interface MenuConfig {
    mode: MenuMode;
    width: number;
    entries: MenuEntry[];
}
export interface MenuTokenSpecItem {
    figmaVariable: string;
    category: 'Glass' | 'Layout' | 'Typography' | 'Color' | 'Items';
    figmaValue: string;
    propOrCss: string;
    notes: string;
}
export declare const FIGMA_MENU_METRICS: Readonly<{
    readonly width: 244;
    readonly defaultHeight: 284;
    readonly paddingTop: 5;
    readonly paddingRight: 12;
    readonly paddingBottom: 5;
    readonly paddingLeft: 12;
    readonly gap: 0;
    readonly cornerRadius: 12;
    readonly innerWidth: 220;
    readonly itemHeight: 24;
    readonly itemGap: 8;
    readonly symbolBoxWidth: 12;
    readonly symbolBoxHeight: 24;
    readonly shortcutKeyWidth: 12;
    readonly shortcutKeyHeight: 16;
    readonly shortcutGap: 1;
    readonly separatorHeight: 11;
    readonly separatorLineWidth: 222.666;
    readonly separatorLineOffsetX: -1.333;
    readonly separatorLineTop: 5;
    readonly headerHeight: 25;
    readonly headerTop: 5;
    readonly hoverBgWidth: 234;
    readonly hoverBgOffsetX: -7;
    readonly hoverBgRadius: 8;
    readonly chevronBoxWidth: 12;
    readonly chevronBoxHeight: 24;
    readonly fontSize: 13;
    readonly lineHeight: 16;
    readonly itemFontWeight: 510;
    readonly headerFontWeight: 700;
    readonly chevronFontWeight: 700;
}>;
export interface MenuGlassMaterialSpec {
    cornerRadius: number;
    backdropFilter: string;
    fills: readonly {
        color: string;
        opacity: number;
        blendMode: CSSProperties['mixBlendMode'];
    }[];
    dropShadows: readonly string[];
    innerShadows: readonly {
        shadow: string;
        blendMode: CSSProperties['mixBlendMode'];
    }[];
}
export declare const FIGMA_MENU_GLASS_MATERIAL: Record<MenuMode, MenuGlassMaterialSpec>;
export declare const FIGMA_MENU_COLORS: {
    readonly light: {
        readonly vibrantPrimary: '#1A1A1A';
        readonly vibrantSecondary: '#727272';
        readonly vibrantTertiary: '#BFBFBF';
        readonly separatorFill: '#E6E6E6';
        readonly hoverBgFill: '#E6E6E6';
        readonly submenuPanelBg: 'rgba(235, 235, 235, 0.94)';
    };
    readonly dark: {
        readonly vibrantPrimary: '#FFFFFF';
        readonly vibrantSecondary: 'rgba(235, 235, 245, 0.62)';
        readonly vibrantTertiary: 'rgba(235, 235, 245, 0.34)';
        readonly separatorFill: 'rgba(255, 255, 255, 0.14)';
        readonly hoverBgFill: 'rgba(255, 255, 255, 0.14)';
        readonly submenuPanelBg: 'rgba(42, 42, 44, 0.94)';
    };
};
export declare const DEFAULT_MENU_ENTRIES: readonly MenuEntry[];
export declare const FIGMA_MENU_DEFAULTS: MenuConfig;
export declare const MENU_TOKEN_CATALOG: readonly MenuTokenSpecItem[];
export declare function clampMenuWidth(width: number): number;
export declare function splitMenuShortcutTokens(shortcut: string): string[];
export declare function addMenuDemoItem(entries: MenuEntry[]): MenuEntry[];
export declare function addMenuSeparator(entries: MenuEntry[]): MenuEntry[];
export declare function updateMenuRow(entries: MenuEntry[], id: string, patch: Partial<MenuActionEntry> | Partial<MenuHeaderEntry> | Partial<MenuSubmenuEntry>): MenuEntry[];
export declare function removeMenuRow(entries: MenuEntry[], id: string): MenuEntry[];
export declare function moveMenuRow(entries: MenuEntry[], id: string, direction: 'up' | 'down'): MenuEntry[];
export declare function generateMenuJsx(config?: MenuConfig): string;
export declare function generateMenuCssTokens(config?: MenuConfig): string;
