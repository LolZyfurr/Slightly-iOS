import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { TextField } from './TextField';
import {
  FIGMA_TEXT_FIELD_ARCHETYPES,
  FIGMA_TEXT_FIELD_COLORS,
  FIGMA_TEXT_FIELD_DEFAULTS,
  TEXT_FIELD_TOKEN_CATALOG,
  TEXT_FIELD_VARIANT_METRICS,
  clampTextFieldWidth,
  generateTextFieldCssTokens,
  generateTextFieldJsx,
  resolveTextFieldContainerHeight,
  resolveTextFieldVisualState,
} from './textFieldTokens';

test('Text Field Figma metrics preserve exact dimensions for nodes 63:3997, 63:4009, and 63:4014', () => {
  assert.equal(FIGMA_TEXT_FIELD_DEFAULTS.variant, 'grouped');
  assert.equal(FIGMA_TEXT_FIELD_DEFAULTS.width, 272);
  assert.equal(FIGMA_TEXT_FIELD_DEFAULTS.secondField, true);

  const grouped = TEXT_FIELD_VARIANT_METRICS.grouped;
  assert.equal(grouped.figmaNodeId, '63:3997');
  assert.equal(grouped.defaultWidth, 272);
  assert.equal(grouped.rowHeight, 52);
  assert.equal(grouped.cornerRadius, 26);
  assert.equal(grouped.paddingLeft, 16);
  assert.equal(grouped.fontSize, 17);
  assert.equal(grouped.fontWeight, 510);
  assert.equal(resolveTextFieldContainerHeight('grouped', 2), 104);
  assert.equal(resolveTextFieldContainerHeight('grouped', 1), 52);

  const listRow = TEXT_FIELD_VARIANT_METRICS['list-row'];
  assert.equal(listRow.figmaNodeId, '63:4009');
  assert.equal(listRow.defaultWidth, 402);
  assert.equal(listRow.rowHeight, 52);
  assert.equal(listRow.cornerRadius, 0);

  const compact = TEXT_FIELD_VARIANT_METRICS.compact;
  assert.equal(compact.figmaNodeId, '63:4014');
  assert.equal(compact.defaultWidth, 120);
  assert.equal(compact.rowHeight, 24);
  assert.equal(compact.cornerRadius, 6);
  assert.equal(compact.paddingLeft, 8);
  assert.equal(compact.paddingRight, 8);

  assert.equal(FIGMA_TEXT_FIELD_COLORS.light.groupedFill, 'rgba(120, 120, 128, 0.16)');
  assert.equal(FIGMA_TEXT_FIELD_COLORS.light.separator, '#E6E6E6');
  assert.equal(FIGMA_TEXT_FIELD_COLORS.light.placeholder, 'rgba(60, 60, 67, 0.30)');
  assert.ok(TEXT_FIELD_TOKEN_CATALOG.length >= 10);
  assert.equal(Object.keys(FIGMA_TEXT_FIELD_ARCHETYPES).length, 3);
});

test('clampTextFieldWidth and resolveTextFieldVisualState enforce variant bounds and states', () => {
  assert.equal(clampTextFieldWidth(50, 'grouped'), 180);
  assert.equal(clampTextFieldWidth(900, 'grouped'), 480);
  assert.equal(clampTextFieldWidth(Number.NaN, 'compact'), 120);
  assert.equal(clampTextFieldWidth(20, 'compact'), 84);
  assert.equal(clampTextFieldWidth(600, 'list-row'), 540);

  assert.equal(resolveTextFieldVisualState('Value', false, true), 'disabled');
  assert.equal(resolveTextFieldVisualState('', true, false), 'focused');
  assert.equal(resolveTextFieldVisualState('Value', false, false), 'value-entered');
  assert.equal(resolveTextFieldVisualState('', false, false), 'placeholder');
  assert.equal(resolveTextFieldVisualState('Value', false, false, false), 'idle');
});

test('generateTextFieldJsx and generateTextFieldCssTokens emit accurate code per variant', () => {
  const groupedJsx = generateTextFieldJsx({ ...FIGMA_TEXT_FIELD_DEFAULTS });
  assert.ok(groupedJsx.includes('<TextField'));
  assert.ok(groupedJsx.includes('secondField'));
  assert.ok(groupedJsx.includes('onSecondaryChange={setSecondaryValue}'));

  const compactJsx = generateTextFieldJsx({
    ...FIGMA_TEXT_FIELD_DEFAULTS,
    variant: 'compact',
    width: 120,
    showText: false,
    mode: 'dark',
  });
  assert.ok(compactJsx.includes('variant="compact"'));
  assert.ok(compactJsx.includes('mode="dark"'));
  assert.ok(compactJsx.includes('showText={false}'));

  const groupedCss = generateTextFieldCssTokens({ ...FIGMA_TEXT_FIELD_DEFAULTS });
  assert.ok(groupedCss.includes('--si-text-field-width: 272px;'));
  assert.ok(groupedCss.includes('--si-text-field-height: 104px;'));
  assert.ok(groupedCss.includes('--si-text-field-radius: 26px;'));

  const compactCss = generateTextFieldCssTokens({
    ...FIGMA_TEXT_FIELD_DEFAULTS,
    variant: 'compact',
    width: 120,
  });
  assert.ok(compactCss.includes('--si-text-field-height: 24px;'));
  assert.ok(compactCss.includes('--si-text-field-radius: 6px;'));
  assert.ok(compactCss.includes('--si-text-field-inset-left: 8px;'));
});

test('TextField SSR renders grouped, list-row, and compact variants cleanly', () => {
  const groupedHtml = renderToString(
    React.createElement(TextField, {
      variant: 'grouped',
      value: 'Value',
      secondaryValue: '',
      secondField: true,
    })
  );
  assert.ok(groupedHtml.includes('data-testid="slightly-ios-text-field"'));
  assert.ok(groupedHtml.includes('data-variant="grouped"'));
  assert.ok(groupedHtml.includes('value="Value"'));

  const listRowHtml = renderToString(
    React.createElement(TextField, {
      variant: 'list-row',
      placeholder: 'Full name',
    })
  );
  assert.ok(listRowHtml.includes('data-variant="list-row"'));
  assert.ok(listRowHtml.includes('placeholder="Full name"'));

  const compactHtml = renderToString(
    React.createElement(TextField, {
      variant: 'compact',
      value: 'Filter',
      showText: false,
    })
  );
  assert.ok(compactHtml.includes('data-variant="compact"'));
  assert.ok(compactHtml.includes('data-show-text="false"'));
});
