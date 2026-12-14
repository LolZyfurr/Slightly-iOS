/**
 * Slightly iOS — Electron Integration Helpers
 *
 * Zero-dependency helpers for Electron Main, Preload, and Renderer processes.
 * Works with both CommonJS (`require('slightly-ios/electron')`) and ESM (`import ... from 'slightly-ios/electron'`).
 */
import { type WindowMode, type WindowSurface } from '../window/windowTokens';
export declare const SLIGHTLY_IPC_CHANNELS: Readonly<{
    readonly CLOSE: 'slightly-ios:window-close';
    readonly MINIMIZE: 'slightly-ios:window-minimize';
    readonly TOGGLE_MAXIMIZE: 'slightly-ios:window-toggle-maximize';
    readonly IS_MAXIMIZED: 'slightly-ios:window-is-maximized';
    readonly IS_FULLSCREEN: 'slightly-ios:window-is-fullscreen';
    readonly TOGGLE_FULLSCREEN: 'slightly-ios:window-toggle-fullscreen';
    readonly GET_STATE: 'slightly-ios:window-get-state';
    readonly STATE_CHANGE: 'slightly-ios:window-state-change';
}>;
export interface SlightlyWindowState {
    maximized: boolean;
    minimized: boolean;
    fullScreen: boolean;
    focused: boolean;
}
export interface SlightlyElectronWindowOptions {
    width?: number;
    height?: number;
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    mode?: WindowMode;
    surface?: WindowSurface;
    /**
     * Enable native `BrowserWindow` alpha transparency (`transparent: true` + `backgroundColor: '#00000000'`).
     * Keep `false` (default for `surface: 'solid'`) on standard Windows/macOS/Linux windows so the OS
     * renders crisp outside drop shadows (`hasShadow: true`), Snap layouts, and clean fullscreen transitions.
     * Defaults to `true` only when `surface === 'glass'`.
     */
    transparent?: boolean;
    /**
     * Native OS drop shadow (`hasShadow`). Enabled by default (`true`) on all opaque windows (and macOS glass)
     * so Windows and macOS render shadows outside the window bounds with zero CSS clipping.
     */
    hasShadow?: boolean;
    /**
     * Windows/Linux `thickFrame` flag. Defaults to `true` on solid Windows builds for native DWM shadows,
     * Snap layouts, and smooth edge resizing; defaults to `false` when `transparent: true` on `win32`.
     */
    thickFrame?: boolean;
    /** Allow native OS fullscreen transitions (default: `true`). */
    fullscreenable?: boolean;
    /** Hide the legacy Chromium menu bar cleanly on Windows/Linux (default: `true`). */
    autoHideMenuBar?: boolean;
    /** Native macOS rounded corners option (default: `true`). */
    roundedCorners?: boolean;
    preload?: string;
    /** Optional macOS vibrancy material when `surface === 'glass'`. */
    macVibrancy?: 'under-window' | 'hud' | 'popover' | 'sidebar' | 'fullscreen-ui' | 'content' | 'header';
    /** Allow resizing (default: true). */
    resizable?: boolean;
    /** Platform hint for testing or cross-platform builds (defaults to `process.platform`). */
    platform?: string;
}
/**
 * Recommended root CSS for Electron renderers so `<Window>` fills 100% of the BrowserWindow
 * viewport in normal, maximized, and fullscreen modes with zero empty space or scrollbars.
 */
export declare const SLIGHTLY_ELECTRON_HOST_CSS = "html, body, #root {\n  width: 100%;\n  height: 100%;\n  margin: 0;\n  padding: 0;\n  overflow: hidden;\n}";
export declare function getSlightlyElectronHostCss(): string;
/**
 * Required root CSS when running a transparent frameless `<Window>` inside Electron.
 * Ensures the host document fills 100% of the viewport cleanly while painting zero opaque background
 * behind rounded corners or floating panels.
 */
