import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  Checkbox,
  DEFAULT_CHECKBOX_ITEMS,
  DEFAULT_RADIO_OPTIONS,
  FIGMA_SELECTION_CONTROLS_DEFAULTS,
  FIGMA_SELECTION_CONTROLS_DIMENSIONS,
  RadioButton,
  RadioGroup,
  SELECTION_CONTROLS_TOKEN_CATALOG,
  clampSelectionSpacing,
  generateSelectionControlsCssTokens,
  generateSelectionControlsJsx,
  resolveCheckboxNextState,
  resolveNextRadioOptionId,
  toggleCheckboxItem,
} from './index';

test('Selection controls dimensions match Figma nodes 63:2207 and 63:2217', () => {
  assert.equal(FIGMA_SELECTION_CONTROLS_DIMENSIONS.controlSize, 16);
  assert.equal(FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkboxRadius, 5.5);
  assert.equal(FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkmarkWidth, 9.31);
  assert.equal(FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkmarkHeight, 8.93);
  assert.equal(FIGMA_SELECTION_CONTROLS_DIMENSIONS.radioDotSize, 4.8);
  assert.equal(FIGMA_SELECTION_CONTROLS_DIMENSIONS.defaultSpacing, 3);
  assert.ok(SELECTION_CONTROLS_TOKEN_CATALOG.length >= 5);
});

test('Checkbox and RadioGroup state transitions handle indeterminate and disabled skipping', () => {
  assert.deepEqual(resolveCheckboxNextState(false, true, false), {
    checked: true,
    indeterminate: false,
  });
  assert.deepEqual(resolveCheckboxNextState(true, false, false), {
    checked: false,
    indeterminate: false,
  });

  const toggled = toggleCheckboxItem(DEFAULT_CHECKBOX_ITEMS, 'cb-sync');
  assert.equal(toggled.find((i) => i.id === 'cb-sync')?.checked, true);
  assert.equal(toggled.find((i) => i.id === 'cb-sync')?.indeterminate, false);

  const radioWithDisabled = [
    { id: 'a', label: 'A' },
    { id: 'b', label: 'B', disabled: true },
    { id: 'c', label: 'C' },
  ];
  assert.equal(resolveNextRadioOptionId(radioWithDisabled, 'a', 'next'), 'c');
  assert.equal(resolveNextRadioOptionId(radioWithDisabled, 'a', 'prev'), 'c');
  assert.equal(clampSelectionSpacing(1), 3);
  assert.equal(clampSelectionSpacing(24), 12);
});

test('Selection controls codegen and SSR render cleanly', () => {
  const jsx = generateSelectionControlsJsx({
    ...FIGMA_SELECTION_CONTROLS_DEFAULTS,
    kind: 'checkbox',
    accent: 'indigo',
  });
  assert.ok(jsx.includes('<Checkbox'));
  assert.ok(jsx.includes('accent="indigo"'));

  const css = generateSelectionControlsCssTokens({
    ...FIGMA_SELECTION_CONTROLS_DEFAULTS,
    mode: 'dark',
  });
  assert.ok(css.includes('--si-checkbox-radius: 5.5px;'));
  assert.ok(css.includes('--si-radio-dot-size: 4.8px;'));

  const html = renderToString(
    React.createElement(
      'div',
      null,
      React.createElement(Checkbox, { label: 'Enable Frost', checked: true }),
      React.createElement(Checkbox, { label: 'Mixed', indeterminate: true }),
      React.createElement(RadioButton, { label: 'Single', checked: true }),
      React.createElement(RadioGroup, {
        options: DEFAULT_RADIO_OPTIONS,
        value: 'rad-regular',
      })
    )
  );
  assert.ok(html.includes('data-testid="slightly-ios-checkbox"'));
  assert.ok(html.includes('aria-checked="mixed"'));
  assert.ok(html.includes('data-testid="slightly-ios-radio-group"'));
  assert.ok(html.includes('Regular Glass'));
});
