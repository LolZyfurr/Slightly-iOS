import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import {
  FIGMA_TEXT_FIELD_COLORS,
  FIGMA_TEXT_FIELD_DEFAULTS,
  TEXT_FIELD_VARIANT_METRICS,
  clampTextFieldWidth,
  resolveTextFieldVisualState,
  type TextFieldMode,
  type TextFieldRowSpec,
  type TextFieldVariant,
} from './textFieldTokens';

export interface TextFieldProps {
  variant?: TextFieldVariant;
  value?: string;
  defaultValue?: string;
  onChange?: (nextValue: string) => void;
  placeholder?: string;
  /** Shows a second stacked 52px input row inside the Grouped variant (Figma 63:3997). */
  secondField?: boolean;
  secondaryValue?: string;
  defaultSecondaryValue?: string;
  onSecondaryChange?: (nextValue: string) => void;
  secondaryPlaceholder?: string;
  /** Optional multi-row override for Grouped variant (1-4 rows). */
  rows?: TextFieldRowSpec[];
  onRowChange?: (rowId: string, nextValue: string) => void;
  onSubmit?: (value: string) => void;
  mode?: TextFieldMode;
  width?: number | string;
  /** Controls visibility of the top 1px Separators/Vibrant divider in List-Row mode. */
  showTopSeparator?: boolean;
  /** Matches Figma 63:4014 "Show Text" boolean for Compact Desktop idle bezel preview. */
  showText?: boolean;
  showClearButton?: boolean;
  secure?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  secondaryAriaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Text Field component implementing Figma nodes:
 * - 63:3997 ("grouped"): 272×104px Fills/Secondary capsule, r:26px, 52px rows, Separators/Vibrant
 * - 63:4009 ("list-row"): 402×52px full-width field with 1px top separator and 16px L/R inset
 * - 63:4014 ("compact"): 120×24px crisp desktop bezel, r:6px (Global/Radius), 8px Fields/Inset
 */
export function TextField({
  variant = FIGMA_TEXT_FIELD_DEFAULTS.variant,
  value,
  defaultValue = '',
  onChange,
  placeholder = FIGMA_TEXT_FIELD_DEFAULTS.placeholder,
  secondField = FIGMA_TEXT_FIELD_DEFAULTS.secondField,
  secondaryValue,
  defaultSecondaryValue = '',
  onSecondaryChange,
  secondaryPlaceholder = FIGMA_TEXT_FIELD_DEFAULTS.secondaryPlaceholder,
  rows,
  onRowChange,
  onSubmit,
  mode = FIGMA_TEXT_FIELD_DEFAULTS.mode,
  width,
  showTopSeparator = true,
  showText = true,
  showClearButton = true,
  secure = false,
  disabled = false,
  ariaLabel = 'Text field',
  secondaryAriaLabel = 'Secondary text field',
  className = '',
  style,
}: TextFieldProps) {
  const primaryInputRef = useRef<HTMLInputElement | null>(null);
  const secondaryInputRef = useRef<HTMLInputElement | null>(null);

  const [uncontrolledPrimary, setUncontrolledPrimary] = useState(defaultValue);
  const [uncontrolledSecondary, setUncontrolledSecondary] = useState(defaultSecondaryValue);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const isPrimaryControlled = value !== undefined;
  const isSecondaryControlled = secondaryValue !== undefined;

  const currentPrimary = isPrimaryControlled ? value : uncontrolledPrimary;
  const currentSecondary = isSecondaryControlled ? secondaryValue : uncontrolledSecondary;

  useEffect(() => {
    if (isPrimaryControlled) setUncontrolledPrimary(value);
  }, [isPrimaryControlled, value]);

  useEffect(() => {
    if (isSecondaryControlled) setUncontrolledSecondary(secondaryValue);
  }, [isSecondaryControlled, secondaryValue]);

  const metrics = TEXT_FIELD_VARIANT_METRICS[variant];
  const palette = FIGMA_TEXT_FIELD_COLORS[mode];

  const numericWidth =
    typeof width === 'number'
      ? clampTextFieldWidth(width, variant)
      : width === undefined
        ? metrics.defaultWidth
        : undefined;
  const resolvedWidth = numericWidth !== undefined ? `${numericWidth}px` : width;

  const handlePrimaryChange = (next: string) => {
    if (disabled) return;
    if (!isPrimaryControlled) setUncontrolledPrimary(next);
    onChange?.(next);
  };

  const handleSecondaryChange = (next: string) => {
    if (disabled) return;
    if (!isSecondaryControlled) setUncontrolledSecondary(next);
    onSecondaryChange?.(next);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, currentVal: string) => {
    if (disabled) return;
    if (e.key === 'Enter') {
      onSubmit?.(currentVal);
    }
  };

  // Compact Desktop Variant (63:4014 — 120×24px, r:6px, 8px inset)
  if (variant === 'compact') {
    const isFocused = focusedIndex === 0;
    const visualState = resolveTextFieldVisualState(currentPrimary, isFocused, disabled, showText);
    const shouldRenderValue = showText || isFocused;
    const hasValue = shouldRenderValue && currentPrimary.length > 0;

    return (
      <div
        data-testid="slightly-ios-text-field"
        data-slightly-ios="text-field"
        data-variant="compact"
        data-mode={mode}
        data-state={visualState}
        data-show-text={showText ? 'true' : 'false'}
        className={`font-sf-pro relative flex items-center transition-shadow ${
          disabled ? 'opacity-50' : ''
        } ${className}`.trim()}
        style={{
          width: resolvedWidth,
          maxWidth: '100%',
          height: `${metrics.rowHeight}px`,
          borderRadius: `${metrics.cornerRadius}px`,
          paddingLeft: `${metrics.paddingLeft}px`,
          paddingRight: `${metrics.paddingRight}px`,
          backgroundColor: palette.compactFill,
          boxShadow: isFocused ? palette.compactFocusShadow : palette.compactShadow,
          ...style,
        }}
      >
        <input
          ref={primaryInputRef}
          type={secure ? 'password' : 'text'}
          value={shouldRenderValue ? currentPrimary : ''}
          onChange={(e) => handlePrimaryChange(e.target.value)}
          onFocus={() => setFocusedIndex(0)}
          onBlur={() => setFocusedIndex(null)}
          onKeyDown={(e) => handleKeyDown(e, currentPrimary)}
          placeholder={shouldRenderValue ? placeholder : ''}
          disabled={disabled}
          aria-label={ariaLabel}
          style={{
            color: palette.text,
            fontSize: `${metrics.fontSize}px`,
            lineHeight: `${metrics.lineHeight}px`,
            letterSpacing: `${metrics.letterSpacing}px`,
            fontWeight: metrics.fontWeight,
            '--si-tf-placeholder': palette.placeholder,
          } as CSSProperties}
          className="w-full min-w-0 bg-transparent outline-none placeholder:text-[color:var(--si-tf-placeholder)] disabled:cursor-not-allowed"
        />
        {showClearButton && hasValue && !disabled && (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              handlePrimaryChange('');
              primaryInputRef.current?.focus();
            }}
            aria-label="Clear text field"
            className="ml-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-85"
            style={{ backgroundColor: palette.clearBg, color: palette.clearIcon }}
          >
            <X className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
      </div>
    );
  }

  // List-Row Variant (63:4009 — 402×52px, top 1px Separators/Vibrant, 16px inset)
  if (variant === 'list-row') {
    const isFocused = focusedIndex === 0;
    const visualState = resolveTextFieldVisualState(currentPrimary, isFocused, disabled);
    const hasValue = currentPrimary.length > 0;

    return (
      <div
        data-testid="slightly-ios-text-field"
        data-slightly-ios="text-field"
        data-variant="list-row"
        data-mode={mode}
        data-state={visualState}
        className={`font-sf-pro relative flex flex-col justify-center transition-colors ${
          disabled ? 'opacity-50' : ''
        } ${className}`.trim()}
        style={{
          width: resolvedWidth,
          maxWidth: '100%',
          height: `${metrics.rowHeight}px`,
          paddingLeft: `${metrics.paddingLeft}px`,
          paddingRight: `${metrics.paddingRight}px`,
          backgroundColor: isFocused ? palette.listFocusBg : 'transparent',
          ...style,
        }}
      >
        {showTopSeparator && (
          <div
            aria-hidden="true"
            style={{
              height: '1px',
              width: '100%',
              backgroundColor: palette.separator,
            }}
          />
        )}
        <div className="flex flex-1 items-center gap-2">
          <input
            ref={primaryInputRef}
            type={secure ? 'password' : 'text'}
            value={currentPrimary}
            onChange={(e) => handlePrimaryChange(e.target.value)}
            onFocus={() => setFocusedIndex(0)}
            onBlur={() => setFocusedIndex(null)}
            onKeyDown={(e) => handleKeyDown(e, currentPrimary)}
            placeholder={placeholder}
            disabled={disabled}
            aria-label={ariaLabel}
            style={{
              color: palette.text,
              fontSize: `${metrics.fontSize}px`,
              lineHeight: `${metrics.lineHeight}px`,
              letterSpacing: `${metrics.letterSpacing}px`,
              fontWeight: metrics.fontWeight,
              '--si-tf-placeholder': palette.placeholder,
            } as CSSProperties}
            className="h-full w-full min-w-0 bg-transparent outline-none placeholder:text-[color:var(--si-tf-placeholder)] disabled:cursor-not-allowed"
          />
          {showClearButton && hasValue && !disabled && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                handlePrimaryChange('');
                primaryInputRef.current?.focus();
              }}
              aria-label="Clear text field"
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-85"
              style={{ backgroundColor: palette.clearBg, color: palette.clearIcon }}
            >
              <X className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Grouped Stack Variant (63:3997 — 272×104px, r:26px, Fills/Secondary, 52px rows)
  const resolvedRows: TextFieldRowSpec[] =
    rows && rows.length > 0
      ? rows.slice(0, 4)
      : [
          {
            id: 'primary',
            value: currentPrimary,
            placeholder,
            secure,
            disabled,
          },
          ...(secondField
            ? [
                {
                  id: 'secondary',
                  value: currentSecondary,
                  placeholder: secondaryPlaceholder,
                  secure,
                  disabled,
                },
              ]
            : []),
        ];

  const isAnyFocused = focusedIndex !== null;

  return (
    <div
      data-testid="slightly-ios-text-field"
      data-slightly-ios="text-field"
      data-variant="grouped"
      data-mode={mode}
      data-rows={resolvedRows.length}
      className={`font-sf-pro flex flex-col overflow-hidden transition-shadow ${
        disabled ? 'opacity-50' : ''
      } ${className}`.trim()}
      style={{
        width: resolvedWidth,
        maxWidth: '100%',
        borderRadius: `${metrics.cornerRadius}px`,
        backgroundColor: palette.groupedFill,
        boxShadow: isAnyFocused ? `0 0 0 2px ${palette.groupedFocusRing}` : undefined,
        ...style,
      }}
    >
      {resolvedRows.map((row, idx) => {
        const isFirst = idx === 0;
        const rowDisabled = Boolean(disabled || row.disabled);
        const rowHasValue = row.value.length > 0;
        const rowState = resolveTextFieldVisualState(row.value, focusedIndex === idx, rowDisabled);
        const inputRef = idx === 0 ? primaryInputRef : idx === 1 ? secondaryInputRef : undefined;

        const updateRow = (next: string) => {
          if (rowDisabled) return;
          if (rows && onRowChange) {
            onRowChange(row.id, next);
          } else if (idx === 0) {
            handlePrimaryChange(next);
          } else if (idx === 1) {
            handleSecondaryChange(next);
          }
        };

        return (
          <div
            key={row.id}
            data-row-id={row.id}
            data-state={rowState}
            style={{
              height: `${metrics.rowHeight}px`,
              paddingLeft: `${metrics.paddingLeft}px`,
              paddingRight: `${metrics.paddingRight}px`,
            }}
            className="flex flex-col"
          >
            {!isFirst && (
              <div
                aria-hidden="true"
                style={{
                  height: '1px',
                  width: '100%',
                  backgroundColor: palette.separator,
                }}
              />
            )}
            <div className="flex flex-1 items-center gap-2">
              <input
                ref={inputRef}
                type={row.secure ?? secure ? 'password' : 'text'}
                value={row.value}
                onChange={(e) => updateRow(e.target.value)}
                onFocus={() => setFocusedIndex(idx)}
                onBlur={() => setFocusedIndex((prev) => (prev === idx ? null : prev))}
                onKeyDown={(e) => handleKeyDown(e, row.value)}
                placeholder={row.placeholder}
                disabled={rowDisabled}
                aria-label={idx === 0 ? ariaLabel : idx === 1 ? secondaryAriaLabel : row.placeholder}
                style={{
                  color: palette.text,
                  fontSize: `${metrics.fontSize}px`,
                  lineHeight: `${metrics.lineHeight}px`,
                  letterSpacing: `${metrics.letterSpacing}px`,
                  fontWeight: metrics.fontWeight,
                  '--si-tf-placeholder': palette.placeholder,
                } as CSSProperties}
                className="h-full w-full min-w-0 bg-transparent outline-none placeholder:text-[color:var(--si-tf-placeholder)] disabled:cursor-not-allowed"
              />
              {showClearButton && rowHasValue && !rowDisabled && (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    updateRow('');
                    inputRef?.current?.focus();
                  }}
                  aria-label={`Clear ${idx === 0 ? ariaLabel : row.placeholder}`}
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-85"
                  style={{ backgroundColor: palette.clearBg, color: palette.clearIcon }}
                >
                  <X className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
