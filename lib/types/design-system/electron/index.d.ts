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
    readonly GET_STATE: 'slightly-ios:window-get-state';
}>;
export interface SlightlyElectronWindowOptions {
    width?: number;
    height?: number;
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    mode?: WindowMode;
    surface?: WindowSurface;
    preload?: string;
    /** Optional macOS vibrancy material when `surface === 'glass'`. */
    macVibrancy?: 'under-window' | 'hud' | 'popover' | 'sidebar' | 'fullscreen-ui' | 'content' | 'header';
    /** Allow resizing (default: true). */
    resizable?: boolean;
    /** Platform hint for testing or cross-platform builds (defaults to `process.platform`). */
    platform?: string;
}
export interface ElectronBrowserWindowLike {
    close(): void;
    minimize(): void;
    maximize(): void;
    unmaximize(): void;
    isMaximized(): boolean;
    isMinimized?(): boolean;
    isFocused?(): boolean;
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
}
export interface ElectronContextBridgeLike {
    exposeInMainWorld(apiKey: string, api: unknown): void;
}
export interface SlightlyWindowBridge {
    close: () => void;
    minimize: () => void;
    toggleMaximize: () => void;
    isMaximized: () => Promise<boolean>;
}
/**
 * Generates Electron `BrowserWindow` options matched to Slightly iOS Window geometry (840×400 default).
 */
export declare function createSlightlyWindowOptions(options?: SlightlyElectronWindowOptions): Record<string, unknown>;
/**
 * Registers IPC handlers in Electron Main Process for `<Window>` traffic light controls.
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
 * Renderer helper: returns `{ onClose, onMinimize, onZoom, electronDragRegion }` wired to
 * `window.slightlyIOS` or `window.electronAPI` when running inside Electron (safe no-ops in web/SSR).
 */
export declare function getSlightlyWindowHandlers(fallback?: Partial<SlightlyWindowBridge>): {
    electronDragRegion: boolean;
    onClose: () => void;
    onMinimize: () => void;
    onZoom: () => void;
};
