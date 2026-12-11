import React, { useEffect, useId } from 'react';
import { LiquidGlassSurface } from './LiquidGlassSurface';
import {
  FIGMA_ACTION_SHEET_DEFAULTS,
  type ActionSheetAction,
  type ActionSheetMode,
  type FigmaGlassTokens,
} from './figmaTokens';

export interface ActionSheetProps {
  /** Primary sheet heading (Figma default: "A Short Title Is Best") */
  title?: string;
  /** Supporting sentence shown below the title when showMessage is true */
  message?: string;
  /** Toggle visibility of the supporting message (Figma property: Show message) */
  showMessage?: boolean;
  /** Ordered list of capsule action buttons rendered inside the Actions slot */
  actions?: ActionSheetAction[];
  /** Callback invoked when an enabled action button is clicked */
  onAction?: (action: ActionSheetAction) => void;
  /** Light or Dark semantic surface appearance (Figma default: "light") */
  mode?: ActionSheetMode;
  /** Fixed container width in CSS px (Figma default: 300) */
  width?: number;
  /** Outer glass corner radius in CSS px (Figma default: 34) */
  cornerRadius?: number;
  /** Optional Figma Liquid Glass optical overrides */
  glass?: Partial<FigmaGlassTokens>;
  /** Optional backdrop container ref for cross-browser optical copy refraction via liquidglass.dev */
  backdropRef?: React.RefObject<HTMLElement | null>;
  /** Revision key to refresh optical backdrop clone when underlying scene changes */
  backdropRevision?: string | number;
  /** Positional key to keep optical backdrop aligned during drag or movement */
  positionKey?: string;
  className?: string;
}

/**
 * Slightly iOS Action Sheet (Figma Node 47:461)
 *
 * Implements Apple/Slightly iOS Liquid Glass Action Sheet geometry, SF Pro typography,
 * 48px capsule action rows, and real-time optical refraction powered by liquidglass.dev.
 */
