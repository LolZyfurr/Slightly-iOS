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
  IS_FULLSCREEN: 'slightly-ios:window-is-fullscreen',
  TOGGLE_FULLSCREEN: 'slightly-ios:window-toggle-fullscreen',
  GET_STATE: 'slightly-ios:window-get-state',
  STATE_CHANGE: 'slightly-ios:window-state-change',
} as const);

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
 * Recommended root CSS for Electron renderers so `<Window>` fills 100% of the BrowserWindow
 * viewport in normal, maximized, and fullscreen modes with zero empty space or scrollbars.
 */
export const SLIGHTLY_ELECTRON_HOST_CSS = `html, body, #root {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}`;

export function getSlightlyElectronHostCss(): string {
  return SLIGHTLY_ELECTRON_HOST_CSS;
}

/**
 * Required root CSS when running a transparent frameless `<Window>` inside Electron.
 * Ensures the host document fills 100% of the viewport cleanly while painting zero opaque background
 * behind rounded corners or floating panels.
 */
export const SLIGHTLY_TRANSPARENT_HOST_CSS = `html, body, #root {
  width: 100%;
  height: 100%;
  background: transparent !important;
  background-color: transparent !important;
  margin: 0;
  padding: 0;
  overflow: hidden;
}`;

export function getSlightlyTransparentHostCss(): string {
  return SLIGHTLY_TRANSPARENT_HOST_CSS;
}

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

function readWindowState(win: ElectronBrowserWindowLike | null | undefined): SlightlyWindowState {
  return {
    maximized: Boolean(win?.isMaximized?.()),
    minimized: Boolean(win?.isMinimized?.()),
    fullScreen: Boolean(win?.isFullScreen?.()),
    focused: win?.isFocused ? Boolean(win.isFocused()) : true,
  };
}

/**
 * Subscribes to native Electron `BrowserWindow` maximize, minimize, fullscreen, and focus lifecycle
 * events and forwards live `SlightlyWindowState` updates to the renderer so `<Window>` automatically
 * strips corner radius and stretches edge-to-edge in maximized and fullscreen states.
 */
export function attachSlightlyWindowEvents(win: ElectronBrowserWindowLike): () => void {
  if (typeof win.on !== 'function') return () => {};

  const emitState = () => {
    if (win.webContents?.isDestroyed?.()) return;
    win.webContents?.send(SLIGHTLY_IPC_CHANNELS.STATE_CHANGE, readWindowState(win));
  };

  const events = [
    'maximize',
    'unmaximize',
    'minimize',
    'restore',
    'enter-full-screen',
    'leave-full-screen',
    'focus',
    'blur',
    'show',
  ] as const;

  for (const ev of events) {
    win.on(ev, emitState);
  }
  win.webContents?.once?.('did-finish-load', emitState);

  return () => {
    for (const ev of events) {
      win.removeListener?.(ev, emitState);
    }
  };
}

