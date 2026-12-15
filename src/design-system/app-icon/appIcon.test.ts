import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  APP_ICON_DIMENSIONS,
  APP_ICON_ELECTRON_SIZES,
  APP_ICON_ICONSET_ENTRIES,
  APP_ICON_PRESETS,
  FIGMA_APP_ICON_DEFAULTS,
  buildAppleSquirclePath,
  generateAppIconCssTokens,
  generateAppIconElectronCode,
  generateAppIconJsx,
  generateAppIconSvg,
  resolveAppIconBounds,
  resolveAppIconPalette,
} from './appIconTokens';
import { AppIcon } from './AppIcon';
import { buildElectronIconConfigJson, crc32, createStoreZip } from './appIconExport';

test('Apple HIG AppIcon dimensions match 1024px canvas and 824px macOS Dock frame', () => {
  assert.equal(APP_ICON_DIMENSIONS.canvasSize, 1024);
  assert.equal(APP_ICON_DIMENSIONS.macOsIconSize, 824);
  assert.equal(APP_ICON_DIMENSIONS.macOsMargin, 100);
  assert.equal(APP_ICON_DIMENSIONS.squircleCornerRatio, 0.225);
  assert.equal(APP_ICON_DIMENSIONS.opticalSafeCircleDiameter, 624);

  const macBounds = resolveAppIconBounds('macos-electron');
  assert.equal(macBounds.x, 100);
  assert.equal(macBounds.y, 100);
  assert.equal(macBounds.size, 824);
  assert.equal(macBounds.includeMacShadow, true);
  assert.equal(macBounds.isUnmasked, false);

  const iosMasked = resolveAppIconBounds('ios-masked');
  assert.equal(iosMasked.x, 0);
  assert.equal(iosMasked.size, 1024);
  assert.equal(iosMasked.includeMacShadow, false);
  assert.equal(iosMasked.isUnmasked, false);

  const iosUnmasked = resolveAppIconBounds('ios-unmasked');
  assert.equal(iosUnmasked.cornerRadius, 0);
  assert.equal(iosUnmasked.isUnmasked, true);
});

test('buildAppleSquirclePath generates closed continuous squircle or sharp square when ratio=0', () => {
  const squircle = buildAppleSquirclePath(100, 100, 824);
  assert.ok(squircle.startsWith('M '));
  assert.ok(squircle.includes('C '));
  assert.ok(squircle.endsWith('Z'));

  const square = buildAppleSquirclePath(0, 0, 1024, 0);
  assert.equal(square, 'M 0.00 0.00 L 1024.00 0.00 L 1024.00 1024.00 L 0.00 1024.00 Z');
});

test('resolveAppIconPalette differentiates all 4 HIG appearances', () => {
  const light = resolveAppIconPalette({ ...FIGMA_APP_ICON_DEFAULTS, appearance: 'default' });
  const dark = resolveAppIconPalette({ ...FIGMA_APP_ICON_DEFAULTS, appearance: 'dark' });
  const tinted = resolveAppIconPalette({ ...FIGMA_APP_ICON_DEFAULTS, appearance: 'tinted' });
  const clear = resolveAppIconPalette({ ...FIGMA_APP_ICON_DEFAULTS, appearance: 'clear' });

  assert.equal(light.bgTop, APP_ICON_PRESETS.cobalt.backgroundTop);
  assert.equal(dark.bgBottom, '#0F1014');
  assert.equal(tinted.foregroundFill, APP_ICON_PRESETS.cobalt.accentColor);
  assert.ok(clear.bgOpacity < 0.5);
  assert.ok(clear.rimOpacity > dark.rimOpacity);
});

test('generateAppIconSvg omits HIG grid when includeGrid is false and renders monogram/symbol/image cleanly', () => {
  const svgClean = generateAppIconSvg(
    { ...FIGMA_APP_ICON_DEFAULTS, showGrid: true },
    { includeGrid: false }
  );
  assert.ok(svgClean.includes('viewBox="0 0 1024 1024"'));
  assert.equal(svgClean.includes('stroke-dasharray="10 8"'), false);

  const svgMonogram = generateAppIconSvg({
    ...FIGMA_APP_ICON_DEFAULTS,
    foregroundKind: 'monogram',
    monogram: 'OS',
    showGrid: true,
  });
  assert.ok(svgMonogram.includes('>OS</text>'));
  assert.ok(svgMonogram.includes('stroke-dasharray="10 8"'));
});

test('AppIcon React component renders cleanly via SSR with HIG grid when enabled', () => {
  const html = renderToString(
    React.createElement(AppIcon, {
      appName: 'Electron Notes',
      appearance: 'dark',
      frame: 'macos-electron',
      foregroundKind: 'monogram',
      monogram: 'EN',
      showGrid: true,
      size: 128,
    })
  );
  assert.ok(html.includes('data-testid="slightly-ios-app-icon"'));
  assert.ok(html.includes('data-appearance="dark"'));
  assert.ok(html.includes('data-frame="macos-electron"'));
  assert.ok(html.includes('data-testid="app-icon-hig-grid"'));
  assert.ok(html.includes('>EN</text>'));
});

test('Electron icon size ladder, .iconset entries, code generators, and Store ZIP packager are valid', () => {
  assert.deepEqual([...APP_ICON_ELECTRON_SIZES], [16, 32, 64, 128, 256, 512, 1024]);
  assert.equal(APP_ICON_ICONSET_ENTRIES.length, 10);

  const jsx = generateAppIconJsx(FIGMA_APP_ICON_DEFAULTS);
  assert.ok(jsx.includes('<AppIcon'));
  assert.ok(jsx.includes('frame="macos-electron"'));

  const electronCode = generateAppIconElectronCode(FIGMA_APP_ICON_DEFAULTS);
  assert.ok(electronCode.includes('app.dock.setIcon'));
  assert.ok(electronCode.includes('getSlightlyElectronIconSpec'));

  const css = generateAppIconCssTokens(FIGMA_APP_ICON_DEFAULTS);
  assert.ok(css.includes('--si-icon-canvas-size: 1024px;'));
  assert.ok(css.includes('--si-icon-frame-size: 824px;'));

  const builderJson = JSON.parse(buildElectronIconConfigJson('Slightly Studio'));
  assert.equal(builderJson.mac.icon, 'build/icon.icns');
  assert.equal(builderJson.directories.buildResources, 'build');

  // Verify CRC32 & Store ZIP headers
  const sampleBytes = new TextEncoder().encode('hello slightly ios');
  assert.notEqual(crc32(sampleBytes), 0);
  const zip = createStoreZip([
    { name: 'build/icon.txt', data: sampleBytes },
    { name: 'electron-builder.icon.json', data: new TextEncoder().encode('{}') },
  ]);
  // Local file header magic PK\x03\x04
  assert.equal(zip[0], 0x50);
  assert.equal(zip[1], 0x4b);
  assert.equal(zip[2], 0x03);
  assert.equal(zip[3], 0x04);
  // End of central directory magic PK\x05\x06 at length - 22
  const eocdOffset = zip.length - 22;
  assert.equal(zip[eocdOffset], 0x50);
  assert.equal(zip[eocdOffset + 1], 0x4b);
  assert.equal(zip[eocdOffset + 2], 0x05);
  assert.equal(zip[eocdOffset + 3], 0x06);
});