export const ActionSheet: React.FC<ActionSheetProps> = ({
  title = FIGMA_ACTION_SHEET_DEFAULTS.title,
  message = FIGMA_ACTION_SHEET_DEFAULTS.message,
  showMessage = FIGMA_ACTION_SHEET_DEFAULTS.showMessage,
  actions = FIGMA_ACTION_SHEET_DEFAULTS.actions,
  onAction,
  mode = FIGMA_ACTION_SHEET_DEFAULTS.mode,
  width = FIGMA_ACTION_SHEET_DEFAULTS.width,
  cornerRadius = FIGMA_ACTION_SHEET_DEFAULTS.cornerRadius,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  className = '',
}) => {
  const titleId = useId();
  const descId = useId();
  const isDark = mode === 'dark';

  const hasTitle = title.trim().length > 0;
  const hasMessage = showMessage && message.trim().length > 0;
  const hasHeader = hasTitle || hasMessage;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby={hasTitle ? titleId : undefined}
      aria-describedby={hasMessage ? descId : undefined}
      aria-label={!hasTitle ? 'Action Sheet' : undefined}
      data-testid="slightly-ios-action-sheet"
      data-mode={mode}
      className={`font-sf-pro select-none ${className}`}
      style={{
        width: `${width}px`,
        maxWidth: '100%',
      }}
    >
      <LiquidGlassSurface
        cornerRadius={cornerRadius}
        mode={mode}
        glass={glass}
        backdropRef={backdropRef}
        backdropRevision={backdropRevision}
        positionKey={positionKey}
      >
        {/* Outer frame padding: exact Figma 14px all around */}
        <div className="flex flex-col" style={{ padding: '14px' }}>
          {/* Title and Description frame: padding 8px 8px 24px 8px, itemSpacing 10px */}
          {hasHeader && (
            <div
              className="flex flex-col text-left"
              style={{
                paddingTop: '8px',
                paddingRight: '8px',
                paddingBottom: '24px',
                paddingLeft: '8px',
                gap: '10px',
              }}
            >
              {hasTitle && (
                <h2
                  id={titleId}
                  className="m-0 break-words"
                  style={{
                    fontFamily: 'var(--si-sf-pro)',
                    fontWeight: 590,
                    fontSize: '17px',
                    lineHeight: '22px',
                    letterSpacing: '-0.43px',
                    color: isDark ? '#FFFFFF' : '#000000',
                  }}
                >
                  {title}
                </h2>
              )}

              {hasMessage && (
                <p
                  id={descId}
                  className="m-0 break-words"
                  style={{
                    fontFamily: 'var(--si-sf-pro)',
                    fontWeight: 400,
                    fontSize: '17px',
                    lineHeight: '22px',
                    letterSpacing: '-0.43px',
                    color: isDark ? 'rgba(255, 255, 255, 0.88)' : '#000000',
                  }}
                >
                  {message}
                </p>
              )}
            </div>
          )}

          {/* Actions Slot: vertical stack, itemSpacing 8px */}
          <div className="flex flex-col" style={{ gap: '8px' }}>
            {actions.map((action) => {
              const isDestructive = action.role === 'destructive';
              const labelColor = isDestructive
                ? isDark
                  ? '#FF453A'
                  : 'rgb(255, 56, 60)'
                : isDark
                  ? '#FFFFFF'
                  : '#000000';

              return (
                <button
                  key={action.id}
                  type="button"
                  disabled={action.disabled}
                  onClick={() => onAction?.(action)}
                  className={`group relative flex w-full items-center justify-center overflow-hidden rounded-full border-0 transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-45 ${
                    isDark
                      ? 'focus-visible:outline-white'
                      : 'focus-visible:outline-black'
                  }`}
                  style={{
                    height: '48px',
                    padding: '13px 16px',
                    borderRadius: '100px',
                    cursor: action.disabled ? 'not-allowed' : 'pointer',
                  }}
                >
                  {/* Action BG rectangle: Figma Fills/Secondary rgba(120, 120, 128, 0.16) */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-full transition-colors duration-150 ${
                      isDark
                        ? 'bg-[rgba(120,120,128,0.32)] group-hover:bg-[rgba(120,120,128,0.44)] group-active:bg-[rgba(120,120,128,0.52)]'
                        : 'bg-[rgba(120,120,128,0.16)] group-hover:bg-[rgba(120,120,128,0.24)] group-active:bg-[rgba(120,120,128,0.3)]'
                    }`}
                    style={{
                      mixBlendMode: isDark ? 'normal' : 'plus-darker',
                    }}
                  />

                  {/* Action Label: SF Pro 590, 17px/22px, -0.43px */}
                  <span
                    className="relative z-10 truncate"
                    style={{
                      fontFamily: 'var(--si-sf-pro)',
                      fontWeight: 590,
                      fontSize: '17px',
                      lineHeight: '22px',
                      letterSpacing: '-0.43px',
                      color: labelColor,
                    }}
                  >
                    {action.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </LiquidGlassSurface>
    </div>
  );
};

export interface ActionSheetModalProps extends ActionSheetProps {
  open: boolean;
  onClose: () => void;
  closeOnAction?: boolean;
}

/**
 * Interactive modal presentation wrapper for ActionSheet with backdrop scrim,
 * Escape key dismissal, and smooth CSS entrance. Zero external animation dependencies.
 */
export const ActionSheetModal: React.FC<ActionSheetModalProps> = ({
  open,
  onClose,
  closeOnAction = true,
  onAction,
  ...sheetProps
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-testid="action-sheet-modal-overlay"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity duration-150"
      />

      <div
        className="relative z-10 animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]"
      >
        <ActionSheet
          {...sheetProps}
          onAction={(action) => {
            onAction?.(action);
            if (closeOnAction) onClose();
          }}
        />
      </div>
    </div>
  );
};
