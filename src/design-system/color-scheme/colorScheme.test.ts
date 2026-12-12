import assert from 'node:assert/strict';
import test from 'node:test';
import {
  COLOR_SCHEME_TOKEN_CATALOG,
  FIGMA_COLOR_SCHEME_DEFAULTS,
  FIGMA_COLOR_SCHEME_FRAME_ID,
  FIGMA_COLOR_SCHEME_GROUPS,
  FIGMA_COLOR_SCHEME_PALETTE,
  FIGMA_COLOR_SCHEME_TOKENS,
  clampColorSchemeSwatchSize,
  computeContrastRatio,
  filterColorSchemeTokens,
  formatColorTokenValue,
  generateColorSchemeCssVariables,
  generateColorSchemeJsx,
  getColorSchemeToken,
  getWcagGrade,
  resolveColorSchemeValue,
} from './colorSchemeTokens.ts';

test('Color Scheme Figma catalog includes all 15 groups and 59 variables from node 63:3754', () => {
  assert.equal(FIGMA_COLOR_SCHEME_FRAME_ID, '63:3754');
  assert.equal(FIGMA_COLOR_SCHEME_GROUPS.length, 15);
  assert.equal(FIGMA_COLOR_SCHEME_TOKENS.length, 59);
  assert.equal(COLOR_SCHEME_TOKEN_CATALOG.length, 59);

  const accents = filterColorSchemeTokens('', 'accents');
  assert.equal(accents.length, 12);

  const red = getColorSchemeToken('accents-red');
  assert.equal(red.lightHex, '#FF383C');
  assert.equal(red.figmaNodeId, '63:3695');
  assert.equal(red.figmaVariableId, '13276:58');

  const blue = getColorSchemeToken('Accents/Blue');
  assert.equal(blue.lightHex, '#0088FF');
  assert.equal(blue.darkHex, '#0A84FF');

  const fillSecondary = getColorSchemeToken('fills-secondary');
  assert.equal(fillSecondary.lightCss, 'rgba(120, 120, 128, 0.16)');

  const link = getColorSchemeToken('kit-link');
  assert.equal(link.lightHex, '#98CCFF');
  assert.equal(link.figmaVariableId, '12492:100');
});

test('Structured palette exposes exact Light and Dark values across groups', () => {
  assert.equal(FIGMA_COLOR_SCHEME_PALETTE.light.accents.green, 'rgb(52, 199, 89)');
  assert.equal(FIGMA_COLOR_SCHEME_PALETTE.dark.accents.green, 'rgb(48, 209, 88)');
  assert.equal(FIGMA_COLOR_SCHEME_PALETTE.light.backgrounds.secondary, 'rgb(242, 242, 247)');
  assert.equal(FIGMA_COLOR_SCHEME_PALETTE.dark.backgrounds.primary, 'rgb(0, 0, 0)');
  assert.equal(FIGMA_COLOR_SCHEME_PALETTE.light.labels.secondary, 'rgba(60, 60, 67, 0.6)');
  assert.equal(
    FIGMA_COLOR_SCHEME_PALETTE.light.miscellaneous.sidebarBgActive,
    'rgb(218, 230, 242)'
  );
});

test('Color formatting, swatch clamping, and WCAG contrast compositing work accurately', () => {
  assert.equal(clampColorSchemeSwatchSize(Number.NaN), 72);
  assert.equal(clampColorSchemeSwatchSize(12), 48);
  assert.equal(clampColorSchemeSwatchSize(200), 112);

  const blue = getColorSchemeToken('accents-blue');
  assert.equal(resolveColorSchemeValue(blue, 'light'), 'rgb(0, 136, 255)');
  assert.equal(formatColorTokenValue(blue, 'light', 'hex'), '#0088FF');
  assert.equal(formatColorTokenValue(blue, 'dark', 'hex'), '#0A84FF');
  assert.equal(formatColorTokenValue(blue, 'light', 'css-var'), 'var(--si-color-accents-blue)');

  const primaryLabel = getColorSchemeToken('labels-primary');
  const whiteBg = getColorSchemeToken('backgrounds-primary');
  const maxContrast = computeContrastRatio(primaryLabel.light, whiteBg.light);
  assert.equal(maxContrast, 21);
  assert.equal(getWcagGrade(maxContrast), 'AAA');

  const secondaryLabel = getColorSchemeToken('labels-secondary');
  const secondaryContrast = computeContrastRatio(secondaryLabel.light, whiteBg.light);
  assert.equal(secondaryContrast, 3.44);
  assert.equal(getWcagGrade(secondaryContrast), 'AA Large');

  const indigo = getColorSchemeToken('accents-indigo');
  const indigoContrast = computeContrastRatio(indigo.light, whiteBg.light);
  assert.ok(indigoContrast >= 4.5, `Expected >=4.5 contrast for Indigo, got ${indigoContrast}`);
  assert.equal(getWcagGrade(indigoContrast), 'AA');
});

test('filterColorSchemeTokens, generateColorSchemeCssVariables, and generateColorSchemeJsx emit accurate code', () => {
  const sidebarMatches = filterColorSchemeTokens('sidebar');
  assert.equal(sidebarMatches.length, 2);

  const css = generateColorSchemeCssVariables({ includeDarkBlock: true });
  assert.ok(css.includes('--si-color-accents-blue: rgb(0, 136, 255);'));
  assert.ok(css.includes('--si-color-bg-grouped-primary: rgb(242, 242, 247);'));
  assert.ok(css.includes('.dark, [data-theme="dark"]'));

  const jsx = generateColorSchemeJsx({
    ...FIGMA_COLOR_SCHEME_DEFAULTS,
    surface: 'glass',
    groupFilter: 'accents',
    format: 'rgba',
  });
  assert.ok(jsx.includes('ColorScheme'));
  assert.ok(jsx.includes('surface="glass"'));
  assert.ok(jsx.includes('group="accents"'));
  assert.ok(jsx.includes('format="rgba"'));
});
