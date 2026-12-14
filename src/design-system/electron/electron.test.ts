import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  ActionSheet,
  Alert,
  AlertModal,
  Button,
  Checkbox,
  ColorScheme,
  ColorSwatch,
  ComboBox,
  ContextMenu,
  Notification,
  Popover,
  PopupButton,
  ProgressBar,
  RadioButton,
  RadioGroup,
  Scrollbar,
  SearchBar,
  SegmentedControl,
  Sheet,
  SheetModal,
  Slider,
  Spinner,
  Stepper,
  TabBar,
  TextField,
  ToggleSwitch,
  Tooltip,
  Typography,
  Window,
  FIGMA_ALERT_DEFAULTS,
  FIGMA_BUTTON_DEFAULTS,
  FIGMA_COLOR_SCHEME_DEFAULTS,
  FIGMA_COMBO_BOX_DEFAULTS,
  FIGMA_NOTIFICATION_DEFAULTS,
  FIGMA_POPOVER_DEFAULTS,
  FIGMA_POPUP_BUTTON_DEFAULTS,
  FIGMA_PROGRESS_BAR_DEFAULTS,
  FIGMA_SCROLLBAR_DEFAULTS,
  FIGMA_SEARCH_BAR_DEFAULTS,
  FIGMA_SELECTION_CONTROLS_DEFAULTS,
  FIGMA_SHEET_DEFAULTS,
  FIGMA_SPINNER_DEFAULTS,
  FIGMA_STEPPER_DEFAULTS,
  FIGMA_TEXT_FIELD_DEFAULTS,
  FIGMA_TOOLTIP_DEFAULTS,
  FIGMA_WINDOW_DEFAULTS,
  generateColorSchemeCssVariables,
  generateTextFieldCssTokens,
  generateWindowCssTokens,
} from '../index';
import * as tokensOnly from '../tokens';
import {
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
  registerSlightlyWindowIpc,
} from './index';

