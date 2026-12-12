import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  DEFAULT_COMBO_BOX_OPTIONS,
  FIGMA_COMBO_BOX_COLORS,
  FIGMA_COMBO_BOX_DIMENSIONS,
  FIGMA_COMBO_BOX_GLASS_DEFAULTS,
  clampComboBoxWidth,
  filterComboBoxOptions,
  resolveNextHighlightIndex,
  type ComboBoxMenuSurface,
  type ComboBoxMode,
  type ComboBoxOption,
} from './comboBoxTokens';

export interface ComboBoxProps {
  value?: string;
  onChange?: (nextValue: string, option?: ComboBoxOption) => void;
  options?: readonly ComboBoxOption[];
  placeholder?: string;
  showText?: boolean;
  mode?: ComboBoxMode;
  width?: number | string;
  menuSurface?: ComboBoxMenuSurface;
  filterable?: boolean;
  allowCustomValue?: boolean;
  disabled?: boolean;
  glass?: FigmaGlassTokens;
  backdropRef?: RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Combo Box component implementing Figma node 63:1669 ("Combo Box"):
 * 24px height, 6px field radius, 8px left / 28px right text inset, 24×20px nested
 * chevron button (4.5px radius, 2px inset), SF Pro 510 13px text, and Liquid Glass menu.
 */
export function ComboBox({
  value = 'Value',
  onChange,
  options = DEFAULT_COMBO_BOX_OPTIONS,
  placeholder = 'Select...',
  showText = true,
  mode = 'light',
  width = FIGMA_COMBO_BOX_DIMENSIONS.defaultWidth,
  menuSurface = 'glass',
  filterable = true,
  allowCustomValue = true,
  disabled = false,
  glass = FIGMA_COMBO_BOX_GLASS_DEFAULTS,
  backdropRef,
  backdropRevision,
  ariaLabel = 'Combo box',
  className = '',
  style,
}: ComboBoxProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listboxId = useId();
  const optionIdPrefix = useId();

  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const [draftText, setDraftText] = useState(value);
  const [typingFilterActive, setTypingFilterActive] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  useEffect(() => {
    setDraftText(value);
  }, [value]);

  // Close popup when clicking outside
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: globalThis.PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setTypingFilterActive(false);
        if (!allowCustomValue) {
          setDraftText(value);
        }
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [open, allowCustomValue, value]);

  const colors = FIGMA_COMBO_BOX_COLORS[mode];
  const isDark = mode === 'dark';
  const numericWidth = typeof width === 'number' ? clampComboBoxWidth(width) : undefined;
  const resolvedWidth = numericWidth !== undefined ? `${numericWidth}px` : width;

  const visibleOptions = useMemo(
    () => filterComboBoxOptions(options, typingFilterActive ? draftText : '', filterable),
    [options, typingFilterActive, draftText, filterable]
  );

  const selectOption = (option: ComboBoxOption) => {
    if (option.disabled || disabled) return;
    setDraftText(option.label);
    setTypingFilterActive(false);
    setOpen(false);
    onChange?.(option.label, option);
    inputRef.current?.focus();
  };

