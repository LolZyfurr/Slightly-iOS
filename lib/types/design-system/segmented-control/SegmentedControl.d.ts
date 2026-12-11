import { type RefObject } from 'react';
import { type FigmaGlassTokens } from '../shared/glassTokens';
import { type SegmentedControlMode, type SegmentedControlOption, type SegmentedControlSize, type SegmentedControlSurface } from './segmentedControlTokens';
export interface SegmentedControlProps {
    options: SegmentedControlOption[];
    value: string;
    onChange: (nextValue: string) => void;
    size?: SegmentedControlSize;
    mode?: SegmentedControlMode;
    /** 'standard' matches exact Figma Fills/Tertiary + #FFFFFF pill; 'glass' renders Liquid Glass track & lens. */
    surface?: SegmentedControlSurface;
    width?: number;
    fullWidth?: boolean;
    disabled?: boolean;
    glass?: FigmaGlassTokens;
    backdropRef?: RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    ariaLabel?: string;
    className?: string;
}
/**
 * Slightly iOS Segmented Control implementing Figma node 56:2483
 * (370×50 Large capsule, 2px inset, 4px gap, SF Pro 13.33/18 -0.08px 590 vs 510)
 * with smooth sliding selection pill, pointer scrubbing, and optional Liquid Glass surface.
 */
export declare function SegmentedControl({ options, value, onChange, size, mode, surface, width, fullWidth, disabled, glass, backdropRef, backdropRevision, ariaLabel, className, }: SegmentedControlProps): import("react").JSX.Element;
