import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIGMA_TOGGLE_SWITCH_DEFAULTS,
  generateToggleSwitchCssTokens,
  generateToggleSwitchJsx,
  resolveToggleNextChecked,
} from './toggleSwitchTokens.ts';

test('Toggle Switch Figma defaults match Slightly iOS node 50:1442 specification', () => {
  assert.equal(FIGMA_TOGGLE_SWITCH_DEFAULTS.mode, 'light');
  assert.equal(FIGMA_TOGGLE_SWITCH_DEFAULTS.checked, true);
  assert.equal(FIGMA_TOGGLE_SWITCH_DEFAULTS.enabled, true);
  assert.equal(FIGMA_TOGGLE_SWITCH_DEFAULTS.state, 'idle');
  assert.equal(FIGMA_TOGGLE_SWITCH_DEFAULTS.showAxLabel, false);
  assert.equal(FIGMA_TOGGLE_SWITCH_DEFAULTS.accent, 'green');
});

test('resolveToggleNextChecked toggles when enabled and blocks when disabled', () => {
  assert.equal(resolveToggleNextChecked(true, true), false);
  assert.equal(resolveToggleNextChecked(false, true), true);
  assert.equal(resolveToggleNextChecked(false, true, false), false);
  assert.equal(resolveToggleNextChecked(true, false), true);
  assert.equal(resolveToggleNextChecked(false, false, true), false);
});

test('generateToggleSwitchJsx omits defaults and emits non-default props', () => {
  const defaultCode = generateToggleSwitchJsx(FIGMA_TOGGLE_SWITCH_DEFAULTS);
  assert.match(defaultCode, /import \{ ToggleSwitch \} from 'slightly-ios';/);
  assert.match(defaultCode, /useState\(true\)/);
  assert.doesNotMatch(defaultCode, /showAxLabel/);
  assert.doesNotMatch(defaultCode, /disabled/);

  const customCode = generateToggleSwitchJsx({
    ...FIGMA_TOGGLE_SWITCH_DEFAULTS,
    mode: 'dark',
    checked: false,
    enabled: false,
    state: 'active',
    showAxLabel: true,
    accent: 'blue',
  });
  assert.match(customCode, /useState\(false\)/);
  assert.match(customCode, /mode="dark"/);
  assert.match(customCode, /disabled/);
  assert.match(customCode, /state="active"/);
  assert.match(customCode, /showAxLabel/);
  assert.match(customCode, /accent="blue"/);
});

test('generateToggleSwitchCssTokens switches accent and track colors across modes', () => {
  const lightCss = generateToggleSwitchCssTokens(FIGMA_TOGGLE_SWITCH_DEFAULTS);
  assert.match(lightCss, /--si-toggle-w: 64px;/);
  assert.match(lightCss, /--si-toggle-h: 28px;/);
  assert.match(lightCss, /--si-toggle-knob-w: 38px;/);
  assert.match(lightCss, /--si-toggle-on-bg: #34C759;/);

  const darkCss = generateToggleSwitchCssTokens({
    ...FIGMA_TOGGLE_SWITCH_DEFAULTS,
    mode: 'dark',
  });
  assert.match(darkCss, /--si-toggle-on-bg: #30D158;/);
});
