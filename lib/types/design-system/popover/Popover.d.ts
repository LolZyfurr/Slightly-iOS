import React from 'react';
import { type PopoverArrowPosition, type PopoverEdge, type PopoverMode } from './popoverTokens';
export interface PopoverProps {
    open?: boolean;
    onOpenChange?: (nextOpen: boolean) => void;
    edge?: PopoverEdge;
    arrowPosition?: PopoverArrowPosition;
    showArrow?: boolean;
    mode?: PopoverMode;
    width?: number;
    height?: number;
    cornerRadius?: number;
    anchor?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}
export declare const Popover: React.FC<PopoverProps>;
