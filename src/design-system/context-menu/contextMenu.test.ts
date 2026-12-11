import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FIGMA_CONTEXT_MENU_DEFAULTS,
  generateContextMenuJsx,
  generateContextMenuCssTokens,
  addMenuEntry,
  updateMenuEntry,
  removeMenuEntry,
  moveMenuEntry,
  updateControlAction,
} from './contextMenuTokens';
import { FIGMA_GLASS_DEFAULTS } from '../shared/glassTokens';

test('Context Menu Figma defaults match Slightly iOS node 52:2319 specification', () => {
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.mode, 'light');
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.alignment, 'vertical');
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.side, 'leading');
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.menuWidth, 250);
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.cornerRadius, 34);
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.showControlGroup, true);
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.controlActions.length, 3);
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.controlActions[0].selected, true);
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.controlActions[2].destructive, true);
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.entries.length, 6);
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.entries[0].type, 'separator');
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.entries[2].type, 'item');
  if (FIGMA_CONTEXT_MENU_DEFAULTS.entries[2].type === 'item') {
    assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.entries[2].state, 'disabled');
  }
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.entries[3].type, 'item');
  if (FIGMA_CONTEXT_MENU_DEFAULTS.entries[3].type === 'item') {
    assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.entries[3].state, 'destructive');
  }
  assert.equal(FIGMA_CONTEXT_MENU_DEFAULTS.entries[5].type, 'submenu');
});

test('generateContextMenuJsx omits defaults and emits custom overrides cleanly', () => {
  const defaultCode = generateContextMenuJsx({
    ...FIGMA_CONTEXT_MENU_DEFAULTS,
    controlActions: FIGMA_CONTEXT_MENU_DEFAULTS.controlActions.map((c) => ({ ...c })),
    entries: FIGMA_CONTEXT_MENU_DEFAULTS.entries.map((e) => ({ ...e })),
    glass: { ...FIGMA_GLASS_DEFAULTS },
  });

  assert.ok(defaultCode.includes('<ContextMenu'));
  assert.ok(!defaultCode.includes('alignment="vertical"'));
  assert.ok(!defaultCode.includes('mode="light"'));
  assert.ok(defaultCode.includes('type: "submenu"'));

  const customCode = generateContextMenuJsx({
    ...FIGMA_CONTEXT_MENU_DEFAULTS,
    mode: 'dark',
    alignment: 'horizontal',
    side: 'trailing',
    showControlGroup: false,
    menuHasSelection: true,
    controlActions: FIGMA_CONTEXT_MENU_DEFAULTS.controlActions.map((c) => ({ ...c })),
    entries: FIGMA_CONTEXT_MENU_DEFAULTS.entries.map((e) => ({ ...e })),
    glass: { ...FIGMA_GLASS_DEFAULTS, frost: 20 },
  });

  assert.ok(customCode.includes('mode="dark"'));
  assert.ok(customCode.includes('alignment="horizontal"'));
  assert.ok(customCode.includes('side="trailing"'));
  assert.ok(customCode.includes('showControlGroup={false}'));
  assert.ok(customCode.includes('menuHasSelection'));
  assert.ok(customCode.includes('frost: 20'));
});

test('generateContextMenuCssTokens switches vibrant colors between light and dark modes', () => {
  const lightCss = generateContextMenuCssTokens({
    ...FIGMA_CONTEXT_MENU_DEFAULTS,
    controlActions: [...FIGMA_CONTEXT_MENU_DEFAULTS.controlActions],
    entries: [...FIGMA_CONTEXT_MENU_DEFAULTS.entries],
    glass: { ...FIGMA_GLASS_DEFAULTS },
  });
  const darkCss = generateContextMenuCssTokens({
    ...FIGMA_CONTEXT_MENU_DEFAULTS,
    mode: 'dark',
    controlActions: [...FIGMA_CONTEXT_MENU_DEFAULTS.controlActions],
    entries: [...FIGMA_CONTEXT_MENU_DEFAULTS.entries],
    glass: { ...FIGMA_GLASS_DEFAULTS },
  });

  assert.ok(lightCss.includes('--si-cm-content-bg: #FFFFFF;'));
  assert.ok(lightCss.includes('--si-cm-label-primary: #1A1A1A;'));
  assert.ok(darkCss.includes('--si-cm-content-bg: #1C1C1E;'));
  assert.ok(darkCss.includes('--si-cm-label-primary: #FFFFFF;'));
});

test('menu entry and control group helpers mutate cleanly and protect final action item', () => {
  const entries = FIGMA_CONTEXT_MENU_DEFAULTS.entries.map((e) => ({ ...e }));
  const withItem = addMenuEntry(entries, 'item');
  assert.equal(withItem.length, 7);

  const withSep = addMenuEntry(withItem, 'separator');
  assert.equal(withSep.length, 8);
  assert.equal(withSep[7].type, 'separator');

  const updated = updateMenuEntry(withSep, 'item-1', { label: 'Rename', showShortcut: true });
  const item1 = updated.find((e) => e.id === 'item-1');
  assert.ok(item1 && item1.type === 'item');
  assert.equal(item1.label, 'Rename');
  assert.equal(item1.showShortcut, true);

  const moved = moveMenuEntry(updated, 'item-1', 'down');
  assert.equal(moved[2].id, 'item-1');

  const minimal = [{ type: 'item' as const, id: 'only', label: 'Only', state: 'default' as const }];
  assert.equal(removeMenuEntry(minimal, 'only').length, 1);

  const updatedControls = updateControlAction(
    FIGMA_CONTEXT_MENU_DEFAULTS.controlActions.map((c) => ({ ...c })),
    'ctrl-2',
    { selected: true, label: 'Share' }
  );
  assert.equal(updatedControls[1].selected, true);
  assert.equal(updatedControls[1].label, 'Share');
});
