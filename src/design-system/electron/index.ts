/**
 * Slightly iOS — Electron Integration Helpers
 *
 * Zero-dependency helpers for Electron Main, Preload, and Renderer processes.
 * Works with both CommonJS (`require('slightly-ios/electron')`) and ESM (`import ... from 'slightly-ios/electron'`).
 */

import {
  FIGMA_WINDOW_COLORS,
  FIGMA_WINDOW_DIMENSIONS,
  clampWindowHeight,
  clampWindowWidth,
  type WindowMode,
  type WindowSurface,
} from '../window/windowTokens';

export const SLIGHTLY_IPC_CHANNELS = Object.freeze({
  CLOSE: 'slightly-ios:window-close',
  MINIMIZE: 'slightly-ios:window-minimize',
  TOGGLE_MAXIMIZE: 'slightly-ios:window-toggle-maximize',
  IS_MAXIMIZED: 'slightly-ios:window-is-maximized',
  GET_STATE: 'slightly-ios:window-get-state',
} as const);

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
   * Defaults to `true` when `surface === 'glass'`. Set to `true` even with `surface: 'solid'` if your
   * `<Window>` uses rounded corners (`cornerRadius > 0`) or outer shadow padding inside Electron.
   */
  transparent?: boolean;
  /**
   * Native OS drop shadow (`hasShadow`). On Windows/Linux, defaults to `false` when `transparent` is `true`
   * so DWM does not render a rectangular border/shadow box around custom rounded or transparent windows.
   */
  hasShadow?: boolean;
  /**
   * Windows/Linux `thickFrame` flag. Pass `false` on Windows when rendering a frameless transparent window
   * to remove the 1px DWM border around the `BrowserWindow` bounds.
   */
  thickFrame?: boolean;
  /** Native macOS rounded corners option (default: `true`). */
  roundedCorners?: boolean;
  preload?: string;
  /** Optional macOS vibrancy material when `surface === 'glass'`. */
  macVibrancy?:
    | 'under-window'
    | 'hud'
    | 'popover'
    | 'sidebar'
    | 'fullscreen-ui'
    | 'content'
    | 'header';
  /** Allow resizing (default: true). */
  resizable?: boolean;
  /** Platform hint for testing or cross-platform builds (defaults to `process.platform`). */
  platform?: string;
}

/**
 * Required root CSS when running a transparent frameless `<Window>` inside Electron.
 * Prevents the browser's `html`, `body`, or `#root` background from painting an opaque rectangle
 * behind the rounded `<Window>` shell.
 */
export const SLIGHTLY_TRANSPARENT_HOST_CSS = `html, body, #root {
  background: transparent !important;
  background-color: transparent !important;
  margin: 0;
  padding: 0;
}`;

export function getSlightlyTransparentHostCss(): string {
  return SLIGHTLY_TRANSPARENT_HOST_CSS;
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
  on(channel: string, listener: (event: { sender?: unknown }, ...args: unknown[]) => void): unknown;
  handle?(
    channel: string,
    listener: (event: { sender?: unknown }, ...args: unknown[]) => unknown
  ): unknown;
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
export function createSlightlyWindowOptions(
  options: SlightlyElectronWindowOptions = {}
): Record<string, unknown> {
  const {
    width = FIGMA_WINDOW_DIMENSIONS.width,
    height = FIGMA_WINDOW_DIMENSIONS.height,
    minWidth,
    maxWidth,
    minHeight,
    maxHeight,
    mode = 'light',
    surface = 'solid',
    transparent,
    hasShadow,
    thickFrame,
    roundedCorners = true,
    preload,
    macVibrancy = 'under-window',
    resizable = true,
    platform = typeof process !== 'undefined' ? process.platform : 'darwin',
  } = options;

  const isGlass = surface === 'glass';
  const isTransparent = transparent ?? isGlass;
  const isMac = platform === 'darwin';
  const palette = FIGMA_WINDOW_COLORS[mode];
  const resolvedHasShadow = hasShadow ?? (isTransparent && !isMac ? false : true);
  const resolvedThickFrame =
    thickFrame !== undefined
      ? thickFrame
      : isTransparent && platform === 'win32'
        ? false
        : undefined;

  const base: Record<string, unknown> = {
    width: clampWindowWidth(width, { min: minWidth, max: maxWidth }),
    height: clampWindowHeight(height, { min: minHeight, max: maxHeight }),
    ...(minWidth !== undefined ? { minWidth } : {}),
    ...(maxWidth !== undefined ? { maxWidth } : {}),
    ...(minHeight !== undefined ? { minHeight } : {}),
    ...(maxHeight !== undefined ? { maxHeight } : {}),
    frame: false,
    resizable,
    transparent: isTransparent,
    hasShadow: resolvedHasShadow,
    ...(resolvedThickFrame !== undefined ? { thickFrame: resolvedThickFrame } : {}),
    roundedCorners,
    backgroundColor: isTransparent ? '#00000000' : palette.windowBackground,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      ...(preload ? { preload } : {}),
    },
  };

  if (isMac) {
    base.titleBarStyle = 'hidden';
    if (isGlass) {
      base.vibrancy = macVibrancy;
      base.visualEffectState = 'active';
    }
  }

  return base;
}

