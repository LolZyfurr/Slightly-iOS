import {
  FIGMA_GLASS_DEFAULTS,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type NotificationMode = SlightlySurfaceMode;
export type NotificationStackCount = 1 | 2 | 3;
export type NotificationIconPreset = 'bell' | 'message' | 'calendar' | 'mail' | 'sparkles';

export interface NotificationConfig {
  title: string;
  message: string;
  time: string;
  appName: string;
  iconPreset: NotificationIconPreset;
  showImage: boolean;
  stack: NotificationStackCount;
  mode: NotificationMode;
  width: number;
  cornerRadius: number;
  dismissible: boolean;
  glass: FigmaGlassTokens;
}

/**
 * Figma 63:3645 ("Notification - Collapsed") uses Clear Glass optics:
 * frost: 6 (Frost - Regular), depth: 30, dispersion: 0.2, lightIntensity: 0.4, splay: 0.2.
 */
export const FIGMA_NOTIFICATION_GLASS_DEFAULTS: Readonly<FigmaGlassTokens> = Object.freeze({
  ...FIGMA_GLASS_DEFAULTS,
  frost: 6,
  refraction: 0.7,
  depth: 30,
  dispersion: 0.2,
  lightAngle: 0,
  lightIntensity: 0.4,
  splay: 0.2,
  surfaceOpacity: 0.56,
});

export const FIGMA_NOTIFICATION_DIMENSIONS = Object.freeze({
  defaultWidth: 386,
  minWidth: 280,
  maxWidth: 460,
  minHeight: 66,
  padding: 14,
  itemSpacing: 10,
  cornerRadius: 24,
  glassRadius: 23,
  iconSize: 38.33,
  iconRadius: 9,
  attachmentSize: 32,
  attachmentRadius: 6,
});

export const FIGMA_NOTIFICATION_COLORS = Object.freeze({
  light: Object.freeze({
    title: '#111318',
    message: '#272B36',
    time: 'rgba(60, 60, 67, 0.70)',
    iconBg: 'linear-gradient(145deg, #0A84FF 0%, #0066CC 100%)',
    stackBg: 'rgba(255, 255, 255, 0.46)',
    stackBorder: 'rgba(0, 0, 0, 0.08)',
  }),
  dark: Object.freeze({
    title: '#FFFFFF',
    message: 'rgba(255, 255, 255, 0.88)',
    time: 'rgba(235, 235, 245, 0.62)',
    iconBg: 'linear-gradient(145deg, #0A84FF 0%, #0055B8 100%)',
    stackBg: 'rgba(38, 38, 44, 0.58)',
    stackBorder: 'rgba(255, 255, 255, 0.14)',
  }),
});

export const FIGMA_NOTIFICATION_DEFAULTS: Readonly<NotificationConfig> =
  Object.freeze<NotificationConfig>({
    title: 'Messages',
    message: 'Design review starts in 10 minutes.',
    time: '9:41 AM',
    appName: 'Messages',
    iconPreset: 'message',
    showImage: false,
    stack: 1,
    mode: 'light',
    width: 386,
    cornerRadius: 24,
    dismissible: true,
    glass: { ...FIGMA_NOTIFICATION_GLASS_DEFAULTS },
  });

export function clampNotificationWidth(width: number): number {
  if (!Number.isFinite(width)) return FIGMA_NOTIFICATION_DIMENSIONS.defaultWidth;
  return Math.round(
    Math.min(
      FIGMA_NOTIFICATION_DIMENSIONS.maxWidth,
      Math.max(FIGMA_NOTIFICATION_DIMENSIONS.minWidth, width)
    )
  );
}

export function clampNotificationRadius(radius: number): number {
  if (!Number.isFinite(radius)) return FIGMA_NOTIFICATION_DIMENSIONS.cornerRadius;
  return Math.round(Math.min(34, Math.max(12, radius)));
}

export function clampNotificationStack(stack: number): NotificationStackCount {
  if (!Number.isFinite(stack) || stack <= 1) return 1;
  if (stack >= 3) return 3;
  return 2;
}

export function generateNotificationJsx(config: NotificationConfig): string {
  const width = clampNotificationWidth(config.width);
  const radius = clampNotificationRadius(config.cornerRadius);
  const props: string[] = [
    `title=${JSON.stringify(config.title)}`,
    `message=${JSON.stringify(config.message)}`,
    `time=${JSON.stringify(config.time)}`,
  ];

  if (config.iconPreset !== 'message') props.push(`iconPreset="${config.iconPreset}"`);
  if (config.showImage) props.push(`showImage`);
  if (config.stack !== 1) props.push(`stack={${config.stack}}`);
  if (config.mode !== 'light') props.push(`mode="${config.mode}"`);
  if (width !== FIGMA_NOTIFICATION_DIMENSIONS.defaultWidth) props.push(`width={${width}}`);
  if (radius !== FIGMA_NOTIFICATION_DIMENSIONS.cornerRadius) props.push(`cornerRadius={${radius}}`);
  if (!config.dismissible) props.push(`dismissible={false}`);

  return `import { Notification } from 'slightly-ios';

export function NotificationExample() {
  return (
    <Notification
      ${props.join('\n      ')}
      onDismiss={() => console.log('Dismissed')}
    />
  );
}`;
}

export function generateNotificationCssTokens(config: NotificationConfig): string {
  const colors = FIGMA_NOTIFICATION_COLORS[config.mode];
  const width = clampNotificationWidth(config.width);
  const radius = clampNotificationRadius(config.cornerRadius);

  return `/* Slightly iOS Notification — Figma Node 63:3645 ("Notification - Collapsed", ${config.mode}) */
:root {
  --si-notification-width: ${width}px;
  --si-notification-min-height: ${FIGMA_NOTIFICATION_DIMENSIONS.minHeight}px;
  --si-notification-padding: ${FIGMA_NOTIFICATION_DIMENSIONS.padding}px;
  --si-notification-gap: ${FIGMA_NOTIFICATION_DIMENSIONS.itemSpacing}px;
  --si-notification-radius: ${radius}px;
  --si-notification-icon-size: 38.33px;
  --si-notification-attachment-size: 32px;

  /* Clear Glass Material */
  --si-notification-frost: ${config.glass.frost}px;
  --si-notification-refraction: ${config.glass.refraction};
  --si-notification-depth: ${config.glass.depth}px;
  --si-notification-dispersion: ${config.glass.dispersion};

  /* Typography & Mode Colors */
  --si-notification-title-color: ${colors.title};
  --si-notification-message-color: ${colors.message};
  --si-notification-time-color: ${colors.time};
}`;
}

export interface NotificationTokenSpecItem {
  readonly id: string;
  readonly category: 'Geometry' | 'Clear Glass' | 'Typography' | 'Colors';
  readonly figmaProperty: string;
  readonly cssVar: string;
  readonly lightValue: string;
  readonly darkValue: string;
  readonly note: string;
}

export const NOTIFICATION_TOKEN_CATALOG: readonly NotificationTokenSpecItem[] = Object.freeze([
  {
    id: 'nt-box',
    category: 'Geometry',
    figmaProperty: 'Notification - Collapsed (63:3645)',
    cssVar: '--si-notification-width / min-height',
    lightValue: '386×66.33px · r:24px (glass 23px)',
    darkValue: '386×66.33px · r:24px (glass 23px)',
    note: '14px outer padding and 10px horizontal itemSpacing between icon and content',
  },
  {
    id: 'nt-slots',
    category: 'Geometry',
    figmaProperty: 'Icon & Image Attachment',
    cssVar: '--si-notification-icon-size / attachment-size',
    lightValue: '38.33×38.33px icon · 32×32px (r:6px) image',
    darkValue: '38.33×38.33px icon · 32×32px (r:6px) image',
    note: 'Optional 32×32px trailing attachment thumbnail stacked 5.5px below timestamp',
  },
  {
    id: 'nt-glass',
    category: 'Clear Glass',
    figmaProperty: 'Clear Glass (I63:3645;5914:25733)',
    cssVar: '--si-notification-frost / depth',
    lightValue: 'frost 6px · refraction 0.7 · depth 30 · intensity 0.4',
    darkValue: 'frost 6px · refraction 0.7 · depth 30 · intensity 0.4',
    note: 'Clear Liquid Glass surface with splay 0.2, dispersion 0.2, and inner specular rim',
  },
  {
    id: 'nt-type',
    category: 'Typography',
    figmaProperty: 'Title · Description · Time',
    cssVar: '--si-sf-pro',
    lightValue: '15/17px 590 · 15/18px 400 · 15/17px 400',
    darkValue: '15/17px 590 · 15/18px 400 · 15/17px 400',
    note: 'Title and message use -0.23px tracking; right-aligned Time uses 0px tracking',
  },
  {
    id: 'nt-colors',
    category: 'Colors',
    figmaProperty: 'Labels & Stack Layers',
    cssVar: '--si-notification-title-color / time-color',
    lightValue: '#111318 · #272B36 · rgba(60,60,67,0.70)',
    darkValue: '#FFFFFF · rgba(255,255,255,0.88) · 0.62 white',
    note: 'Supports 1–3 stacked notification cards peeking behind the primary banner',
  },
]);
