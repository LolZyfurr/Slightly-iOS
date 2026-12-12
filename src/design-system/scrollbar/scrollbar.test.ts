import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FIGMA_SCROLLBAR_ARCHETYPES,
  FIGMA_SCROLLBAR_COLORS,
  FIGMA_SCROLLBAR_DEFAULTS,
  FIGMA_SCROLLBAR_DIMENSIONS,
  clampScrollbarLength,
  clampScrollbarPageScale,
  clampScrollbarProgress,
  computeScrollbarGeometry,
  formatScrollbarPageLabel,
  formatScrollbarPositionLabel,
  generateScrollbarCssTokens,
  generateScrollbarJsx,
  resolveScrollbarProgressFromPointer,
} from './scrollbarTokens';

test('Scrollbar Figma defaults match nodes 63:476 (Vertical) and 63:472 (Horizontal)', () => {
  assert.equal(FIGMA_SCROLLBAR_DIMENSIONS.laneThickness, 12);
  assert.equal(FIGMA_SCROLLBAR_DIMENSIONS.insetPadding, 3);
  assert.equal(FIGMA_SCROLLBAR_DIMENSIONS.thumbThickness, 6);
  assert.equal(FIGMA_SCROLLBAR_DIMENSIONS.defaultLength, 64);
  assert.equal(FIGMA_SCROLLBAR_DIMENSIONS.cornerRadius, 1000);
  assert.equal(FIGMA_SCROLLBAR_COLORS.light.thumb, 'rgba(0, 0, 0, 0.5)');

  assert.equal(FIGMA_SCROLLBAR_DEFAULTS.orientation, 'vertical');
  assert.equal(FIGMA_SCROLLBAR_DEFAULTS.length, 64);
  assert.equal(FIGMA_SCROLLBAR_DEFAULTS.pageScale, 2);
  assert.equal(FIGMA_SCROLLBAR_DEFAULTS.progress, 0);

  const vertGeom = computeScrollbarGeometry(64, 2, 0);
  assert.equal(vertGeom.outerLength, 64);
  assert.equal(vertGeom.innerTrackLength, 58);
  assert.equal(vertGeom.thumbLength, 29);
  assert.equal(vertGeom.maxThumbOffset, 29);
  assert.equal(vertGeom.thumbOffset, 0);

  assert.equal(FIGMA_SCROLLBAR_ARCHETYPES['vertical-63-476'].figmaNodeId, '63:476');
  assert.equal(FIGMA_SCROLLBAR_ARCHETYPES['horizontal-63-472'].figmaNodeId, '63:472');
});

test('Scrollbar clamping, geometry scaling, and pointer-to-progress math behave deterministically', () => {
  assert.equal(clampScrollbarLength(10), 40);
  assert.equal(clampScrollbarLength(999), 480);
  assert.equal(clampScrollbarPageScale(0.5), 1.1);
  assert.equal(clampScrollbarPageScale(15), 8);
  assert.equal(clampScrollbarProgress(-0.4), 0);
  assert.equal(clampScrollbarProgress(1.8), 1);

  const scaled = computeScrollbarGeometry(186, 3, 1);
  assert.equal(scaled.innerTrackLength, 180);
  assert.equal(scaled.thumbLength, 60);
  assert.equal(scaled.thumbOffset, 120);

  // Pointer at start vs middle vs end along innerTrack=58 with thumbLength=29
  assert.equal(resolveScrollbarProgressFromPointer(0, 58, 29, 14.5), 0);
  assert.equal(resolveScrollbarProgressFromPointer(29, 58, 29, 14.5), 0.5);
  assert.equal(resolveScrollbarProgressFromPointer(58, 58, 29, 14.5), 1);

  assert.equal(formatScrollbarPageLabel('vertical', 2), 'x 2');
  assert.equal(formatScrollbarPageLabel('horizontal', 2), '200%');
  assert.equal(formatScrollbarPositionLabel('vertical', 0), 'Top');
  assert.equal(formatScrollbarPositionLabel('vertical', 0.5), 'Middle');
  assert.equal(formatScrollbarPositionLabel('vertical', 1), 'Bottom');
  assert.equal(formatScrollbarPositionLabel('horizontal', 0), 'Leading');
  assert.equal(formatScrollbarPositionLabel('horizontal', 1), 'Trailing');
});

test('generateScrollbarJsx and generateScrollbarCssTokens emit exact variants', () => {
  const jsxDefault = generateScrollbarJsx({ ...FIGMA_SCROLLBAR_DEFAULTS });
  assert.match(jsxDefault, /import \{ Scrollbar \} from 'slightly-ios';/);
  assert.doesNotMatch(jsxDefault, /orientation="horizontal"/);

  const jsxHorizontal = generateScrollbarJsx({
    ...FIGMA_SCROLLBAR_DEFAULTS,
    orientation: 'horizontal',
    mode: 'dark',
    length: 200,
    pageScale: 3,
    progress: 0.5,
    appearance: 'track',
    expandOnHover: true,
  });
  assert.match(jsxHorizontal, /orientation="horizontal"/);
  assert.match(jsxHorizontal, /mode="dark"/);
  assert.match(jsxHorizontal, /length=\{200\}/);
  assert.match(jsxHorizontal, /pageScale=\{3\}/);
  assert.match(jsxHorizontal, /appearance="track"/);
  assert.match(jsxHorizontal, /expandOnHover/);

  const cssHorizontal = generateScrollbarCssTokens({
    ...FIGMA_SCROLLBAR_DEFAULTS,
    orientation: 'horizontal',
    mode: 'dark',
    appearance: 'track',
  });
  assert.match(cssHorizontal, /Figma Node 63:472/);
  assert.match(cssHorizontal, /--si-scrollbar-lane-thickness: 12px;/);
  assert.match(cssHorizontal, /--si-scrollbar-thumb-length: 29px;/);
  assert.match(cssHorizontal, /--si-scrollbar-thumb: rgba\(255, 255, 255, 0\.5\);/);
});
