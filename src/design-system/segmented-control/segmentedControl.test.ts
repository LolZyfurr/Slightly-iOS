import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIGMA_SEGMENTED_CONTROL_COLORS,
  FIGMA_SEGMENTED_CONTROL_DEFAULTS,
  SEGMENTED_CONTROL_SIZE_METRICS,
  addSegmentOption,
  clampSegmentWidth,
  generateSegmentedControlCssTokens,
  generateSegmentedControlJsx,
  moveSegmentOption,
  removeSegmentOption,
  resolveSegmentIndexFromRatio,
  setSegmentCount,
  updateSegmentOption,
} from './segmentedControlTokens.ts';

test('Segmented Control Figma defaults match Slightly iOS node 56:2483 specification', () => {
  assert.equal(FIGMA_SEGMENTED_CONTROL_DEFAULTS.width, 370);
  assert.equal(FIGMA_SEGMENTED_CONTROL_DEFAULTS.size, 'large');
  assert.equal(FIGMA_SEGMENTED_CONTROL_DEFAULTS.options.length, 5);

  const large = SEGMENTED_CONTROL_SIZE_METRICS.large;
  assert.equal(large.height, 50);
  assert.equal(large.padding, 2);
  assert.equal(large.gap, 4);
  assert.equal(large.pillHeight, 46);
  assert.equal(large.fontSize, 13.33);
  assert.equal(large.lineHeight, 18);
  assert.equal(large.letterSpacing, -0.08);

  assert.equal(FIGMA_SEGMENTED_CONTROL_COLORS.light.trackFill, 'rgba(118, 118, 128, 0.12)');
  assert.equal(FIGMA_SEGMENTED_CONTROL_COLORS.light.selectedFill, '#FFFFFF');
  assert.equal(FIGMA_SEGMENTED_CONTROL_COLORS.light.selectedShadow, '0 2px 20px rgba(0, 0, 0, 0.06)');
  assert.equal(FIGMA_SEGMENTED_CONTROL_COLORS.light.labelPrimary, '#000000');
});

test('Segment count and CRUD helpers enforce 2-6 bounds and preserve valid selection', () => {
  const shrunk = setSegmentCount(FIGMA_SEGMENTED_CONTROL_DEFAULTS.options, 3, 'seg-5');
  assert.equal(shrunk.options.length, 3);
  assert.equal(shrunk.value, 'seg-1');

  const grown = setSegmentCount(shrunk.options, 6, 'seg-2');
  assert.equal(grown.options.length, 6);
  assert.equal(grown.value, 'seg-2');

  const capped = addSegmentOption(grown.options);
  assert.equal(capped.length, 6);

  const renamed = updateSegmentOption(shrunk.options, 'seg-2', { label: 'Optics' });
  assert.equal(renamed[1].label, 'Optics');

  const moved = moveSegmentOption(renamed, 'seg-2', 'up');
  assert.equal(moved[0].id, 'seg-2');

  const twoOnly = setSegmentCount(moved, 2, 'seg-2');
  const cannotShrinkBelowTwo = removeSegmentOption(twoOnly.options, 'seg-2', 'seg-2');
  assert.equal(cannotShrinkBelowTwo.options.length, 2);
});

test('resolveSegmentIndexFromRatio and clampSegmentWidth handle boundaries safely', () => {
  assert.equal(clampSegmentWidth(Number.NaN), 370);
  assert.equal(clampSegmentWidth(100), 200);
  assert.equal(clampSegmentWidth(999), 540);

  assert.equal(resolveSegmentIndexFromRatio(-0.2, 5), 0);
  assert.equal(resolveSegmentIndexFromRatio(0.05, 5), 0);
  assert.equal(resolveSegmentIndexFromRatio(0.5, 5), 2);
  assert.equal(resolveSegmentIndexFromRatio(1.2, 5), 4);
});

test('generateSegmentedControlJsx and generateSegmentedControlCssTokens emit accurate code', () => {
  const jsx = generateSegmentedControlJsx({
    ...FIGMA_SEGMENTED_CONTROL_DEFAULTS,
    size: 'medium',
    mode: 'dark',
    surface: 'glass',
    enabled: false,
  });
  assert.ok(jsx.includes('size="medium"'));
  assert.ok(jsx.includes('mode="dark"'));
  assert.ok(jsx.includes('surface="glass"'));
  assert.ok(jsx.includes('disabled'));

  const css = generateSegmentedControlCssTokens(FIGMA_SEGMENTED_CONTROL_DEFAULTS);
  assert.ok(css.includes('--si-seg-height: 50px;'));
  assert.ok(css.includes('--si-seg-track-fill: rgba(118, 118, 128, 0.12);'));
  assert.ok(css.includes('--si-seg-weight-selected: 590;'));
  assert.ok(css.includes('--si-seg-weight-idle: 510;'));
});
