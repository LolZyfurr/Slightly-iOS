import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import { ChevronDown, ChevronUp, Minus, Plus } from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_STEPPER_COLORS,
  FIGMA_STEPPER_GLASS_DEFAULTS,
  STEPPER_VARIANT_METRICS,
  clampStepperValue,
  clampStepperWidth,
  roundToStepPrecision,
  stepStepperValue,
  type StepperMode,
  type StepperVariant,
} from './stepperTokens';

export interface StepperProps {
  value?: number;
  defaultValue?: number;
  onChange?: (nextValue: number) => void;
  min?: number;
  max?: number;
  step?: number;
  wraps?: boolean;
  editable?: boolean;
  variant?: StepperVariant;
  mode?: StepperMode;
  surface?: 'standard' | 'glass';
  width?: number;
  disabled?: boolean;
  glass?: FigmaGlassTokens;
  backdropRef?: RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Stepper component implementing all 4 Figma nodes:
 * - 63:2365 ("pill"): 92×32px horizontal −/+ capsule with 1×24px divider
 * - 63:2374 ("inside-field"): 62×24px text field with docked 20×24px vertical chevrons
 * - 63:2486 ("outside-field"): 42×24px text field + 4px gap + 20×24px vertical chevrons
 * - 63:2431 ("no-field"): 20×24px standalone vertical chevron stepper
 */
export function Stepper({
  value,
  defaultValue = 67,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  wraps = false,
  editable = true,
  variant = 'inside-field',
  mode = 'light',
  surface = 'standard',
  width,
  disabled = false,
  glass = FIGMA_STEPPER_GLASS_DEFAULTS,
  backdropRef,
  backdropRevision,
  ariaLabel = 'Value stepper',
  className = '',
  style,
}: StepperProps) {
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(() =>
    clampStepperValue(defaultValue, min, max)
  );
  const currentValue = clampStepperValue(isControlled ? value : uncontrolledValue, min, max);

  const [draftText, setDraftText] = useState(String(currentValue));
  const [focused, setFocused] = useState(false);
  const [hoveredBtn, setHoveredBtn] = useState<'dec' | 'inc' | null>(null);
  const [pressedBtn, setPressedBtn] = useState<'dec' | 'inc' | null>(null);

  const repeatDelayRef = useRef<number | null>(null);
  const repeatIntervalRef = useRef<number | null>(null);
  const didPointerStepRef = useRef<'dec' | 'inc' | null>(null);
  const latestValueRef = useRef(currentValue);
  latestValueRef.current = currentValue;

  useEffect(() => {
    if (!focused) {
      setDraftText(String(currentValue));
    }
  }, [currentValue, focused]);

  const stopRepeat = () => {
    if (repeatDelayRef.current !== null) {
      window.clearTimeout(repeatDelayRef.current);
      repeatDelayRef.current = null;
    }
    if (repeatIntervalRef.current !== null) {
      window.clearInterval(repeatIntervalRef.current);
      repeatIntervalRef.current = null;
    }
    setPressedBtn(null);
  };

  useEffect(() => {
    return () => stopRepeat();
  }, []);

  const metrics = STEPPER_VARIANT_METRICS[variant];
  const colors = FIGMA_STEPPER_COLORS[mode];
  const resolvedWidth =
    width !== undefined ? clampStepperWidth(width, variant) : metrics.defaultWidth;

  const low = Math.min(min, max);
  const high = Math.max(min, max);
  const canDecrement = !disabled && (wraps || currentValue > low);
  const canIncrement = !disabled && (wraps || currentValue < high);

  const commitValue = (nextRaw: number) => {
    const next = roundToStepPrecision(clampStepperValue(nextRaw, low, high), step);
    if (!isControlled) setUncontrolledValue(next);
    setDraftText(String(next));
    if (next !== latestValueRef.current) {
      onChange?.(next);
    }
  };

  const applyStep = (direction: 1 | -1) => {
    if (disabled) return;
    const next = stepStepperValue(latestValueRef.current, direction, {
      min: low,
      max: high,
      step,
      wraps,
    });
    if (!isControlled) setUncontrolledValue(next);
    setDraftText(String(next));
    if (next !== latestValueRef.current) {
      latestValueRef.current = next;
      onChange?.(next);
    }
  };

  const startHoldRepeat = (direction: 1 | -1) => {
    if (disabled) return;
    const key = direction === -1 ? 'dec' : 'inc';
    if ((direction === -1 && !canDecrement) || (direction === 1 && !canIncrement)) return;
    stopRepeat();
    didPointerStepRef.current = key;
    setPressedBtn(key);
    applyStep(direction);
    repeatDelayRef.current = window.setTimeout(() => {
      repeatIntervalRef.current = window.setInterval(() => {
        applyStep(direction);
      }, 95);
    }, 360);
  };

  const handleFallbackClick = (direction: 1 | -1) => {
    const key = direction === -1 ? 'dec' : 'inc';
    if (didPointerStepRef.current === key) {
      didPointerStepRef.current = null;
      return;
    }
    applyStep(direction);
  };

  const commitDraftText = () => {
    const parsed = Number(draftText.trim());
    if (draftText.trim() !== '' && Number.isFinite(parsed)) {
      commitValue(parsed);
    } else {
      setDraftText(String(currentValue));
    }
  };

  const handleFieldKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      applyStep(1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      applyStep(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      commitValue(low);
    } else if (e.key === 'End') {
      e.preventDefault();
      commitValue(high);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      commitDraftText();
    }
  };

  const handleControlKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      applyStep(1);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      applyStep(-1);
    }
  };

  // 1. Standalone Horizontal iOS Pill Stepper (Figma 63:2365)
  if (variant === 'pill') {
    const decBg =
      surface === 'glass'
        ? pressedBtn === 'dec'
          ? 'rgba(120, 120, 128, 0.18)'
          : hoveredBtn === 'dec'
            ? 'rgba(120, 120, 128, 0.08)'
            : 'transparent'
        : pressedBtn === 'dec'
          ? colors.pillFillActive
          : hoveredBtn === 'dec'
            ? colors.pillFillHover
            : colors.pillFill;

    const incBg =
      surface === 'glass'
        ? pressedBtn === 'inc'
          ? 'rgba(120, 120, 128, 0.18)'
          : hoveredBtn === 'inc'
            ? 'rgba(120, 120, 128, 0.08)'
            : 'transparent'
        : pressedBtn === 'inc'
          ? colors.pillFillActive
          : hoveredBtn === 'inc'
            ? colors.pillFillHover
            : colors.pillFill;

    const pillInner = (
      <div className="relative flex h-full w-full items-center overflow-hidden rounded-full">
        <button
          type="button"
          disabled={!canDecrement}
          aria-label={`Decrement ${ariaLabel}`}
          onClick={() => handleFallbackClick(-1)}
          onPointerDown={() => startHoldRepeat(-1)}
          onPointerUp={stopRepeat}
          onPointerCancel={stopRepeat}
          onPointerLeave={() => {
            setHoveredBtn((prev) => (prev === 'dec' ? null : prev));
            stopRepeat();
          }}
          onMouseEnter={() => setHoveredBtn('dec')}
          onMouseLeave={() => setHoveredBtn((prev) => (prev === 'dec' ? null : prev))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              applyStep(-1);
            } else {
              handleControlKeyDown(e);
            }
          }}
          className="flex h-full flex-1 items-center justify-center transition-colors duration-100 disabled:opacity-35"
          style={{
            backgroundColor: decBg,
            color: colors.pillGlyph,
          }}
        >
          <Minus className="h-[15px] w-[15px]" strokeWidth={2.2} aria-hidden="true" />
        </button>

        {/* Centered 1×24px Separator (cornerRadius: 8px) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg"
          style={{
            width: 1,
            height: 24,
            backgroundColor: colors.pillSeparator,
          }}
        />

        <button
          type="button"
          disabled={!canIncrement}
          aria-label={`Increment ${ariaLabel}`}
          onClick={() => handleFallbackClick(1)}
          onPointerDown={() => startHoldRepeat(1)}
          onPointerUp={stopRepeat}
          onPointerCancel={stopRepeat}
          onPointerLeave={() => {
            setHoveredBtn((prev) => (prev === 'inc' ? null : prev));
            stopRepeat();
          }}
          onMouseEnter={() => setHoveredBtn('inc')}
          onMouseLeave={() => setHoveredBtn((prev) => (prev === 'inc' ? null : prev))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              applyStep(1);
            } else {
              handleControlKeyDown(e);
            }
          }}
          className="flex h-full flex-1 items-center justify-center transition-colors duration-100 disabled:opacity-35"
          style={{
            backgroundColor: incBg,
            color: colors.pillGlyph,
          }}
        >
          <Plus className="h-[15px] w-[15px]" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    );

    return (
      <div
        role="group"
        aria-label={ariaLabel}
        data-testid="slightly-ios-stepper"
        data-variant={variant}
        data-mode={mode}
        data-value={currentValue}
        className={`relative inline-flex shrink-0 select-none ${
          disabled ? 'pointer-events-none opacity-45' : ''
        } ${className}`}
        style={{
          width: resolvedWidth,
          height: metrics.height,
          borderRadius: metrics.cornerRadius,
          ...style,
        }}
      >
        {surface === 'glass' ? (
          <LiquidGlassSurface
            cornerRadius={metrics.height / 2}
            mode={mode}
            glass={glass}
            backdropRef={backdropRef}
            backdropRevision={backdropRevision}
            className="h-full w-full"
          >
            {pillInner}
          </LiquidGlassSurface>
        ) : (
          pillInner
        )}
      </div>
    );
  }

  // Shared 20×24px Vertical Chevron Stack (Figma 63:2374 / 63:2431 / 63:2486)
  const renderChevronStack = (roundedMode: 'all' | 'right-only') => {
    const radiusStyle = roundedMode === 'right-only' ? '0 6px 6px 0' : '6px';
    const topBg =
      pressedBtn === 'inc'
        ? colors.chevronBgActive
        : hoveredBtn === 'inc'
          ? colors.chevronBgHover
          : colors.chevronBg;
    const bottomBg =
      pressedBtn === 'dec'
        ? colors.chevronBgActive
        : hoveredBtn === 'dec'
          ? colors.chevronBgHover
          : colors.chevronBg;

    return (
      <div
        className="relative flex h-[24px] w-[20px] shrink-0 flex-col overflow-hidden"
        style={{ borderRadius: radiusStyle }}
      >
        <button
          type="button"
          tabIndex={metrics.hasField ? -1 : 0}
          disabled={!canIncrement}
          aria-label={`Increment ${ariaLabel}`}
          onClick={() => handleFallbackClick(1)}
          onPointerDown={() => startHoldRepeat(1)}
          onPointerUp={stopRepeat}
          onPointerCancel={stopRepeat}
          onPointerLeave={() => {
            setHoveredBtn((prev) => (prev === 'inc' ? null : prev));
            stopRepeat();
          }}
          onMouseEnter={() => setHoveredBtn('inc')}
          onMouseLeave={() => setHoveredBtn((prev) => (prev === 'inc' ? null : prev))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              applyStep(1);
            } else {
              handleControlKeyDown(e);
            }
          }}
          className="flex h-[12px] w-[20px] items-center justify-center transition-colors duration-100 disabled:opacity-35"
          style={{ backgroundColor: topBg, color: colors.labelPrimary }}
        >
          <ChevronUp className="h-[10px] w-[10px]" strokeWidth={2.4} aria-hidden="true" />
        </button>

        {/* Centered 14×1px Horizontal Separator */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: 14,
            height: 1,
            backgroundColor: colors.chevronSeparator,
          }}
        />

        <button
          type="button"
          tabIndex={metrics.hasField ? -1 : 0}
          disabled={!canDecrement}
          aria-label={`Decrement ${ariaLabel}`}
          onClick={() => handleFallbackClick(-1)}
          onPointerDown={() => startHoldRepeat(-1)}
          onPointerUp={stopRepeat}
          onPointerCancel={stopRepeat}
          onPointerLeave={() => {
            setHoveredBtn((prev) => (prev === 'dec' ? null : prev));
            stopRepeat();
          }}
          onMouseEnter={() => setHoveredBtn('dec')}
          onMouseLeave={() => setHoveredBtn((prev) => (prev === 'dec' ? null : prev))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              applyStep(-1);
            } else {
              handleControlKeyDown(e);
            }
          }}
          className="flex h-[12px] w-[20px] items-center justify-center transition-colors duration-100 disabled:opacity-35"
          style={{ backgroundColor: bottomBg, color: colors.labelPrimary }}
        >
          <ChevronDown className="h-[10px] w-[10px]" strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>
    );
  };

  // 2. Standalone No-Field Vertical Chevron Stepper (Figma 63:2431)
  if (variant === 'no-field') {
    return (
      <div
        role="group"
        aria-label={ariaLabel}
        data-testid="slightly-ios-stepper"
        data-variant={variant}
        data-mode={mode}
        data-value={currentValue}
        className={`inline-flex shrink-0 select-none ${
          disabled ? 'pointer-events-none opacity-45' : ''
        } ${className}`}
        style={{
          width: 20,
          height: 24,
          borderRadius: 6,
          ...style,
        }}
      >
        {renderChevronStack('all')}
      </div>
    );
  }

  // 3. Stepper Inside Field (Figma 63:2374) & Outside Field (Figma 63:2486)
  const isInside = variant === 'inside-field';
  const fieldWidth = isInside ? resolvedWidth : Math.max(42, resolvedWidth - 24);

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      data-testid="slightly-ios-stepper"
      data-variant={variant}
      data-mode={mode}
      data-value={currentValue}
      className={`inline-flex shrink-0 items-center select-none ${
        disabled ? 'pointer-events-none opacity-45' : ''
      } ${className}`}
      style={{
        width: resolvedWidth,
        height: 24,
        gap: isInside ? 0 : 4,
        ...style,
      }}
    >
      <div
        className="relative flex h-[24px] items-center transition-shadow duration-150"
        style={{
          width: fieldWidth,
          borderRadius: 6,
          backgroundColor: colors.fieldFill,
          boxShadow: focused ? colors.fieldFocusShadow : colors.fieldBorderShadow,
        }}
      >
        <input
          type="text"
          inputMode="decimal"
          role="spinbutton"
          aria-label={ariaLabel}
          aria-valuemin={low}
          aria-valuemax={high}
          aria-valuenow={currentValue}
          disabled={disabled}
          readOnly={!editable}
          value={draftText}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            commitDraftText();
          }}
          onChange={(e) => {
            if (!editable) return;
            setDraftText(e.target.value);
          }}
          onKeyDown={handleFieldKeyDown}
          className="h-full w-full min-w-0 bg-transparent text-center font-sf-pro tabular-nums outline-none"
          style={{
            paddingLeft: 8,
            paddingRight: isInside ? 28 : 8,
            fontSize: 13,
            lineHeight: '16px',
            fontWeight: 510,
            color: colors.labelPrimary,
            borderRadius: 6,
          }}
        />
        {isInside && (
          <div className="absolute top-0 right-0 bottom-0 flex items-center">
            {renderChevronStack('right-only')}
          </div>
        )}
      </div>

      {!isInside && renderChevronStack('all')}
    </div>
  );
}
