import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  ALERT_TOKEN_CATALOG,
  Alert,
  AlertModal,
  FIGMA_ALERT_DEFAULTS,
  FIGMA_ALERT_DIMENSIONS,
  addAlertAction,
  clampAlertRadius,
  clampAlertWidth,
  generateAlertCssTokens,
  generateAlertJsx,
  moveAlertAction,
  removeAlertAction,
  updateAlertAction,
} from './index';

test('Alert supports width/radius clamps and action list CRUD helpers', () => {
  assert.equal(FIGMA_ALERT_DIMENSIONS.defaultWidth, 300);
  assert.equal(FIGMA_ALERT_DIMENSIONS.cornerRadius, 34);
  assert.equal(clampAlertWidth(180), 260);
  assert.equal(clampAlertWidth(600), 380);
  assert.equal(clampAlertRadius(8), 16);
  assert.ok(ALERT_TOKEN_CATALOG.length >= 4);

  const initial = [...FIGMA_ALERT_DEFAULTS.actions];
  const added = addAlertAction(initial);
  assert.equal(added.length, 4);

  const renamed = updateAlertAction(added, added[3].id, { label: 'Later', role: 'default' });
  assert.equal(renamed[3].label, 'Later');
  assert.equal(renamed[3].role, 'default');

  const moved = moveAlertAction(renamed, renamed[3].id, 'up');
  assert.equal(moved[2].label, 'Later');

  const removed = removeAlertAction(moved, moved[2].id);
  assert.equal(removed.length, 3);

  // Guard minimum 1 action
  const single = removeAlertAction([removed[0]], removed[0].id);
  assert.equal(single.length, 1);
});

test('Alert renders no input fields by default and enables fields cleanly when opted in', () => {
  const defaultAlertHtml = renderToString(
    React.createElement(Alert, {
      title: 'Start Queue?',
      message: 'Render pending items.',
      actions: [
        { id: 'start', label: 'Start Queue', role: 'default' },
        { id: 'cancel', label: 'Cancel', role: 'cancel' },
      ],
    })
  );
  assert.ok(!defaultAlertHtml.includes('<input'));
  assert.ok(!defaultAlertHtml.includes('studio@slightly.dev'));
  assert.ok(!defaultAlertHtml.includes('Passcode'));

  const singleFieldHtml = renderToString(
    React.createElement(Alert, {
      title: 'Enter API Key',
      showTextField: true,
    })
  );
  assert.ok(singleFieldHtml.includes('Username'));
  assert.ok(!singleFieldHtml.includes('Passcode'));

  const customFieldsHtml = renderToString(
    React.createElement(Alert, {
      title: 'Rename Project',
      fields: [{ id: 'name', placeholder: 'Project Name', value: '' }],
    })
  );
  assert.ok(customFieldsHtml.includes('Project Name'));
  assert.ok(!customFieldsHtml.includes('Username'));

  const jsxDefault = generateAlertJsx({
    ...FIGMA_ALERT_DEFAULTS,
    buttonLayout: 'side-by-side',
    actions: FIGMA_ALERT_DEFAULTS.actions.slice(0, 2),
  });
  assert.ok(jsxDefault.includes('<Alert'));
  assert.ok(jsxDefault.includes('buttonLayout="side-by-side"'));
  assert.ok(!jsxDefault.includes('showTextField'));

  const jsxPrompt = generateAlertJsx({
    ...FIGMA_ALERT_DEFAULTS,
    showTextField: true,
    secondField: true,
  });
  assert.ok(jsxPrompt.includes('showTextField'));
  assert.ok(jsxPrompt.includes('secondField'));

  const css = generateAlertCssTokens(FIGMA_ALERT_DEFAULTS);
  assert.ok(css.includes('--si-alert-width: 300px;'));
  assert.ok(css.includes('--si-alert-field-radius: 26px;'));

  const html = renderToString(
    React.createElement(AlertModal, {
      open: true,
      onClose: () => {},
      title: 'Sign In',
      message: 'Enter credentials',
      showTextField: true,
      secondField: true,
    })
  );
  assert.ok(html.includes('data-testid="alert-modal-overlay"'));
  assert.ok(html.includes('data-testid="slightly-ios-alert"'));
  assert.ok(html.includes('role="alertdialog"'));
  assert.ok(html.includes('Sign In'));
  assert.ok(html.includes('Username'));
  assert.ok(html.includes('Passcode'));

  const closedHtml = renderToString(
    React.createElement(AlertModal, { open: false, onClose: () => {} })
  );
  assert.equal(closedHtml, '');
});
