import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type ContextMenuMode = SlightlySurfaceMode;
export type ContextMenuAlignment = 'vertical' | 'horizontal';
export type ContextMenuSide = 'leading' | 'trailing';
export type ContextMenuItemState = 'default' | 'disabled' | 'destructive';
export type ContextMenuIconName = 'star' | 'copy' | 'share' | 'trash' | 'pencil' | 'pin' | 'folder' | 'download' | 'sparkles' | 'bookmark';
export interface ContextMenuControlAction {
    id: string;
    label: string;
    icon: ContextMenuIconName;
    selected?: boolean;
    destructive?: boolean;
}
export interface ContextMenuSubmenuItem {
    id: string;
    label: string;
    icon?: ContextMenuIconName;
    destructive?: boolean;
}
export type ContextMenuEntry = {
    type: 'separator';
    id: string;
} | {
    type: 'item';
    id: string;
    label: string;
    subtitle?: string;
    showSubtitle?: boolean;
    icon?: ContextMenuIconName;
    showSymbol?: boolean;
    shortcut?: string;
    showShortcut?: boolean;
    state: ContextMenuItemState;
    checked?: boolean;
} | {
    type: 'submenu';
    id: string;
    label: string;
    subtitle?: string;
    showSubtitle?: boolean;
    icon?: ContextMenuIconName;
    showSymbol?: boolean;
    state?: 'default' | 'disabled';
    items: ContextMenuSubmenuItem[];
};
export interface ContextMenuConfig {
    mode: ContextMenuMode;
    alignment: ContextMenuAlignment;
    side: ContextMenuSide;
    showContentArea: boolean;
    contentLabel: string;
    menuWidth: number;
    cornerRadius: number;
    showControlGroup: boolean;
    menuHasSelection: boolean;
    controlActions: ContextMenuControlAction[];
    entries: ContextMenuEntry[];
    glass: FigmaGlassTokens;
}
/**
 * Exact default values extracted from Slightly iOS Figma node 52:2319 ("Context Menu").
 */
export declare const FIGMA_CONTEXT_MENU_DEFAULTS: Readonly<ContextMenuConfig>;
export interface ContextMenuTokenReference {
    figmaVariable: string;
    figmaValue: string;
    propOrCss: string;
    category: 'Liquid Glass' | 'Control Group' | 'Menu Items' | 'Color' | 'Layout';
    notes: string;
}
export declare const CONTEXT_MENU_TOKEN_CATALOG: readonly ContextMenuTokenReference[];
export declare function generateContextMenuJsx(config: ContextMenuConfig): string;
export declare function generateContextMenuCssTokens(config: ContextMenuConfig): string;
export declare function addMenuEntry(entries: ContextMenuEntry[], kind?: 'item' | 'separator' | 'submenu'): ContextMenuEntry[];
export declare function updateMenuEntry(entries: ContextMenuEntry[], id: string, patch: Record<string, unknown>): ContextMenuEntry[];
export declare function removeMenuEntry(entries: ContextMenuEntry[], id: string): ContextMenuEntry[];
export declare function moveMenuEntry(entries: ContextMenuEntry[], id: string, direction: 'up' | 'down'): ContextMenuEntry[];
export declare function updateControlAction(controls: ContextMenuControlAction[], id: string, patch: Partial<Omit<ContextMenuControlAction, 'id'>>): ContextMenuControlAction[];
