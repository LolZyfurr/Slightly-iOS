import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import {
  DEFAULT_RADIO_OPTIONS,
  FIGMA_SELECTION_CONTROLS_COLORS,
  FIGMA_SELECTION_CONTROLS_DIMENSIONS,
  SELECTION_ACCENT_COLORS,
  resolveNextRadioOptionId,
  type SelectionControlAccent,
  type SelectionControlMode,
  type SelectionOption,
} from './selectionControlsTokens';

export interface RadioButtonProps {
  checked?: boolean;
  onSelect?: () => void;
  label?: string;
  mode?: SelectionControlMode;
  accent?: SelectionControlAccent;
  active?: boolean;
  spacing?: number;
  disabled?: boolean;
  tabIndex?: number;
  onKeyDown?: (e: KeyboardEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Radio Button component implementing Figma node 63:2217 ("Toggles - Radio Buttons"):
 * 16×16px circular indicator, 4.8×4.8px white inner dot, Accents/Blue #0088FF fill,
 * 3px spacing, and SF Pro 510 13/16px label.
 */
export function RadioButton({
  checked = false,
  onSelect,
  label = 'Label',
  mode = 'light',
  accent = 'blue',
  active = true,
  spacing = FIGMA_SELECTION_CONTROLS_DIMENSIONS.defaultSpacing,
  disabled = false,
  tabIndex,
  onKeyDown,
  ariaLabel,
  className = '',
  style,
}: RadioButtonProps) {
  const [pressed, setPressed] = useState(false);
  const colors = FIGMA_SELECTION_CONTROLS_COLORS[mode];
  const accentHex = SELECTION_ACCENT_COLORS[accent][mode];

  const circleBg = checked
    ? active
      ? accentHex
      : colors.inactiveFill
    : colors.uncheckedBg;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      aria-label={ariaLabel ?? (label || 'Radio option')}
      disabled={disabled}
      tabIndex={tabIndex}
      data-testid="slightly-ios-radio-button"
      data-checked={checked ? 'true' : 'false'}
      data-mode={mode}
      onClick={() => {
        if (!disabled) onSelect?.();
      }}
      onKeyDown={onKeyDown}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      className={`inline-flex items-center text-left select-none outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] focus-visible:ring-offset-2 rounded-full ${
        disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'
      } ${className}`}
      style={{
        gap: spacing,
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        className="relative flex shrink-0 items-center justify-center rounded-full transition-all duration-150"
        style={{
          width: FIGMA_SELECTION_CONTROLS_DIMENSIONS.controlSize,
          height: FIGMA_SELECTION_CONTROLS_DIMENSIONS.controlSize,
          backgroundColor: circleBg,
          boxShadow: checked ? 'inset 0 0.5px 0 rgba(255,255,255,0.22)' : colors.uncheckedBorder,
          transform: pressed && !disabled ? 'scale(0.92)' : 'scale(1)',
        }}
      >
        {checked && (
          <span
            className="rounded-full"
            style={{
              width: FIGMA_SELECTION_CONTROLS_DIMENSIONS.radioDotSize,
              height: FIGMA_SELECTION_CONTROLS_DIMENSIONS.radioDotSize,
              backgroundColor: colors.glyphColor,
            }}
          />
        )}
      </span>

      {label && (
        <span
          className="font-sf-pro"
          style={{
            fontSize: FIGMA_SELECTION_CONTROLS_DIMENSIONS.fontSize,
            lineHeight: `${FIGMA_SELECTION_CONTROLS_DIMENSIONS.lineHeight}px`,
            fontWeight: FIGMA_SELECTION_CONTROLS_DIMENSIONS.fontWeight,
            color: colors.labelPrimary,
          }}
        >
          {label}
        </span>
      )}
    </button>
  );
}

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onChange?: (nextId: string, option?: SelectionOption) => void;
  options?: readonly SelectionOption[];
  orientation?: 'vertical' | 'horizontal';
  mode?: SelectionControlMode;
  accent?: SelectionControlAccent;
  active?: boolean;
  spacing?: number;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export function RadioGroup({
  value,
  defaultValue,
  onChange,
  options = DEFAULT_RADIO_OPTIONS,
  orientation = 'vertical',
  mode = 'light',
  accent = 'blue',
  active = true,
  spacing = FIGMA_SELECTION_CONTROLS_DIMENSIONS.defaultSpacing,
  disabled = false,
  ariaLabel = 'Radio choices',
  className = '',
  style,
}: RadioGroupProps) {
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    () => defaultValue ?? options[0]?.id ?? ''
  );
  const currentValue = isControlled ? value : uncontrolledValue;

  const selectById = (id: string) => {
    if (disabled) return;
    const option = options.find((o) => o.id === id);
    if (!option || option.disabled) return;
    if (!isControlled) setUncontrolledValue(id);
    onChange?.(id, option);
  };

  const handleItemKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      selectById(resolveNextRadioOptionId(options, currentValue, 'next'));
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectById(resolveNextRadioOptionId(options, currentValue, 'prev'));
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      aria-orientation={orientation}
      data-testid="slightly-ios-radio-group"
      data-orientation={orientation}
      data-mode={mode}
      className={`flex ${
        orientation === 'horizontal' ? 'flex-row flex-wrap items-center gap-4' : 'flex-col items-start gap-2'
      } ${className}`}
      style={style}
    >
      {options.map((option) => (
        <RadioButton
          key={option.id}
          label={option.label}
          checked={option.id === currentValue}
          disabled={disabled || Boolean(option.disabled)}
          mode={mode}
          accent={accent}
          active={active}
          spacing={spacing}
          onSelect={() => selectById(option.id)}
          onKeyDown={handleItemKeyDown}
        />
      ))}
    </div>
  );
}
