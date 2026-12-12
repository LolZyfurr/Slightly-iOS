import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  DEFAULT_POPUP_BUTTON_OPTIONS,
  FIGMA_POPUP_BUTTON_COLORS,
  FIGMA_POPUP_BUTTON_GLASS_DEFAULTS,
  POPUP_BUTTON_VARIANT_METRICS,
  clampPopupButtonWidth,
  resolveNextPopupOptionIndex,
  type PopupButtonMenuSurface,
  type PopupButtonMode,
  type PopupButtonOption,
  type PopupButtonVariant,
} from './popupButtonTokens';

export interface PopupButtonProps {
  value?: string;
  defaultValue?: string;
  onChange?: (nextValue: string, option?: PopupButtonOption) => void;
  options?: readonly PopupButtonOption[];
  variant?: PopupButtonVariant;
  mode?: PopupButtonMode;
  width?: number | string;
  menuSurface?: PopupButtonMenuSurface;
  disabled?: boolean;
  glass?: FigmaGlassTokens;
  backdropRef?: RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Pop-Up Button component implementing all 3 Figma nodes:
 * - 63:2297 ("glass"): 36px XL Liquid Glass capsule with vibrant label + double chevron
 * - 63:2306 ("content-area"): 100×24px Content Area bar with 12px left inset & 24×24 chevrons
 * - 63:2321 ("inline"): 44px touch-target Accents/Blue 18px Semibold inline selector
 */
export function PopupButton({
  value,
  defaultValue,
  onChange,
  options = DEFAULT_POPUP_BUTTON_OPTIONS,
  variant = 'glass',
  mode = 'light',
  width,
  menuSurface = 'glass',
  disabled = false,
  glass = FIGMA_POPUP_BUTTON_GLASS_DEFAULTS,
  backdropRef,
  backdropRevision,
  ariaLabel = 'Pop-up selector',
  className = '',
  style,
}: PopupButtonProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listboxId = useId();
  const optionPrefix = useId();

  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    () => defaultValue ?? options[0]?.id ?? ''
  );
  const currentValue = isControlled ? value : uncontrolledValue;

  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: globalThis.PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleWindowKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleWindowKeyDown, true);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleWindowKeyDown, true);
    };
  }, [open]);

  const metrics = POPUP_BUTTON_VARIANT_METRICS[variant];
  const colors = FIGMA_POPUP_BUTTON_COLORS[mode];
  const isDark = mode === 'dark';

  const activeOption = options.find((o) => o.id === currentValue) ?? options[0];
  const activeLabel = activeOption?.label ?? 'Label';

  const resolvedWidth =
    typeof width === 'number'
      ? `${clampPopupButtonWidth(width, variant)}px`
      : width !== undefined
        ? width
        : variant === 'content-area'
          ? `${metrics.defaultWidth}px`
          : undefined;

  const openMenu = () => {
    if (disabled) return;
    const selectedIdx = options.findIndex((o) => o.id === currentValue && !o.disabled);
    setHighlightIndex(
      selectedIdx >= 0 ? selectedIdx : resolveNextPopupOptionIndex(-1, 'next', options)
    );
    setOpen(true);
  };

  const selectOption = (opt: PopupButtonOption) => {
    if (disabled || opt.disabled) return;
    if (!isControlled) setUncontrolledValue(opt.id);
    setOpen(false);
    onChange?.(opt.id, opt);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setHighlightIndex((prev) => resolveNextPopupOptionIndex(prev, 'next', options));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setHighlightIndex((prev) => resolveNextPopupOptionIndex(prev, 'prev', options));
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else if (highlightIndex >= 0 && options[highlightIndex]) {
        selectOption(options[highlightIndex]);
      } else {
        setOpen(false);
      }
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
      }
    }
  };

  const menuBody = (
    <div className="flex flex-col gap-0.5 p-1.5">
      {options.map((opt, idx) => {
        const isSelected = opt.id === currentValue;
        const isHighlighted = idx === highlightIndex;
        return (
          <button
            key={opt.id}
            id={`${optionPrefix}-${opt.id}`}
            type="button"
            role="option"
            aria-selected={isSelected}
            disabled={opt.disabled}
            onMouseEnter={() => setHighlightIndex(idx)}
            onMouseDown={(e) => {
              e.preventDefault();
              selectOption(opt);
            }}
            className="flex w-full items-center gap-1.5 rounded-[9px] px-2 py-1.5 text-left font-sf-pro text-[13px] leading-[16px] transition-colors disabled:opacity-40"
            style={{
              fontWeight: isSelected ? 600 : 510,
              backgroundColor: isHighlighted ? colors.optionActiveBg : 'transparent',
              color: isHighlighted ? colors.optionActiveText : colors.labelPrimary,
            }}
          >
            <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center">
              {isSelected && <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />}
            </span>
            <span className="truncate">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );

  const renderTrigger = () => {
    if (variant === 'glass') {
      return (
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            setPressed(false);
          }}
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          className="relative inline-flex items-center justify-center outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#0088FF] active:scale-[0.98]"
          style={{
            width: resolvedWidth,
            height: metrics.height,
            borderRadius: metrics.cornerRadius,
          }}
        >
          <LiquidGlassSurface
            cornerRadius={metrics.height / 2}
            mode={mode}
            glass={glass}
            backdropRef={backdropRef}
            backdropRevision={backdropRevision}
            className="h-full w-full"
          >
            <span
              className="flex h-full w-full items-center justify-center whitespace-nowrap font-sf-pro transition-opacity"
              style={{
                paddingLeft: metrics.paddingLeft,
                paddingRight: metrics.paddingRight,
                gap: metrics.itemSpacing,
                fontSize: metrics.fontSize,
                lineHeight: `${metrics.lineHeight}px`,
                fontWeight: metrics.fontWeight,
                color: colors.vibrantPrimary,
                opacity: pressed ? 0.72 : hovered ? 0.92 : 1,
              }}
            >
              <span className="truncate">{activeLabel}</span>
              <ChevronsUpDown
                style={{ width: 12, height: 12 }}
                strokeWidth={2.2}
                className="shrink-0"
                aria-hidden="true"
              />
            </span>
          </LiquidGlassSurface>
        </button>
      );
    }

    if (variant === 'content-area') {
      const bg = open || pressed
        ? colors.contentBgActive
        : hovered
          ? colors.contentBgHover
          : colors.contentBg;
      return (
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            setPressed(false);
          }}
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          className="inline-flex items-center justify-between overflow-hidden font-sf-pro outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#0088FF]"
          style={{
            width: resolvedWidth,
            height: metrics.height,
            borderRadius: metrics.cornerRadius,
            paddingLeft: metrics.paddingLeft,
            paddingRight: 0,
            gap: metrics.itemSpacing,
            backgroundColor: bg,
            color: colors.labelPrimary,
            fontSize: metrics.fontSize,
            lineHeight: `${metrics.lineHeight}px`,
            fontWeight: metrics.fontWeight,
          }}
        >
          <span className="min-w-0 flex-1 truncate text-left">{activeLabel}</span>
          <span
            className="flex h-[24px] w-[24px] shrink-0 items-center justify-center"
            aria-hidden="true"
          >
            <ChevronsUpDown style={{ width: 11, height: 11 }} strokeWidth={2.4} />
          </span>
        </button>
      );
    }

    // Inline Tinted Link-Style Pop-Up Button (Figma 63:2321)
    return (
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setPressed(false);
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        className="inline-flex items-center whitespace-nowrap rounded-lg px-1 font-sf-pro outline-none transition-opacity duration-150 focus-visible:ring-2 focus-visible:ring-[#0088FF]"
        style={{
          width: resolvedWidth,
          height: metrics.height,
          gap: metrics.itemSpacing,
          fontSize: metrics.fontSize,
          lineHeight: `${metrics.lineHeight}px`,
          fontWeight: metrics.fontWeight,
          color: hovered ? colors.accentHover : colors.accent,
          opacity: pressed ? 0.65 : 1,
        }}
      >
        <span className="truncate">{activeLabel}</span>
        <ChevronsUpDown
          style={{ width: 15, height: 15 }}
          strokeWidth={2.3}
          className="shrink-0"
          aria-hidden="true"
        />
      </button>
    );
  };

  return (
    <div
      ref={rootRef}
      data-testid="slightly-ios-popup-button"
      data-variant={variant}
      data-mode={mode}
      data-open={open ? 'true' : 'false'}
      data-value={currentValue}
      className={`relative inline-flex shrink-0 select-none ${
        disabled ? 'pointer-events-none opacity-45' : ''
      } ${className}`}
      style={style}
    >
      {renderTrigger()}

      {open && (
        <div
          id={listboxId}
          role="listbox"
          data-testid="slightly-ios-popup-button-menu"
          className="absolute left-0 top-[calc(100%+6px)] z-40 min-w-[164px] max-w-[280px] animate-[siSheetIn_150ms_cubic-bezier(0.16,1,0.3,1)_both]"
        >
          {menuSurface === 'glass' ? (
            <LiquidGlassSurface
              cornerRadius={14}
              mode={mode}
              glass={glass}
              backdropRef={backdropRef}
              backdropRevision={backdropRevision}
            >
              {menuBody}
            </LiquidGlassSurface>
          ) : (
            <div
              className="overflow-hidden rounded-[14px]"
              style={{
                backgroundColor: colors.menuSolidBg,
                border: `1px solid ${colors.menuSolidBorder}`,
                boxShadow: isDark
                  ? '0 14px 34px rgba(0, 0, 0, 0.52)'
                  : '0 12px 32px rgba(0, 0, 0, 0.16), 0 0 0 0.5px rgba(0, 0, 0, 0.08)',
              }}
            >
              {menuBody}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
