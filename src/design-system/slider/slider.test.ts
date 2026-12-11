import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIGMA_SLIDER_DEFAULTS,
  clampSliderValue,
  generateSliderCssTokens,
  generateSliderJsx,
  sliderValueToPercent,
  snapSliderValue,
} from './sliderTokens.ts';

test('Slider Figma defaults match Slightly iOS node 50:1372 specification', () => {
  assert.equal(FIGMA_SLIDER_DEFAULTS.width, 400);
  assert.equal(FIGMA_SLIDER_DEFAULTS.value, 0);
  assert.equal(FIGMA_SLIDER_DEFAULTS.state, 'idle');
  assert.equal(FIGMA_SLIDER_DEFAULTS.showTicks, true);
  assert.equal(FIGMA_SLIDER_DEFAULTS.tickCount, 5);
  assert.equal(FIGMA_SLIDER_DEFAULTS.showSymbols, true);
  assert.equal(FIGMA_SLIDER_DEFAULTS.showSeparator, true);
});

test('clampSliderValue and snapSliderValue quantize continuous and tick-snapped values', () => {
  assert.equal(clampSliderValue(-10, 0, 100), 0);
  assert.equal(clampSliderValue(150, 0, 100), 100);
  assert.equal(clampSliderValue(Number.NaN, 10, 50), 10);

  // Continuous step snapping
  assert.equal(snapSliderValue(33.4, 0, 100, 5, false, 5), 35);
  // 5-tick quantization (0, 25, 50, 75, 100)
  assert.equal(snapSliderValue(37, 0, 100, 1, true, 5), 25);
  assert.equal(snapSliderValue(64, 0, 100, 1, true, 5), 75);
  assert.equal(sliderValueToPercent(50, 0, 100), 50);
});

test('generateSliderJsx omits Figma defaults and includes custom overrides', () => {
  const defaultCode = generateSliderJsx(FIGMA_SLIDER_DEFAULTS);
  assert.match(defaultCode, /import \{ Slider \} from 'slightly-ios';/);
  assert.doesNotMatch(defaultCode, /mode="dark"/);
  assert.doesNotMatch(defaultCode, /showTicks=\{false\}/);

  const customCode = generateSliderJsx({
    ...FIGMA_SLIDER_DEFAULTS,
    mode: 'dark',
    value: 75,
    state: 'active',
    snapToTicks: true,
    accent: 'green',
    showSymbols: false,
  });
  assert.match(customCode, /useState\(75\)/);
  assert.match(customCode, /mode="dark"/);
  assert.match(customCode, /state="active"/);
  assert.match(customCode, /snapToTicks/);
  assert.match(customCode, /accent="green"/);
  assert.match(customCode, /showSymbols=\{false\}/);
});

test('generateSliderCssTokens adapts colors for light and dark modes', () => {
  const lightCss = generateSliderCssTokens(FIGMA_SLIDER_DEFAULTS);
  assert.match(lightCss, /--si-slider-width: 400px;/);
  assert.match(lightCss, /--si-slider-knob-w: 38px;/);
  assert.match(lightCss, /--si-slider-track-fill: #007AFF;/);

  const darkCss = generateSliderCssTokens({
    ...FIGMA_SLIDER_DEFAULTS,
    mode: 'dark',
    accent: 'orange',
  });
  assert.match(darkCss, /--si-slider-track-fill: #FF9F0A;/);
  assert.match(darkCss, /rgba\(235, 235, 245, 0\.6\)/);
});
