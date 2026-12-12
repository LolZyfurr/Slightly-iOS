import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIGMA_TAB_BAR_DEFAULTS,
  FIGMA_TAB_BAR_GLASS_DEFAULTS,
  addTabItem,
  generateTabBarCssTokens,
  generateTabBarJsx,
  moveTabItem,
  removeTabItem,
  setTabBarCount,
  updateTabItem,
} from './tabBarTokens.ts';

test('Tab Bar Figma defaults match Slightly iOS nodes 50:1447 and 50:1672', () => {
  assert.equal(FIGMA_TAB_BAR_DEFAULTS.orientation, 'horizontal');
  assert.equal(FIGMA_TAB_BAR_DEFAULTS.type, 'default');
  assert.equal(FIGMA_TAB_BAR_DEFAULTS.minimized, false);
  assert.equal(FIGMA_TAB_BAR_DEFAULTS.items.length, 2);
  assert.equal(FIGMA_TAB_BAR_DEFAULTS.items[0].label, 'Tab 1');
  assert.equal(FIGMA_TAB_BAR_DEFAULTS.items[1].label, 'Tab 2');

  // Liquid Glass - Regular uses Frost = 6 (crisper than Medium = 16)
  assert.equal(FIGMA_TAB_BAR_GLASS_DEFAULTS.frost, 6);
  assert.equal(FIGMA_TAB_BAR_GLASS_DEFAULTS.refraction, 0.7);
  assert.equal(FIGMA_TAB_BAR_GLASS_DEFAULTS.depth, 30);
  assert.equal(FIGMA_TAB_BAR_GLASS_DEFAULTS.dispersion, 0.2);
});

test('Tab Bar count and item helpers enforce 2-5 bounds and preserve activeId safely', () => {
  const expanded = setTabBarCount(FIGMA_TAB_BAR_DEFAULTS.items, 4, 'tab-2');
  assert.equal(expanded.items.length, 4);
  assert.equal(expanded.activeId, 'tab-2');

  // Shrinking resets activeId to first item if previously active tab was trimmed
  const shrunk = setTabBarCount(expanded.items, 2, expanded.items[3].id);
  assert.equal(shrunk.items.length, 2);
  assert.equal(shrunk.activeId, 'tab-1');

  // Add, update, reorder, and clamp removal at minimum 2 tabs
  const added = addTabItem(FIGMA_TAB_BAR_DEFAULTS.items);
  assert.equal(added.length, 3);
  const renamed = updateTabItem(added, added[2].id, { label: 'Inbox', badge: '3' });
  assert.equal(renamed[2].label, 'Inbox');
  assert.equal(renamed[2].badge, '3');

  const moved = moveTabItem(renamed, renamed[2].id, 'up');
  assert.equal(moved[1].label, 'Inbox');

  const removed = removeTabItem(moved, moved[1].id, moved[1].id);
  assert.equal(removed.items.length, 2);
  assert.equal(removed.activeId, removed.items[0].id);

  // Removing below 2 tabs is blocked
  const guarded = removeTabItem(removed.items, removed.items[0].id, removed.activeId);
  assert.equal(guarded.items.length, 2);
});

test('generateTabBarJsx omits defaults and emits vertical/search/minimized overrides', () => {
  const defaultCode = generateTabBarJsx(FIGMA_TAB_BAR_DEFAULTS);
  assert.match(defaultCode, /import \{ TabBar \} from 'slightly-ios';/);
  assert.doesNotMatch(defaultCode, /orientation="vertical"/);
  assert.doesNotMatch(defaultCode, /minimized/);

  const customCode = generateTabBarJsx({
    ...FIGMA_TAB_BAR_DEFAULTS,
    orientation: 'vertical',
    mode: 'dark',
    type: 'search',
    minimized: true,
    glass: { ...FIGMA_TAB_BAR_GLASS_DEFAULTS, frost: 12 },
  });
  assert.match(customCode, /orientation="vertical"/);
  assert.match(customCode, /mode="dark"/);
  assert.match(customCode, /type="search"/);
  assert.match(customCode, /minimized/);
  assert.match(customCode, /frost: 12/);
  assert.match(customCode, /onSearchClick=/);
});

test('generateTabBarCssTokens emits exact Accents/Blue and Regular Frost tokens', () => {
  const lightCss = generateTabBarCssTokens(FIGMA_TAB_BAR_DEFAULTS);
  assert.match(lightCss, /--si-tab-selected-color: #0088FF;/);
  assert.match(lightCss, /--si-tab-glass-frost: 6px;/);
  assert.match(lightCss, /--si-tab-v-width: 48px;/);

  const darkCss = generateTabBarCssTokens({ ...FIGMA_TAB_BAR_DEFAULTS, mode: 'dark' });
  assert.match(darkCss, /--si-tab-selected-color: #0A84FF;/);
  assert.match(darkCss, /--si-tab-idle-color: #FFFFFF;/);
});

test('TabBar generateTabBarJsx supports per-item customIcon alongside preset icons', () => {
  const mixedCode = generateTabBarJsx({
    ...FIGMA_TAB_BAR_DEFAULTS,
    items: [
      { id: 'tab-1', label: 'Preset Tab', icon: 'home', iconSource: 'preset', customIcon: '★' },
      {
        id: 'tab-2',
        label: 'SVG Tab',
        icon: 'sparkles',
        iconSource: 'custom',
        customIcon: '<svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
      },
      { id: 'tab-3', label: 'Glyph Tab', customIcon: '★' },
    ],
  });

  assert.match(mixedCode, /id: "tab-1", label: "Preset Tab", icon: "home"/);
  assert.match(mixedCode, /id: "tab-2", label: "SVG Tab", customIcon: <svg viewBox="0 0 24 24"/);
  assert.doesNotMatch(mixedCode, /customIcon: \{<svg/);
  assert.match(mixedCode, /id: "tab-3", label: "Glyph Tab", customIcon: "★"/);
});
