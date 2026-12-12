import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  FIGMA_NOTIFICATION_DEFAULTS,
  FIGMA_NOTIFICATION_GLASS_DEFAULTS,
  NOTIFICATION_TOKEN_CATALOG,
  Notification,
  clampNotificationRadius,
  clampNotificationStack,
  clampNotificationWidth,
  generateNotificationCssTokens,
  generateNotificationJsx,
} from './index';

test('Notification clamps dimensions, stack counts, and preserves Figma Clear Glass defaults', () => {
  assert.equal(FIGMA_NOTIFICATION_DEFAULTS.width, 386);
  assert.equal(FIGMA_NOTIFICATION_DEFAULTS.cornerRadius, 24);
  assert.equal(FIGMA_NOTIFICATION_GLASS_DEFAULTS.frost, 6);
  assert.equal(FIGMA_NOTIFICATION_GLASS_DEFAULTS.lightIntensity, 0.4);

  assert.equal(clampNotificationWidth(120), 280);
  assert.equal(clampNotificationWidth(999), 460);
  assert.equal(clampNotificationWidth(Number.NaN), 386);

  assert.equal(clampNotificationRadius(4), 12);
  assert.equal(clampNotificationRadius(80), 34);
  assert.equal(clampNotificationRadius(Number.NaN), 24);

  assert.equal(clampNotificationStack(0), 1);
  assert.equal(clampNotificationStack(2), 2);
  assert.equal(clampNotificationStack(5), 3);
  assert.ok(NOTIFICATION_TOKEN_CATALOG.length >= 5);
});

test('Notification code generators output valid JSX and CSS custom properties', () => {
  const jsx = generateNotificationJsx({
    ...FIGMA_NOTIFICATION_DEFAULTS,
    iconPreset: 'calendar',
    showImage: true,
    stack: 3,
    mode: 'dark',
    width: 400,
  });
  assert.ok(jsx.includes('<Notification'));
  assert.ok(jsx.includes('iconPreset="calendar"'));
  assert.ok(jsx.includes('showImage'));
  assert.ok(jsx.includes('stack={3}'));
  assert.ok(jsx.includes('mode="dark"'));

  const css = generateNotificationCssTokens(FIGMA_NOTIFICATION_DEFAULTS);
  assert.ok(css.includes('--si-notification-width: 386px;'));
  assert.ok(css.includes('--si-notification-radius: 24px;'));
});

test('Notification SSR renders stack layers, dismiss button, and attachment slot cleanly', () => {
  const html = renderToString(
    React.createElement(Notification, {
      title: 'Calendar',
      message: 'Standup begins now',
      time: '10:00 AM',
      stack: 3,
      showImage: true,
      dismissible: true,
      onDismiss: () => {},
    })
  );
  assert.ok(html.includes('data-testid="slightly-ios-notification"'));
  assert.ok(html.includes('data-stack="3"'));
  assert.ok(html.includes('Calendar'));
  assert.ok(html.includes('Standup begins now'));
  assert.ok(html.includes('Dismiss notification'));
});
