import React from 'react';
import { type SpinnerMode, type SpinnerSize } from './spinnerTokens';
export interface SpinnerProps {
    size?: SpinnerSize;
    showLabel?: boolean;
    label?: string;
    mode?: SpinnerMode;
    paused?: boolean;
    color?: string;
    ariaLabel?: string;
    className?: string;
    style?: React.CSSProperties;
}
export declare const Spinner: React.FC<SpinnerProps>;
