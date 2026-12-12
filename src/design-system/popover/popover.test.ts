import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  FIGMA_POPOVER_DEFAULTS,
  FIGMA_POPOVER_DIMENSIONS,
  POPOVER_TOKEN_CATALOG,
  Popover,
  clampPopoverDimension,
  clampPopoverRadius,
  generatePopoverCssTokens,
  generatePopoverJsx,
} from './index';

test('Popover clamps dimensions, corner radius, and generates JSX/CSS', () => {
  assert.equal(FIGMA_POPOVER_DIMENSIONS.defaultWidth, 200);
  assert.equal(FIGMA_POPOVER_DIMENSIONS.cornerRadius, 38);
  assert.equal(FIGMA_POPOVER_DIMENSIONS.arrowDepth, 13);
  assert.equal(FIGMA_POPOVER_DIMENSIONS.arrowSpan, 56);

  assert.equal(clampPopoverDimension(40, 150, 360), 150);
  assert.equal(clampPopoverDimension(500, 150, 360), 360);
  assert.equal(clampPopoverRadius(6), 16);
  assert.equal(clampPopoverRadius(80), 44);
  assert.ok(POPOVER_TOKEN_CATALOG.length >= 4);

  const jsx = generatePopoverJsx({
    ...FIGMA_POPOVER_DEFAULTS,
    edge: 'trailing',
    arrowPosition: 'center',
    mode: 'dark',
  });
  assert.ok(jsx.includes('edge="trailing"'));
  assert.ok(jsx.includes('arrowPosition="center"'));
  assert.ok(jsx.includes('mode="dark"'));

  const css = generatePopoverCssTokens(FIGMA_POPOVER_DEFAULTS);
  assert.ok(css.includes('--si-popover-radius: 38px;'));
  assert.ok(css.includes('--si-popover-arrow-depth: 13px;'));
});

test('Popover SSR renders Thick material container and SVG pointer arrow', () => {
  const html = renderToString(
    React.createElement(
      Popover,
      { edge: 'top', arrowPosition: 'center', showArrow: true, width: 240, height: 180 },
      React.createElement('div', null, 'Popover Body')
    )
  );
  assert.ok(html.includes('data-testid="slightly-ios-popover"'));
  assert.ok(html.includes('data-edge="top"'));
  assert.ok(html.includes('<svg'));
  assert.ok(html.includes('Popover Body'));
});