  const handleToggleMenu = () => {
    if (disabled) return;
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        setTypingFilterActive(false);
        const currentIdx = options.findIndex((o) => o.label === value && !o.disabled);
        setHighlightIndex(currentIdx >= 0 ? currentIdx : 0);
      }
      return next;
    });
    inputRef.current?.focus();
  };

  const handleInputChange = (nextRaw: string) => {
    if (disabled) return;
    setDraftText(nextRaw);
    setTypingFilterActive(true);
    setOpen(true);
    const nextFiltered = filterComboBoxOptions(options, nextRaw, filterable);
    setHighlightIndex(nextFiltered.findIndex((o) => !o.disabled));
    if (allowCustomValue) {
      const matched = options.find((o) => o.label === nextRaw);
      onChange?.(nextRaw, matched);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setTypingFilterActive(false);
        const startIdx = options.findIndex((o) => o.label === value && !o.disabled);
        setHighlightIndex(startIdx >= 0 ? startIdx : resolveNextHighlightIndex(-1, 'next', options));
      } else {
        setHighlightIndex((prev) => resolveNextHighlightIndex(prev, 'next', visibleOptions));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setTypingFilterActive(false);
        setHighlightIndex(resolveNextHighlightIndex(-1, 'prev', options));
      } else {
        setHighlightIndex((prev) => resolveNextHighlightIndex(prev, 'prev', visibleOptions));
      }
    } else if (e.key === 'Enter') {
      if (open && highlightIndex >= 0 && visibleOptions[highlightIndex]) {
        e.preventDefault();
        selectOption(visibleOptions[highlightIndex]);
      } else if (allowCustomValue) {
        onChange?.(draftText);
        setOpen(false);
      }
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        setTypingFilterActive(false);
        if (!allowCustomValue) setDraftText(value);
      }
    }
  };

  const displayInputText = showText ? draftText : '';
  const activeOptionId =
    open && highlightIndex >= 0 && visibleOptions[highlightIndex]
      ? `${optionIdPrefix}-${visibleOptions[highlightIndex].id}`
      : undefined;

  const menuBody = (
    <div className="flex flex-col gap-0.5 p-1.5">
      {visibleOptions.length === 0 ? (
        <div
          className="px-2.5 py-2 text-center font-sf-pro text-[12px]"
          style={{ color: colors.placeholder }}
        >
          No matching options
        </div>
      ) : (
        visibleOptions.map((opt, idx) => {
          const isSelected = opt.label === value;
          const isHighlighted = idx === highlightIndex;
          return (
            <button
              key={opt.id}
              id={`${optionIdPrefix}-${opt.id}`}
              type="button"
              role="option"
              aria-selected={isSelected}
              disabled={opt.disabled}
              onMouseEnter={() => setHighlightIndex(idx)}
              onMouseDown={(e) => {
                e.preventDefault();
                selectOption(opt);
              }}
              className="flex w-full items-center gap-1.5 rounded-[9px] px-2 py-1 text-left font-sf-pro text-[13px] leading-[16px] transition-colors disabled:opacity-40"
              style={{
                fontWeight: isSelected ? 600 : 510,
                backgroundColor: isHighlighted ? colors.optionActiveBg : 'transparent',
                color: isHighlighted ? colors.optionActiveText : colors.textPrimary,
              }}
            >
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                {isSelected && <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />}
              </span>
              <span className="truncate">{opt.label}</span>
            </button>
          );
        })
      )}
    </div>
  );

  return (
    <div
      ref={rootRef}
      data-testid="slightly-ios-combo-box"
      data-mode={mode}
      data-open={open ? 'true' : 'false'}
      className={`relative inline-flex shrink-0 select-none ${
        disabled ? 'pointer-events-none opacity-45' : ''
      } ${className}`}
      style={{
        width: resolvedWidth,
        height: FIGMA_COMBO_BOX_DIMENSIONS.height,
        ...style,
      }}
    >
      {/* Text Field BG + Border + Input */}
      <div
        className="relative flex h-full w-full items-center transition-shadow duration-150"
        style={{
          borderRadius: FIGMA_COMBO_BOX_DIMENSIONS.borderRadius,
          backgroundColor: colors.fill,
          boxShadow: focused || open ? colors.focusShadow : colors.borderShadow,
        }}
      >
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          disabled={disabled}
          value={displayInputText}
          placeholder={showText ? placeholder : ''}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            if (!allowCustomValue) {
              setDraftText(value);
            }
          }}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="h-full w-full min-w-0 bg-transparent font-sf-pro outline-none placeholder:opacity-100"
          style={{
            paddingLeft: FIGMA_COMBO_BOX_DIMENSIONS.textInsetLeft,
            paddingRight: FIGMA_COMBO_BOX_DIMENSIONS.textInsetRight,
            fontSize: FIGMA_COMBO_BOX_DIMENSIONS.fontSize,
            lineHeight: `${FIGMA_COMBO_BOX_DIMENSIONS.lineHeight}px`,
            fontWeight: FIGMA_COMBO_BOX_DIMENSIONS.fontWeight,
            color: colors.textPrimary,
            borderRadius: FIGMA_COMBO_BOX_DIMENSIONS.borderRadius,
          }}
        />

        {/* Nested Combo Box Button (24×20px, 2px inset, r:4.5px, 11px bold chevron) */}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Toggle combo box options"
          aria-expanded={open}
          disabled={disabled}
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          onClick={handleToggleMenu}
          className="absolute flex items-center justify-center transition-colors duration-150"
          style={{
            top: FIGMA_COMBO_BOX_DIMENSIONS.containerInset,
            right: FIGMA_COMBO_BOX_DIMENSIONS.containerInset,
            bottom: FIGMA_COMBO_BOX_DIMENSIONS.containerInset,
            width: FIGMA_COMBO_BOX_DIMENSIONS.buttonWidth,
            height: FIGMA_COMBO_BOX_DIMENSIONS.buttonHeight,
            borderRadius: FIGMA_COMBO_BOX_DIMENSIONS.buttonRadius,
            backgroundColor: open
              ? colors.buttonBgActive
              : btnHovered
                ? colors.buttonBgHover
                : colors.buttonBg,
            color: colors.chevron,
          }}
        >
          <ChevronDown
            style={{
              width: FIGMA_COMBO_BOX_DIMENSIONS.chevronFontSize,
              height: FIGMA_COMBO_BOX_DIMENSIONS.chevronFontSize,
              transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Dropdown Listbox */}
      {open && (
        <div
          id={listboxId}
          role="listbox"
          data-testid="slightly-ios-combo-box-listbox"
          className="absolute left-0 top-[calc(100%+6px)] z-40 min-w-[148px] max-w-[360px] animate-[siSheetIn_150ms_cubic-bezier(0.16,1,0.3,1)_both]"
          style={{
            width: numericWidth !== undefined ? Math.max(148, numericWidth) : '100%',
          }}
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
