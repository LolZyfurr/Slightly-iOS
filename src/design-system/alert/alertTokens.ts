import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type AlertMode = SlightlySurfaceMode;
export type AlertButtonLayout = 'stacked' | 'side-by-side';
export type AlertActionRole = 'default' | 'destructive' | 'cancel';

export interface AlertAction {
  id: string;
  label: string;
  role: AlertActionRole;
  disabled?: boolean;
}

export interface AlertTextFieldSpec {
  id: string;
  placeholder: string;
  value: string;
  type?: 'text' | 'password' | 'email';
}

export interface AlertConfig {
  title: string;
  message: string;
  showMessage: boolean;
  showTextField: boolean;
  secondField: boolean;
  fields: AlertTextFieldSpec[];
  buttonLayout: AlertButtonLayout;
  actions: AlertAction[];
  mode: AlertMode;
  width: number;
  cornerRadius: number;
  glass: FigmaGlassTokens;
}

export const FIGMA_ALERT_DIMENSIONS = Object.freeze({
  defaultWidth: 300,
  minWidth: 260,
  maxWidth: 380,
  padding: 14,
  cornerRadius: 34,
  headerPadding: '8px 8px 24px 8px',
  headerGap: 10,
  fieldGroupRadius: 26,
  fieldRowHeight: 52,
  fieldPaddingX: 16,
  fieldBottomGap: 19,
  actionHeight: 48,
  actionGap: 8,
});

export const FIGMA_ALERT_COLORS = Object.freeze({
  light: Object.freeze({
    title: '#000000',
    message: '#000000',
    fillSecondary: 'rgba(120, 120, 128, 0.16)',
    fillSecondaryHover: 'rgba(120, 120, 128, 0.24)',
    separator: 'rgba(60, 60, 67, 0.18)',
    placeholder: 'rgba(60, 60, 67, 0.30)',
    accentBlue: '#0088FF',
    accentBlueHover: '#0077E6',
    destructiveText: 'rgb(255, 56, 60)',
    cancelText: '#000000',
  }),
  dark: Object.freeze({
    title: '#FFFFFF',
    message: 'rgba(255, 255, 255, 0.88)',
    fillSecondary: 'rgba(120, 120, 128, 0.28)',
    fillSecondaryHover: 'rgba(120, 120, 128, 0.38)',
    separator: 'rgba(255, 255, 255, 0.16)',
    placeholder: 'rgba(235, 235, 245, 0.36)',
    accentBlue: '#0A84FF',
    accentBlueHover: '#2995FF',
    destructiveText: '#FF453A',
    cancelText: '#FFFFFF',
  }),
});

export const FIGMA_ALERT_DEFAULTS: Readonly<AlertConfig> = Object.freeze<AlertConfig>({
  title: 'A Short Title Is Best',
  message: 'A message should be a short, complete sentence.',
  showMessage: true,
  showTextField: false,
  secondField: false,
  fields: [
    { id: 'field-1', placeholder: 'Username', value: 'studio@slightly.dev', type: 'text' },
    { id: 'field-2', placeholder: 'Passcode', value: '', type: 'password' },
  ],
  buttonLayout: 'stacked',
  actions: [
    { id: 'act-default', label: 'Default', role: 'default' },
    { id: 'act-destructive', label: 'Destructive', role: 'destructive' },
    { id: 'act-cancel', label: 'Cancel', role: 'cancel' },
  ],
  mode: 'light',
  width: 300,
  cornerRadius: 34,
  glass: { ...FIGMA_GLASS_DEFAULTS },
});

export function clampAlertWidth(width: number): number {
  if (!Number.isFinite(width)) return FIGMA_ALERT_DIMENSIONS.defaultWidth;
  return Math.round(
    Math.min(FIGMA_ALERT_DIMENSIONS.maxWidth, Math.max(FIGMA_ALERT_DIMENSIONS.minWidth, width))
  );
}

export function clampAlertRadius(radius: number): number {
  if (!Number.isFinite(radius)) return FIGMA_ALERT_DIMENSIONS.cornerRadius;
  return Math.round(Math.min(44, Math.max(16, radius)));
}

export function addAlertAction(actions: AlertAction[]): AlertAction[] {
  const nextIndex = actions.length + 1;
  return [
    ...actions,
    {
      id: `alert-action-${Date.now()}-${nextIndex}`,
      label: `Option ${nextIndex}`,
      role: 'cancel',
    },
  ];
}

export function updateAlertAction(
  actions: AlertAction[],
  id: string,
  patch: Partial<Omit<AlertAction, 'id'>>
): AlertAction[] {
  return actions.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

export function removeAlertAction(actions: AlertAction[], id: string): AlertAction[] {
  if (actions.length <= 1) return actions;
  return actions.filter((item) => item.id !== id);
}

export function moveAlertAction(
  actions: AlertAction[],
  id: string,
  direction: 'up' | 'down'
): AlertAction[] {
  const idx = actions.findIndex((item) => item.id === id);
  if (idx === -1) return actions;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= actions.length) return actions;
  const copy = [...actions];
  const [moved] = copy.splice(idx, 1);
  copy.splice(targetIdx, 0, moved);
  return copy;
}

