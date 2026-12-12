import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import { Check, Mic, Search, X } from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_SEARCH_BAR_COLORS,
  FIGMA_SEARCH_BAR_GLASS_DEFAULTS,
  SEARCH_BAR_VARIANT_METRICS,
  clampSearchBarWidth,
  type SearchBarMode,
  type SearchBarVariant,
} from './searchBarTokens';

export interface SearchBarProps {
  value?: string;
  defaultValue?: string;
  onChange?: (nextValue: string) => void;
  onSubmit?: (query: string) => void;
  onClear?: () => void;
  onMicClick?: () => void;
  onDoneClick?: () => void;
  variant?: SearchBarVariant;
  placeholder?: string;
  mode?: SearchBarMode;
  width?: number | string;
  showMic?: boolean;
  showDoneButton?: boolean;
  disabled?: boolean;
  glass?: FigmaGlassTokens;
  backdropRef?: RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Search Bar component faithfully implementing all 4 Figma nodes:
 * - 63:2162 ("accessory"): 330x48px Liquid Glass pill + 48x48px Done orb
 * - 63:2122 ("sidebar"): 200x44px Fills/Secondary capsule + dictation mic / clear
 * - 63:2184 ("toolbar-glass"): 130x36px Liquid Glass toolbar capsule
 * - 63:2191 ("compact"): 120x24px crisp field with 1px border shadow & clear pill
 */
export function SearchBar({
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  onClear,
  onMicClick,
  onDoneClick,
  variant = 'accessory',
  placeholder = 'Search',
  mode = 'light',
  width,
  showMic = true,
  showDoneButton = true,
  disabled = false,
  glass = FIGMA_SEARCH_BAR_GLASS_DEFAULTS,
  backdropRef,
  backdropRevision,
  ariaLabel = 'Search',
  className = '',
  style,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : uncontrolledValue;

  useEffect(() => {
    if (isControlled) {
      setUncontrolledValue(value);
    }
  }, [isControlled, value]);

  const metrics = SEARCH_BAR_VARIANT_METRICS[variant];
  const colors = FIGMA_SEARCH_BAR_COLORS[mode];
  const numericWidth =
    typeof width === 'number'
      ? clampSearchBarWidth(width, variant)
      : width === undefined
        ? metrics.defaultWidth
        : undefined;
  const resolvedFieldWidth = numericWidth !== undefined ? `${numericWidth}px` : width;

  const hasQuery = currentValue.length > 0;
  const displayMic = metrics.supportsMic && showMic && !hasQuery;
  const displayDone = metrics.supportsDone && showDoneButton;

  const handleInputChange = (next: string) => {
    if (disabled) return;
    if (!isControlled) setUncontrolledValue(next);
    onChange?.(next);
  };

  const handleClear = () => {
    if (disabled) return;
    if (!isControlled) setUncontrolledValue('');
    onChange?.('');
    onClear?.();
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === 'Enter') {
      onSubmit?.(currentValue);
    } else if (e.key === 'Escape' && hasQuery) {
      e.preventDefault();
      e.stopPropagation();
      handleClear();
    }
  };

  const iconColor =
    variant === 'accessory'
      ? colors.vibrantPrimary
      : variant === 'compact'
        ? colors.labelPrimary
        : colors.vibrantSecondary;

  const textColor =
    variant === 'compact'
      ? colors.labelPrimary
      : mode === 'dark'
        ? colors.vibrantPrimary
        : '#1A1A1A';

  const placeholderColor =
    variant === 'accessory'
      ? colors.vibrantTertiary
      : variant === 'compact'
        ? colors.labelSecondary
        : colors.vibrantSecondary;

  const glyphBoxSize = variant === 'compact' ? 16 : variant === 'toolbar-glass' ? 16 : 21;
  const clearBtnSize = variant === 'compact' ? 14 : 18;

  const innerContent = (
    <div
      className="flex w-full items-center"
      style={{
        height: metrics.height,
        paddingLeft: metrics.paddingLeft,
        paddingRight: metrics.paddingRight,
        gap: metrics.itemSpacing,
      }}
    >
      {/* Leading Search Glyph */}
      <span
        aria-hidden="true"
        className="flex shrink-0 items-center justify-center"
        style={{
          width: glyphBoxSize,
          height: variant === 'compact' ? 15 : metrics.lineHeight,
          color: iconColor,
        }}
      >
        <Search
          style={{
            width: metrics.iconSize,
            height: metrics.iconSize,
          }}
          strokeWidth={variant === 'compact' || variant === 'toolbar-glass' ? 2.1 : 1.9}
        />
      </span>

      {/* Text Input */}
      <input
        ref={inputRef}
        type="search"
        role="searchbox"
        aria-label={ariaLabel}
        disabled={disabled}
        value={currentValue}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => handleInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full min-w-0 bg-transparent font-sf-pro outline-none placeholder:text-[var(--si-search-ph-color)] placeholder:opacity-100 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
        style={{
          height: metrics.lineHeight,
          fontSize: metrics.fontSize,
          lineHeight: `${metrics.lineHeight}px`,
          fontWeight: metrics.fontWeight,
          letterSpacing: metrics.letterSpacing ? `${metrics.letterSpacing}px` : undefined,
          color: textColor,
          caretColor: colors.accent,
        }}
      />

      {/* Trailing Clear Button or Dictation Mic */}
      {hasQuery ? (
        <button
          type="button"
          onClick={handleClear}
          disabled={disabled}
          aria-label="Clear search"
          className="flex shrink-0 items-center justify-center rounded-full transition-transform active:scale-90"
          style={{
            width: clearBtnSize,
            height: clearBtnSize,
            backgroundColor: colors.clearPillBg,
            color: colors.clearPillFg,
          }}
        >
          <X
            style={{
              width: Math.round(clearBtnSize * 0.65),
              height: Math.round(clearBtnSize * 0.65),
            }}
            strokeWidth={2.7}
            aria-hidden="true"
          />
        </button>
      ) : displayMic ? (
        <button
          type="button"
          onClick={onMicClick}
          disabled={disabled}
          aria-label="Voice search"
          className="flex shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-80 active:scale-95"
          style={{
            width: 20,
            height: metrics.lineHeight,
            color: iconColor,
          }}
        >
          <Mic
            style={{
              width: metrics.iconSize,
              height: metrics.iconSize,
            }}
            strokeWidth={1.9}
            aria-hidden="true"
          />
        </button>
      ) : null}
    </div>
  );

  return (
    <div
      data-testid="slightly-ios-search-bar"
      data-variant={variant}
      data-mode={mode}
      data-focused={focused ? 'true' : 'false'}
      className={`inline-flex max-w-full shrink-0 items-center select-none ${
        disabled ? 'pointer-events-none opacity-45' : ''
      } ${className}`}
      style={{
        gap: displayDone ? metrics.doneGap : 0,
        ['--si-search-ph-color' as string]: placeholderColor,
        ...style,
      }}
    >
      {/* Search Field Container */}
      <div
        data-testid="slightly-ios-search-field"
        className="relative min-w-0 shrink transition-shadow duration-150"
        style={{
          width: resolvedFieldWidth,
          maxWidth: displayDone ? `calc(100% - ${metrics.doneSize + metrics.doneGap}px)` : '100%',
          height: metrics.height,
          borderRadius: metrics.cornerRadius,
          boxShadow: metrics.usesGlass
            ? focused
              ? colors.glassFocusShadow
              : undefined
            : variant === 'compact'
              ? focused
                ? colors.compactFocusShadow
                : colors.compactBorderShadow
              : focused
                ? `0 0 0 2px ${colors.accent}44`
                : undefined,
          backgroundColor: metrics.usesGlass
            ? undefined
            : variant === 'sidebar'
              ? focused
                ? colors.sidebarFillFocus
                : colors.sidebarFill
              : colors.compactFill,
        }}
      >
        {metrics.usesGlass ? (
          <LiquidGlassSurface
            cornerRadius={metrics.height / 2}
            mode={mode}
            glass={glass}
            backdropRef={backdropRef}
            backdropRevision={backdropRevision}
            className="h-full w-full"
          >
            {innerContent}
          </LiquidGlassSurface>
        ) : (
          innerContent
        )}
      </div>

      {/* Accessory Bar Circular Done Button (48x48px Liquid Glass Orb, Checkmark 17px) */}
      {displayDone && (
        <div
          data-testid="slightly-ios-search-done-orb"
          className="relative shrink-0"
          style={{
            width: metrics.doneSize,
            height: metrics.doneSize,
            borderRadius: 1000,
          }}
        >
          <LiquidGlassSurface
            cornerRadius={metrics.doneSize / 2}
            mode={mode}
            glass={glass}
            backdropRef={backdropRef}
            backdropRevision={backdropRevision}
            className="h-full w-full"
          >
            <button
              type="button"
              disabled={disabled}
              onClick={() => (onDoneClick ? onDoneClick() : onSubmit?.(currentValue))}
              aria-label="Done searching"
              className="flex items-center justify-center rounded-full transition-transform active:scale-95"
              style={{
                width: metrics.doneSize,
                height: metrics.doneSize,
                color: colors.vibrantPrimary,
              }}
            >
              <Check style={{ width: 18, height: 18 }} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </LiquidGlassSurface>
        </div>
      )}
    </div>
  );
}
