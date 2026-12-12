import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIGMA_WINDOW_COLORS,
  FIGMA_WINDOW_DEFAULTS,
  FIGMA_WINDOW_DIMENSIONS,
  clampWindowHeight,
  clampWindowRadius,
  clampWindowWidth,
  computeScrollbarThumbMetrics,
  generateWindowCssTokens,
  generateWindowJsx,
} from './windowTokens.ts';

test('Window Figma defaults match Slightly iOS node 56:5129 specification', () => {
  assert.equal(FIGMA_WINDOW_DIMENSIONS.width, 840);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.height, 400);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.cornerRadius, 16);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.titleBarHeight, 32);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.trafficLightSize, 14);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.trafficLightGap, 9);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.contentPadding, 20);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.scrollbarTrackWidth, 12);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.scrollbarThumbWidth, 6);
  assert.equal(FIGMA_WINDOW_DIMENSIONS.scrollEdgeBlurPx, 6);

  assert.equal(FIGMA_WINDOW_COLORS.light.windowBackground, '#FFFFFF');
  assert.equal(FIGMA_WINDOW_COLORS.light.titleBarFill, 'rgba(255, 255, 255, 0.85)');
  assert.equal(FIGMA_WINDOW_COLORS.light.scrollbarThumb, 'rgba(0, 0, 0, 0.5)');
  assert.equal(FIGMA_WINDOW_DEFAULTS.title, 'Title');
  assert.equal(FIGMA_WINDOW_DEFAULTS.active, true);
  assert.equal(FIGMA_WINDOW_DEFAULTS.windowType, 'default-title');
});

test('Window sizing is unclamped by default and honors optional custom clamp bounds', () => {
  assert.equal(clampWindowWidth(Number.NaN), 840);
  assert.equal(clampWindowWidth(120), 120);
  assert.equal(clampWindowWidth(1900), 1900);
  assert.equal(clampWindowWidth(120, { min: 280, max: 1400 }), 280);
  assert.equal(clampWindowWidth(1900, { min: 280, max: 1400 }), 1400);

  assert.equal(clampWindowHeight(Number.NaN), 400);
  assert.equal(clampWindowHeight(90), 90);
  assert.equal(clampWindowHeight(1200), 1200);
  assert.equal(clampWindowHeight(90, { min: 200, max: 900 }), 200);
  assert.equal(clampWindowHeight(1200, { min: 200, max: 900 }), 900);

  assert.equal(clampWindowRadius(-4), 0);
  assert.equal(clampWindowRadius(64), 32);

  const noOverflow = computeScrollbarThumbMetrics(0, 300, 300, 288);
  assert.equal(noOverflow.visible, false);

  const atTop = computeScrollbarThumbMetrics(0, 600, 300, 300);
  assert.equal(atTop.visible, true);
  assert.equal(atTop.thumbHeight, 150);
  assert.equal(atTop.thumbTop, 0);

  const atBottom = computeScrollbarThumbMetrics(300, 600, 300, 300);
  assert.equal(atBottom.thumbTop, 150);
});

test('generateWindowJsx and generateWindowCssTokens emit Electron-ready code and custom bounds', () => {
  const jsx = generateWindowJsx({
    ...FIGMA_WINDOW_DEFAULTS,
    title: 'Slightly iOS Studio',
    showSubtitle: true,
    subtitle: 'Workspace',
    edited: true,
    showSymbol: true,
    symbol: 'layers',
    mode: 'dark',
    windowType: 'sidebar',
    surface: 'glass',
    width: 1600,
    height: 920,
    clampEnabled: true,
    sizeBounds: { minWidth: 400, maxWidth: 1440, minHeight: 240, maxHeight: 900 },
  });
  assert.ok(jsx.includes('title="Slightly iOS Studio"'));
  assert.ok(jsx.includes('showSubtitle'));
  assert.ok(jsx.includes('edited'));
  assert.ok(jsx.includes('showSymbol'));
  assert.ok(jsx.includes('windowType="sidebar"'));
  assert.ok(jsx.includes('surface="glass"'));
  assert.ok(jsx.includes('width={1440}'));
  assert.ok(jsx.includes('height={900}'));
  assert.ok(jsx.includes('sizeBounds={{ minWidth: 400, maxWidth: 1440, minHeight: 240, maxHeight: 900 }}'));
  assert.ok(jsx.includes('electronDragRegion'));

  const css = generateWindowCssTokens({
    ...FIGMA_WINDOW_DEFAULTS,
    width: 1600,
    height: 920,
    clampEnabled: true,
    sizeBounds: { minWidth: 400, maxWidth: 1440, minHeight: 240, maxHeight: 900 },
  });
  assert.ok(css.includes('--si-window-width: 1440px;'));
  assert.ok(css.includes('--si-window-max-width: 1440px;'));
  assert.ok(css.includes('--si-window-radius: 16px;'));
  assert.ok(css.includes('--si-window-titlebar-blur: 6px;'));
  assert.ok(css.includes('--si-window-scrollbar-thumb: rgba(0, 0, 0, 0.5);'));
});
