import { type FigmaGlassTokens, type SlightlySurfaceMode } from '../shared/glassTokens';
export type AlertMode = SlightlySurfaceMode;
export type AlertButtonLayout = 'stacked' | 'side-by-side';
export type AlertActionRole = 'default' | 'destructive' | 'cancel';
export interface AlertAction {
    id: string;
    label: string;
    role: AlertActionRole;
    disabled?: boolean;
}
export interface AlertTextFieldSpec {
    id: string;
    placeholder: string;
    value: string;
    type?: 'text' | 'password' | 'email';
}
export interface AlertConfig {
    title: string;
    message: string;
    showMessage: boolean;
    showTextField: boolean;
    secondField: boolean;
    fields: AlertTextFieldSpec[];
    buttonLayout: AlertButtonLayout;
    actions: AlertAction[];
    mode: AlertMode;
    width: number;
    cornerRadius: number;
    glass: FigmaGlassTokens;
}
export declare const FIGMA_ALERT_DIMENSIONS: Readonly<{
    defaultWidth: 300;
    minWidth: 260;
    maxWidth: 380;
    padding: 14;
    cornerRadius: 34;
    headerPadding: "8px 8px 24px 8px";
    headerGap: 10;
    fieldGroupRadius: 26;
    fieldRowHeight: 52;
    fieldPaddingX: 16;
    fieldBottomGap: 19;
    actionHeight: 48;
    actionGap: 8;
}>;
export declare const FIGMA_ALERT_COLORS: Readonly<{
    light: Readonly<{
        title: "#000000";
        message: "#000000";
        fillSecondary: "rgba(120, 120, 128, 0.16)";
        fillSecondaryHover: "rgba(120, 120, 128, 0.24)";
        separator: "rgba(60, 60, 67, 0.18)";
        placeholder: "rgba(60, 60, 67, 0.30)";
        accentBlue: "#0088FF";
        accentBlueHover: "#0077E6";
        destructiveText: "rgb(255, 56, 60)";
        cancelText: "#000000";
    }>;
    dark: Readonly<{
        title: "#FFFFFF";
        message: "rgba(255, 255, 255, 0.88)";
        fillSecondary: "rgba(120, 120, 128, 0.28)";
        fillSecondaryHover: "rgba(120, 120, 128, 0.38)";
        separator: "rgba(255, 255, 255, 0.16)";
        placeholder: "rgba(235, 235, 245, 0.36)";
        accentBlue: "#0A84FF";
        accentBlueHover: "#2995FF";
        destructiveText: "#FF453A";
        cancelText: "#FFFFFF";
    }>;
}>;
export declare const FIGMA_ALERT_DEFAULTS: Readonly<AlertConfig>;
export declare function clampAlertWidth(width: number): number;
export declare function clampAlertRadius(radius: number): number;
export declare function addAlertAction(actions: AlertAction[]): AlertAction[];
export declare function updateAlertAction(actions: AlertAction[], id: string, patch: Partial<Omit<AlertAction, 'id'>>): AlertAction[];
export declare function removeAlertAction(actions: AlertAction[], id: string): AlertAction[];
export declare function moveAlertAction(actions: AlertAction[], id: string, direction: 'up' | 'down'): AlertAction[];
export declare function generateAlertJsx(config: AlertConfig): string;
export declare function generateAlertCssTokens(config: AlertConfig): string;
export interface AlertTokenSpecItem {
    readonly id: string;
    readonly category: 'Geometry' | 'Text Fields' | 'Actions' | 'Colors';
    readonly figmaProperty: string;
    readonly cssVar: string;
    readonly lightValue: string;
    readonly darkValue: string;
    readonly note: string;
}
export declare const ALERT_TOKEN_CATALOG: readonly AlertTokenSpecItem[];
