import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  FIGMA_SPINNER_DEFAULTS,
  SPINNER_BLADE_OPACITIES,
  SPINNER_SIZE_METRICS,
  SPINNER_TOKEN_CATALOG,
  Spinner,
  generateSpinnerCssTokens,
  generateSpinnerJsx,
  getSpinnerBladeGeometries,
} from './index';

test('Spinner size metrics and 8-blade schedule match Figma 63:3583 specification', () => {
  assert.equal(FIGMA_SPINNER_DEFAULTS.size, 'large');
  assert.equal(SPINNER_SIZE_METRICS.large.boxSize, 35);
  assert.equal(SPINNER_SIZE_METRICS.medium.boxSize, 24);
  assert.equal(SPINNER_SIZE_METRICS.small.boxSize, 16);
  assert.equal(SPINNER_BLADE_OPACITIES.length, 8);
  assert.equal(SPINNER_BLADE_OPACITIES[0], 1.0);
  assert.equal(SPINNER_BLADE_OPACITIES[7], 0.15);

  const blades = getSpinnerBladeGeometries('large');
  assert.equal(blades.length, 8);
  assert.equal(blades[0].angle, 0);
  assert.equal(blades[1].angle, 45);
  assert.equal(blades[0].width, 5);
  assert.equal(blades[0].height, 13);
  assert.ok(SPINNER_TOKEN_CATALOG.length >= 4);
});

test('Spinner code generators and SSR output include role="status" and optional label', () => {
  const jsx = generateSpinnerJsx({
    ...FIGMA_SPINNER_DEFAULTS,
    size: 'medium',
    showLabel: true,
    label: 'Syncing...',
    paused: true,
  });
  assert.ok(jsx.includes('size="medium"'));
  assert.ok(jsx.includes('showLabel'));
  assert.ok(jsx.includes('label="Syncing..."'));
  assert.ok(jsx.includes('paused'));

  const css = generateSpinnerCssTokens(FIGMA_SPINNER_DEFAULTS);
  assert.ok(css.includes('--si-spinner-size: 35px;'));

  const html = renderToString(
    React.createElement(Spinner, { size: 'small', showLabel: true, label: 'Refreshing', mode: 'dark' })
  );
  assert.ok(html.includes('data-testid="slightly-ios-spinner"'));
  assert.ok(html.includes('role="status"'));
  assert.ok(html.includes('Refreshing'));
});
