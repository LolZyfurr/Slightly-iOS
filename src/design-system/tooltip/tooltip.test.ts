import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  FIGMA_TOOLTIP_DEFAULTS,
  FIGMA_TOOLTIP_DIMENSIONS,
  TOOLTIP_TOKEN_CATALOG,
  Tooltip,
  clampTooltipDelay,
  generateTooltipCssTokens,
  generateTooltipJsx,
} from './index';

test('Tooltip enforces Ultrathick defaults, delay clamps, and valid codegen', () => {
  assert.equal(FIGMA_TOOLTIP_DIMENSIONS.minWidth, 49);
  assert.equal(FIGMA_TOOLTIP_DIMENSIONS.minHeight, 18);
  assert.equal(FIGMA_TOOLTIP_DIMENSIONS.cornerRadius, 6);

  assert.equal(clampTooltipDelay(-50), 0);
  assert.equal(clampTooltipDelay(3000), 1500);
  assert.equal(clampTooltipDelay(Number.NaN), 250);
  assert.ok(TOOLTIP_TOKEN_CATALOG.length >= 4);

  const jsx = generateTooltipJsx({
    ...FIGMA_TOOLTIP_DEFAULTS,
    label: 'Quick Search',
    shortcut: '⌘K',
    showShortcut: true,
    placement: 'bottom',
  });
  assert.ok(jsx.includes('label="Quick Search"'));
  assert.ok(jsx.includes('shortcut="⌘K"'));
  assert.ok(jsx.includes('placement="bottom"'));

  const css = generateTooltipCssTokens(FIGMA_TOOLTIP_DEFAULTS);
  assert.ok(css.includes('--si-tooltip-radius: 6px;'));
});

test('Tooltip SSR renders standalone bubble and controlled anchored bubble', () => {
  const standalone = renderToString(
    React.createElement(Tooltip, { label: 'Inspect Element', shortcut: '⌘I' })
  );
  assert.ok(standalone.includes('data-testid="slightly-ios-tooltip"'));
  assert.ok(standalone.includes('role="tooltip"'));
  assert.ok(standalone.includes('Inspect Element'));
  assert.ok(standalone.includes('⌘I'));

  const wrapped = renderToString(
    React.createElement(
      Tooltip,
      { label: 'Anchored Tip', open: true, placement: 'right' },
      React.createElement('button', { type: 'button' }, 'Target')
    )
  );
  assert.ok(wrapped.includes('Target'));
  assert.ok(wrapped.includes('Anchored Tip'));
  assert.ok(wrapped.includes('data-placement="right"'));
});
