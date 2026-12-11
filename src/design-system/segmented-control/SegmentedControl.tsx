import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from 'react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import { FIGMA_GLASS_DEFAULTS, type FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_SEGMENTED_CONTROL_COLORS,
  SEGMENTED_CONTROL_SIZE_METRICS,
  clampSegmentWidth,
  resolveSegmentIndexFromRatio,
  type SegmentedControlMode,
  type SegmentedControlOption,
  type SegmentedControlSize,
  type SegmentedControlSurface,
} from './segmentedControlTokens';

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value: string;
  onChange: (nextValue: string) => void;
  size?: SegmentedControlSize;
  mode?: SegmentedControlMode;
  /** 'standard' matches exact Figma Fills/Tertiary + #FFFFFF pill; 'glass' renders Liquid Glass track & lens. */
  surface?: SegmentedControlSurface;
  width?: number;
  fullWidth?: boolean;
  disabled?: boolean;
  glass?: FigmaGlassTokens;
  backdropRef?: RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  ariaLabel?: string;
  className?: string;
}

/**
 * Slightly iOS Segmented Control implementing Figma node 56:2483
 * (370×50 Large capsule, 2px inset, 4px gap, SF Pro 13.33/18 -0.08px 590 vs 510)
 * with smooth sliding selection pill, pointer scrubbing, and optional Liquid Glass surface.
 */
export function SegmentedControl({
  options,
  value,
  onChange,
  size = 'large',
  mode = 'light',
  surface = 'standard',
  width = 370,
  fullWidth = false,
  disabled = false,
  glass = FIGMA_GLASS_DEFAULTS,
  backdropRef,
  backdropRevision,
  ariaLabel = 'Segmented control',
  className = '',
}: SegmentedControlProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const metrics = SEGMENTED_CONTROL_SIZE_METRICS[size];
  const palette = FIGMA_SEGMENTED_CONTROL_COLORS[mode];
  const safeCount = Math.max(1, options.length);
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.id === value)
  );
  const resolvedWidth = clampSegmentWidth(width);

  const selectByPointer = useCallback(
    (clientX: number) => {
      if (disabled || !trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = (clientX - rect.left) / rect.width;
      const nextIdx = resolveSegmentIndexFromRatio(ratio, options.length);
      const nextOption = options[nextIdx];
      if (nextOption && !nextOption.disabled && nextOption.id !== value) {
        onChange(nextOption.id);
      }
    },
    [disabled, onChange, options, value]
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    selectByPointer(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) return;
    selectByPointer(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (disabled) return;
    const enabledIndices = options
      .map((o, i) => (o.disabled ? -1 : i))
      .filter((i) => i !== -1);
    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(currentIndex);
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (e.key === 'ArrowLeft') {
      nextIndex = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === 'Home') {
      nextIndex = enabledIndices[0];
    } else if (e.key === 'End') {
      nextIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (nextIndex !== null) {
      e.preventDefault();
      onChange(options[nextIndex].id);
    }
  };

  // Exact pill geometry accounting for 2px inset and 4px inter-option gaps:
  // Each slot width = (100% - (N - 1) * gap) / N
  const totalGapPx = (safeCount - 1) * metrics.gap;
  const pillWidthCalc = `calc((100% - ${totalGapPx}px) / ${safeCount})`;
  const pillTranslateCalc = `calc(${activeIndex} * (100% + ${metrics.gap}px))`;

  const innerTrack = (
    <div
      ref={trackRef}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative flex w-full select-none items-center touch-none"
      style={{
        padding: `${metrics.padding}px`,
        height: `${metrics.height}px`,
      }}
    >
      {/* Inner coordinate frame for sliding pill + equal option buttons */}
      <div
        className="relative flex w-full items-center"
        style={{
          gap: `${metrics.gap}px`,
          height: `${metrics.pillHeight}px`,
        }}
      >
        {/* Sliding Selected Option Pill */}
        <div
          aria-hidden="true"
          data-testid="segmented-control-indicator"
          className="pointer-events-none absolute top-0 left-0 rounded-full"
          style={{
            width: pillWidthCalc,
            height: `${metrics.pillHeight}px`,
            transform: `translate3d(${pillTranslateCalc}, 0, 0) scale(${dragging ? 1.02 : 1})`,
            transition:
              'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease, box-shadow 180ms ease',
            backgroundColor:
              surface === 'glass'
                ? mode === 'dark'
                  ? 'rgba(255, 255, 255, 0.24)'
                  : 'rgba(255, 255, 255, 0.88)'
                : palette.selectedFill,
            boxShadow:
              dragging && surface === 'glass'
                ? '0 4px 20px rgba(0, 0, 0, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.7)'
                : palette.selectedShadow,
          }}
        />

        {/* Equal-width Option Slots */}
        {options.map((option, index) => {
          const isSelected = option.id === value;
          const isOptionDisabled = disabled || Boolean(option.disabled);

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isOptionDisabled}
              tabIndex={isSelected ? 0 : -1}
              data-testid={`segmented-option-${option.id}`}
              data-selected={isSelected ? 'true' : 'false'}
              onClick={(e) => {
                e.stopPropagation();
                if (!isOptionDisabled) onChange(option.id);
              }}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="font-sf-pro relative z-10 flex h-full min-w-0 flex-1 items-center justify-center rounded-full px-1.5 py-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF]/70 disabled:cursor-not-allowed"
              style={{
                color: palette.labelPrimary,
                opacity: option.disabled && !disabled ? 0.38 : 1,
                fontSize: `${metrics.fontSize}px`,
                lineHeight: `${metrics.lineHeight}px`,
                letterSpacing: `${metrics.letterSpacing}px`,
                fontWeight: isSelected ? 590 : 510,
                transition: 'font-weight 140ms ease, opacity 140ms ease',
              }}
            >
              <span className="w-full truncate text-center">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const containerStyle = {
    width: fullWidth ? '100%' : `${resolvedWidth}px`,
    maxWidth: '100%',
    height: `${metrics.height}px`,
    opacity: disabled ? 0.48 : 1,
  };

  if (surface === 'glass') {
    return (
      <div
        data-testid="slightly-ios-segmented-control"
        data-size={size}
        data-mode={mode}
        data-surface="glass"
        data-enabled={disabled ? 'false' : 'true'}
        className={`inline-block transition-opacity ${className}`.trim()}
        style={containerStyle}
      >
        <LiquidGlassSurface
          cornerRadius={100}
          mode={mode}
          glass={glass}
          backdropRef={backdropRef}
          backdropRevision={backdropRevision}
          className="h-full w-full"
        >
          {innerTrack}
        </LiquidGlassSurface>
      </div>
    );
  }

  return (
    <div
      data-testid="slightly-ios-segmented-control"
      data-size={size}
      data-mode={mode}
      data-surface="standard"
      data-enabled={disabled ? 'false' : 'true'}
      className={`inline-block overflow-hidden rounded-[100px] transition-[background-color,opacity] ${className}`.trim()}
      style={{
        ...containerStyle,
        backgroundColor: palette.trackFill,
      }}
    >
      {innerTrack}
    </div>
  );
}