/**
 * Generates Electron `BrowserWindow` options matched to Slightly iOS Window geometry.
 * Uses native OS shadows (`hasShadow: true`) by default on solid windows so shadows never clip at the window border.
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
    fullscreenable = true,
    autoHideMenuBar = true,
    roundedCorners = true,
    preload,
    macVibrancy = 'under-window',
    resizable = true,
    platform = typeof process !== 'undefined' ? process.platform : 'darwin',
  } = options;

  const isGlass = surface === 'glass';
  const isTransparent = transparent ?? isGlass;
  const isMac = platform === 'darwin';
  const isWin = platform === 'win32';
  const palette = FIGMA_WINDOW_COLORS[mode];

  // Solid windows use native OS outside drop shadows (`hasShadow: true`);
  // transparent windows on Windows/Linux disable DWM shadow to avoid rectangular frame artifacts.
  const resolvedHasShadow = hasShadow ?? (isTransparent && !isMac ? false : true);
  const resolvedThickFrame =
    thickFrame !== undefined
      ? thickFrame
      : isWin
        ? !isTransparent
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
    minimizable: true,
    maximizable: true,
    closable: true,
    fullscreenable,
    autoHideMenuBar,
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
 * Registers IPC handlers in Electron Main Process for `<Window>` traffic light controls and state queries.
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
    const win = resolveWindow(event);
    if (!win) return;
    // On macOS, native minimize is ignored while in a fullscreen Space unless exited first
    if (win.isFullScreen?.()) {
      if (typeof win.once === 'function') {
        win.once('leave-full-screen', () => win.minimize());
        win.setFullScreen?.(false);
      } else {
        win.setFullScreen?.(false);
        win.minimize();
      }
      return;
    }
    if (win.isMinimized?.()) {
      win.restore?.();
      return;
    }
    win.minimize();
  };
  const onToggleMaximize = (event: { sender?: unknown }) => {
    const win = resolveWindow(event);
    if (!win) return;
    if (win.isFullScreen?.()) {
      win.setFullScreen?.(false);
    } else if (win.isMaximized()) {
      win.unmaximize();
    } else {
      win.maximize();
    }
  };
  const onToggleFullscreen = (event: { sender?: unknown }) => {
    const win = resolveWindow(event);
    if (!win || typeof win.setFullScreen !== 'function') return;
    win.setFullScreen(!Boolean(win.isFullScreen?.()));
  };

  ipcMain.on(SLIGHTLY_IPC_CHANNELS.CLOSE, onClose);
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.MINIMIZE, onMinimize);
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.TOGGLE_MAXIMIZE, onToggleMaximize);
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.TOGGLE_FULLSCREEN, onToggleFullscreen);

  if (typeof ipcMain.handle === 'function') {
    ipcMain.handle(SLIGHTLY_IPC_CHANNELS.IS_MAXIMIZED, (event) => {
      return Boolean(resolveWindow(event)?.isMaximized());
    });
    ipcMain.handle(SLIGHTLY_IPC_CHANNELS.IS_FULLSCREEN, (event) => {
      return Boolean(resolveWindow(event)?.isFullScreen?.());
    });
    ipcMain.handle(SLIGHTLY_IPC_CHANNELS.GET_STATE, (event) => {
      return readWindowState(resolveWindow(event));
    });
  }

  return () => {
    ipcMain.removeAllListeners?.(SLIGHTLY_IPC_CHANNELS.CLOSE);
    ipcMain.removeAllListeners?.(SLIGHTLY_IPC_CHANNELS.MINIMIZE);
    ipcMain.removeAllListeners?.(SLIGHTLY_IPC_CHANNELS.TOGGLE_MAXIMIZE);
    ipcMain.removeAllListeners?.(SLIGHTLY_IPC_CHANNELS.TOGGLE_FULLSCREEN);
    ipcMain.removeHandler?.(SLIGHTLY_IPC_CHANNELS.IS_MAXIMIZED);
    ipcMain.removeHandler?.(SLIGHTLY_IPC_CHANNELS.IS_FULLSCREEN);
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
    toggleFullscreen: () => ipcRenderer.send(SLIGHTLY_IPC_CHANNELS.TOGGLE_FULLSCREEN),
    isMaximized: async () => {
      if (typeof ipcRenderer.invoke === 'function') {
        return Boolean(await ipcRenderer.invoke(SLIGHTLY_IPC_CHANNELS.IS_MAXIMIZED));
      }
      return false;
    },
    isFullScreen: async () => {
      if (typeof ipcRenderer.invoke === 'function') {
        return Boolean(await ipcRenderer.invoke(SLIGHTLY_IPC_CHANNELS.IS_FULLSCREEN));
      }
      return false;
    },
    getState: async () => {
      if (typeof ipcRenderer.invoke === 'function') {
        const res = (await ipcRenderer.invoke(SLIGHTLY_IPC_CHANNELS.GET_STATE)) as
          | Partial<SlightlyWindowState>
          | undefined;
        return {
          maximized: Boolean(res?.maximized),
          minimized: Boolean(res?.minimized),
          fullScreen: Boolean(res?.fullScreen),
          focused: res?.focused ?? true,
        };
      }
      return { maximized: false, minimized: false, fullScreen: false, focused: true };
    },
    onStateChange: (callback) => {
      if (typeof ipcRenderer.on !== 'function') return () => {};
      const handler = (_event: unknown, nextState: unknown) => {
        if (nextState && typeof nextState === 'object') {
          const s = nextState as Partial<SlightlyWindowState>;
          callback({
            maximized: Boolean(s.maximized),
            minimized: Boolean(s.minimized),
            fullScreen: Boolean(s.fullScreen),
            focused: s.focused ?? true,
          });
        }
      };
      ipcRenderer.on(SLIGHTLY_IPC_CHANNELS.STATE_CHANGE, handler);
      return () => {
        ipcRenderer.removeListener?.(SLIGHTLY_IPC_CHANNELS.STATE_CHANGE, handler);
      };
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
 * Renderer helper: returns `{ onClose, onMinimize, onZoom, electronDragRegion, fitElectronViewport, showOuterShadow }`
 * wired to `window.slightlyIOS` or `window.electronAPI` when running inside Electron (safe no-ops in web/SSR).
 */
export function getSlightlyWindowHandlers(fallback?: Partial<SlightlyWindowBridge>): {
  electronDragRegion: boolean;
  fitElectronViewport: boolean;
  showOuterShadow: boolean;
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
    fitElectronViewport: true,
    showOuterShadow: false,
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
