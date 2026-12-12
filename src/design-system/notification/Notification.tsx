import React from 'react';
import { Bell, Calendar, Mail, MessageCircle, Sparkles, X } from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_NOTIFICATION_COLORS,
  FIGMA_NOTIFICATION_DEFAULTS,
  FIGMA_NOTIFICATION_GLASS_DEFAULTS,
  clampNotificationRadius,
  clampNotificationStack,
  clampNotificationWidth,
  type NotificationIconPreset,
  type NotificationMode,
  type NotificationStackCount,
} from './notificationTokens';

export interface NotificationProps {
  title?: string;
  message?: string;
  time?: string;
  iconPreset?: NotificationIconPreset;
  customIcon?: React.ReactNode;
  showImage?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  stack?: NotificationStackCount;
  mode?: NotificationMode;
  width?: number;
  cornerRadius?: number;
  dismissible?: boolean;
  glass?: Partial<FigmaGlassTokens>;
  backdropRef?: React.RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  positionKey?: string;
  onClick?: () => void;
  onDismiss?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

function renderPresetIcon(preset: NotificationIconPreset): React.ReactNode {
  const iconProps = { className: 'h-5 w-5 text-white', strokeWidth: 2, 'aria-hidden': true as const };
  switch (preset) {
    case 'bell':
      return <Bell {...iconProps} />;
    case 'calendar':
      return <Calendar {...iconProps} />;
    case 'mail':
      return <Mail {...iconProps} />;
    case 'sparkles':
      return <Sparkles {...iconProps} />;
    case 'message':
    default:
      return <MessageCircle {...iconProps} />;
  }
}

export const Notification: React.FC<NotificationProps> = ({
  title = FIGMA_NOTIFICATION_DEFAULTS.title,
  message = FIGMA_NOTIFICATION_DEFAULTS.message,
  time = FIGMA_NOTIFICATION_DEFAULTS.time,
  iconPreset = FIGMA_NOTIFICATION_DEFAULTS.iconPreset,
  customIcon,
  showImage = FIGMA_NOTIFICATION_DEFAULTS.showImage,
  imageSrc,
  imageAlt = 'Notification attachment',
  stack = FIGMA_NOTIFICATION_DEFAULTS.stack,
  mode = FIGMA_NOTIFICATION_DEFAULTS.mode,
  width = FIGMA_NOTIFICATION_DEFAULTS.width,
  cornerRadius = FIGMA_NOTIFICATION_DEFAULTS.cornerRadius,
  dismissible = FIGMA_NOTIFICATION_DEFAULTS.dismissible,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  onClick,
  onDismiss,
  className = '',
  style,
}) => {
  const resolvedWidth = clampNotificationWidth(width);
  const resolvedRadius = clampNotificationRadius(cornerRadius);
  const resolvedStack = clampNotificationStack(stack);
  const colors = FIGMA_NOTIFICATION_COLORS[mode];
  const isDark = mode === 'dark';

  const resolvedGlass: FigmaGlassTokens = {
    ...FIGMA_NOTIFICATION_GLASS_DEFAULTS,
    ...glass,
  };

  const stackExtraPadding = resolvedStack === 3 ? 16 : resolvedStack === 2 ? 8 : 0;

  return (
    <div
      data-testid="slightly-ios-notification"
      data-slightly-ios="notification"
      data-mode={mode}
      data-stack={resolvedStack}
      className={`font-sf-pro relative select-none ${className}`}
      style={{
        width: `${resolvedWidth}px`,
        maxWidth: '100%',
        paddingBottom: `${stackExtraPadding}px`,
        ...style,
      }}
    >
      {/* Stacked background notification layers (Figma Stack: 2 | 3) */}
      {resolvedStack >= 3 && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '20px',
            right: '20px',
            bottom: '0px',
            height: '34px',
            borderRadius: `${Math.max(12, resolvedRadius - 4)}px`,
            backgroundColor: colors.stackBg,
            border: `0.5px solid ${colors.stackBorder}`,
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.08)',
            zIndex: 0,
          }}
        />
      )}
      {resolvedStack >= 2 && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '10px',
            right: '10px',
            bottom: resolvedStack === 3 ? '8px' : '0px',
            height: '38px',
            borderRadius: `${Math.max(12, resolvedRadius - 2)}px`,
            backgroundColor: colors.stackBg,
            border: `0.5px solid ${colors.stackBorder}`,
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.1)',
            zIndex: 1,
          }}
        />
      )}

      <div className="relative" style={{ zIndex: 2 }}>
        <LiquidGlassSurface
          cornerRadius={Math.max(12, resolvedRadius - 1)}
          mode={mode}
          glass={resolvedGlass}
          backdropRef={backdropRef}
          backdropRevision={backdropRevision}
          positionKey={positionKey}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px',
              minHeight: '66px',
              borderRadius: `${resolvedRadius}px`,
            }}
          >
            {/* Interactive Main Body: App Icon (38.33×38.33px) + Title & Message */}
            <div
              role={onClick ? 'button' : undefined}
              tabIndex={onClick ? 0 : undefined}
              onClick={onClick}
              onKeyDown={
                onClick
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onClick();
                      }
                    }
                  : undefined
              }
              style={{
                display: 'flex',
                flex: 1,
                minWidth: 0,
                alignItems: 'center',
                gap: '10px',
                cursor: onClick ? 'pointer' : 'default',
                borderRadius: `${Math.max(8, resolvedRadius - 6)}px`,
              }}
            >
              <div
                style={{
                  width: '38.33px',
                  height: '38.33px',
                  borderRadius: '9px',
                  background: colors.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
                }}
              >
                {customIcon ?? renderPresetIcon(iconPreset)}
              </div>

              <div style={{ display: 'flex', flex: 1, minWidth: 0, flexDirection: 'column' }}>
                <div
                  style={{
                    fontSize: '15px',
                    lineHeight: '17px',
                    fontWeight: 590,
                    letterSpacing: '-0.23px',
                    color: colors.title,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    fontSize: '15px',
                    lineHeight: '18px',
                    fontWeight: 400,
                    letterSpacing: '-0.23px',
                    color: colors.message,
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                  }}
                >
                  {message}
                </div>
              </div>
            </div>

            {/* Right Column: Timestamp + Optional Dismiss + Optional 32×32 Attachment */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '5.5px',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span
                    style={{
                      fontSize: '15px',
                      lineHeight: '17px',
                      fontWeight: 400,
                      letterSpacing: '0px',
                      color: colors.time,
                      whiteSpace: 'nowrap',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {time}
                  </span>
                  {dismissible && onDismiss && (
                    <button
                      type="button"
                      aria-label="Dismiss notification"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDismiss();
                      }}
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '999px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: isDark
                          ? 'rgba(255, 255, 255, 0.14)'
                          : 'rgba(0, 0, 0, 0.08)',
                        color: colors.time,
                      }}
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {showImage && (
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      overflow: 'hidden',
                      background:
                        'linear-gradient(135deg, #FF9F0A 0%, #FF375F 52%, #5E5CE6 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: 'inset 0 0 0 0.5px rgba(255,255,255,0.28)',
                    }}
                  >
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={imageAlt}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <Sparkles className="h-4 w-4 text-white" aria-hidden="true" />
                    )}
                  </div>
                )}
              </div>
            </div>
        </LiquidGlassSurface>
      </div>
    </div>
  );
};
