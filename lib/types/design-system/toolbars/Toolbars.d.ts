import { type CSSProperties, type ReactNode } from 'react';
import { type ToolbarButtonItem, type ToolbarElementKind, type ToolbarMode, type ToolbarOption, type ToolbarSymbolName } from './toolbarsTokens';
export declare const TOOLBAR_SYMBOLS: readonly {
    id: ToolbarSymbolName;
    label: string;
}[];
export interface ToolbarButtonProps {
    symbol?: ToolbarSymbolName;
    customIcon?: ReactNode;
    mode?: ToolbarMode;
    disabled?: boolean;
    onClick?: () => void;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Toolbar Button (Figma Node 65:1206 · 36×36px)
 */
export declare function ToolbarButton({ symbol, customIcon, mode, disabled, onClick, ariaLabel, className, style, }: ToolbarButtonProps): import("react").JSX.Element;
export interface ToolbarButtonGroupProps {
    items?: readonly ToolbarButtonItem[];
    mode?: ToolbarMode;
    disabled?: boolean;
    onSelect?: (item: ToolbarButtonItem) => void;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Toolbar Button Group (Figma Node 65:1290 · 100×36px for 3 buttons)
 */
export declare function ToolbarButtonGroup({ items, mode, disabled, onSelect, ariaLabel, className, style, }: ToolbarButtonGroupProps): import("react").JSX.Element;
export interface ToolbarPopupButtonProps {
    value?: string;
    defaultValue?: string;
    options?: readonly ToolbarOption[];
    onChange?: (nextValue: string, option?: ToolbarOption) => void;
    mode?: ToolbarMode;
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Toolbar Pop-Up Button (Figma Node 65:1372 · 63×36px HUG)
 */
export declare function ToolbarPopupButton({ value, defaultValue, options, onChange, mode, disabled, ariaLabel, className, style, }: ToolbarPopupButtonProps): import("react").JSX.Element;
export interface ToolbarPullDownButtonProps {
    symbol?: ToolbarSymbolName;
    customIcon?: ReactNode;
    options?: readonly ToolbarOption[];
    onSelect?: (option: ToolbarOption) => void;
    mode?: ToolbarMode;
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Toolbar Pull Down Button (Figma Node 65:1446 · 50×36px)
 */
export declare function ToolbarPullDownButton({ symbol, customIcon, options, onSelect, mode, disabled, ariaLabel, className, style, }: ToolbarPullDownButtonProps): import("react").JSX.Element;
export interface ToolbarSegmentedControlProps {
    items?: readonly ToolbarButtonItem[];
    value?: string;
    defaultValue?: string;
    onChange?: (nextValue: string, item?: ToolbarButtonItem) => void;
    mode?: ToolbarMode;
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Toolbar Segmented Control (Figma Node 65:1554 · 145×36px for 4 items)
 */
export declare function ToolbarSegmentedControl({ items, value, defaultValue, onChange, mode, disabled, ariaLabel, className, style, }: ToolbarSegmentedControlProps): import("react").JSX.Element;
export interface ToolbarProps {
    variant?: ToolbarElementKind;
    mode?: ToolbarMode;
    buttonSymbol?: ToolbarSymbolName;
    buttonGroupItems?: readonly ToolbarButtonItem[];
    popupValue?: string;
    popupOptions?: readonly ToolbarOption[];
    onPopupChange?: (nextValue: string, option?: ToolbarOption) => void;
    pullDownSymbol?: ToolbarSymbolName;
    pullDownOptions?: readonly ToolbarOption[];
    segmentedValue?: string;
    segmentedItems?: readonly ToolbarButtonItem[];
    onSegmentedChange?: (nextValue: string, item?: ToolbarButtonItem) => void;
    onButtonClick?: () => void;
    onGroupSelect?: (item: ToolbarButtonItem) => void;
    onPullDownSelect?: (option: ToolbarOption) => void;
    className?: string;
}
/**
 * Slightly iOS Toolbars showcase & unified container rendering exact Figma XL toolbar controls:
 * Button (65:1206), Button Group (65:1290), Pop-Up Button (65:1372),
 * Pull Down Button (65:1446), and Segmented Control (65:1554).
 */
export declare function Toolbar({ variant, mode, buttonSymbol, buttonGroupItems, popupValue, popupOptions, onPopupChange, pullDownSymbol, pullDownOptions, segmentedValue, segmentedItems, onSegmentedChange, onButtonClick, onGroupSelect, onPullDownSelect, className, }: ToolbarProps): import("react").JSX.Element;
