import { type CSSProperties, type KeyboardEvent } from 'react';
import { type SelectionControlAccent, type SelectionControlMode, type SelectionOption } from './selectionControlsTokens';
export interface RadioButtonProps {
    checked?: boolean;
    onSelect?: () => void;
    label?: string;
    mode?: SelectionControlMode;
    accent?: SelectionControlAccent;
    active?: boolean;
    spacing?: number;
    disabled?: boolean;
    tabIndex?: number;
    onKeyDown?: (e: KeyboardEvent<HTMLButtonElement>) => void;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Radio Button component implementing Figma node 63:2217 ("Toggles - Radio Buttons"):
 * 16×16px circular indicator, 4.8×4.8px white inner dot, Accents/Blue #0088FF fill,
 * 3px spacing, and SF Pro 510 13/16px label.
 */
export declare function RadioButton({ checked, onSelect, label, mode, accent, active, spacing, disabled, tabIndex, onKeyDown, ariaLabel, className, style, }: RadioButtonProps): import("react").JSX.Element;
export interface RadioGroupProps {
    value?: string;
    defaultValue?: string;
    onChange?: (nextId: string, option?: SelectionOption) => void;
    options?: readonly SelectionOption[];
    orientation?: 'vertical' | 'horizontal';
    mode?: SelectionControlMode;
    accent?: SelectionControlAccent;
    active?: boolean;
    spacing?: number;
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
export declare function RadioGroup({ value, defaultValue, onChange, options, orientation, mode, accent, active, spacing, disabled, ariaLabel, className, style, }: RadioGroupProps): import("react").JSX.Element;
