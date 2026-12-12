import React from 'react';
import { type SheetMode } from './sheetTokens';
export interface SheetProps {
    title?: string;
    subtitle?: string;
    showSubtitle?: boolean;
    showGrabber?: boolean;
    showSearch?: boolean;
    searchQuery?: string;
    onSearchChange?: (next: string) => void;
    searchPlaceholder?: string;
    dockedBottom?: boolean;
    mode?: SheetMode;
    width?: number;
    height?: number;
    cornerRadius?: number;
    onClose?: () => void;
    onConfirm?: () => void;
    closeAriaLabel?: string;
    confirmAriaLabel?: string;
    confirmIcon?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}
export declare const Sheet: React.FC<SheetProps>;
export interface SheetModalProps extends SheetProps {
    open: boolean;
    onClose: () => void;
}
export declare const SheetModal: React.FC<SheetModalProps>;
