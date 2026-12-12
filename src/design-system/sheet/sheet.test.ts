import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  FIGMA_SHEET_DEFAULTS,
  FIGMA_SHEET_DIMENSIONS,
  SHEET_TOKEN_CATALOG,
  Sheet,
  SheetModal,
  clampSheetHeight,
  clampSheetRadius,
  clampSheetWidth,
  generateSheetCssTokens,
  generateSheetJsx,
} from './index';

test('Sheet clamps iPad/compact geometry and generates valid code', () => {
  assert.equal(FIGMA_SHEET_DIMENSIONS.ipadWidth, 936);
  assert.equal(FIGMA_SHEET_DIMENSIONS.ipadHeight, 852);
  assert.equal(FIGMA_SHEET_DIMENSIONS.compactWidth, 460);
  assert.equal(FIGMA_SHEET_DIMENSIONS.compactHeight, 350);

  assert.equal(clampSheetWidth(120), 320);
  assert.equal(clampSheetWidth(1200), 936);
  assert.equal(clampSheetHeight(100), 240);
  assert.equal(clampSheetHeight(1400), 852);
  assert.equal(clampSheetRadius(4), 12);
  assert.ok(SHEET_TOKEN_CATALOG.length >= 4);

  const jsx = generateSheetJsx({
    ...FIGMA_SHEET_DEFAULTS,
    showSearch: true,
    dockedBottom: true,
    mode: 'dark',
  });
  assert.ok(jsx.includes('<Sheet'));
  assert.ok(jsx.includes('showSearch'));
  assert.ok(jsx.includes('dockedBottom'));
  assert.ok(jsx.includes('mode="dark"'));

  const css = generateSheetCssTokens({ ...FIGMA_SHEET_DEFAULTS, dockedBottom: true });
  assert.ok(css.includes('--si-sheet-bottom-radius: 0px;'));
  assert.ok(css.includes('--si-sheet-toolbar-height: 54px;'));
});

test('Sheet and SheetModal SSR render grabber, toolbar buttons, search field, and body', () => {
  const html = renderToString(
    React.createElement(
      SheetModal,
      {
        open: true,
        onClose: () => {},
        title: 'Export Options',
        subtitle: 'Vector & Raster',
        showSearch: true,
      },
      React.createElement('p', null, 'Sheet Details')
    )
  );
  assert.ok(html.includes('data-testid="sheet-modal-overlay"'));
  assert.ok(html.includes('data-testid="slightly-ios-sheet"'));
  assert.ok(html.includes('Export Options'));
  assert.ok(html.includes('Vector &amp; Raster'));
  assert.ok(html.includes('type="search"'));
  assert.ok(html.includes('Sheet Details'));

  const closedHtml = renderToString(
    React.createElement(SheetModal, { open: false, onClose: () => {}, title: 'Hidden' })
  );
  assert.equal(closedHtml, '');
});