export declare const SLIGHTLY_TRANSPARENT_HOST_CSS = "html, body, #root {\n  width: 100%;\n  height: 100%;\n  background: transparent !important;\n  background-color: transparent !important;\n  margin: 0;\n  padding: 0;\n  overflow: hidden;\n}";
export declare function getSlightlyTransparentHostCss(): string;
export interface ElectronBrowserWindowLike {
    close(): void;
    minimize(): void;
    restore?(): void;
    maximize(): void;
    unmaximize(): void;
    isMaximized(): boolean;
    isMinimized?(): boolean;
    isFullScreen?(): boolean;
    setFullScreen?(flag: boolean): void;
    isFocused?(): boolean;
    webContents?: {
        send(channel: string, ...args: unknown[]): void;
        isDestroyed?(): boolean;
        once?(event: string, listener: (...args: unknown[]) => void): unknown;
    };
    on?(event: string, listener: (...args: unknown[]) => void): unknown;
    once?(event: string, listener: (...args: unknown[]) => void): unknown;
    removeListener?(event: string, listener: (...args: unknown[]) => void): unknown;
}
export interface ElectronIpcMainLike {
    on(channel: string, listener: (event: {
        sender?: unknown;
    }, ...args: unknown[]) => void): unknown;
    handle?(channel: string, listener: (event: {
        sender?: unknown;
    }, ...args: unknown[]) => unknown): unknown;
    removeAllListeners?(channel: string): unknown;
    removeHandler?(channel: string): unknown;
}
export interface ElectronIpcRendererLike {
    send(channel: string, ...args: unknown[]): void;
    invoke?(channel: string, ...args: unknown[]): Promise<unknown>;
    on?(channel: string, listener: (_event: unknown, ...args: unknown[]) => void): unknown;
    removeListener?(channel: string, listener: (...args: unknown[]) => void): unknown;
}
export interface ElectronContextBridgeLike {
    exposeInMainWorld(apiKey: string, api: unknown): void;
}
export interface SlightlyWindowBridge {
    close: () => void;
    minimize: () => void;
    toggleMaximize: () => void;
    toggleFullscreen: () => void;
    isMaximized: () => Promise<boolean>;
    isFullScreen: () => Promise<boolean>;
    getState: () => Promise<SlightlyWindowState>;
    onStateChange: (callback: (state: SlightlyWindowState) => void) => () => void;
}
/**
 * Subscribes to native Electron `BrowserWindow` maximize, minimize, fullscreen, and focus lifecycle
 * events and forwards live `SlightlyWindowState` updates to the renderer so `<Window>` automatically
 * strips corner radius and stretches edge-to-edge in maximized and fullscreen states.
 */
export declare function attachSlightlyWindowEvents(win: ElectronBrowserWindowLike): () => void;
/**
 * Generates Electron `BrowserWindow` options matched to Slightly iOS Window geometry.
 * Uses native OS shadows (`hasShadow: true`) by default on solid windows so shadows never clip at the window border.
 */
export declare function createSlightlyWindowOptions(options?: SlightlyElectronWindowOptions): Record<string, unknown>;
/**
 * Registers IPC handlers in Electron Main Process for `<Window>` traffic light controls and state queries.
 * Returns a cleanup function that removes registered listeners/handlers.
 */
export declare function registerSlightlyWindowIpc(ipcMain: ElectronIpcMainLike, resolveWindow: (event: {
    sender?: unknown;
}) => ElectronBrowserWindowLike | null | undefined): () => void;
/**
 * Creates a safe preload bridge object compatible with `window.slightlyIOS` and `window.electronAPI`.
 */
export declare function createSlightlyPreloadBridge(ipcRenderer: ElectronIpcRendererLike): SlightlyWindowBridge;
/**
 * Exposes `window.slightlyIOS` and `window.electronAPI` in an Electron preload script.
 */
export declare function exposeSlightlyWindowBridge(contextBridge: ElectronContextBridgeLike, ipcRenderer: ElectronIpcRendererLike, globalKeys?: readonly string[]): SlightlyWindowBridge;
/**
 * Renderer helper: returns `{ onClose, onMinimize, onZoom, electronDragRegion, fitElectronViewport, showOuterShadow }`
 * wired to `window.slightlyIOS` or `window.electronAPI` when running inside Electron (safe no-ops in web/SSR).
 */
export declare function getSlightlyWindowHandlers(fallback?: Partial<SlightlyWindowBridge>): {
    electronDragRegion: boolean;
    fitElectronViewport: boolean;
    showOuterShadow: boolean;
    onClose: () => void;
    onMinimize: () => void;
    onZoom: () => void;
};
