import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  Toolbar,
  ToolbarButton,
  ToolbarButtonGroup,
  ToolbarPopupButton,
  ToolbarPullDownButton,
  ToolbarSegmentedControl,
} from './Toolbars';
import {
  FIGMA_TOOLBARS_DEFAULTS,
  FIGMA_TOOLBAR_COLORS,
  FIGMA_TOOLBAR_GLASS_MATERIAL,
  FIGMA_TOOLBAR_METRICS,
  TOOLBARS_TOKEN_CATALOG,
  generateToolbarsCssTokens,
  generateToolbarsJsx,
  isToolbarSeparatorVisible,
  resolveToolbarButtonGroupWidth,
  resolveToolbarSegmentedWidth,
} from './toolbarsTokens';

test('Toolbars Figma metrics match exact dimensions from toolbars_e09d4249.json', () => {
  assert.equal(FIGMA_TOOLBAR_METRICS.height, 36);
  assert.equal(FIGMA_TOOLBAR_METRICS.cornerRadius, 1000);

  assert.equal(FIGMA_TOOLBAR_METRICS.button.figmaNodeId, '65:1206');
  assert.equal(FIGMA_TOOLBAR_METRICS.button.width, 36);
  assert.equal(FIGMA_TOOLBAR_METRICS.button.innerWidth, 28);
  assert.equal(FIGMA_TOOLBAR_METRICS.button.innerRadius, 100);

  assert.equal(FIGMA_TOOLBAR_METRICS.buttonGroup.figmaNodeId, '65:1290');
  assert.equal(resolveToolbarButtonGroupWidth(3), 100);

  assert.equal(FIGMA_TOOLBAR_METRICS.popupButton.figmaNodeId, '65:1372');
  assert.equal(FIGMA_TOOLBAR_METRICS.popupButton.defaultWidth, 63);
  assert.equal(FIGMA_TOOLBAR_METRICS.popupButton.paddingTop, 6.5);
  assert.equal(FIGMA_TOOLBAR_METRICS.popupButton.paddingBottom, 7.5);
  assert.equal(FIGMA_TOOLBAR_METRICS.popupButton.paddingLeft, 8);
  assert.equal(FIGMA_TOOLBAR_METRICS.popupButton.gap, 2);

  assert.equal(FIGMA_TOOLBAR_METRICS.pullDownButton.figmaNodeId, '65:1446');
  assert.equal(FIGMA_TOOLBAR_METRICS.pullDownButton.defaultWidth, 50);
  assert.equal(FIGMA_TOOLBAR_METRICS.pullDownButton.paddingLeft, 8);

  assert.equal(FIGMA_TOOLBAR_METRICS.segmentedControl.figmaNodeId, '65:1554');
  assert.equal(resolveToolbarSegmentedWidth(4), 145);

  assert.equal(FIGMA_TOOLBAR_COLORS.light.vibrantPrimary, '#1A1A1A');
  assert.equal(FIGMA_TOOLBAR_COLORS.light.selectedFill, '#E6E6E6');
  assert.equal(FIGMA_TOOLBAR_COLORS.light.vibrantQuaternary, '#D9D9D9');
  assert.equal(FIGMA_TOOLBAR_GLASS_MATERIAL.light.backdropFilter, 'blur(6px) saturate(1.735)');
  assert.equal(FIGMA_TOOLBAR_GLASS_MATERIAL.light.fills.length, 4);
  assert.equal(FIGMA_TOOLBAR_GLASS_MATERIAL.light.dropShadows.length, 4);
  assert.equal(FIGMA_TOOLBAR_GLASS_MATERIAL.light.innerShadows.length, 3);
  assert.ok(TOOLBARS_TOKEN_CATALOG.length >= 8);
});

test('isToolbarSeparatorVisible hides dividers adjacent to selected segment', () => {
  // Selected index 2 (3rd button out of 4) hides separators 1 and 2, leaving separator 0 visible
  assert.equal(isToolbarSeparatorVisible(0, 2), true);
  assert.equal(isToolbarSeparatorVisible(1, 2), false);
  assert.equal(isToolbarSeparatorVisible(2, 2), false);

  // Selected index 0 hides separator 0, leaves 1 & 2 visible
  assert.equal(isToolbarSeparatorVisible(0, 0), false);
  assert.equal(isToolbarSeparatorVisible(1, 0), true);
  assert.equal(isToolbarSeparatorVisible(2, 0), true);
});

test('generateToolbarsJsx and generateToolbarsCssTokens emit accurate code', () => {
  const allJsx = generateToolbarsJsx({ ...FIGMA_TOOLBARS_DEFAULTS });
  assert.ok(allJsx.includes('<ToolbarButton'));
  assert.ok(allJsx.includes('<ToolbarButtonGroup'));
  assert.ok(allJsx.includes('<ToolbarPopupButton'));
  assert.ok(allJsx.includes('<ToolbarPullDownButton'));
  assert.ok(allJsx.includes('<ToolbarSegmentedControl'));

  const darkSegJsx = generateToolbarsJsx({
    ...FIGMA_TOOLBARS_DEFAULTS,
    mode: 'dark',
    activeElement: 'segmented-control',
  });
  assert.ok(darkSegJsx.includes('<ToolbarSegmentedControl mode="dark"'));

  const css = generateToolbarsCssTokens({ ...FIGMA_TOOLBARS_DEFAULTS });
  assert.ok(css.includes('--si-tb-height: 36px;'));
  assert.ok(css.includes('--si-tb-radius: 1000px;'));
  assert.ok(css.includes('--si-tb-fg: #1A1A1A;'));
  assert.ok(css.includes('--si-tb-selected-bg: #E6E6E6;'));
});

test('Toolbar components SSR cleanly with exact data-testid hooks', () => {
  const html = renderToString(React.createElement(Toolbar, {}));
  assert.ok(html.includes('data-testid="slightly-ios-toolbars"'));
  assert.ok(html.includes('data-testid="slightly-ios-toolbar-button"'));
  assert.ok(html.includes('data-testid="slightly-ios-toolbar-button-group"'));
  assert.ok(html.includes('data-testid="slightly-ios-toolbar-popup-button"'));
  assert.ok(html.includes('data-testid="slightly-ios-toolbar-pulldown-button"'));
  assert.ok(html.includes('data-testid="slightly-ios-toolbar-segmented-control"'));
  assert.ok(html.includes('data-testid="toolbar-segment-separator-0" data-visible="true"'));
  assert.ok(html.includes('data-testid="toolbar-segment-separator-1" data-visible="false"'));
  assert.ok(html.includes('data-testid="toolbar-segment-separator-2" data-visible="false"'));

  const singleHtml = renderToString(React.createElement(ToolbarButton, { symbol: 'plus' }));
  assert.ok(singleHtml.includes('data-testid="slightly-ios-toolbar-button"'));
  const groupHtml = renderToString(React.createElement(ToolbarButtonGroup, {}));
  assert.ok(groupHtml.includes('data-testid="slightly-ios-toolbar-button-group"'));
  const popupHtml = renderToString(React.createElement(ToolbarPopupButton, {}));
  assert.ok(popupHtml.includes('Label'));
  const pulldownHtml = renderToString(React.createElement(ToolbarPullDownButton, {}));
  assert.ok(pulldownHtml.includes('data-testid="slightly-ios-toolbar-pulldown-button"'));
  const segHtml = renderToString(React.createElement(ToolbarSegmentedControl, { value: 'seg-3' }));
  assert.ok(segHtml.includes('data-value="seg-3"'));
});
