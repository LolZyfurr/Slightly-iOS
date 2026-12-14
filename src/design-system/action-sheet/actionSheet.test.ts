import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FIGMA_ACTION_SHEET_DEFAULTS,
  FIGMA_GLASS_DEFAULTS,
  mapFigmaGlassToLiquidGlass,
  generateActionSheetJsx,
  generateActionSheetCssTokens,
  addActionItem,
  updateActionItem,
  removeActionItem,
  moveActionItem,
} from './figmaTokens';

test('Figma default tokens match Slightly iOS node 47:461 specification', () => {
  assert.equal(FIGMA_ACTION_SHEET_DEFAULTS.width, 300);
  assert.equal(FIGMA_ACTION_SHEET_DEFAULTS.cornerRadius, 34);
  assert.equal(FIGMA_ACTION_SHEET_DEFAULTS.mode, 'light');
  assert.equal(FIGMA_ACTION_SHEET_DEFAULTS.showMessage, true);
  assert.equal(FIGMA_ACTION_SHEET_DEFAULTS.title, 'A Short Title Is Best');
  assert.equal(
    FIGMA_ACTION_SHEET_DEFAULTS.message,
    'A message should be a short, complete sentence.'
  );
  assert.equal(FIGMA_ACTION_SHEET_DEFAULTS.actions.length, 3);
  assert.equal(FIGMA_ACTION_SHEET_DEFAULTS.actions[0].role, 'destructive');
  assert.equal(FIGMA_GLASS_DEFAULTS.frost, 16);
  assert.equal(FIGMA_GLASS_DEFAULTS.refraction, 0.7);
  assert.equal(FIGMA_GLASS_DEFAULTS.depth, 30);
  assert.equal(FIGMA_GLASS_DEFAULTS.dispersion, 0.2);
  assert.equal(FIGMA_GLASS_DEFAULTS.lightAngle, 0);
  assert.equal(FIGMA_GLASS_DEFAULTS.lightIntensity, 0.25);
  assert.equal(FIGMA_GLASS_DEFAULTS.splay, 0.2);
  assert.equal(FIGMA_GLASS_DEFAULTS.surfaceOpacity, 0.7);
});

test('mapFigmaGlassToNativeBlur translates default Figma values into native CSS blur parameters', () => {
  const mapped = mapFigmaGlassToLiquidGlass(FIGMA_GLASS_DEFAULTS, 300, 296, 34);

  assert.equal(mapped.radius, 34);
  assert.ok(mapped.refraction > 20 && mapped.refraction < 30);
  assert.ok(mapped.bezel >= 0.08 && mapped.bezel <= 0.92);
  assert.ok(mapped.curvature >= 2 && mapped.curvature <= 6);
  assert.ok(mapped.chroma > 0.1 && mapped.chroma < 0.25);
  assert.equal(mapped.blur, 16);
  assert.equal(mapped.saturation, 1.74);
  assert.equal(mapped.backdropFilter, 'blur(16px) saturate(1.74)');
  assert.ok(mapped.specular > 0.4 && mapped.specular <= 1);
  assert.equal(mapped.lightAngle, -90);
});

test('mapFigmaGlassToNativeBlur clamps extreme or NaN inputs safely', () => {
  const extreme = mapFigmaGlassToLiquidGlass(
    {
      frost: 999,
      refraction: -5,
      depth: 500,
      dispersion: 4,
      lightAngle: 450,
      lightIntensity: Number.NaN,
      splay: 2,
      surfaceOpacity: 1,
    },
    10,
    10,
    999
  );

  assert.equal(extreme.radius, 20); // clamped to safe minHalf (40 / 2)
  assert.equal(extreme.blur, 48);
  assert.equal(extreme.saturation, 1.35);
  assert.equal(extreme.backdropFilter, 'blur(48px) saturate(1.35)');
  assert.equal(extreme.refraction, 0);
  assert.equal(extreme.chroma, 0.85);
  assert.equal(extreme.specular, 0);
  assert.equal(extreme.bezel, 0.92);
  assert.equal(extreme.lightAngle, 0);
});

test('generateActionSheetJsx omits default optional props and includes custom overrides', () => {
  const defaultCode = generateActionSheetJsx({
    ...FIGMA_ACTION_SHEET_DEFAULTS,
    actions: [...FIGMA_ACTION_SHEET_DEFAULTS.actions],
    glass: { ...FIGMA_GLASS_DEFAULTS },
  });

  assert.ok(defaultCode.includes('title="A Short Title Is Best"'));
  assert.ok(!defaultCode.includes('mode="light"'));
  assert.ok(!defaultCode.includes('glass={{'));

  const customCode = generateActionSheetJsx({
    ...FIGMA_ACTION_SHEET_DEFAULTS,
    title: 'Delete Workspace',
    showMessage: false,
    mode: 'dark',
    width: 320,
    actions: [...FIGMA_ACTION_SHEET_DEFAULTS.actions],
    glass: { ...FIGMA_GLASS_DEFAULTS, refraction: 0.95 },
  });

  assert.ok(customCode.includes('title="Delete Workspace"'));
  assert.ok(customCode.includes('showMessage={false}'));
  assert.ok(customCode.includes('mode="dark"'));
  assert.ok(customCode.includes('width={320}'));
  assert.ok(customCode.includes('refraction: 0.95'));
});

test('generateActionSheetCssTokens adapts semantic colors for light and dark mode', () => {
  const lightCss = generateActionSheetCssTokens({
    ...FIGMA_ACTION_SHEET_DEFAULTS,
    actions: [...FIGMA_ACTION_SHEET_DEFAULTS.actions],
    glass: { ...FIGMA_GLASS_DEFAULTS },
  });
  const darkCss = generateActionSheetCssTokens({
    ...FIGMA_ACTION_SHEET_DEFAULTS,
    mode: 'dark',
    actions: [...FIGMA_ACTION_SHEET_DEFAULTS.actions],
    glass: { ...FIGMA_GLASS_DEFAULTS },
  });

  assert.ok(lightCss.includes('--si-label-primary: #000000;'));
  assert.ok(lightCss.includes('--si-destructive-red: #FF383C;'));
  assert.ok(darkCss.includes('--si-label-primary: #FFFFFF;'));
  assert.ok(darkCss.includes('--si-destructive-red: #FF453A;'));
});

test('action list helpers add, update, reorder, and prevent removing the last action', () => {
  const initial = [...FIGMA_ACTION_SHEET_DEFAULTS.actions];
  const added = addActionItem(initial, 'Archive', 'none');
  assert.equal(added.length, 4);
  assert.equal(added[3].label, 'Archive');

  const updated = updateActionItem(added, added[3].id, { role: 'destructive', label: 'Purge' });
  assert.equal(updated[3].role, 'destructive');
  assert.equal(updated[3].label, 'Purge');

  const movedUp = moveActionItem(updated, updated[3].id, 'up');
  assert.equal(movedUp[2].label, 'Purge');

  const reduced = removeActionItem(removeActionItem(removeActionItem(movedUp, movedUp[0].id), movedUp[1].id), movedUp[2].id);
  assert.equal(reduced.length, 1);
  // Cannot delete final remaining action
  assert.equal(removeActionItem(reduced, reduced[0].id).length, 1);
});
