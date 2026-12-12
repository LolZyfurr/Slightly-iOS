import React from 'react';
import { type ProgressBarAccent, type ProgressBarMode } from './progressBarTokens';
export interface ProgressBarProps {
    value?: number;
    max?: number;
    indeterminate?: boolean;
    showLabel?: boolean;
    label?: string;
    showPercent?: boolean;
    accent?: ProgressBarAccent;
    mode?: ProgressBarMode;
    width?: number | string;
    ariaLabel?: string;
    className?: string;
    style?: React.CSSProperties;
}
export declare const ProgressBar: React.FC<ProgressBarProps>;
