import { type CSSProperties, type RefObject } from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type SearchBarMode, type SearchBarVariant } from './searchBarTokens';
export interface SearchBarProps {
    value?: string;
    defaultValue?: string;
    onChange?: (nextValue: string) => void;
    onSubmit?: (query: string) => void;
    onClear?: () => void;
    onMicClick?: () => void;
    onDoneClick?: () => void;
    variant?: SearchBarVariant;
    placeholder?: string;
    mode?: SearchBarMode;
    width?: number | string;
    showMic?: boolean;
    showDoneButton?: boolean;
    disabled?: boolean;
    glass?: FigmaGlassTokens;
    backdropRef?: RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Search Bar component faithfully implementing all 4 Figma nodes:
 * - 63:2162 ("accessory"): 330x48px Liquid Glass pill + 48x48px Done orb
 * - 63:2122 ("sidebar"): 200x44px Fills/Secondary capsule + dictation mic / clear
 * - 63:2184 ("toolbar-glass"): 130x36px Liquid Glass toolbar capsule
 * - 63:2191 ("compact"): 120x24px crisp field with 1px border shadow & clear pill
 */
export declare function SearchBar({ value, defaultValue, onChange, onSubmit, onClear, onMicClick, onDoneClick, variant, placeholder, mode, width, showMic, showDoneButton, disabled, glass, backdropRef, backdropRevision, ariaLabel, className, style, }: SearchBarProps): import("react").JSX.Element;
