import { type CSSProperties } from 'react';
import { type SelectionControlAccent, type SelectionControlMode } from './selectionControlsTokens';
export interface CheckboxProps {
    checked?: boolean;
    defaultChecked?: boolean;
    indeterminate?: boolean;
    onChange?: (nextChecked: boolean) => void;
    label?: string;
    mode?: SelectionControlMode;
    accent?: SelectionControlAccent;
    active?: boolean;
    spacing?: number;
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Checkbox component implementing Figma node 63:2207 ("Toggles - Checkboxes"):
 * 16×16px box, 5.5px radius, 9.31×8.93px crisp white checkmark, Accents/Blue #0088FF fill,
 * 3px label spacing, and SF Pro 510 13/16px label.
 */
export declare function Checkbox({ checked, defaultChecked, indeterminate, onChange, label, mode, accent, active, spacing, disabled, ariaLabel, className, style, }: CheckboxProps): import("react").JSX.Element;
