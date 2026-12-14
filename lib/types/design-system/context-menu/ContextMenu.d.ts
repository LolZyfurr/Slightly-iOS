import React from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type ContextMenuAlignment, type ContextMenuControlAction, type ContextMenuEntry, type ContextMenuIconName, type ContextMenuMode, type ContextMenuSide } from './contextMenuTokens';
export interface ContextMenuSelectionEvent {
    id: string;
    label: string;
    source: 'control' | 'item' | 'submenu-item';
    destructive?: boolean;
}
export interface ContextMenuProps {
    /** Light or Dark vibrant appearance (Figma default: "light") */
    mode?: ContextMenuMode;
    /** Vertical stacks menu below content area; horizontal places menu beside it */
    alignment?: ContextMenuAlignment;
    /** Aligns menu to leading (left/top) or trailing (right/bottom) edge */
    side?: ContextMenuSide;
    /** Render the elevated Content Area preview surface (Figma default: true) */
    showContentArea?: boolean;
    /** Default label shown inside the Content Area when no custom children are provided */
    contentLabel?: string;
    /** Optional custom content rendered inside the elevated 30px-radius Content Area */
    children?: React.ReactNode;
    /** Fixed menu surface width in CSS px (Figma default: 250) */
    menuWidth?: number;
    /** Menu Liquid Glass corner radius in CSS px (Figma default: 34) */
    cornerRadius?: number;
    /** Show top quick-action Control Group row (Figma default: true) */
    showControlGroup?: boolean;
    /** Reserve leading checkmark column for selectable menu items (Figma variant: Menu has Selection) */
    menuHasSelection?: boolean;
    /** Top quick-action control group buttons */
    controlActions?: ContextMenuControlAction[];
    /** Ordered menu entries (separators, items, and submenus) */
    entries?: ContextMenuEntry[];
    /** Optional Figma Liquid Glass optical overrides */
    glass?: Partial<FigmaGlassTokens>;
    /** Callback invoked whenever a control action, menu item, or submenu item is triggered */
    onSelect?: (event: ContextMenuSelectionEvent) => void;
    /** @deprecated No longer required; native CSS backdrop-filter blurs layers automatically. */
    backdropRef?: React.RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    positionKey?: string;
    className?: string;
}
export declare const CONTEXT_MENU_ICONS: readonly {
    id: ContextMenuIconName;
    label: string;
}[];
/**
 * Slightly iOS Context Menu (Figma Node 52:2319)
 *
 * Combines the elevated Content Area preview surface (351×160, r:30px) with the
 * 250px Liquid Glass Menu featuring a top Control Group, vibrant separators,
 * Default / Disabled / Destructive item states, optional subtitles & keyboard shortcuts,
 * and interactive submenus powered by native CSS backdrop-filter blur.
 */
export declare const ContextMenu: React.FC<ContextMenuProps>;
export interface ContextMenuOverlayProps extends ContextMenuProps {
    open: boolean;
    onClose: () => void;
    closeOnSelect?: boolean;
}
/**
 * Interactive dimmed overlay presentation for ContextMenu with Escape & outside-click dismissal.
 */
export declare const ContextMenuOverlay: React.FC<ContextMenuOverlayProps>;
