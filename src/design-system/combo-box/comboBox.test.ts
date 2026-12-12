import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_COMBO_BOX_OPTIONS,
  FIGMA_COMBO_BOX_COLORS,
  FIGMA_COMBO_BOX_DEFAULTS,
  FIGMA_COMBO_BOX_DIMENSIONS,
  addComboBoxOption,
  clampComboBoxWidth,
  filterComboBoxOptions,
  generateComboBoxCssTokens,
  generateComboBoxJsx,
  moveComboBoxOption,
  removeComboBoxOption,
  resolveNextHighlightIndex,
  updateComboBoxOption,
} from './comboBoxTokens';

test('Combo Box Figma defaults match Slightly iOS node 63:1669 specification', () => {
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.defaultWidth, 100);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.height, 24);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.borderRadius, 6);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.containerInset, 2);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.textInsetLeft, 8);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.textInsetRight, 28);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.buttonWidth, 24);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.buttonHeight, 20);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.buttonRadius, 4.5);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.fontSize, 13);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.fontWeight, 510);
  assert.equal(FIGMA_COMBO_BOX_DIMENSIONS.chevronFontSize, 11);

  assert.equal(FIGMA_COMBO_BOX_COLORS.light.buttonBg, 'rgba(0, 0, 0, 0.08)');
  assert.equal(FIGMA_COMBO_BOX_DEFAULTS.value, 'Value');
  assert.equal(FIGMA_COMBO_BOX_DEFAULTS.width, 100);
});

test('Combo Box filtering, keyboard highlight cycling, and option CRUD enforce invariants', () => {
  assert.equal(clampComboBoxWidth(40), 88);
  assert.equal(clampComboBoxWidth(999), 360);

  const filtered = filterComboBoxOptions(DEFAULT_COMBO_BOX_OPTIONS, 'exp', true);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].label, 'Expanded');

  const unfiltered = filterComboBoxOptions(DEFAULT_COMBO_BOX_OPTIONS, 'exp', false);
  assert.equal(unfiltered.length, DEFAULT_COMBO_BOX_OPTIONS.length);

  const sparse = [
    { id: '1', label: 'First' },
    { id: '2', label: 'Disabled', disabled: true },
    { id: '3', label: 'Third' },
  ];
  assert.equal(resolveNextHighlightIndex(0, 'next', sparse), 2);
  assert.equal(resolveNextHighlightIndex(2, 'next', sparse), 0);
  assert.equal(resolveNextHighlightIndex(0, 'prev', sparse), 2);

  const added = addComboBoxOption(DEFAULT_COMBO_BOX_OPTIONS);
  assert.equal(added.length, DEFAULT_COMBO_BOX_OPTIONS.length + 1);

  const updated = updateComboBoxOption(added, added[0].id, { label: 'Primary' });
  assert.equal(updated[0].label, 'Primary');

  const moved = moveComboBoxOption(updated, updated[1].id, 'up');
  assert.equal(moved[0].id, updated[1].id);

  // Protect minimum 2 options
  const two = updated.slice(0, 2);
  assert.equal(removeComboBoxOption(two, two[0].id).length, 2);
});

test('generateComboBoxJsx and generateComboBoxCssTokens emit accurate code', () => {
  const jsxDefault = generateComboBoxJsx({ ...FIGMA_COMBO_BOX_DEFAULTS });
  assert.match(jsxDefault, /import \{ ComboBox \} from 'slightly-ios';/);
  assert.match(jsxDefault, /useState\("Value"\)/);
  assert.doesNotMatch(jsxDefault, /width=/);

  const jsxCustom = generateComboBoxJsx({
    ...FIGMA_COMBO_BOX_DEFAULTS,
    mode: 'dark',
    width: 220,
    menuSurface: 'solid',
    filterable: false,
    disabled: true,
  });
  assert.match(jsxCustom, /mode="dark"/);
  assert.match(jsxCustom, /width=\{220\}/);
  assert.match(jsxCustom, /menuSurface="solid"/);
  assert.match(jsxCustom, /filterable=\{false\}/);
  assert.match(jsxCustom, /disabled/);

  const cssDark = generateComboBoxCssTokens({
    ...FIGMA_COMBO_BOX_DEFAULTS,
    mode: 'dark',
    width: 200,
  });
  assert.match(cssDark, /Figma Node 63:1669/);
  assert.match(cssDark, /--si-combobox-width: 200px;/);
  assert.match(cssDark, /--si-combobox-button-width: 24px;/);
  assert.match(cssDark, /--si-combobox-button-radius: 4.5px;/);
});
