import { type AppIconAppearance, type AppIconForegroundKind, type AppIconFrame, type AppIconPresetId, type AppIconSymbolName } from './appIconTokens';
export interface AppIconProps {
    appName?: string;
    appearance?: AppIconAppearance;
    frame?: AppIconFrame;
    preset?: AppIconPresetId;
    backgroundTop?: string;
    backgroundBottom?: string;
    accentColor?: string;
    foregroundColor?: string;
    foregroundKind?: AppIconForegroundKind;
    symbol?: AppIconSymbolName;
    monogram?: string;
    customImageUrl?: string;
    imageScale?: number;
    glassRim?: boolean;
    specularIntensity?: number;
    foregroundShadow?: boolean;
    showGrid?: boolean;
    size?: number;
    className?: string;
    ariaLabel?: string;
}
/**
 * Slightly iOS App Icon — Apple HIG 1024×1024 Master & Electron Dock Icon Renderer.
 *
 * Follows https://developer.apple.com/design/human-interface-guidelines/app-icons:
 * - Continuous 22.5% squircle curvature
 * - macOS / Electron Dock 824×824 frame centered with 100px safe margin & downward drop shadow
 * - iOS full-bleed masked & unmasked Xcode catalog outputs
 * - Default, Dark, Tinted, and Clear Liquid Glass appearances
 */
export declare function AppIcon({ appName, appearance, frame, preset, backgroundTop, backgroundBottom, accentColor, foregroundColor, foregroundKind, symbol, monogram, customImageUrl, imageScale, glassRim, specularIntensity, foregroundShadow, showGrid, size, className, ariaLabel, }: AppIconProps): import("react").JSX.Element;
