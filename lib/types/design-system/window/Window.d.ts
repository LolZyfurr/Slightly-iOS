import { type PointerEvent, type ReactNode, type RefObject } from 'react';
import { type FigmaGlassTokens } from '../shared/glassTokens';
import { type WindowMode, type WindowSizeBounds, type WindowSurface, type WindowSymbolName, type WindowType } from './windowTokens';
export interface WindowProps {
    title?: string;
    subtitle?: string;
    showSubtitle?: boolean;
    edited?: boolean;
    showSymbol?: boolean;
    symbol?: WindowSymbolName;
    mode?: WindowMode;
    active?: boolean;
    windowType?: WindowType;
    surface?: WindowSurface;
    width?: number | string;
    height?: number | string;
    /** Optional custom min/max size bounds. Unclamped by default. */
    sizeBounds?: WindowSizeBounds;
    cornerRadius?: number;
    showScrollbar?: boolean;
    /**
     * Render the outer CSS drop shadow around the shell.
     * Defaults to `false` inside Electron (where Windows/macOS provide native OS drop shadows outside the window)
     * and `true` on regular web canvases.
     */
    showOuterShadow?: boolean;
    /**
     * Automatically fit the Window to 100% of the Electron BrowserWindow viewport, strip outer CSS shadow
     * clipping, and collapse corner radius + margins when maximized or fullscreen.
     * Defaults to `true` when running inside Electron and `false` on web pages.
     */
    fitElectronViewport?: boolean;
    /** Emits Electron `-webkit-app-region: drag` on the title bar and `no-drag` on controls. */
    electronDragRegion?: boolean;
    glass?: FigmaGlassTokens;
    /** @deprecated No longer required; native CSS backdrop-filter blurs live layers automatically. */
    backdropRef?: RefObject<HTMLElement | null>;
    /** @deprecated Kept for backward compatibility. */
    backdropRevision?: string | number;
    sidebarContent?: ReactNode;
    toolbarContent?: ReactNode;
    onClose?: () => void;
    onMinimize?: () => void;
    onZoom?: () => void;
    onTitleBarPointerDown?: (e: PointerEvent<HTMLDivElement>) => void;
    children?: ReactNode;
    className?: string;
}
/**
 * Slightly iOS Window component implementing Figma node 56:5129 ("Windows - Composed")
 * for Electron desktop apps and floating web panels.
 */
export declare function Window({ title, subtitle, showSubtitle, edited, showSymbol, symbol, mode, active, windowType, surface, width, height, sizeBounds, cornerRadius, showScrollbar, showOuterShadow, fitElectronViewport, electronDragRegion, glass, sidebarContent, toolbarContent, onClose, onMinimize, onZoom, onTitleBarPointerDown, children, className, }: WindowProps): import("react").JSX.Element;