/**
 * Registers IPC handlers in Electron Main Process for `<Window>` traffic light controls.
 * Returns a cleanup function that removes registered listeners/handlers.
 */
export function registerSlightlyWindowIpc(
  ipcMain: ElectronIpcMainLike,
  resolveWindow: (event: { sender?: unknown }) => ElectronBrowserWindowLike | null | undefined
): () => void {
  const onClose = (event: { sender?: unknown }) => {
    resolveWindow(event)?.close();
  };
  const onMinimize = (event: { sender?: unknown }) => {
    resolveWindow(event)?.minimize();
  };
  const onToggleMaximize = (event: { sender?: unknown }) => {
    const win = resolveWindow(event);
    if (!win) return;
    if (win.isMaximized()) win.unmaximize();
    else win.maximize();
  };

  ipcMain.on(SLIGHTLY_IPC_CHANNELS.CLOSE, onClose);
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.MINIMIZE, onMinimize);
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.TOGGLE_MAXIMIZE, onToggleMaximize);

  if (typeof ipcMain.handle === 'function') {
    ipcMain.handle(SLIGHTLY_IPC_CHANNELS.IS_MAXIMIZED, (event) => {
      return Boolean(resolveWindow(event)?.isMaximized());
    });
    ipcMain.handle(SLIGHTLY_IPC_CHANNELS.GET_STATE, (event) => {
      const win = resolveWindow(event);
      return {
        maximized: Boolean(win?.isMaximized()),
        minimized: Boolean(win?.isMinimized?.()),
        focused: win?.isFocused ? Boolean(win.isFocused()) : true,
      };
    });
  }

  return () => {
    ipcMain.removeAllListeners?.(SLIGHTLY_IPC_CHANNELS.CLOSE);
    ipcMain.removeAllListeners?.(SLIGHTLY_IPC_CHANNELS.MINIMIZE);
    ipcMain.removeAllListeners?.(SLIGHTLY_IPC_CHANNELS.TOGGLE_MAXIMIZE);
    ipcMain.removeHandler?.(SLIGHTLY_IPC_CHANNELS.IS_MAXIMIZED);
    ipcMain.removeHandler?.(SLIGHTLY_IPC_CHANNELS.GET_STATE);
  };
}

/**
 * Creates a safe preload bridge object compatible with `window.slightlyIOS` and `window.electronAPI`.
 */
export function createSlightlyPreloadBridge(
  ipcRenderer: ElectronIpcRendererLike
): SlightlyWindowBridge {
  return {
    close: () => ipcRenderer.send(SLIGHTLY_IPC_CHANNELS.CLOSE),
    minimize: () => ipcRenderer.send(SLIGHTLY_IPC_CHANNELS.MINIMIZE),
    toggleMaximize: () => ipcRenderer.send(SLIGHTLY_IPC_CHANNELS.TOGGLE_MAXIMIZE),
    isMaximized: async () => {
      if (typeof ipcRenderer.invoke === 'function') {
        return Boolean(await ipcRenderer.invoke(SLIGHTLY_IPC_CHANNELS.IS_MAXIMIZED));
      }
      return false;
    },
  };
}

/**
 * Exposes `window.slightlyIOS` and `window.electronAPI` in an Electron preload script.
 */
export function exposeSlightlyWindowBridge(
  contextBridge: ElectronContextBridgeLike,
  ipcRenderer: ElectronIpcRendererLike,
  globalKeys: readonly string[] = ['slightlyIOS', 'electronAPI']
): SlightlyWindowBridge {
  const bridge = createSlightlyPreloadBridge(ipcRenderer);
  for (const key of globalKeys) {
    contextBridge.exposeInMainWorld(key, bridge);
  }
  return bridge;
}

/**
 * Renderer helper: returns `{ onClose, onMinimize, onZoom, electronDragRegion }` wired to
 * `window.slightlyIOS` or `window.electronAPI` when running inside Electron (safe no-ops in web/SSR).
 */
export function getSlightlyWindowHandlers(fallback?: Partial<SlightlyWindowBridge>): {
  electronDragRegion: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onZoom: () => void;
} {
  const getBridge = (): Partial<SlightlyWindowBridge> | undefined => {
    if (typeof window === 'undefined') return fallback;
    const w = window as unknown as {
      slightlyIOS?: Partial<SlightlyWindowBridge>;
      electronAPI?: Partial<SlightlyWindowBridge>;
    };
    return w.slightlyIOS ?? w.electronAPI ?? fallback;
  };

  return {
    electronDragRegion: true,
    onClose: () => {
      const api = getBridge();
      if (api?.close) api.close();
      else fallback?.close?.();
    },
    onMinimize: () => {
      const api = getBridge();
      if (api?.minimize) api.minimize();
      else fallback?.minimize?.();
    },
    onZoom: () => {
      const api = getBridge();
      if (api?.toggleMaximize) api.toggleMaximize();
      else fallback?.toggleMaximize?.();
    },
  };
}
