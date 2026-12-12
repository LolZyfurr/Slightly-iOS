import { type CSSProperties, type RefObject } from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type StepperMode, type StepperVariant } from './stepperTokens';
export interface StepperProps {
    value?: number;
    defaultValue?: number;
    onChange?: (nextValue: number) => void;
    min?: number;
    max?: number;
    step?: number;
    wraps?: boolean;
    editable?: boolean;
    variant?: StepperVariant;
    mode?: StepperMode;
    surface?: 'standard' | 'glass';
    width?: number;
    disabled?: boolean;
    glass?: FigmaGlassTokens;
    backdropRef?: RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Stepper component implementing all 4 Figma nodes:
 * - 63:2365 ("pill"): 92×32px horizontal −/+ capsule with 1×24px divider
 * - 63:2374 ("inside-field"): 62×24px text field with docked 20×24px vertical chevrons
 * - 63:2486 ("outside-field"): 42×24px text field + 4px gap + 20×24px vertical chevrons
 * - 63:2431 ("no-field"): 20×24px standalone vertical chevron stepper
 */
export declare function Stepper({ value, defaultValue, onChange, min, max, step, wraps, editable, variant, mode, surface, width, disabled, glass, backdropRef, backdropRevision, ariaLabel, className, style, }: StepperProps): import("react").JSX.Element;
