import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type NotificationMode = SlightlySurfaceMode;
export type NotificationStackCount = 1 | 2 | 3;
export type NotificationIconPreset = 'bell' | 'message' | 'calendar' | 'mail' | 'sparkles';
export interface NotificationConfig {
    title: string;
    message: string;
    time: string;
    appName: string;
    iconPreset: NotificationIconPreset;
    showImage: boolean;
    stack: NotificationStackCount;
    mode: NotificationMode;
    width: number;
    cornerRadius: number;
    dismissible: boolean;
    glass: FigmaGlassTokens;
}
/**
 * Figma 63:3645 ("Notification - Collapsed") uses Clear Glass optics:
 * frost: 6 (Frost - Regular), depth: 30, dispersion: 0.2, lightIntensity: 0.4, splay: 0.2.
 */
export declare const FIGMA_NOTIFICATION_GLASS_DEFAULTS: Readonly<FigmaGlassTokens>;
export declare const FIGMA_NOTIFICATION_DIMENSIONS: Readonly<{
    defaultWidth: 386;
    minWidth: 280;
    maxWidth: 460;
    minHeight: 66;
    padding: 14;
    itemSpacing: 10;
    cornerRadius: 24;
    glassRadius: 23;
    iconSize: 38.33;
    iconRadius: 9;
    attachmentSize: 32;
    attachmentRadius: 6;
}>;
export declare const FIGMA_NOTIFICATION_COLORS: Readonly<{
    light: Readonly<{
        title: "#111318";
        message: "#272B36";
        time: "rgba(60, 60, 67, 0.70)";
        iconBg: "linear-gradient(145deg, #0A84FF 0%, #0066CC 100%)";
        stackBg: "rgba(255, 255, 255, 0.46)";
        stackBorder: "rgba(0, 0, 0, 0.08)";
    }>;
    dark: Readonly<{
        title: "#FFFFFF";
        message: "rgba(255, 255, 255, 0.88)";
        time: "rgba(235, 235, 245, 0.62)";
        iconBg: "linear-gradient(145deg, #0A84FF 0%, #0055B8 100%)";
        stackBg: "rgba(38, 38, 44, 0.58)";
        stackBorder: "rgba(255, 255, 255, 0.14)";
    }>;
}>;
export declare const FIGMA_NOTIFICATION_DEFAULTS: Readonly<NotificationConfig>;
export declare function clampNotificationWidth(width: number): number;
export declare function clampNotificationRadius(radius: number): number;
export declare function clampNotificationStack(stack: number): NotificationStackCount;
export declare function generateNotificationJsx(config: NotificationConfig): string;
export declare function generateNotificationCssTokens(config: NotificationConfig): string;
export interface NotificationTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Clear Glass' | 'Typography' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const NOTIFICATION_TOKEN_CATALOG: readonly NotificationTokenSpecItem[];
