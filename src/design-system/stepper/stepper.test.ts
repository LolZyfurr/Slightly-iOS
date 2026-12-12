import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  FIGMA_STEPPER_DEFAULTS,
  STEPPER_TOKEN_CATALOG,
  STEPPER_VARIANT_METRICS,
  Stepper,
  clampStepperValue,
  clampStepperWidth,
  generateStepperCssTokens,
  generateStepperJsx,
  stepStepperValue,
} from './index';

test('Stepper variant metrics preserve exact Figma geometry for all 4 nodes', () => {
  assert.equal(STEPPER_VARIANT_METRICS.pill.figmaNodeId, '63:2365');
  assert.equal(STEPPER_VARIANT_METRICS.pill.defaultWidth, 92);
  assert.equal(STEPPER_VARIANT_METRICS.pill.height, 32);

  assert.equal(STEPPER_VARIANT_METRICS['inside-field'].figmaNodeId, '63:2374');
  assert.equal(STEPPER_VARIANT_METRICS['inside-field'].defaultWidth, 62);
  assert.equal(STEPPER_VARIANT_METRICS['inside-field'].height, 24);

  assert.equal(STEPPER_VARIANT_METRICS['outside-field'].figmaNodeId, '63:2486');
  assert.equal(STEPPER_VARIANT_METRICS['outside-field'].defaultWidth, 66);

  assert.equal(STEPPER_VARIANT_METRICS['no-field'].figmaNodeId, '63:2431');
  assert.equal(STEPPER_VARIANT_METRICS['no-field'].defaultWidth, 20);
  assert.ok(STEPPER_TOKEN_CATALOG.length >= 6);
});

test('stepStepperValue handles clamping, wrapping, and floating-point step precision', () => {
  assert.equal(clampStepperValue(150, 0, 100), 100);
  assert.equal(clampStepperValue(-5, 0, 100), 0);

  assert.equal(stepStepperValue(67, 1, { min: 0, max: 100, step: 1 }), 68);
  assert.equal(stepStepperValue(100, 1, { min: 0, max: 100, step: 1, wraps: false }), 100);
  assert.equal(stepStepperValue(100, 1, { min: 0, max: 100, step: 1, wraps: true }), 0);
  assert.equal(stepStepperValue(0, -1, { min: 0, max: 100, step: 1, wraps: true }), 100);
  assert.equal(stepStepperValue(0.1, 1, { min: 0, max: 1, step: 0.2 }), 0.3);
});

test('clampStepperWidth and code generators emit expected output', () => {
  assert.equal(clampStepperWidth(30, 'inside-field'), 56);
  assert.equal(clampStepperWidth(500, 'inside-field'), 220);

  const jsx = generateStepperJsx({ ...FIGMA_STEPPER_DEFAULTS, variant: 'pill', value: 12 });
  assert.ok(jsx.includes('<Stepper'));
  assert.ok(jsx.includes('variant="pill"'));

  const css = generateStepperCssTokens({ ...FIGMA_STEPPER_DEFAULTS, mode: 'dark' });
  assert.ok(css.includes('--si-stepper-field-fill: #23252C;'));
});

test('Stepper SSR renders cleanly across all 4 variants', () => {
  const html = renderToString(
    React.createElement(
      'div',
      null,
      React.createElement(Stepper, { variant: 'pill', value: 4 }),
      React.createElement(Stepper, { variant: 'inside-field', value: 67 }),
      React.createElement(Stepper, { variant: 'outside-field', value: 12 }),
      React.createElement(Stepper, { variant: 'no-field', value: 8 })
    )
  );
  assert.ok(html.includes('data-variant="pill"'));
  assert.ok(html.includes('data-variant="inside-field"'));
  assert.ok(html.includes('data-variant="outside-field"'));
  assert.ok(html.includes('data-variant="no-field"'));
  assert.ok(html.includes('value="67"'));
});
