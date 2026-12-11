import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIGMA_TYPOGRAPHY_DEFAULTS,
  FIGMA_TYPOGRAPHY_SCALES,
  FIGMA_TYPOGRAPHY_STYLES,
  clampTypographyScaleFactor,
  filterTypographyStyles,
  formatLetterSpacing,
  generateTypographyCssTokens,
  generateTypographyJsx,
  getAvailableVariantsForScale,
  getTypographyCssStyle,
  getTypographyStyle,
  resolveTypographyColorValue,
  resolveVariantForScale,
} from './typographyTokens.ts';

test('Typography Figma catalog includes all 10 scales and 32 exact text styles from node 56:1822', () => {
  assert.equal(FIGMA_TYPOGRAPHY_SCALES.length, 10);
  assert.equal(FIGMA_TYPOGRAPHY_STYLES.length, 32);

  const largeTitleEmph = getTypographyStyle('large-title', 'emphasized');
  assert.equal(largeTitleEmph.fontSize, 34);
  assert.equal(largeTitleEmph.lineHeight, 41);
  assert.equal(largeTitleEmph.letterSpacing, 0.4);
  assert.equal(largeTitleEmph.fontWeight, 700);
  assert.equal(largeTitleEmph.figmaNodeId, '56:1952');

  const title3Emph = getTypographyStyle('title-3', 'emphasized');
  assert.equal(title3Emph.fontSize, 20);
  assert.equal(title3Emph.lineHeight, 25);
  assert.equal(title3Emph.letterSpacing, -0.45);
  assert.equal(title3Emph.fontWeight, 590);

  const bodyEmphItalic = getTypographyStyle('body', 'emphasized-italic');
  assert.equal(bodyEmphItalic.fontSize, 17);
  assert.equal(bodyEmphItalic.lineHeight, 22);
  assert.equal(bodyEmphItalic.letterSpacing, -0.43);
  assert.equal(bodyEmphItalic.fontWeight, 590);
  assert.equal(bodyEmphItalic.fontStyle, 'italic');

  const caption2 = getTypographyStyle('caption-2', 'regular');
  assert.equal(caption2.fontSize, 11);
  assert.equal(caption2.lineHeight, 13);
  assert.equal(caption2.letterSpacing, 0.06);
  assert.equal(caption2.fontWeight, 400);
});

test('Heading scales restrict to Regular/Emphasized and fall back safely when italic is requested', () => {
  assert.deepEqual(getAvailableVariantsForScale('large-title'), ['regular', 'emphasized']);
  assert.deepEqual(getAvailableVariantsForScale('title-3'), ['regular', 'emphasized']);
  assert.deepEqual(getAvailableVariantsForScale('body'), [
    'regular',
    'emphasized',
    'italic',
    'emphasized-italic',
  ]);

  assert.equal(resolveVariantForScale('title-1', 'italic'), 'regular');
  assert.equal(resolveVariantForScale('title-2', 'emphasized-italic'), 'emphasized');
  assert.equal(resolveVariantForScale('callout', 'emphasized-italic'), 'emphasized-italic');
});

test('getTypographyCssStyle scales dimensions cleanly and clamps out-of-range scaleFactor', () => {
  assert.equal(clampTypographyScaleFactor(Number.NaN), 1);
  assert.equal(clampTypographyScaleFactor(0.2), 0.75);
  assert.equal(clampTypographyScaleFactor(3.5), 1.5);

  const scaled = getTypographyCssStyle('body', 'emphasized-italic', {
    scaleFactor: 1.2,
    color: 'accent',
    mode: 'dark',
    tabularNums: true,
  });
  assert.equal(scaled.fontSize, '20.4px');
  assert.equal(scaled.lineHeight, '26.4px');
  assert.equal(scaled.fontWeight, 590);
  assert.equal(scaled.fontStyle, 'italic');
  assert.equal(scaled.color, '#0A84FF');
  assert.equal(scaled.fontVariantNumeric, 'tabular-nums');
  assert.equal(resolveTypographyColorValue('accent', 'light'), '#0088FF');
  assert.equal(formatLetterSpacing(0.4), '+0.4px');
  assert.equal(formatLetterSpacing(-0.43), '-0.43px');
  assert.equal(formatLetterSpacing(0), '0px');
});

test('filterTypographyStyles, generateTypographyJsx, and generateTypographyCssTokens produce accurate output', () => {
  const italics = filterTypographyStyles('', 'all', 'italic');
  assert.equal(italics.length, 6);

  const search17 = filterTypographyStyles('17px');
  assert.equal(search17.length, 4);
  assert.ok(search17.every((s) => s.scale === 'body'));

  const jsx = generateTypographyJsx({
    ...FIGMA_TYPOGRAPHY_DEFAULTS,
    scale: 'callout',
    variant: 'emphasized-italic',
    color: 'accent',
    tabularNums: true,
  });
  assert.ok(jsx.includes('scale="callout"'));
  assert.ok(jsx.includes('variant="emphasized-italic"'));
  assert.ok(jsx.includes('color="accent"'));
  assert.ok(jsx.includes('tabularNums'));

  const css = generateTypographyCssTokens({ scaleFactor: 1 });
  assert.ok(css.includes('--si-text-large-title-size: 34px;'));
  assert.ok(css.includes('--si-text-caption-2-tracking: 0.06px;'));
  assert.ok(css.includes('--si-font-weight-semibold: 590;'));
});
