import React from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type ToggleAccentPreset, type ToggleSwitchMode, type ToggleSwitchVisualState } from './toggleSwitchTokens';
export interface ToggleSwitchProps {
    /** Controlled boolean state (Figma Is On: True) */
    checked?: boolean;
    /** Callback invoked when toggled via click, swipe, or keyboard */
    onChange?: (nextChecked: boolean) => void;
    /** Disable interaction (Figma Is Enabled: False) */
    disabled?: boolean;
    /** Light or Dark appearance (Figma default: "light") */
    mode?: ToggleSwitchMode;
    /** Visual state ("idle" shows white 38×24 capsule; "active" lifts into Liquid Glass lens) */
    state?: ToggleSwitchVisualState;
    /** Render Apple Accessibility On/Off glyphs inside track gutter (Figma Show AX Label: false) */
    showAxLabel?: boolean;
    /** Active track accent color (Figma default: Accents/Green #34C759) */
    accent?: ToggleAccentPreset;
    /** Optional Liquid Glass optical overrides for the active pressed capsule */
    glass?: Partial<FigmaGlassTokens>;
    /** @deprecated No longer required; native CSS backdrop-filter blurs layers automatically. */
    backdropRef?: React.RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    positionKey?: string;
    ariaLabel?: string;
    className?: string;
}
/**
 * Slightly iOS Toggle Switch (Figma Node 50:1442)
 *
 * 64×28 wide capsule switch with Accents/Green (#34C759) active fill, optional
 * Accessibility On/Off glyphs (Show AX Label), and a 38×24 elongated pill knob that
 * morphs into a native CSS backdrop-filter glass lens while pressed or active.
 */
export declare const ToggleSwitch: React.FC<ToggleSwitchProps>;
