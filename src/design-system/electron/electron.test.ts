import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  ActionSheet,
  ContextMenu,
  SegmentedControl,
  Slider,
  TabBar,
  ToggleSwitch,
  Typography,
  Window,
  FIGMA_WINDOW_DEFAULTS,
  generateWindowCssTokens,
} from '../index';
import * as tokensOnly from '../tokens';
import {
  SLIGHTLY_IPC_CHANNELS,
  createSlightlyPreloadBridge,
  createSlightlyWindowOptions,
  exposeSlightlyWindowBridge,
  getSlightlyWindowHandlers,
  registerSlightlyWindowIpc,
} from './index';

test('Node.js tokens-only entry exports all 8 component token modules without DOM', () => {
  assert.equal(tokensOnly.SLIGHTLY_IOS_COMPONENTS.length, 8);
  assert.equal(tokensOnly.FIGMA_ACTION_SHEET_DEFAULTS.width, 300);
  assert.equal(tokensOnly.FIGMA_WINDOW_DEFAULTS.width, 840);
  const css = generateWindowCssTokens(FIGMA_WINDOW_DEFAULTS);
  assert.ok(css.includes('--si-window-radius: 16px;'));
});

test('Node.js React SSR renders all 8 Slightly iOS components cleanly via renderToString', () => {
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
      React.createElement(Window, { title: 'SSR Window' }, 'Body')
    )
  );

  assert.ok(html.includes('SSR Sheet'));
  assert.ok(html.includes('Hello iOS'));
  assert.ok(html.includes('SSR Window'));
  assert.ok(html.includes('data-testid="slightly-ios-window"'));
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
});

test('Electron IPC registration and preload bridge dispatch close, minimize, and maximize', async () => {
  const listeners = new Map<string, (event: { sender?: unknown }) => void>();
  const handlers = new Map<string, (event: { sender?: unknown }) => unknown>();

  let closed = false;
  let minimized = false;
  let maximized = false;

  const mockWindow = {
    close: () => {
      closed = true;
    },
    minimize: () => {
      minimized = true;
    },
    maximize: () => {
      maximized = true;
    },
    unmaximize: () => {
      maximized = false;
    },
    isMaximized: () => maximized,
    isFocused: () => true,
  };

  const ipcMain = {
    on: (ch: string, fn: (event: { sender?: unknown }) => void) => listeners.set(ch, fn),
    handle: (ch: string, fn: (event: { sender?: unknown }) => unknown) => handlers.set(ch, fn),
    removeAllListeners: (ch: string) => listeners.delete(ch),
    removeHandler: (ch: string) => handlers.delete(ch),
  };

  const cleanup = registerSlightlyWindowIpc(ipcMain, () => mockWindow);

  const ipcRenderer = {
    send: (ch: string) => {
      listeners.get(ch)?.({ sender: 'mock' });
    },
    invoke: async (ch: string) => handlers.get(ch)?.({ sender: 'mock' }),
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

  bridge.minimize();
  assert.equal(minimized, true);

  assert.equal(await bridge.isMaximized(), false);
  bridge.toggleMaximize();
  assert.equal(await bridge.isMaximized(), true);
  bridge.toggleMaximize();
  assert.equal(await bridge.isMaximized(), false);

  bridge.close();
  assert.equal(closed, true);

  // Renderer fallback handler test in Node (no window)
  const directBridge = createSlightlyPreloadBridge(ipcRenderer);
  const rendererHandlers = getSlightlyWindowHandlers(directBridge);
  assert.equal(rendererHandlers.electronDragRegion, true);
  rendererHandlers.onZoom();
  assert.equal(maximized, true);

  cleanup();
  assert.equal(listeners.has(SLIGHTLY_IPC_CHANNELS.CLOSE), false);
});
