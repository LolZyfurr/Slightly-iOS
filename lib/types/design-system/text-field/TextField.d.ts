import { type CSSProperties } from 'react';
import { type TextFieldMode, type TextFieldRowSpec, type TextFieldVariant } from './textFieldTokens';
export interface TextFieldProps {
    variant?: TextFieldVariant;
    value?: string;
    defaultValue?: string;
    onChange?: (nextValue: string) => void;
    placeholder?: string;
    /** Shows a second stacked 52px input row inside the Grouped variant (Figma 63:3997). */
    secondField?: boolean;
    secondaryValue?: string;
    defaultSecondaryValue?: string;
    onSecondaryChange?: (nextValue: string) => void;
    secondaryPlaceholder?: string;
    /** Optional multi-row override for Grouped variant (1-4 rows). */
    rows?: TextFieldRowSpec[];
    onRowChange?: (rowId: string, nextValue: string) => void;
    onSubmit?: (value: string) => void;
    mode?: TextFieldMode;
    width?: number | string;
    /** Controls visibility of the top 1px Separators/Vibrant divider in List-Row mode. */
    showTopSeparator?: boolean;
    /** Matches Figma 63:4014 "Show Text" boolean for Compact Desktop idle bezel preview. */
    showText?: boolean;
    showClearButton?: boolean;
    secure?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    secondaryAriaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Text Field component implementing Figma nodes:
 * - 63:3997 ("grouped"): 272×104px Fills/Secondary capsule, r:26px, 52px rows, Separators/Vibrant
 * - 63:4009 ("list-row"): 402×52px full-width field with 1px top separator and 16px L/R inset
 * - 63:4014 ("compact"): 120×24px crisp desktop bezel, r:6px (Global/Radius), 8px Fields/Inset
 */
export declare function TextField({ variant, value, defaultValue, onChange, placeholder, secondField, secondaryValue, defaultSecondaryValue, onSecondaryChange, secondaryPlaceholder, rows, onRowChange, onSubmit, mode, width, showTopSeparator, showText, showClearButton, secure, disabled, ariaLabel, secondaryAriaLabel, className, style, }: TextFieldProps): import("react").JSX.Element;
