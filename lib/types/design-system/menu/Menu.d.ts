import { type CSSProperties, type ReactNode } from 'react';
import { type MenuEntry, type MenuMode, type MenuSymbolName } from './menuTokens';
export interface MenuSelectionEvent {
    id: string;
    label: string;
    source: 'item' | 'submenu-item';
    parentId?: string;
}
export interface MenuProps {
    mode?: MenuMode;
    width?: number;
    entries?: readonly MenuEntry[];
    onSelect?: (event: MenuSelectionEvent) => void;
    className?: string;
    style?: CSSProperties;
    ariaLabel?: string;
    renderSymbol?: (symbol: MenuSymbolName, color: string) => ReactNode;
}
/**
 * Slightly iOS macOS-style Menu (Figma Node 65:723 · 244×284px)
 */
export declare function Menu({ mode, width, entries, onSelect, className, style, ariaLabel, renderSymbol, }: MenuProps): import("react").JSX.Element;