test('Node.js tokens-only entry exports all 24 component token modules without DOM', () => {
  assert.equal(tokensOnly.SLIGHTLY_IOS_COMPONENTS.length, 24);
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('button'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('scrollbar'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('combo-box'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('search-bar'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('stepper'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('popup-button'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('selection-controls'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('notification'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('spinner'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('progress-bar'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('tooltip'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('popover'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('sheet'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('alert'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('color-scheme'));
  assert.ok(tokensOnly.SLIGHTLY_IOS_COMPONENTS.includes('text-field'));
  assert.equal(tokensOnly.FIGMA_ACTION_SHEET_DEFAULTS.width, 300);
  assert.equal(tokensOnly.FIGMA_WINDOW_DEFAULTS.width, 840);
  assert.equal(FIGMA_BUTTON_DEFAULTS.buttonStyle, 'glass-prominent');
  assert.equal(FIGMA_SCROLLBAR_DEFAULTS.length, 64);
  assert.equal(FIGMA_COMBO_BOX_DEFAULTS.width, 100);
  assert.equal(FIGMA_SEARCH_BAR_DEFAULTS.width, 330);
  assert.equal(FIGMA_STEPPER_DEFAULTS.variant, 'inside-field');
  assert.equal(FIGMA_POPUP_BUTTON_DEFAULTS.variant, 'glass');
  assert.equal(FIGMA_SELECTION_CONTROLS_DEFAULTS.accent, 'blue');
  assert.equal(FIGMA_NOTIFICATION_DEFAULTS.width, 386);
  assert.equal(FIGMA_SPINNER_DEFAULTS.size, 'large');
  assert.equal(FIGMA_PROGRESS_BAR_DEFAULTS.width, 402);
  assert.equal(FIGMA_TOOLTIP_DEFAULTS.label, 'Tooltip');
  assert.equal(FIGMA_POPOVER_DEFAULTS.cornerRadius, 38);
  assert.equal(FIGMA_SHEET_DEFAULTS.width, 460);
  assert.equal(FIGMA_ALERT_DEFAULTS.width, 300);
  assert.equal(FIGMA_COLOR_SCHEME_DEFAULTS.selectedTokenId, 'accents-blue');
  assert.equal(FIGMA_TEXT_FIELD_DEFAULTS.width, 272);
  assert.equal(tokensOnly.FIGMA_COLOR_SCHEME_TOKENS.length, 59);
  const css = generateWindowCssTokens(FIGMA_WINDOW_DEFAULTS);
  assert.ok(css.includes('--si-window-radius: 16px;'));
  const colorCss = generateColorSchemeCssVariables();
  assert.ok(colorCss.includes('--si-color-accents-blue: rgb(0, 136, 255);'));
  const tfCss = generateTextFieldCssTokens(FIGMA_TEXT_FIELD_DEFAULTS);
  assert.ok(tfCss.includes('--si-text-field-radius: 26px;'));
});

test('Node.js React SSR renders all Slightly iOS components cleanly via renderToString', () => {
  const html = renderToString(
    React.createElement(
      'div',
      null,
      React.createElement(ActionSheet, { title: 'SSR Sheet' }),
      React.createElement(ContextMenu, { contentLabel: 'SSR Preview' }),
      React.createElement(Slider, { value: 42 }),
      React.createElement(ToggleSwitch, { checked: true }),
      React.createElement(TabBar, { activeId: 'tab-1' }),
      React.createElement(Typography, { scale: 'large-title', children: 'Hello iOS' }),
      React.createElement(SegmentedControl, {
        options: [
          { id: 'a', label: 'One' },
          { id: 'b', label: 'Two' },
        ],
        value: 'a',
        onChange: () => {},
      }),
      React.createElement(Window, { title: 'SSR Window' }, 'Body'),
      React.createElement(Button, { label: 'SSR Save' }),
      React.createElement(Scrollbar, { orientation: 'vertical', length: 64, pageScale: 2 }),
      React.createElement(ComboBox, { value: 'SSR Choice', onChange: () => {} }),
      React.createElement(SearchBar, { variant: 'compact', value: 'SSR Query', onChange: () => {} }),
      React.createElement(Stepper, { variant: 'pill', value: 12, onChange: () => {} }),
      React.createElement(PopupButton, { variant: 'content-area', value: 'label', onChange: () => {} }),
      React.createElement(Checkbox, { label: 'SSR Check', checked: true, onChange: () => {} }),
      React.createElement(RadioButton, { label: 'SSR Single Radio', checked: true }),
      React.createElement(RadioGroup, {
        value: 'rad-regular',
        options: [
          { id: 'rad-regular', label: 'Regular Glass' },
          { id: 'rad-clear', label: 'Clear Tinted' },
        ],
        onChange: () => {},
      }),
      React.createElement(Notification, { title: 'SSR Alert', message: 'Ping arrived', time: 'Now' }),
      React.createElement(Spinner, { showLabel: true, label: 'SSR Spinning' }),
      React.createElement(ProgressBar, { value: 64, showLabel: true, label: 'SSR Upload', showPercent: true }),
      React.createElement(Tooltip, { label: 'SSR Tooltip', shortcut: '⌘K' }),
      React.createElement(Popover, { edge: 'leading', arrowPosition: 'center' }, 'SSR Popover'),
      React.createElement(Sheet, { title: 'SSR Sheet Modal', subtitle: 'Sub' }, 'Sheet Body'),
      React.createElement(SheetModal, { open: true, onClose: () => {}, title: 'SSR Sheet Overlay' }),
      React.createElement(Alert, { title: 'SSR Alert Box', message: 'Confirm' }),
      React.createElement(AlertModal, { open: true, onClose: () => {}, title: 'SSR Alert Overlay' }),
      React.createElement(ColorSwatch, { tokenId: 'accents-blue' }),
      React.createElement(ColorScheme, { group: 'accents' }),
      React.createElement(TextField, { value: 'SSR Field', onChange: () => {} })
    )
  );

  assert.ok(html.includes('SSR Sheet'));
  assert.ok(html.includes('Hello iOS'));
  assert.ok(html.includes('SSR Window'));
  assert.ok(html.includes('data-testid="slightly-ios-window"'));
  assert.ok(html.includes('SSR Save'));
  assert.ok(html.includes('data-testid="slightly-ios-button"'));
  assert.ok(html.includes('data-testid="slightly-ios-scrollbar"'));
  assert.ok(html.includes('SSR Choice'));
  assert.ok(html.includes('data-testid="slightly-ios-combo-box"'));
  assert.ok(html.includes('SSR Query'));
  assert.ok(html.includes('data-testid="slightly-ios-search-bar"'));
  assert.ok(html.includes('data-testid="slightly-ios-stepper"'));
  assert.ok(html.includes('data-testid="slightly-ios-popup-button"'));
  assert.ok(html.includes('SSR Check'));
  assert.ok(html.includes('data-testid="slightly-ios-checkbox"'));
  assert.ok(html.includes('data-testid="slightly-ios-radio-group"'));
  assert.ok(html.includes('data-testid="slightly-ios-radio-button"'));
  assert.ok(html.includes('data-testid="slightly-ios-notification"'));
  assert.ok(html.includes('data-testid="slightly-ios-spinner"'));
  assert.ok(html.includes('data-testid="slightly-ios-progress-bar"'));
  assert.ok(html.includes('data-testid="slightly-ios-tooltip"'));
  assert.ok(html.includes('data-testid="slightly-ios-popover"'));
  assert.ok(html.includes('data-testid="slightly-ios-sheet"'));
  assert.ok(html.includes('data-testid="sheet-modal-overlay"'));
  assert.ok(html.includes('data-testid="slightly-ios-alert"'));
  assert.ok(html.includes('data-testid="alert-modal-overlay"'));
  assert.ok(html.includes('data-testid="color-swatch-accents-blue"'));
  assert.ok(html.includes('data-testid="slightly-ios-color-scheme"'));
  assert.ok(html.includes('data-testid="slightly-ios-text-field"'));
});

test('Electron createSlightlyWindowOptions configures solid and glass BrowserWindow presets', () => {
  const solidMac = createSlightlyWindowOptions({
    mode: 'light',
    surface: 'solid',
    platform: 'darwin',
    preload: '/app/preload.js',
  });
  assert.equal(solidMac.width, 840);
  assert.equal(solidMac.height, 400);
  assert.equal(solidMac.frame, false);
  assert.equal(solidMac.transparent, false);
  assert.equal(solidMac.titleBarStyle, 'hidden');
  assert.equal(solidMac.backgroundColor, '#FFFFFF');
  assert.equal((solidMac.webPreferences as { preload: string }).preload, '/app/preload.js');

  const glassMac = createSlightlyWindowOptions({
    mode: 'dark',
    surface: 'glass',
    platform: 'darwin',
    width: 600,
    height: 450,
  });
  assert.equal(glassMac.transparent, true);
  assert.equal(glassMac.backgroundColor, '#00000000');
  assert.equal(glassMac.vibrancy, 'under-window');

  const unclampedSmall = createSlightlyWindowOptions({
    width: 180,
    height: 140,
  });
  assert.equal(unclampedSmall.width, 180);
  assert.equal(unclampedSmall.height, 140);
  assert.equal(unclampedSmall.minWidth, undefined);

  const bounded = createSlightlyWindowOptions({
    width: 1500,
    height: 900,
    minWidth: 300,
    maxWidth: 1000,
    minHeight: 200,
    maxHeight: 700,
  });
  assert.equal(bounded.width, 1000);
  assert.equal(bounded.height, 700);
  assert.equal(bounded.minWidth, 300);
  assert.equal(bounded.maxWidth, 1000);

  const solidWin32 = createSlightlyWindowOptions({
    mode: 'dark',
    surface: 'solid',
    platform: 'win32',
  });
  assert.equal(solidWin32.transparent, false);
  assert.equal(solidWin32.hasShadow, true);
  assert.equal(solidWin32.thickFrame, true);
  assert.equal(solidWin32.fullscreenable, true);
  assert.equal(solidWin32.autoHideMenuBar, true);
  assert.equal(solidWin32.minimizable, true);
  assert.equal(solidWin32.maximizable, true);
  assert.equal(solidWin32.closable, true);

  const transparentWin32 = createSlightlyWindowOptions({
    mode: 'dark',
    surface: 'solid',
    transparent: true,
    platform: 'win32',
  });
  assert.equal(transparentWin32.transparent, true);
  assert.equal(transparentWin32.backgroundColor, '#00000000');
  assert.equal(transparentWin32.hasShadow, false);
  assert.equal(transparentWin32.thickFrame, false);
  assert.equal(transparentWin32.vibrancy, undefined);

  assert.ok(SLIGHTLY_ELECTRON_HOST_CSS.includes('width: 100%;'));
  assert.ok(SLIGHTLY_ELECTRON_HOST_CSS.includes('overflow: hidden;'));
  assert.equal(getSlightlyElectronHostCss(), SLIGHTLY_ELECTRON_HOST_CSS);
  assert.ok(SLIGHTLY_TRANSPARENT_HOST_CSS.includes('background: transparent !important;'));
  assert.equal(getSlightlyTransparentHostCss(), SLIGHTLY_TRANSPARENT_HOST_CSS);

  const flushWindowSsr = renderToString(
    React.createElement(Window, {
      title: 'Flush Window',
      mode: 'dark',
      width: '100%',
      height: '100%',
      showOuterShadow: false,
    })
  );
  assert.ok(flushWindowSsr.includes('box-shadow:none'));

  const electronViewportSsr = renderToString(
    React.createElement(Window, {
      title: 'Electron Host Window',
      mode: 'dark',
      fitElectronViewport: true,
    })
  );
  assert.ok(electronViewportSsr.includes('data-electron-viewport="true"'));
  assert.ok(electronViewportSsr.includes('width:100%'));
  assert.ok(electronViewportSsr.includes('height:100%'));
  assert.ok(electronViewportSsr.includes('box-shadow:none'));
  assert.ok(electronViewportSsr.includes('opacity:0'));

  const customIconSsr = renderToString(
    React.createElement(
      'div',
      null,
      React.createElement(Button, {
        label: 'Custom Action',
        labelStyle: 'title-and-icon',
        customIcon: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
      }),
      React.createElement(TabBar, {
        activeId: 'a',
        items: [
          { id: 'a', label: 'Home', icon: 'home' },
          { id: 'b', label: 'Star', customIcon: '★' },
        ],
      })
    )
  );
  assert.ok(customIconSsr.includes('Custom Action'));
  assert.ok(customIconSsr.includes('<path d="M5 12h14"'));
  assert.ok(customIconSsr.includes('★'));
});

test('Electron IPC registration, window state events, and preload bridge dispatch close, minimize, maximize, and fullscreen', async () => {
  const listeners = new Map<string, (event: { sender?: unknown }) => void>();
  const handlers = new Map<string, (event: { sender?: unknown }) => unknown>();
  const rendererListeners = new Map<string, Set<(_event: unknown, ...args: unknown[]) => void>>();
  const winEventListeners = new Map<string, Set<() => void>>();

  let closed = false;
  let minimized = false;
  let maximized = false;
  let fullScreen = false;

  const mockWindow = {
    close: () => {
      closed = true;
    },
    minimize: () => {
      minimized = true;
    },
    maximize: () => {
      maximized = true;
      winEventListeners.get('maximize')?.forEach((fn) => fn());
    },
    unmaximize: () => {
      maximized = false;
      winEventListeners.get('unmaximize')?.forEach((fn) => fn());
    },
    isMaximized: () => maximized,
    isMinimized: () => minimized,
    isFullScreen: () => fullScreen,
    setFullScreen: (flag: boolean) => {
      fullScreen = flag;
      winEventListeners.get(flag ? 'enter-full-screen' : 'leave-full-screen')?.forEach((fn) => fn());
    },
    isFocused: () => true,
    webContents: {
      send: (ch: string, ...args: unknown[]) => {
        rendererListeners.get(ch)?.forEach((fn) => fn({}, ...args));
      },
      isDestroyed: () => false,
    },
    on: (ev: string, fn: () => void) => {
      if (!winEventListeners.has(ev)) winEventListeners.set(ev, new Set());
      winEventListeners.get(ev)?.add(fn);
    },
    removeListener: (ev: string, fn: () => void) => {
      winEventListeners.get(ev)?.delete(fn);
    },
  };

  const ipcMain = {
    on: (ch: string, fn: (event: { sender?: unknown }) => void) => listeners.set(ch, fn),
    handle: (ch: string, fn: (event: { sender?: unknown }) => unknown) => handlers.set(ch, fn),
    removeAllListeners: (ch: string) => listeners.delete(ch),
    removeHandler: (ch: string) => handlers.delete(ch),
  };

  const cleanup = registerSlightlyWindowIpc(ipcMain, () => mockWindow);
  const cleanupEvents = attachSlightlyWindowEvents(mockWindow);

  const ipcRenderer = {
    send: (ch: string) => {
      listeners.get(ch)?.({ sender: 'mock' });
    },
    invoke: async (ch: string) => handlers.get(ch)?.({ sender: 'mock' }),
    on: (ch: string, fn: (_event: unknown, ...args: unknown[]) => void) => {
      if (!rendererListeners.has(ch)) rendererListeners.set(ch, new Set());
      rendererListeners.get(ch)?.add(fn);
    },
    removeListener: (ch: string, fn: (...args: unknown[]) => void) => {
      rendererListeners.get(ch)?.delete(fn as (_event: unknown, ...args: unknown[]) => void);
    },
  };

  const exposed: Record<string, unknown> = {};
  const bridge = exposeSlightlyWindowBridge(
    {
      exposeInMainWorld: (key, api) => {
        exposed[key] = api;
      },
    },
    ipcRenderer
  );

  assert.ok(exposed.slightlyIOS);
  assert.ok(exposed.electronAPI);

  const emittedStates: Array<{ maximized: boolean; fullScreen: boolean }> = [];
  const unsubState = bridge.onStateChange((st) => {
    emittedStates.push({ maximized: st.maximized, fullScreen: st.fullScreen });
  });

  bridge.minimize();
  assert.equal(minimized, true);

  assert.equal(await bridge.isMaximized(), false);
  bridge.toggleMaximize();
  assert.equal(await bridge.isMaximized(), true);
  assert.equal(emittedStates.at(-1)?.maximized, true);

  bridge.toggleMaximize();
  assert.equal(await bridge.isMaximized(), false);

  assert.equal(await bridge.isFullScreen(), false);
  bridge.toggleFullscreen();
  assert.equal(await bridge.isFullScreen(), true);
  assert.equal(emittedStates.at(-1)?.fullScreen, true);
  const stateSnapshot = await bridge.getState();
  assert.equal(stateSnapshot.fullScreen, true);

  // Calling minimize while fullscreened exits fullscreen cleanly before minimizing
  bridge.minimize();
  assert.equal(fullScreen, false);
  assert.equal(minimized, true);

  // Calling minimize again while already minimized restores cleanly
  let restored = false;
  (mockWindow as { restore?: () => void }).restore = () => {
    restored = true;
    minimized = false;
  };
  bridge.minimize();
  assert.equal(restored, true);
  assert.equal(minimized, false);

  bridge.toggleFullscreen();
  assert.equal(await bridge.isFullScreen(), true);
  bridge.toggleFullscreen();
  assert.equal(await bridge.isFullScreen(), false);

  bridge.close();
  assert.equal(closed, true);

  // Renderer fallback handler test in Node (no window)
  const directBridge = createSlightlyPreloadBridge(ipcRenderer);
  const rendererHandlers = getSlightlyWindowHandlers(directBridge);
  assert.equal(rendererHandlers.electronDragRegion, true);
  assert.equal(rendererHandlers.fitElectronViewport, true);
  assert.equal(rendererHandlers.showOuterShadow, false);
  rendererHandlers.onZoom();
  assert.equal(maximized, true);

  unsubState();
  cleanupEvents();
  cleanup();
  assert.equal(listeners.has(SLIGHTLY_IPC_CHANNELS.CLOSE), false);
});
