import { type CSSProperties, type RefObject } from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type PopupButtonMenuSurface, type PopupButtonMode, type PopupButtonOption, type PopupButtonVariant } from './popupButtonTokens';
export interface PopupButtonProps {
    value?: string;
    defaultValue?: string;
    onChange?: (nextValue: string, option?: PopupButtonOption) => void;
    options?: readonly PopupButtonOption[];
    variant?: PopupButtonVariant;
    mode?: PopupButtonMode;
    width?: number | string;
    menuSurface?: PopupButtonMenuSurface;
    disabled?: boolean;
    glass?: FigmaGlassTokens;
    backdropRef?: RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Pop-Up Button component implementing all 3 Figma nodes:
 * - 63:2297 ("glass"): 36px XL Liquid Glass capsule with vibrant label + double chevron
 * - 63:2306 ("content-area"): 100×24px Content Area bar with 12px left inset & 24×24 chevrons
 * - 63:2321 ("inline"): 44px touch-target Accents/Blue 18px Semibold inline selector
 */
export declare function PopupButton({ value, defaultValue, onChange, options, variant, mode, width, menuSurface, disabled, glass, backdropRef, backdropRevision, ariaLabel, className, style, }: PopupButtonProps): import("react").JSX.Element;
