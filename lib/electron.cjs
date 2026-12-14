/* Slightly iOS Design System v1.0.0 | https://github.com/LolZyfurr/Slightly-iOS */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/design-system/electron/index.ts
var index_exports = {};
__export(index_exports, {
  SLIGHTLY_ELECTRON_HOST_CSS: () => SLIGHTLY_ELECTRON_HOST_CSS,
  SLIGHTLY_IPC_CHANNELS: () => SLIGHTLY_IPC_CHANNELS,
  SLIGHTLY_TRANSPARENT_HOST_CSS: () => SLIGHTLY_TRANSPARENT_HOST_CSS,
  attachSlightlyWindowEvents: () => attachSlightlyWindowEvents,
  createSlightlyPreloadBridge: () => createSlightlyPreloadBridge,
  createSlightlyWindowOptions: () => createSlightlyWindowOptions,
  exposeSlightlyWindowBridge: () => exposeSlightlyWindowBridge,
  getSlightlyElectronHostCss: () => getSlightlyElectronHostCss,
  getSlightlyTransparentHostCss: () => getSlightlyTransparentHostCss,
  getSlightlyWindowHandlers: () => getSlightlyWindowHandlers,
  registerSlightlyWindowIpc: () => registerSlightlyWindowIpc
});
module.exports = __toCommonJS(index_exports);

// src/design-system/shared/glassTokens.ts
var FIGMA_GLASS_DEFAULTS = Object.freeze({
  frost: 16,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.25,
  splay: 0.2,
  surfaceOpacity: 0.7
});

