import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIGMA_SEARCH_BAR_ARCHETYPES,
  FIGMA_SEARCH_BAR_DEFAULTS,
  FIGMA_SEARCH_BAR_GLASS_DEFAULTS,
  SEARCH_BAR_TOKEN_CATALOG,
  SEARCH_BAR_VARIANT_METRICS,
  clampSearchBarWidth,
  generateSearchBarCssTokens,
  generateSearchBarJsx,
  resolveSearchBarTotalWidth,
} from './searchBarTokens';

test('Search Bar Figma variants match nodes 63:2162, 63:2122, 63:2184, and 63:2191', () => {
  assert.equal(FIGMA_SEARCH_BAR_DEFAULTS.variant, 'accessory');
  assert.equal(FIGMA_SEARCH_BAR_DEFAULTS.width, 330);
  assert.equal(FIGMA_SEARCH_BAR_GLASS_DEFAULTS.frost, 6);
  assert.equal(FIGMA_SEARCH_BAR_GLASS_DEFAULTS.depth, 30);

  const acc = SEARCH_BAR_VARIANT_METRICS.accessory;
  assert.equal(acc.figmaNodeId, '63:2162');
  assert.equal(acc.height, 48);
  assert.equal(acc.doneSize, 48);
  assert.equal(acc.doneGap, 8);
  assert.equal(acc.fontSize, 17);
  assert.equal(acc.usesGlass, true);

  const sidebar = SEARCH_BAR_VARIANT_METRICS.sidebar;
  assert.equal(sidebar.figmaNodeId, '63:2122');
  assert.equal(sidebar.defaultWidth, 200);
  assert.equal(sidebar.height, 44);
  assert.equal(sidebar.paddingLeft, 11);
  assert.equal(sidebar.letterSpacing, -0.08);
  assert.equal(sidebar.usesGlass, false);

  const toolbar = SEARCH_BAR_VARIANT_METRICS['toolbar-glass'];
  assert.equal(toolbar.figmaNodeId, '63:2184');
  assert.equal(toolbar.defaultWidth, 130);
  assert.equal(toolbar.height, 36);
  assert.equal(toolbar.fontSize, 13);
  assert.equal(toolbar.fontWeight, 510);
  assert.equal(toolbar.usesGlass, true);

  const compact = SEARCH_BAR_VARIANT_METRICS.compact;
  assert.equal(compact.figmaNodeId, '63:2191');
  assert.equal(compact.defaultWidth, 120);
  assert.equal(compact.height, 24);
  assert.equal(compact.paddingLeft, 8);
  assert.equal(compact.itemSpacing, 2);

  assert.equal(Object.keys(FIGMA_SEARCH_BAR_ARCHETYPES).length, 4);
  assert.equal(SEARCH_BAR_TOKEN_CATALOG.length, 6);
});

test('Search Bar width clamping and total accessory bar geometry compute deterministically', () => {
  assert.equal(clampSearchBarWidth(90, 'accessory'), 180);
  assert.equal(clampSearchBarWidth(700, 'accessory'), 460);
  assert.equal(clampSearchBarWidth(Number.NaN, 'compact'), 120);

  // 330px field + 8px gap + 48px Done orb = 386px
  assert.equal(resolveSearchBarTotalWidth(330, 'accessory', true), 386);
  assert.equal(resolveSearchBarTotalWidth(330, 'accessory', false), 330);
  assert.equal(resolveSearchBarTotalWidth(200, 'sidebar', true), 200);
});

test('generateSearchBarJsx and generateSearchBarCssTokens emit accurate variant output', () => {
  const defaultJsx = generateSearchBarJsx({ ...FIGMA_SEARCH_BAR_DEFAULTS });
  assert.ok(defaultJsx.includes('<SearchBar'));
  assert.ok(defaultJsx.includes('variant="accessory"'));
  assert.ok(!defaultJsx.includes('mode="light"'));

  const compactDarkJsx = generateSearchBarJsx({
    ...FIGMA_SEARCH_BAR_DEFAULTS,
    variant: 'compact',
    mode: 'dark',
    width: 180,
    placeholder: 'Filter tokens...',
  });
  assert.ok(compactDarkJsx.includes('variant="compact"'));
  assert.ok(compactDarkJsx.includes('mode="dark"'));
  assert.ok(compactDarkJsx.includes('width={180}'));
  assert.ok(compactDarkJsx.includes('placeholder="Filter tokens..."'));

  const css = generateSearchBarCssTokens({
    ...FIGMA_SEARCH_BAR_DEFAULTS,
    variant: 'sidebar',
    width: 200,
    mode: 'dark',
  });
  assert.ok(css.includes('Figma Node 63:2122'));
  assert.ok(css.includes('--si-search-height: 44px;'));
  assert.ok(css.includes('--si-search-sidebar-fill: rgba(120, 120, 128, 0.3);'));
});
