import React from 'react';
import {
  FIGMA_PROGRESS_BAR_COLORS,
  FIGMA_PROGRESS_BAR_DEFAULTS,
  FIGMA_PROGRESS_BAR_DIMENSIONS,
  PROGRESS_BAR_ACCENTS,
  clampProgressValue,
  clampProgressWidth,
  progressToPercent,
  type ProgressBarAccent,
  type ProgressBarMode,
} from './progressBarTokens';

export interface ProgressBarProps {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  showLabel?: boolean;
  label?: string;
  showPercent?: boolean;
  accent?: ProgressBarAccent;
  mode?: ProgressBarMode;
  width?: number | string;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value = FIGMA_PROGRESS_BAR_DEFAULTS.value,
  max = FIGMA_PROGRESS_BAR_DEFAULTS.max,
  indeterminate = FIGMA_PROGRESS_BAR_DEFAULTS.indeterminate,
  showLabel = FIGMA_PROGRESS_BAR_DEFAULTS.showLabel,
  label = FIGMA_PROGRESS_BAR_DEFAULTS.label,
  showPercent = FIGMA_PROGRESS_BAR_DEFAULTS.showPercent,
  accent = FIGMA_PROGRESS_BAR_DEFAULTS.accent,
  mode = FIGMA_PROGRESS_BAR_DEFAULTS.mode,
  width = FIGMA_PROGRESS_BAR_DEFAULTS.width,
  ariaLabel,
  className = '',
  style,
}) => {
  const resolvedWidth = typeof width === 'number' ? `${clampProgressWidth(width)}px` : width;
  const clampedValue = clampProgressValue(value, max);
  const percent = progressToPercent(clampedValue, max);
  const colors = FIGMA_PROGRESS_BAR_COLORS[mode];
  const fillColor = PROGRESS_BAR_ACCENTS[accent][mode];

  return (
    <div
      data-testid="slightly-ios-progress-bar"
      data-slightly-ios="progress-bar"
      data-mode={mode}
      data-indeterminate={indeterminate ? 'true' : 'false'}
      className={`font-sf-pro flex flex-col select-none ${className}`}
      style={{
        width: resolvedWidth,
        maxWidth: '100%',
        padding: `${FIGMA_PROGRESS_BAR_DIMENSIONS.paddingVertical}px ${FIGMA_PROGRESS_BAR_DIMENSIONS.paddingHorizontal}px`,
        gap: `${FIGMA_PROGRESS_BAR_DIMENSIONS.itemSpacing}px`,
        ...style,
      }}
    >
      {(showLabel || (showPercent && !indeterminate)) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          {showLabel ? (
            <span
              style={{
                fontSize: '17px',
                lineHeight: '22px',
                fontWeight: 400,
                letterSpacing: '-0.43px',
                color: colors.label,
              }}
            >
              {label}
            </span>
          ) : (
            <span />
          )}

          {showPercent && !indeterminate && (
            <span
              style={{
                fontSize: '14px',
                lineHeight: '20px',
                fontWeight: 510,
                letterSpacing: '-0.2px',
                color: colors.secondary,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {Math.round(percent)}%
            </span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-label={ariaLabel ?? (showLabel ? label : 'Progress')}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : clampedValue}
        style={{
          position: 'relative',
          width: '100%',
          height: `${FIGMA_PROGRESS_BAR_DIMENSIONS.trackHeight}px`,
          borderRadius: `${FIGMA_PROGRESS_BAR_DIMENSIONS.cornerRadius}px`,
          backgroundColor: colors.track,
          overflow: 'hidden',
        }}
      >
        {indeterminate ? (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: '34%',
              borderRadius: `${FIGMA_PROGRESS_BAR_DIMENSIONS.cornerRadius}px`,
              backgroundColor: fillColor,
              animation: 'siProgressIndeterminate 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
            }}
          />
        ) : (
          <div
            style={{
              height: '100%',
              width: `${percent}%`,
              minWidth: clampedValue > 0 ? `${FIGMA_PROGRESS_BAR_DIMENSIONS.minVisibleFillWidth}px` : '0px',
              borderRadius: `${FIGMA_PROGRESS_BAR_DIMENSIONS.cornerRadius}px`,
              backgroundColor: fillColor,
              transition: 'width 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        )}
      </div>
    </div>
  );
};
