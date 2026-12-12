import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  DEFAULT_POPUP_BUTTON_OPTIONS,
  FIGMA_POPUP_BUTTON_DEFAULTS,
  POPUP_BUTTON_TOKEN_CATALOG,
  POPUP_BUTTON_VARIANT_METRICS,
  PopupButton,
  addPopupOption,
  clampPopupButtonWidth,
  generatePopupButtonCssTokens,
  generatePopupButtonJsx,
  movePopupOption,
  removePopupOption,
  resolveNextPopupOptionIndex,
} from './index';

test('PopupButton metrics match Figma nodes 63:2297, 63:2306, and 63:2321', () => {
  assert.equal(POPUP_BUTTON_VARIANT_METRICS.glass.figmaNodeId, '63:2297');
  assert.equal(POPUP_BUTTON_VARIANT_METRICS.glass.height, 36);

  assert.equal(POPUP_BUTTON_VARIANT_METRICS['content-area'].figmaNodeId, '63:2306');
  assert.equal(POPUP_BUTTON_VARIANT_METRICS['content-area'].defaultWidth, 100);
  assert.equal(POPUP_BUTTON_VARIANT_METRICS['content-area'].height, 24);
  assert.equal(POPUP_BUTTON_VARIANT_METRICS['content-area'].paddingLeft, 12);

  assert.equal(POPUP_BUTTON_VARIANT_METRICS.inline.figmaNodeId, '63:2321');
  assert.equal(POPUP_BUTTON_VARIANT_METRICS.inline.height, 44);
  assert.equal(POPUP_BUTTON_VARIANT_METRICS.inline.fontSize, 18);
  assert.ok(POPUP_BUTTON_TOKEN_CATALOG.length >= 4);
});

test('PopupButton option CRUD and keyboard navigation helpers work reliably', () => {
  const added = addPopupOption(DEFAULT_POPUP_BUTTON_OPTIONS);
  assert.equal(added.length, DEFAULT_POPUP_BUTTON_OPTIONS.length + 1);

  const moved = movePopupOption(added, added[0].id, 'down');
  assert.equal(moved[1].id, added[0].id);

  const removed = removePopupOption(moved, moved[1].id, moved[1].id);
  assert.equal(removed.options.length, moved.length - 1);
  assert.equal(removed.value, removed.options[0].id);

  assert.equal(resolveNextPopupOptionIndex(-1, 'next', DEFAULT_POPUP_BUTTON_OPTIONS), 0);
  assert.equal(
    resolveNextPopupOptionIndex(0, 'prev', DEFAULT_POPUP_BUTTON_OPTIONS),
    DEFAULT_POPUP_BUTTON_OPTIONS.length - 1
  );
  assert.equal(clampPopupButtonWidth(40, 'content-area'), 80);
});

test('PopupButton code generators and SSR render cleanly', () => {
  const jsx = generatePopupButtonJsx({
    ...FIGMA_POPUP_BUTTON_DEFAULTS,
    variant: 'content-area',
    autoWidth: false,
    width: 140,
  });
  assert.ok(jsx.includes('<PopupButton'));
  assert.ok(jsx.includes('variant="content-area"'));

  const css = generatePopupButtonCssTokens({ ...FIGMA_POPUP_BUTTON_DEFAULTS, mode: 'dark' });
  assert.ok(css.includes('--si-popup-accent: #0A84FF;'));

  const html = renderToString(
    React.createElement(
      'div',
      null,
      React.createElement(PopupButton, { variant: 'glass', value: 'label' }),
      React.createElement(PopupButton, { variant: 'content-area', value: 'auto' }),
      React.createElement(PopupButton, { variant: 'inline', value: 'expanded' })
    )
  );
  assert.ok(html.includes('data-variant="glass"'));
  assert.ok(html.includes('data-variant="content-area"'));
  assert.ok(html.includes('data-variant="inline"'));
  assert.ok(html.includes('Automatic'));
});
