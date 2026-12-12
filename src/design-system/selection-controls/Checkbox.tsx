import { useState, type CSSProperties } from 'react';
import {
  FIGMA_SELECTION_CONTROLS_COLORS,
  FIGMA_SELECTION_CONTROLS_DIMENSIONS,
  SELECTION_ACCENT_COLORS,
  resolveCheckboxNextState,
  type SelectionControlAccent,
  type SelectionControlMode,
} from './selectionControlsTokens';

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (nextChecked: boolean) => void;
  label?: string;
  mode?: SelectionControlMode;
  accent?: SelectionControlAccent;
  active?: boolean;
  spacing?: number;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Checkbox component implementing Figma node 63:2207 ("Toggles - Checkboxes"):
 * 16×16px box, 5.5px radius, 9.31×8.93px crisp white checkmark, Accents/Blue #0088FF fill,
 * 3px label spacing, and SF Pro 510 13/16px label.
 */
export function Checkbox({
  checked,
  defaultChecked = false,
  indeterminate = false,
  onChange,
  label = 'Label',
  mode = 'light',
  accent = 'blue',
  active = true,
  spacing = FIGMA_SELECTION_CONTROLS_DIMENSIONS.defaultSpacing,
  disabled = false,
  ariaLabel,
  className = '',
  style,
}: CheckboxProps) {
  const isControlled = checked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const [pressed, setPressed] = useState(false);

  const isChecked = isControlled ? checked : uncontrolledChecked;
  const isFilled = isChecked || indeterminate;
  const colors = FIGMA_SELECTION_CONTROLS_COLORS[mode];
  const accentHex = SELECTION_ACCENT_COLORS[accent][mode];

  const handleToggle = () => {
    if (disabled) return;
    const next = resolveCheckboxNextState(isChecked, indeterminate, disabled);
    if (!isControlled) setUncontrolledChecked(next.checked);
    onChange?.(next.checked);
  };

  const boxBg = isFilled
    ? active
      ? accentHex
      : colors.inactiveFill
    : colors.uncheckedBg;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : isChecked}
      aria-label={ariaLabel ?? (label || 'Checkbox')}
      disabled={disabled}
      data-testid="slightly-ios-checkbox"
      data-checked={isChecked ? 'true' : 'false'}
      data-indeterminate={indeterminate ? 'true' : 'false'}
      data-mode={mode}
      onClick={handleToggle}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      className={`inline-flex items-center text-left select-none outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] focus-visible:ring-offset-2 rounded-[6px] ${
        disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'
      } ${className}`}
      style={{
        gap: spacing,
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        className="relative flex shrink-0 items-center justify-center transition-all duration-150"
        style={{
          width: FIGMA_SELECTION_CONTROLS_DIMENSIONS.controlSize,
          height: FIGMA_SELECTION_CONTROLS_DIMENSIONS.controlSize,
          borderRadius: FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkboxRadius,
          backgroundColor: boxBg,
          boxShadow: isFilled ? 'inset 0 0.5px 0 rgba(255,255,255,0.22)' : colors.uncheckedBorder,
          transform: pressed && !disabled ? 'scale(0.92)' : 'scale(1)',
        }}
      >
        {indeterminate ? (
          <svg
            width={10}
            height={10}
            viewBox="0 0 10 10"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2.2 5H7.8"
              stroke={colors.glyphColor}
              strokeWidth={1.9}
              strokeLinecap="round"
            />
          </svg>
        ) : isChecked ? (
          <svg
            width={FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkmarkWidth}
            height={FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkmarkHeight}
            viewBox="0 0 10 10"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1.9 5.35L4.05 7.5L8.2 2.45"
              stroke={colors.glyphColor}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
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
