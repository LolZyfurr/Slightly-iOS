import React from 'react';
import {
  FIGMA_SPINNER_COLORS,
  FIGMA_SPINNER_DEFAULTS,
  SPINNER_SIZE_METRICS,
  getSpinnerBladeGeometries,
  type SpinnerMode,
  type SpinnerSize,
} from './spinnerTokens';

export interface SpinnerProps {
  size?: SpinnerSize;
  showLabel?: boolean;
  label?: string;
  mode?: SpinnerMode;
  paused?: boolean;
  color?: string;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = FIGMA_SPINNER_DEFAULTS.size,
  showLabel = FIGMA_SPINNER_DEFAULTS.showLabel,
  label = FIGMA_SPINNER_DEFAULTS.label,
  mode = FIGMA_SPINNER_DEFAULTS.mode,
  paused = FIGMA_SPINNER_DEFAULTS.paused,
  color,
  ariaLabel = 'Loading',
  className = '',
  style,
}) => {
  const metrics = SPINNER_SIZE_METRICS[size];
  const colors = FIGMA_SPINNER_COLORS[mode];
  const bladeColor = color ?? colors.blade;
  const blades = getSpinnerBladeGeometries(size);

  return (
    <div
      data-testid="slightly-ios-spinner"
      data-slightly-ios="spinner"
      data-size={size}
      data-mode={mode}
      role="status"
      aria-label={showLabel ? label : ariaLabel}
      className={`font-sf-pro inline-flex items-center select-none ${className}`}
      style={{
        gap: `${metrics.gap}px`,
        ...style,
      }}
    >
      <svg
        width={metrics.boxSize}
        height={metrics.boxSize}
        viewBox={`0 0 ${metrics.boxSize} ${metrics.boxSize}`}
        aria-hidden="true"
        style={{
          flexShrink: 0,
          animation: paused ? 'none' : 'siSpinStep 0.8s steps(8, end) infinite',
          transformOrigin: 'center center',
        }}
      >
        {blades.map((b) => (
          <rect
            key={b.angle}
            x={b.x}
            y={b.y}
            width={b.width}
            height={b.height}
            rx={b.rx}
            fill={bladeColor}
            opacity={b.opacity}
            transform={`rotate(${-b.angle} ${b.cx} ${b.cy})`}
          />
        ))}
      </svg>

      {showLabel && (
        <span
          style={{
            fontSize: `${metrics.labelFontSize}px`,
            lineHeight: `${metrics.labelLineHeight}px`,
            fontWeight: 400,
            letterSpacing: '-0.43px',
            color: colors.label,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
