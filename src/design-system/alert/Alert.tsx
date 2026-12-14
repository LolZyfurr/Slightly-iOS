import React, { useEffect, useState } from 'react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_ALERT_COLORS,
  FIGMA_ALERT_DEFAULTS,
  FIGMA_ALERT_DIMENSIONS,
  clampAlertRadius,
  clampAlertWidth,
  type AlertAction,
  type AlertButtonLayout,
  type AlertMode,
  type AlertTextFieldSpec,
} from './alertTokens';

export interface AlertProps {
  title?: string;
  message?: string;
  showMessage?: boolean;
  showTextField?: boolean;
  secondField?: boolean;
  fields?: AlertTextFieldSpec[];
  onFieldChange?: (fieldId: string, nextValue: string) => void;
  buttonLayout?: AlertButtonLayout;
  actions?: AlertAction[];
  onAction?: (action: AlertAction, fieldValues: Record<string, string>) => void;
  mode?: AlertMode;
  width?: number;
  cornerRadius?: number;
  glass?: Partial<FigmaGlassTokens>;
  backdropRef?: React.RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  positionKey?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Alert: React.FC<AlertProps> = ({
  title = FIGMA_ALERT_DEFAULTS.title,
  message = FIGMA_ALERT_DEFAULTS.message,
  showMessage = FIGMA_ALERT_DEFAULTS.showMessage,
  showTextField,
  secondField,
  fields,
  onFieldChange,
  buttonLayout = FIGMA_ALERT_DEFAULTS.buttonLayout,
  actions = FIGMA_ALERT_DEFAULTS.actions,
  onAction,
  mode = FIGMA_ALERT_DEFAULTS.mode,
  width = FIGMA_ALERT_DEFAULTS.width,
  cornerRadius = FIGMA_ALERT_DEFAULTS.cornerRadius,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  className = '',
  style,
}) => {
  const hasCustomFields = fields !== undefined;
  const resolvedFields = fields ?? FIGMA_ALERT_DEFAULTS.fields;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [localValues, setLocalValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(resolvedFields.map((f) => [f.id, f.value]))
  );

  const colors = FIGMA_ALERT_COLORS[mode];
  const resolvedWidth = clampAlertWidth(width);
  const resolvedRadius = clampAlertRadius(cornerRadius);

  const shouldShowFields =
    showTextField !== undefined
      ? showTextField
      : Boolean(hasCustomFields && resolvedFields.length > 0);

  const visibleFields = shouldShowFields
    ? secondField !== undefined
      ? secondField
        ? resolvedFields.slice(0, 2)
        : resolvedFields.slice(0, 1)
      : hasCustomFields
        ? resolvedFields
        : resolvedFields.slice(0, 1)
    : [];

  const collectFieldValues = (): Record<string, string> => {
    const out: Record<string, string> = {};
    for (const f of visibleFields) {
      out[f.id] = onFieldChange ? f.value : (localValues[f.id] ?? f.value);
    }
    return out;
  };

  const isSideBySide = buttonLayout === 'side-by-side' && actions.length === 2;

  return (
    <div
      data-testid="slightly-ios-alert"
      data-slightly-ios="alert"
      data-mode={mode}
      role="alertdialog"
      aria-label={title}
      className={`font-sf-pro select-none ${className}`}
      style={{
        width: `${resolvedWidth}px`,
        maxWidth: '100%',
        ...style,
      }}
    >
      <LiquidGlassSurface
        cornerRadius={resolvedRadius}
        mode={mode}
        glass={glass}
        backdropRef={backdropRef}
        backdropRevision={backdropRevision}
        positionKey={positionKey}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: `${FIGMA_ALERT_DIMENSIONS.padding}px`,
          }}
        >
          {/* Title & Message Header (8/8/24/8 padding, 10px gap, left-aligned) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: `${FIGMA_ALERT_DIMENSIONS.headerGap}px`,
              padding: FIGMA_ALERT_DIMENSIONS.headerPadding,
            }}
          >
            <div
              style={{
                fontSize: '17px',
                lineHeight: '22px',
                fontWeight: 590,
                letterSpacing: '-0.43px',
                color: colors.title,
                textAlign: 'left',
              }}
            >
              {title}
            </div>
            {showMessage && message && (
              <div
                style={{
                  fontSize: '17px',
                  lineHeight: '22px',
                  fontWeight: 400,
                  letterSpacing: '-0.43px',
                  color: colors.message,
                  textAlign: 'left',
                }}
              >
                {message}
              </div>
            )}
          </div>

          {/* Grouped Text Fields (52px rows, r:26px container, 19px bottom spacing) */}
          {visibleFields.length > 0 && (
            <div style={{ paddingBottom: `${FIGMA_ALERT_DIMENSIONS.fieldBottomGap}px` }}>
              <div
                style={{
                  borderRadius: `${FIGMA_ALERT_DIMENSIONS.fieldGroupRadius}px`,
                  backgroundColor: colors.fillSecondary,
                  overflow: 'hidden',
                }}
              >
                {visibleFields.map((field, index) => {
                  const currentVal = onFieldChange
                    ? field.value
                    : (localValues[field.id] ?? field.value);
                  return (
                    <div
                      key={field.id}
                      style={{
                        height: `${FIGMA_ALERT_DIMENSIONS.fieldRowHeight}px`,
                        padding: `0 ${FIGMA_ALERT_DIMENSIONS.fieldPaddingX}px`,
                        display: 'flex',
                        alignItems: 'center',
                        borderTop: index > 0 ? `1px solid ${colors.separator}` : 'none',
                      }}
                    >
                      <input
                        type={field.type ?? 'text'}
                        value={currentVal}
                        placeholder={field.placeholder}
                        aria-label={field.placeholder || 'Alert input'}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          if (onFieldChange) {
                            onFieldChange(field.id, nextVal);
                          } else {
                            setLocalValues((prev) => ({ ...prev, [field.id]: nextVal }));
                          }
                        }}
                        style={{
                          width: '100%',
                          height: '100%',
                          border: 'none',
                          outline: 'none',
                          background: 'transparent',
                          fontSize: '17px',
                          lineHeight: '20px',
                          fontWeight: 510,
                          letterSpacing: '-0.43px',
                          color: colors.title,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action Pills (48px height, r:100px, 8px gap) */}
          <div
            style={{
              display: 'flex',
              flexDirection: isSideBySide ? 'row' : 'column',
              gap: `${FIGMA_ALERT_DIMENSIONS.actionGap}px`,
            }}
          >
            {actions.map((action) => {
              const isHovered = hoveredId === action.id;
              const isDefault = action.role === 'default';
              const isDestructive = action.role === 'destructive';

              const bg = isDefault
                ? isHovered
                  ? colors.accentBlueHover
                  : colors.accentBlue
                : isHovered
                  ? colors.fillSecondaryHover
                  : colors.fillSecondary;

              const textColor = isDefault
                ? '#FFFFFF'
                : isDestructive
                  ? colors.destructiveText
                  : colors.cancelText;

              return (
                <button
                  key={action.id}
                  type="button"
                  disabled={action.disabled}
                  onMouseEnter={() => setHoveredId(action.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onAction?.(action, collectFieldValues())}
                  style={{
                    flex: isSideBySide ? 1 : undefined,
                    width: isSideBySide ? undefined : '100%',
                    height: `${FIGMA_ALERT_DIMENSIONS.actionHeight}px`,
                    padding: '13px 16px',
                    borderRadius: '100px',
                    backgroundColor: bg,
                    color: textColor,
                    fontSize: '17px',
                    lineHeight: '22px',
                    fontWeight: 590,
                    letterSpacing: '-0.43px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: action.disabled ? 0.45 : 1,
                    transition: 'background-color 140ms ease, transform 120ms ease',
                  }}
                >
                  {action.label}
                </button>
              );
            })}
          </div>
        </div>
      </LiquidGlassSurface>
    </div>
  );
};

export interface AlertModalProps extends AlertProps {
  open: boolean;
  onClose: () => void;
  closeOnAction?: boolean;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  open,
  onClose,
  closeOnAction = true,
  onAction,
  ...alertProps
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      data-testid="alert-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/40 backdrop-blur-[4px]"
      />
      <div className="relative z-10 max-w-full animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
        <Alert
          {...alertProps}
          onAction={(action, fieldValues) => {
            onAction?.(action, fieldValues);
            if (closeOnAction) onClose();
          }}
        />
      </div>
    </div>
  );
};
