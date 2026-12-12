import { type ButtonHTMLAttributes, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Check } from 'lucide-react';
import { type FigmaGlassTokens } from '../shared/glassTokens';
import { type ButtonAccentPreset, type ButtonLabelStyle, type ButtonMode, type ButtonSize, type ButtonStyle, type ButtonSymbolName } from './buttonTokens';
export declare const BUTTON_ICONS: Record<ButtonSymbolName, typeof Check>;
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style' | 'children'> {
    label?: string;
    symbol?: ButtonSymbolName;
    customIcon?: ReactNode;
    buttonStyle?: ButtonStyle;
    size?: ButtonSize;
    labelStyle?: ButtonLabelStyle;
    mode?: ButtonMode;
    accent?: ButtonAccentPreset;
    destructive?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    glass?: Partial<FigmaGlassTokens>;
    backdropRef?: RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    ariaLabel?: string;
    style?: CSSProperties;
    className?: string;
}
/**
 * Slightly iOS Button implementing Figma nodes:
 * - 61:964 ("Button - Liquid Glass - Text", 50px pill, pad 16×20, SF Pro 510 17/18px)
 * - 61:955 ("Button - Liquid Glass - Symbol", 50×50 orb, SF Pro 590 19px symbol)
 * - 61:951 ("Button - Content Area", 28px Small Bordered-Prominent pill, SF Pro 400 15/20px)
 */
export declare function Button({ label, symbol, customIcon, buttonStyle, size, labelStyle, mode, accent, destructive, disabled, fullWidth, glass, backdropRef, backdropRevision, ariaLabel, style, className, type, ...rest }: ButtonProps): import("react").JSX.Element;
