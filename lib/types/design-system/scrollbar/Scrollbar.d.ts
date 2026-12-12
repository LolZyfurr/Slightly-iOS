import { type CSSProperties, type RefObject } from 'react';
import { type ScrollbarAppearance, type ScrollbarMode, type ScrollbarOrientation } from './scrollbarTokens';
export interface ScrollbarProps {
    orientation?: ScrollbarOrientation;
    mode?: ScrollbarMode;
    /** Total outer length in px along the scroll axis (Figma default: 64px). */
    length?: number;
    /** Content-to-viewport multiplier (`2` = Figma `x 2` / `200%`, i.e. 50% thumb). */
    pageScale?: number;
    /** Normalized scroll position from `0` (Top/Leading) to `1` (Bottom/Trailing). */
    progress?: number;
    onProgressChange?: (nextProgress: number) => void;
    appearance?: ScrollbarAppearance;
    expandOnHover?: boolean;
    interactive?: boolean;
    /** Optional scrollable container ref for automatic bi-directional DOM scroll syncing. */
    targetRef?: RefObject<HTMLElement | null>;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Slightly iOS Scrollbar component implementing Figma nodes:
 * - 63:476 ("Scrollbar - Vertical"): 12px lane, 3px inset frame, 6px capsule thumb
 * - 63:472 ("Scrollbar - Horizontal"): 12px lane, 3px inset frame, 6px capsule thumb
 */
export declare function Scrollbar({ orientation, mode, length, pageScale, progress, onProgressChange, appearance, expandOnHover, interactive, targetRef, ariaLabel, className, style, }: ScrollbarProps): import("react").JSX.Element;
