import React from 'react';
import { type ActionSheetAction, type ActionSheetMode, type FigmaGlassTokens } from './figmaTokens';
export interface ActionSheetProps {
    /** Primary sheet heading (Figma default: "A Short Title Is Best") */
    title?: string;
    /** Supporting sentence shown below the title when showMessage is true */
    message?: string;
    /** Toggle visibility of the supporting message (Figma property: Show message) */
    showMessage?: boolean;
    /** Ordered list of capsule action buttons rendered inside the Actions slot */
    actions?: ActionSheetAction[];
    /** Callback invoked when an enabled action button is clicked */
    onAction?: (action: ActionSheetAction) => void;
    /** Light or Dark semantic surface appearance (Figma default: "light") */
    mode?: ActionSheetMode;
    /** Fixed container width in CSS px (Figma default: 300) */
    width?: number;
    /** Outer glass corner radius in CSS px (Figma default: 34) */
    cornerRadius?: number;
    /** Optional Figma Liquid Glass optical overrides */
    glass?: Partial<FigmaGlassTokens>;
    /** Optional backdrop container ref for cross-browser optical copy refraction via liquidglass.dev */
    backdropRef?: React.RefObject<HTMLElement | null>;
    /** Revision key to refresh optical backdrop clone when underlying scene changes */
    backdropRevision?: string | number;
    /** Positional key to keep optical backdrop aligned during drag or movement */
    positionKey?: string;
    className?: string;
}
/**
 * Slightly iOS Action Sheet (Figma Node 47:461)
 *
 * Implements Apple/Slightly iOS Liquid Glass Action Sheet geometry, SF Pro typography,
 * 48px capsule action rows, and real-time optical refraction powered by liquidglass.dev.
 */
export declare const ActionSheet: React.FC<ActionSheetProps>;
export interface ActionSheetModalProps extends ActionSheetProps {
    open: boolean;
    onClose: () => void;
    closeOnAction?: boolean;
}
/**
 * Interactive modal presentation wrapper for ActionSheet with backdrop scrim,
 * Escape key dismissal, and smooth CSS entrance. Zero external animation dependencies.
 */
export declare const ActionSheetModal: React.FC<ActionSheetModalProps>;