// src/design-system/window/windowTokens.ts
var FIGMA_WINDOW_DIMENSIONS = Object.freeze({
  width: 840,
  height: 400,
  cornerRadius: 16,
  titleBarHeight: 32,
  titleBarPadding: 8,
  titleBarGap: 16,
  trafficLightSize: 14,
  trafficLightGap: 9,
  contentPadding: 20,
  scrollbarTrackWidth: 12,
  scrollbarThumbWidth: 6,
  scrollEdgeBlurPx: 6
});
var FIGMA_WINDOW_COLORS = Object.freeze({
  light: {
    windowBackground: "#FFFFFF",
    // Variable: Window Background
    titleBarFill: "rgba(255, 255, 255, 0.85)",
    // Scroll Edge Effect - Hard
    titleBarBorder: "rgba(0, 0, 0, 0.05)",
    // 0.67px bottom hairline
    sidebarFill: "rgba(244, 245, 248, 0.84)",
    labelPrimary: "rgba(0, 0, 0, 0.85)",
    // Variable: Labels/Primary (opacity 0.85)
    labelInactive: "rgba(0, 0, 0, 0.36)",
    subtitle: "#999999",
    // rgb(0.6, 0.6, 0.6)
    scrollbarThumb: "rgba(0, 0, 0, 0.5)",
    // Variable: Miscellaneous/Scrollbar
    shadowActive: "0 18px 54px rgba(0, 0, 0, 0.30), 0 0 1px rgba(0, 0, 0, 0.80)",
    shadowInactive: "0 10px 28px rgba(0, 0, 0, 0.14), 0 0 1px rgba(0, 0, 0, 0.38)",
    inactiveControlFill: "rgba(0, 0, 0, 0.13)",
    inactiveControlBorder: "rgba(0, 0, 0, 0.08)"
  },
  dark: {
    windowBackground: "#1E1E22",
    titleBarFill: "rgba(30, 30, 34, 0.84)",
    titleBarBorder: "rgba(255, 255, 255, 0.08)",
    sidebarFill: "rgba(24, 24, 28, 0.88)",
    labelPrimary: "rgba(255, 255, 255, 0.88)",
    labelInactive: "rgba(255, 255, 255, 0.38)",
    subtitle: "rgba(255, 255, 255, 0.48)",
    scrollbarThumb: "rgba(255, 255, 255, 0.42)",
    shadowActive: "0 22px 60px rgba(0, 0, 0, 0.58), 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 0 1px rgba(0, 0, 0, 0.9)",
    shadowInactive: "0 12px 32px rgba(0, 0, 0, 0.34), 0 0 0 0.5px rgba(255, 255, 255, 0.1)",
    inactiveControlFill: "rgba(255, 255, 255, 0.16)",
    inactiveControlBorder: "rgba(255, 255, 255, 0.1)"
  }
});
var DEFAULT_CUSTOM_WINDOW_BOUNDS = Object.freeze({
  minWidth: 320,
  maxWidth: 1280,
  minHeight: 220,
  maxHeight: 800
});
var FIGMA_WINDOW_DEFAULTS = Object.freeze({
  title: "Title",
  subtitle: "Subtitle",
  showSubtitle: false,
  edited: false,
  showSymbol: false,
  symbol: "document",
  mode: "light",
  active: true,
  windowType: "default-title",
  surface: "solid",
  width: 840,
  height: 400,
  clampEnabled: false,
  sizeBounds: { ...DEFAULT_CUSTOM_WINDOW_BOUNDS },
  cornerRadius: 16,
  showScrollbar: true,
  electronDragRegion: true,
  glass: { ...FIGMA_GLASS_DEFAULTS }
});
function clampPositiveWithOptionalBounds(value, fallback, bounds) {
  if (!Number.isFinite(value)) return fallback;
  let next = Math.max(1, Math.round(value));
  const minVal = bounds?.min !== void 0 && Number.isFinite(bounds.min) ? Math.max(1, Math.round(bounds.min)) : void 0;
  const maxVal = bounds?.max !== void 0 && Number.isFinite(bounds.max) ? Math.max(1, Math.round(bounds.max)) : void 0;
  if (minVal !== void 0) {
    next = Math.max(minVal, next);
  }
  if (maxVal !== void 0) {
    const safeMax = minVal !== void 0 ? Math.max(minVal, maxVal) : maxVal;
    next = Math.min(safeMax, next);
  }
  return next;
}
function clampWindowWidth(width, bounds) {
  return clampPositiveWithOptionalBounds(width, FIGMA_WINDOW_DIMENSIONS.width, bounds);
}
function clampWindowHeight(height, bounds) {
  return clampPositiveWithOptionalBounds(height, FIGMA_WINDOW_DIMENSIONS.height, bounds);
}
var WINDOW_TOKEN_CATALOG = Object.freeze([
  {
    id: "win-dimensions",
    category: "Shell",
    figmaProperty: "Windows - Composed \xB7 Frame",
    cssVar: "--si-window-width / --si-window-height",
    lightValue: "840px \xD7 400px \xB7 r:16px",
    darkValue: "840px \xD7 400px \xB7 r:16px",
    note: "Continuous 16px corner radius (0.60 smoothing) with clip-content overflow"
  },
  {
    id: "win-bg",
    category: "Shell",
    figmaProperty: "Window Background",
    cssVar: "--si-window-bg",
    lightValue: "#FFFFFF",
    darkValue: "#1E1E22",
    note: "Primary window canvas fill; switchable to native CSS backdrop-filter glass vibrancy"
  },
  {
    id: "win-elevation",
    category: "Shell",
    figmaProperty: "DROP_SHADOW (Dual Layer)",
    cssVar: "--si-window-shadow-active",
    lightValue: "0 18px 54px rgba(0,0,0,0.30) + 1px 0.80 rim",
    darkValue: "0 22px 60px rgba(0,0,0,0.58) + 0.5px glass rim",
    note: "Active desktop depth softens automatically when Active is False"
  },
  {
    id: "win-titlebar",
    category: "Title Bar",
    figmaProperty: "Scroll Edge Effect - Hard",
    cssVar: "--si-window-titlebar-bg / blur",
    lightValue: "rgba(255,255,255,0.85) \xB7 blur(6px) \xB7 0.67px line",
    darkValue: "rgba(30,30,34,0.84) \xB7 blur(6px) \xB7 0.67px line",
    note: "32px hard frosted edge bar with 8px padding and 16px control-to-title gap"
  },
  {
    id: "win-title-type",
    category: "Title Bar",
    figmaProperty: "Labels/Primary \xB7 Title & Subtitle",
    cssVar: "--si-window-title-color / --si-window-subtitle-color",
    lightValue: "SF Pro 700 13/15 (0.85) \xB7 Sub 510 11/13 #999",
    darkValue: "SF Pro 700 13/15 (0.88) \xB7 Sub 510 11/13 0.48",
    note: 'Supports optional leading SF symbol (15px 590) and "\u2014 Edited" status suffix'
  },
  {
    id: "win-controls",
    category: "Traffic Lights",
    figmaProperty: "Window Controls (Close / Min / Zoom)",
    cssVar: "--si-window-control-size / --si-window-control-gap",
    lightValue: "14px \xD7 14px \xB7 9px gap \xB7 8px trailing pad",
    darkValue: "14px \xD7 14px \xB7 9px gap \xB7 8px trailing pad",
    note: "Jewel-shaded Close (#FA9891), Minimize (#FFDA66), Zoom (#ADE392) orbs with hover glyphs"
  },
  {
    id: "win-scrollbar",
    category: "Scrollbar",
    figmaProperty: "Miscellaneous/Scrollbar \xB7 Vertical",
    cssVar: "--si-window-scrollbar-width / thumb",
    lightValue: "12px lane \xB7 6px pill \xB7 rgba(0,0,0,0.50)",
    darkValue: "12px lane \xB7 6px pill \xB7 rgba(255,255,255,0.42)",
    note: "Full-capsule vertical indicator synced to Content Area scroll position"
  },
  {
    id: "win-content-pad",
    category: "Shell",
    figmaProperty: "Content Area \xB7 SLOT",
    cssVar: "--si-window-content-padding",
    lightValue: "20px all sides",
    darkValue: "20px all sides",
    note: "Scrollable application body slot with optional Electron drag-region title bar"
  }
]);

