import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  FIGMA_PROGRESS_BAR_DEFAULTS,
  FIGMA_PROGRESS_BAR_DIMENSIONS,
  PROGRESS_BAR_TOKEN_CATALOG,
  ProgressBar,
  clampProgressValue,
  clampProgressWidth,
  generateProgressBarCssTokens,
  generateProgressBarJsx,
  progressToPercent,
} from './index';

test('ProgressBar clamps width, values, and calculates determinate percentages accurately', () => {
  assert.equal(FIGMA_PROGRESS_BAR_DIMENSIONS.defaultWidth, 402);
  assert.equal(FIGMA_PROGRESS_BAR_DIMENSIONS.trackHeight, 4);
  assert.equal(FIGMA_PROGRESS_BAR_DIMENSIONS.minVisibleFillWidth, 6);

  assert.equal(clampProgressWidth(80), 160);
  assert.equal(clampProgressWidth(900), 520);
  assert.equal(clampProgressWidth(Number.NaN), 402);

  assert.equal(clampProgressValue(-10, 100), 0);
  assert.equal(clampProgressValue(150, 100), 100);
  assert.equal(progressToPercent(25, 50), 50);
  assert.equal(progressToPercent(1, 3), 33.3);
  assert.ok(PROGRESS_BAR_TOKEN_CATALOG.length >= 4);
});

test('ProgressBar codegen and SSR output support determinate and indeterminate states', () => {
  const jsx = generateProgressBarJsx({
    ...FIGMA_PROGRESS_BAR_DEFAULTS,
    value: 72,
    showPercent: true,
    accent: 'green',
  });
  assert.ok(jsx.includes('value={72}'));
  assert.ok(jsx.includes('showPercent'));
  assert.ok(jsx.includes('accent="green"'));

  const css = generateProgressBarCssTokens(FIGMA_PROGRESS_BAR_DEFAULTS);
  assert.ok(css.includes('--si-progress-width: 402px;'));
  assert.ok(css.includes('--si-progress-track-height: 4px;'));

  const html = renderToString(
    React.createElement(ProgressBar, {
      value: 42,
      showLabel: true,
      label: 'Downloading',
      showPercent: true,
    })
  );
  assert.ok(html.includes('data-testid="slightly-ios-progress-bar"'));
  assert.ok(html.includes('role="progressbar"'));
  assert.ok(html.includes('aria-valuenow="42"'));
  assert.ok(html.includes('42%'));
});
