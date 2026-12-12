import { type CSSProperties, type RefObject } from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type ComboBoxMenuSurface, type ComboBoxMode, type ComboBoxOption } from './comboBoxTokens';
export interface ComboBoxProps {
    value?: string;
    onChange?: (nextValue: string, option?: ComboBoxOption) => void;
    options?: readonly ComboBoxOption[];
    placeholder?: string;
    showText?: boolean;
    mode?: ComboBoxMode;
    width?: number | string;
    menuSurface?: ComboBoxMenuSurface;
    filterable?: boolean;
    allowCustomValue?: boolean;
    disabled?: boolean;
    glass?: FigmaGlassTokens;
    backdropRef?: RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Combo Box component implementing Figma node 63:1669 ("Combo Box"):
 * 24px height, 6px field radius, 8px left / 28px right text inset, 24×20px nested
 * chevron button (4.5px radius, 2px inset), SF Pro 510 13px text, and Liquid Glass menu.
 */
export declare function ComboBox({ value, onChange, options, placeholder, showText, mode, width, menuSurface, filterable, allowCustomValue, disabled, glass, backdropRef, backdropRevision, ariaLabel, className, style, }: ComboBoxProps): import("react").JSX.Element;