export function generateAlertJsx(config: AlertConfig): string {
  const props: string[] = [`title=${JSON.stringify(config.title)}`];
  if (config.showMessage) props.push(`message=${JSON.stringify(config.message)}`);
  else props.push(`showMessage={false}`);

  if (config.showTextField) {
    const activeFields = config.secondField ? config.fields.slice(0, 2) : config.fields.slice(0, 1);
    props.push(`showTextField`);
    if (config.secondField) props.push(`secondField`);
    props.push(`fields={${JSON.stringify(activeFields)}}`);
  }
  if (config.buttonLayout !== 'stacked') props.push(`buttonLayout="${config.buttonLayout}"`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (clampAlertWidth(config.width) !== 300) props.push(`width={${clampAlertWidth(config.width)}}`);

  const actionsStr = JSON.stringify(config.actions, null, 2).replace(/\n/g, '\n      ');

  return `import { Alert } from 'slightly-ios';

export function AlertExample() {
  return (
    <Alert
      ${props.join('\n      ')}
      actions={${actionsStr}}
      onAction={(action, fieldValues) => console.log(action.label, fieldValues)}
    />
  );
}`;
}

export function generateAlertCssTokens(config: AlertConfig): string {
  const colors = FIGMA_ALERT_COLORS[config.mode];
  const width = clampAlertWidth(config.width);
  const radius = clampAlertRadius(config.cornerRadius);

  return `/* Slightly iOS Alert — Figma Node 63:2771 ("Alert", ${config.mode}) */
:root {
  --si-alert-width: ${width}px;
  --si-alert-radius: ${radius}px;
  --si-alert-padding: ${FIGMA_ALERT_DIMENSIONS.padding}px;
  --si-alert-field-radius: ${FIGMA_ALERT_DIMENSIONS.fieldGroupRadius}px;
  --si-alert-field-height: ${FIGMA_ALERT_DIMENSIONS.fieldRowHeight}px;
  --si-alert-action-height: ${FIGMA_ALERT_DIMENSIONS.actionHeight}px;
  --si-alert-action-gap: ${FIGMA_ALERT_DIMENSIONS.actionGap}px;

  /* Mode Colors */
  --si-alert-title-color: ${colors.title};
  --si-alert-fill-secondary: ${colors.fillSecondary};
  --si-alert-accent-blue: ${colors.accentBlue};
  --si-alert-destructive: ${colors.destructiveText};
}`;
}

export interface AlertTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Text Fields' | 'Actions' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const ALERT_TOKEN_CATALOG: readonly AlertTokenSpecItem[] = Object.freeze([
  {
    id: 'al-dialog',
    category: 'Geometry',
    figmaProperty: 'Alert (63:2771)',
    cssVar: '--si-alert-width / radius / padding',
    lightValue: '300px wide · r:34px · 14px pad · Medium Glass',
    darkValue: '300px wide · r:34px · 14px pad · Medium Glass',
    note: 'Frost 16px, depth 30px, 0.7 surface opacity, 0 8px 48px ambient shadow',
  },
  {
    id: 'al-fields',
    category: 'Text Fields',
    figmaProperty: 'Text Field (I63:2771;12616:1055)',
    cssVar: '--si-alert-field-radius / height',
    lightValue: 'r:26px · 52px rows · 16px inset · 19px bottom gap',
    darkValue: 'r:26px · 52px rows · 16px inset · 19px bottom gap',
    note: 'Grouped 1 or 2 text fields separated by a 1px hairline and 17/20px SF Pro 510',
  },
  {
    id: 'al-actions',
    category: 'Actions',
    figmaProperty: 'Button Roles (I63:2771;537:39280)',
    cssVar: '--si-alert-action-height / gap',
    lightValue: '48px pill (r:100) · 8px gap · stacked / side-by-side',
    darkValue: '48px pill (r:100) · 8px gap · stacked / side-by-side',
    note: 'Default prominent blue pill, Destructive red label, and Cancel secondary pill',
  },
  {
    id: 'al-colors',
    category: 'Colors',
    figmaProperty: 'Accents/Blue · Fills/Secondary · Labels',
    cssVar: '--si-alert-accent-blue / destructive',
    lightValue: '#0088FF · Fill 0.16 · Destructive rgb(255,56,60)',
    darkValue: '#0A84FF · Fill 0.28 · Destructive #FF453A',
    note: 'Interactive AlertModal wrapper supports role="alertdialog", Esc, and field readout',
  },
]);