// src/design-system/electron/index.ts
var SLIGHTLY_IPC_CHANNELS = Object.freeze({
  CLOSE: "slightly-ios:window-close",
  MINIMIZE: "slightly-ios:window-minimize",
  TOGGLE_MAXIMIZE: "slightly-ios:window-toggle-maximize",
  IS_MAXIMIZED: "slightly-ios:window-is-maximized",
  IS_FULLSCREEN: "slightly-ios:window-is-fullscreen",
  TOGGLE_FULLSCREEN: "slightly-ios:window-toggle-fullscreen",
  GET_STATE: "slightly-ios:window-get-state",
  STATE_CHANGE: "slightly-ios:window-state-change"
});
var SLIGHTLY_ELECTRON_HOST_CSS = `html, body, #root {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}`;
function getSlightlyElectronHostCss() {
  return SLIGHTLY_ELECTRON_HOST_CSS;
}
var SLIGHTLY_TRANSPARENT_HOST_CSS = `html, body, #root {
  width: 100%;
  height: 100%;
  background: transparent !important;
  background-color: transparent !important;
  margin: 0;
  padding: 0;
  overflow: hidden;
}`;
function getSlightlyTransparentHostCss() {
  return SLIGHTLY_TRANSPARENT_HOST_CSS;
}
function readWindowState(win) {
  return {
    maximized: Boolean(win?.isMaximized?.()),
    minimized: Boolean(win?.isMinimized?.()),
    fullScreen: Boolean(win?.isFullScreen?.()),
    focused: win?.isFocused ? Boolean(win.isFocused()) : true
  };
}
function attachSlightlyWindowEvents(win) {
  if (typeof win.on !== "function") return () => {
  };
  const emitState = () => {
    if (win.webContents?.isDestroyed?.()) return;
    win.webContents?.send(SLIGHTLY_IPC_CHANNELS.STATE_CHANGE, readWindowState(win));
  };
  const events = [
    "maximize",
    "unmaximize",
    "minimize",
    "restore",
    "enter-full-screen",
    "leave-full-screen",
    "focus",
    "blur",
    "show"
  ];
  for (const ev of events) {
    win.on(ev, emitState);
  }
  win.webContents?.once?.("did-finish-load", emitState);
  return () => {
    for (const ev of events) {
      win.removeListener?.(ev, emitState);
    }
  };
}
function createSlightlyWindowOptions(options = {}) {
  const {
    width = FIGMA_WINDOW_DIMENSIONS.width,
    height = FIGMA_WINDOW_DIMENSIONS.height,
    minWidth,
    maxWidth,
    minHeight,
    maxHeight,
    mode = "light",
    surface = "solid",
    transparent,
    hasShadow,
    thickFrame,
    fullscreenable = true,
    autoHideMenuBar = true,
    roundedCorners = true,
    preload,
    macVibrancy = "under-window",
    resizable = true,
    platform = typeof process !== "undefined" ? process.platform : "darwin"
  } = options;
  const isGlass = surface === "glass";
  const isTransparent = transparent ?? isGlass;
  const isMac = platform === "darwin";
  const isWin = platform === "win32";
  const palette = FIGMA_WINDOW_COLORS[mode];
  const resolvedHasShadow = hasShadow ?? (isTransparent && !isMac ? false : true);
  const resolvedThickFrame = thickFrame !== void 0 ? thickFrame : isWin ? !isTransparent : void 0;
  const base = {
    width: clampWindowWidth(width, { min: minWidth, max: maxWidth }),
    height: clampWindowHeight(height, { min: minHeight, max: maxHeight }),
    ...minWidth !== void 0 ? { minWidth } : {},
    ...maxWidth !== void 0 ? { maxWidth } : {},
    ...minHeight !== void 0 ? { minHeight } : {},
    ...maxHeight !== void 0 ? { maxHeight } : {},
    frame: false,
    resizable,
    minimizable: true,
    maximizable: true,
    closable: true,
    fullscreenable,
    autoHideMenuBar,
    transparent: isTransparent,
    hasShadow: resolvedHasShadow,
    ...resolvedThickFrame !== void 0 ? { thickFrame: resolvedThickFrame } : {},
    roundedCorners,
    backgroundColor: isTransparent ? "#00000000" : palette.windowBackground,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      ...preload ? { preload } : {}
    }
  };
  if (isMac) {
    base.titleBarStyle = "hidden";
    if (isGlass) {
      base.vibrancy = macVibrancy;
      base.visualEffectState = "active";
    }
  }
  return base;
}
function registerSlightlyWindowIpc(ipcMain, resolveWindow) {
  const onClose = (event) => {
    resolveWindow(event)?.close();
  };
  const onMinimize = (event) => {
    const win = resolveWindow(event);
    if (!win) return;
    if (win.isFullScreen?.()) {
      if (typeof win.once === "function") {
        win.once("leave-full-screen", () => win.minimize());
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
  const onToggleMaximize = (event) => {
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
  const onToggleFullscreen = (event) => {
    const win = resolveWindow(event);
    if (!win || typeof win.setFullScreen !== "function") return;
    win.setFullScreen(!Boolean(win.isFullScreen?.()));
  };
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.CLOSE, onClose);
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.MINIMIZE, onMinimize);
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.TOGGLE_MAXIMIZE, onToggleMaximize);
  ipcMain.on(SLIGHTLY_IPC_CHANNELS.TOGGLE_FULLSCREEN, onToggleFullscreen);
  if (typeof ipcMain.handle === "function") {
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
function createSlightlyPreloadBridge(ipcRenderer) {
  return {
    close: () => ipcRenderer.send(SLIGHTLY_IPC_CHANNELS.CLOSE),
    minimize: () => ipcRenderer.send(SLIGHTLY_IPC_CHANNELS.MINIMIZE),
    toggleMaximize: () => ipcRenderer.send(SLIGHTLY_IPC_CHANNELS.TOGGLE_MAXIMIZE),
    toggleFullscreen: () => ipcRenderer.send(SLIGHTLY_IPC_CHANNELS.TOGGLE_FULLSCREEN),
    isMaximized: async () => {
      if (typeof ipcRenderer.invoke === "function") {
        return Boolean(await ipcRenderer.invoke(SLIGHTLY_IPC_CHANNELS.IS_MAXIMIZED));
      }
      return false;
    },
    isFullScreen: async () => {
      if (typeof ipcRenderer.invoke === "function") {
        return Boolean(await ipcRenderer.invoke(SLIGHTLY_IPC_CHANNELS.IS_FULLSCREEN));
      }
      return false;
    },
    getState: async () => {
      if (typeof ipcRenderer.invoke === "function") {
        const res = await ipcRenderer.invoke(SLIGHTLY_IPC_CHANNELS.GET_STATE);
        return {
          maximized: Boolean(res?.maximized),
          minimized: Boolean(res?.minimized),
          fullScreen: Boolean(res?.fullScreen),
          focused: res?.focused ?? true
        };
      }
      return { maximized: false, minimized: false, fullScreen: false, focused: true };
    },
    onStateChange: (callback) => {
      if (typeof ipcRenderer.on !== "function") return () => {
      };
      const handler = (_event, nextState) => {
        if (nextState && typeof nextState === "object") {
          const s = nextState;
          callback({
            maximized: Boolean(s.maximized),
            minimized: Boolean(s.minimized),
            fullScreen: Boolean(s.fullScreen),
            focused: s.focused ?? true
          });
        }
      };
      ipcRenderer.on(SLIGHTLY_IPC_CHANNELS.STATE_CHANGE, handler);
      return () => {
        ipcRenderer.removeListener?.(SLIGHTLY_IPC_CHANNELS.STATE_CHANGE, handler);
      };
    }
  };
}
function exposeSlightlyWindowBridge(contextBridge, ipcRenderer, globalKeys = ["slightlyIOS", "electronAPI"]) {
  const bridge = createSlightlyPreloadBridge(ipcRenderer);
  for (const key of globalKeys) {
    contextBridge.exposeInMainWorld(key, bridge);
  }
  return bridge;
}
function getSlightlyWindowHandlers(fallback) {
  const getBridge = () => {
    if (typeof window === "undefined") return fallback;
    const w = window;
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
    }
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SLIGHTLY_ELECTRON_HOST_CSS,
  SLIGHTLY_IPC_CHANNELS,
  SLIGHTLY_TRANSPARENT_HOST_CSS,
  attachSlightlyWindowEvents,
  createSlightlyPreloadBridge,
  createSlightlyWindowOptions,
  exposeSlightlyWindowBridge,
  getSlightlyElectronHostCss,
  getSlightlyTransparentHostCss,
  getSlightlyWindowHandlers,
  registerSlightlyWindowIpc
});
//# sourceMappingURL=electron.cjs.map
