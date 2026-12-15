import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MENU_ENTRIES,
  FIGMA_MENU_DEFAULTS,
  FIGMA_MENU_GLASS_MATERIAL,
  FIGMA_MENU_METRICS,
  addMenuDemoItem,
  addMenuSeparator,
  clampMenuWidth,
  generateMenuCssTokens,
  generateMenuJsx,
  moveMenuRow,
  removeMenuRow,
  splitMenuShortcutTokens,
  updateMenuRow,
} from './menuTokens';

test('Menu metrics and default 13 entries match Figma node 65:723', () => {
  assert.equal(FIGMA_MENU_METRICS.width, 244);
  assert.equal(FIGMA_MENU_METRICS.defaultHeight, 284);
  assert.equal(FIGMA_MENU_METRICS.cornerRadius, 12);
  assert.equal(FIGMA_MENU_METRICS.paddingTop, 5);
  assert.equal(FIGMA_MENU_METRICS.paddingLeft, 12);
  assert.equal(DEFAULT_MENU_ENTRIES.length, 13);

  const pasteStyle = DEFAULT_MENU_ENTRIES.find((e) => e.id === 'paste-style');
  assert.ok(pasteStyle && pasteStyle.type === 'item');
  assert.equal(pasteStyle.state, 'disabled');

  const cities = DEFAULT_MENU_ENTRIES.find((e) => e.id === 'cities');
  assert.ok(cities && cities.type === 'submenu');
  assert.equal(cities.state, 'hover');

  // Verify exact 3 visible inner shadows (hidden inner shadow is omitted)
  assert.equal(FIGMA_MENU_GLASS_MATERIAL.light.innerShadows.length, 3);
  assert.equal(FIGMA_MENU_GLASS_MATERIAL.light.dropShadows.length, 4);
});

test('Menu row CRUD and shortcut splitting work deterministically', () => {
  assert.deepEqual(splitMenuShortcutTokens('⌘X'), ['⌘', 'X']);
  assert.deepEqual(splitMenuShortcutTokens('⇧⌘D'), ['⇧', '⌘', 'D']);
  assert.equal(clampMenuWidth(120), 196);
  assert.equal(clampMenuWidth(400), 360);

  const added = addMenuDemoItem([...FIGMA_MENU_DEFAULTS.entries]);
  assert.equal(added.length, 14);
  const withSep = addMenuSeparator(added);
  assert.equal(withSep.length, 15);
  assert.equal(withSep[14].type, 'separator');

  const updated = updateMenuRow(withSep, 'cut', { label: 'Snip' });
  assert.equal(updated[0].type === 'item' ? updated[0].label : '', 'Snip');

  const moved = moveMenuRow(updated, 'copy', 'up');
  assert.equal(moved[0].id, 'copy');

  const removed = removeMenuRow(moved, 'sep-1');
  assert.equal(removed.some((e) => e.id === 'sep-1'), false);
});

test('Menu code & CSS generators emit clean config values', () => {
  const jsx = generateMenuJsx(FIGMA_MENU_DEFAULTS);
  assert.match(jsx, /import \{ Menu \} from 'slightly-ios'/);
  assert.match(jsx, /Cities/);

  const css = generateMenuCssTokens({ ...FIGMA_MENU_DEFAULTS, mode: 'dark', width: 264 });
  assert.match(css, /--si-menu-width: 264px;/);
  assert.match(css, /--si-menu-radius: 12px;/);
});
