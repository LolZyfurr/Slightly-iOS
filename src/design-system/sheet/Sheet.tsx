import React, { useEffect } from 'react';
import { ArrowUp, Search, X } from 'lucide-react';
import {
  FIGMA_SHEET_COLORS,
  FIGMA_SHEET_DEFAULTS,
  FIGMA_SHEET_DIMENSIONS,
  clampSheetHeight,
  clampSheetRadius,
  clampSheetWidth,
  type SheetMode,
} from './sheetTokens';

export interface SheetProps {
  title?: string;
  subtitle?: string;
  showSubtitle?: boolean;
  showGrabber?: boolean;
  showSearch?: boolean;
  searchQuery?: string;
  onSearchChange?: (next: string) => void;
  searchPlaceholder?: string;
  dockedBottom?: boolean;
  mode?: SheetMode;
  width?: number;
  height?: number;
  cornerRadius?: number;
  onClose?: () => void;
  onConfirm?: () => void;
  closeAriaLabel?: string;
  confirmAriaLabel?: string;
  confirmIcon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Sheet: React.FC<SheetProps> = ({
  title = FIGMA_SHEET_DEFAULTS.title,
  subtitle = FIGMA_SHEET_DEFAULTS.subtitle,
  showSubtitle = FIGMA_SHEET_DEFAULTS.showSubtitle,
  showGrabber = FIGMA_SHEET_DEFAULTS.showGrabber,
  showSearch = FIGMA_SHEET_DEFAULTS.showSearch,
  searchQuery = '',
  onSearchChange,
  searchPlaceholder = 'Search',
  dockedBottom = FIGMA_SHEET_DEFAULTS.dockedBottom,
  mode = FIGMA_SHEET_DEFAULTS.mode,
  width = FIGMA_SHEET_DEFAULTS.width,
  height = FIGMA_SHEET_DEFAULTS.height,
  cornerRadius = FIGMA_SHEET_DEFAULTS.cornerRadius,
  onClose,
  onConfirm,
  closeAriaLabel = 'Close sheet',
  confirmAriaLabel = 'Confirm',
  confirmIcon,
  children,
  className = '',
  style,
}) => {
  const colors = FIGMA_SHEET_COLORS[mode];
  const resolvedWidth = clampSheetWidth(width);
  const resolvedHeight = clampSheetHeight(height);
  const resolvedRadius = clampSheetRadius(cornerRadius);
  const bottomRadius = dockedBottom ? 0 : resolvedRadius;

  return (
    <section
      data-testid="slightly-ios-sheet"
      data-slightly-ios="sheet"
      data-mode={mode}
      aria-label={title}
      className={`font-sf-pro flex flex-col overflow-hidden ${className}`}
      style={{
        width: `${resolvedWidth}px`,
        maxWidth: '100%',
        height: `${resolvedHeight}px`,
        maxHeight: '100%',
        borderTopLeftRadius: `${resolvedRadius}px`,
        borderTopRightRadius: `${resolvedRadius}px`,
        borderBottomLeftRadius: `${bottomRadius}px`,
        borderBottomRightRadius: `${bottomRadius}px`,
        backgroundColor: colors.background,
        boxShadow: colors.shadow,
        color: colors.title,
        ...style,
      }}
    >
      {/* Grabber (60×4px pill, 6px top padding) */}
      {showGrabber && (
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingTop: `${FIGMA_SHEET_DIMENSIONS.grabberPaddingTop}px`,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: `${FIGMA_SHEET_DIMENSIONS.grabberWidth}px`,
              height: `${FIGMA_SHEET_DIMENSIONS.grabberHeight}px`,
              borderRadius: '100px',
              backgroundColor: colors.grabber,
            }}
          />
        </div>
      )}

      {/* Top Toolbar (54px height, 10px L/R/B padding) */}
      <header
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: `${FIGMA_SHEET_DIMENSIONS.toolbarHeight}px`,
          padding: `${showGrabber ? 0 : 10}px ${FIGMA_SHEET_DIMENSIONS.toolbarPaddingX}px ${FIGMA_SHEET_DIMENSIONS.toolbarPaddingBottom}px`,
          borderBottom: `0.5px solid ${colors.toolbarHairline}`,
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeAriaLabel}
          style={{
            width: `${FIGMA_SHEET_DIMENSIONS.toolbarButtonSize}px`,
            height: `${FIGMA_SHEET_DIMENSIONS.toolbarButtonSize}px`,
            borderRadius: '999px',
            backgroundColor: colors.closeBg,
            border: `0.5px solid ${colors.closeBorder}`,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
            color: colors.closeIcon,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <X className="h-[18px] w-[18px]" strokeWidth={2.1} aria-hidden="true" />
        </button>

        <div
          style={{
            position: 'absolute',
            left: '64px',
            right: '64px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2px',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontSize: '15px',
              lineHeight: '20px',
              fontWeight: 590,
              letterSpacing: '-0.23px',
              color: colors.title,
              maxWidth: '100%',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {title}
          </span>
          {showSubtitle && subtitle && (
            <span
              style={{
                fontSize: '12px',
                lineHeight: '16px',
                fontWeight: 510,
                letterSpacing: '0px',
                color: colors.subtitle,
                maxWidth: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {subtitle}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onConfirm ?? onClose}
          aria-label={confirmAriaLabel}
          style={{
            width: `${FIGMA_SHEET_DIMENSIONS.toolbarButtonSize}px`,
            height: `${FIGMA_SHEET_DIMENSIONS.toolbarButtonSize}px`,
            borderRadius: '999px',
            backgroundColor: colors.accentBg,
            boxShadow: '0 4px 14px rgba(0, 136, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
            color: colors.accentIcon,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {confirmIcon ?? <ArrowUp className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />}
        </button>
      </header>

      {/* Optional Sheet Search Bar */}
      {showSearch && (
        <div
          style={{
            padding: '10px 14px 4px',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              height: '36px',
              padding: '0 12px',
              borderRadius: '100px',
              backgroundColor: colors.searchBg,
            }}
          >
            <Search
              className="h-4 w-4 shrink-0"
              style={{ color: colors.subtitle }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              style={{
                width: '100%',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '15px',
                color: colors.title,
              }}
            />
          </div>
        </div>
      )}

      {/* Scrollable Body */}
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </section>
  );
};

export interface SheetModalProps extends SheetProps {
  open: boolean;
  onClose: () => void;
}

export const SheetModal: React.FC<SheetModalProps> = ({ open, onClose, ...sheetProps }) => {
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
      data-testid="sheet-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={sheetProps.title ?? 'Sheet dialog'}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/40 backdrop-blur-[4px]"
      />
      <div className="relative z-10 flex max-h-[88vh] max-w-full justify-center animate-[siSheetIn_200ms_cubic-bezier(0.16,1,0.3,1)_both]">
        <Sheet {...sheetProps} onClose={onClose} />
      </div>
    </div>
  );
};
