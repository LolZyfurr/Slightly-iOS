import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUTTON_SIZE_METRICS,
  FIGMA_BUTTON_ARCHETYPES,
  FIGMA_BUTTON_DEFAULTS,
  FIGMA_BUTTON_GLASS_DEFAULTS,
  clampButtonLabel,
  generateButtonCssTokens,
  generateButtonJsx,
  isGlassButtonStyle,
  resolveButtonAccentColors,
} from './buttonTokens';

test('Button Figma defaults match nodes 61:964, 61:955, and 61:951 geometry', () => {
  assert.equal(FIGMA_BUTTON_DEFAULTS.label, 'Label');
  assert.equal(FIGMA_BUTTON_DEFAULTS.buttonStyle, 'glass-prominent');
  assert.equal(FIGMA_BUTTON_DEFAULTS.size, 'large');
  assert.equal(FIGMA_BUTTON_GLASS_DEFAULTS.frost, 6);

  assert.equal(BUTTON_SIZE_METRICS.large.height, 50);
  assert.equal(BUTTON_SIZE_METRICS.large.paddingX, 20);
  assert.equal(BUTTON_SIZE_METRICS.large.paddingY, 16);
  assert.equal(BUTTON_SIZE_METRICS.large.fontSize, 17);
  assert.equal(BUTTON_SIZE_METRICS.large.lineHeight, 18);
  assert.equal(BUTTON_SIZE_METRICS.large.fontWeight, 510);

  assert.equal(BUTTON_SIZE_METRICS.small.height, 28);
  assert.equal(BUTTON_SIZE_METRICS.small.paddingX, 10);
  assert.equal(BUTTON_SIZE_METRICS.small.paddingY, 4);
  assert.equal(BUTTON_SIZE_METRICS.small.gap, 3);
  assert.equal(BUTTON_SIZE_METRICS.small.fontSize, 15);
  assert.equal(BUTTON_SIZE_METRICS.small.lineHeight, 20);
  assert.equal(BUTTON_SIZE_METRICS.small.letterSpacing, -0.23);

  assert.equal(FIGMA_BUTTON_ARCHETYPES['content-area'].patch.label, 'Play');
});

test('Button accent, destructive, and glass style helpers resolve deterministically', () => {
  assert.equal(isGlassButtonStyle('glass-prominent'), true);
  assert.equal(isGlassButtonStyle('glass'), true);
  assert.equal(isGlassButtonStyle('bordered-prominent'), false);

  const blueLight = resolveButtonAccentColors('blue', false, 'light');
  assert.equal(blueLight.primary, '#0088FF');

  const destructiveLight = resolveButtonAccentColors('blue', true, 'light');
  assert.equal(destructiveLight.primary, 'rgb(255, 56, 60)');

  assert.equal(clampButtonLabel('   '), 'Label');
  assert.equal(clampButtonLabel('Continue'), 'Continue');
});

test('generateButtonJsx and generateButtonCssTokens emit accurate code for custom variants', () => {
  const jsxDefault = generateButtonJsx({ ...FIGMA_BUTTON_DEFAULTS });
  assert.match(jsxDefault, /import \{ Button \} from 'slightly-ios';/);
  assert.match(jsxDefault, /label="Label"/);
  assert.doesNotMatch(jsxDefault, /buttonStyle=/);

  const jsxContentArea = generateButtonJsx({
    ...FIGMA_BUTTON_DEFAULTS,
    label: 'Play',
    symbol: 'play',
    buttonStyle: 'bordered-prominent',
    size: 'small',
    labelStyle: 'title-and-icon',
    destructive: true,
    enabled: false,
  });
  assert.match(jsxContentArea, /buttonStyle="bordered-prominent"/);
  assert.match(jsxContentArea, /size="small"/);
  assert.match(jsxContentArea, /labelStyle="title-and-icon"/);
  assert.match(jsxContentArea, /destructive/);
  assert.match(jsxContentArea, /disabled/);

  const cssSmall = generateButtonCssTokens({
    ...FIGMA_BUTTON_DEFAULTS,
    size: 'small',
    buttonStyle: 'bordered-prominent',
    labelStyle: 'title-and-icon',
  });
  assert.match(cssSmall, /--si-button-height: 28px;/);
  assert.match(cssSmall, /--si-button-px: 10px;/);
  assert.match(cssSmall, /--si-button-gap: 3px;/);
  assert.match(cssSmall, /--si-button-glass-frost: 6px;/);
});

test('Button generateButtonJsx supports customIcon SVG/text alongside preset symbol mode', () => {
  const jsxSvg = generateButtonJsx({
    ...FIGMA_BUTTON_DEFAULTS,
    label: 'Boost',
    labelStyle: 'title-and-icon',
    iconSource: 'custom',
    customIcon: '<svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  });
  assert.match(jsxSvg, /customIcon=\{<svg viewBox="0 0 24 24"/);
  assert.doesNotMatch(jsxSvg, /symbol=/);

  const jsxEmoji = generateButtonJsx({
    ...FIGMA_BUTTON_DEFAULTS,
    label: 'Launch',
    labelStyle: 'icon-only',
    iconSource: 'custom',
    customIcon: '🚀',
  });
  assert.match(jsxEmoji, /customIcon="🚀"/);

  const jsxPresetFallback = generateButtonJsx({
    ...FIGMA_BUTTON_DEFAULTS,
    symbol: 'sparkles',
    labelStyle: 'title-and-icon',
    iconSource: 'preset',
    customIcon: '🚀',
  });
  assert.match(jsxPresetFallback, /symbol="sparkles"/);
  assert.doesNotMatch(jsxPresetFallback, /customIcon=/);
});
