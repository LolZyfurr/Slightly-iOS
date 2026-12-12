import React from 'react';
import { type TooltipMode, type TooltipPlacement } from './tooltipTokens';
export interface TooltipProps {
    label: string;
    shortcut?: string;
    placement?: TooltipPlacement;
    mode?: TooltipMode;
    delayMs?: number;
    open?: boolean;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}
export declare const Tooltip: React.FC<TooltipProps>;
