import React, { useRef, useState } from 'react';
import { Minus, Plus, Sun, SunDim, Volume1, Volume2, ZoomIn, ZoomOut } from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_SLIDER_DEFAULTS,
  SLIDER_ACCENT_COLORS,
  sliderValueToPercent,
  snapSliderValue,
  type SliderAccentPreset,
  type SliderMode,
  type SliderSymbolPreset,
  type SliderVisualState,
} from './sliderTokens';

export interface SliderProps {
  /** Controlled numeric value */
  value?: number;
  /** Change callback invoked on pointer drag, track click, tick click, or keyboard adjustment */
  onChange?: (nextValue: number) => void;
  /** Minimum value (default: 0) */
  min?: number;
  /** Maximum value (default: 100) */
  max?: number;
  /** Increment step (default: 1) */
  step?: number;
  /** Light or Dark appearance (Figma default: "light") */
  mode?: SliderMode;
  /** Outer component width in CSS px (Figma default: 400, safely clamped to 100%) */
  width?: number;
  /** Visual state ("idle" shows solid white capsule; "active" lifts into Liquid Glass lens) */
  state?: SliderVisualState;
  /** Render the 4px tick dots beneath the track (Figma Show Ticks: true) */
  showTicks?: boolean;
  /** Number of evenly distributed ticks (Figma default: 5) */
  tickCount?: number;
  /** Quantize drag & keyboard steps directly to tick positions */
  snapToTicks?: boolean;
  /** Render flanking 32px Symbol - Min and Symbol - Max slots (Figma Show Symbols: true) */
  showSymbols?: boolean;
  /** Built-in vector symbol pair for min/max slots */
  symbolPreset?: SliderSymbolPreset;
  /** Optional custom React nodes overriding built-in min/max symbols */
  minSymbol?: React.ReactNode;
  maxSymbol?: React.ReactNode;
  /** Render the 1px vibrant top hairline separator (Figma default: true) */
  showSeparator?: boolean;
  /** Active filled track accent color */
  accent?: SliderAccentPreset;
  /** Disable pointer and keyboard interaction */
  disabled?: boolean;
  /** Optional Liquid Glass optical overrides for the active lifted knob */
  glass?: Partial<FigmaGlassTokens>;
  /** Optional backdrop element ref for cross-browser liquidglass.dev optical copy refraction */
  backdropRef?: React.RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  positionKey?: string;
  ariaLabel?: string;
  className?: string;
}

function renderSymbolPair(preset: SliderSymbolPreset): { min: React.ReactNode; max: React.ReactNode } {
  const iconProps = { size: 17, strokeWidth: 2, 'aria-hidden': true as const };
  switch (preset) {
    case 'volume':
      return { min: <Volume1 {...iconProps} />, max: <Volume2 {...iconProps} /> };
    case 'zoom':
      return { min: <ZoomOut {...iconProps} />, max: <ZoomIn {...iconProps} /> };
    case 'contrast':
      return { min: <Minus {...iconProps} />, max: <Plus {...iconProps} /> };
    case 'brightness':
    default:
      return { min: <SunDim {...iconProps} />, max: <Sun {...iconProps} /> };
  }
}

/**
 * Slightly iOS Slider (Figma Node 50:1372)
 *
 * 400×52 horizontal slider with optional top vibrant separator, 32px min/max symbols,
 * 6px rounded track, 5 quaternary 4px tick dots, and a 38×24 elongated pill knob that
 * morphs into an optical liquidglass.dev refraction lens while dragged or active.
 */
export const Slider: React.FC<SliderProps> = ({
  value = FIGMA_SLIDER_DEFAULTS.value,
  onChange,
  min = FIGMA_SLIDER_DEFAULTS.min,
  max = FIGMA_SLIDER_DEFAULTS.max,
  step = FIGMA_SLIDER_DEFAULTS.step,
  mode = FIGMA_SLIDER_DEFAULTS.mode,
  width = FIGMA_SLIDER_DEFAULTS.width,
  state = FIGMA_SLIDER_DEFAULTS.state,
  showTicks = FIGMA_SLIDER_DEFAULTS.showTicks,
  tickCount = FIGMA_SLIDER_DEFAULTS.tickCount,
  snapToTicks = FIGMA_SLIDER_DEFAULTS.snapToTicks,
  showSymbols = FIGMA_SLIDER_DEFAULTS.showSymbols,
  symbolPreset = FIGMA_SLIDER_DEFAULTS.symbolPreset,
  minSymbol,
  maxSymbol,
  showSeparator = FIGMA_SLIDER_DEFAULTS.showSeparator,
  accent = FIGMA_SLIDER_DEFAULTS.accent,
  disabled = FIGMA_SLIDER_DEFAULTS.disabled,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  ariaLabel = 'Slider',
  className = '',
}) => {
  const trackContainerRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const isDark = mode === 'dark';
  const isActiveGlass = !disabled && (isDragging || state === 'active');
  const percent = sliderValueToPercent(value, min, max);

  const separatorColor = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgb(230, 230, 230)';
  const symbolColor = isDark ? 'rgba(235, 235, 245, 0.6)' : 'rgba(60, 60, 67, 0.6)';
  const trackBg = isDark ? 'rgba(120, 120, 128, 0.36)' : 'rgba(120, 120, 128, 0.2)';
  const tickColor = isDark ? 'rgba(235, 235, 245, 0.22)' : 'rgba(60, 60, 67, 0.18)';
  const accentColor = isDark
    ? SLIDER_ACCENT_COLORS[accent].dark
    : SLIDER_ACCENT_COLORS[accent].light;

  const symbols = renderSymbolPair(symbolPreset);
  const safeTickCount = Math.max(2, Math.min(11, Math.round(tickCount)));

  // Travel geometry: idle knob is 38px wide (center travels from 19px to width-19px)
  const KNOB_IDLE_W = 38;
  const KNOB_IDLE_H = 24;
  const KNOB_ACTIVE_W = 50;
  const KNOB_ACTIVE_H = 32;

  const updateFromClientX = (clientX: number) => {
    const el = trackContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const usableStart = rect.left + KNOB_IDLE_W / 2;
    const usableWidth = Math.max(1, rect.width - KNOB_IDLE_W);
    const ratio = Math.min(1, Math.max(0, (clientX - usableStart) / usableWidth));
    const raw = min + ratio * (max - min);
    const next = snapSliderValue(raw, min, max, step, snapToTicks, safeTickCount);
    onChange?.(next);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || disabled) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    if (isDragging) {
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const tickStep = snapToTicks && safeTickCount >= 2 ? (max - min) / (safeTickCount - 1) : step;
    const largeStep = Math.max(tickStep, (max - min) / 10);

    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = value + tickStep;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = value - tickStep;
    else if (e.key === 'PageUp') next = value + largeStep;
    else if (e.key === 'PageDown') next = value - largeStep;
    else if (e.key === 'Home') next = min;
    else if (e.key === 'End') next = max;

    if (next !== null) {
      e.preventDefault();
      onChange?.(snapSliderValue(next, min, max, step, snapToTicks, safeTickCount));
    }
  };

  const knobLeftCalc = `calc(${KNOB_IDLE_W / 2}px + (100% - ${KNOB_IDLE_W}px) * ${percent / 100})`;
  const activeGlassTokens: Partial<FigmaGlassTokens> = {
    frost: 4,
    refraction: 0.9,
    depth: 14,
    dispersion: 0.35,
    lightAngle: 30,
    lightIntensity: 0.38,
    splay: 0.35,
    surfaceOpacity: 0.22,
    ...glass,
  };

  return (
    <div
      data-testid="slightly-ios-slider"
      data-mode={mode}
      data-state={isActiveGlass ? 'active' : 'idle'}
      data-disabled={disabled ? 'true' : 'false'}
      className={`font-sf-pro flex flex-col select-none ${disabled ? 'opacity-45' : ''} ${className}`}
      style={{
        width: `${width}px`,
        maxWidth: '100%',
        height: '52px',
        paddingLeft: '16px',
        paddingRight: '16px',
        paddingBottom: '1px',
      }}
    >
      {/* Top 1px Vibrant Separator (Figma I50:1372;5547:23501) */}
      {showSeparator && (
        <div
          aria-hidden="true"
          style={{
            height: '1px',
            width: '100%',
            backgroundColor: separatorColor,
            mixBlendMode: isDark ? 'normal' : 'plus-darker',
            flexShrink: 0,
          }}
        />
      )}

      {/* Horizontal Control Frame (Figma 368×50, gap: 12px) */}
      <div
        className="flex flex-1 items-center"
        style={{
          height: '50px',
          gap: '12px',
        }}
      >
        {/* Symbol - Min (32×50) */}
        {showSymbols && (
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            aria-label="Set minimum value"
            onClick={() => !disabled && onChange?.(min)}
            className="flex shrink-0 items-center justify-center border-0 bg-transparent transition-opacity hover:opacity-85 disabled:cursor-not-allowed"
            style={{
              width: '32px',
              height: '50px',
              color: symbolColor,
              cursor: disabled ? 'not-allowed' : 'pointer',
            }}
          >
            {minSymbol ?? symbols.min}
          </button>
        )}

        {/* Interactive Track + Ticks + Knob Stack */}
        <div
          ref={trackContainerRef}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-label={ariaLabel}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-disabled={disabled || undefined}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className={`relative flex h-full min-w-0 flex-1 items-center focus-visible:outline-2 focus-visible:outline-offset-2 ${
            isDark ? 'focus-visible:outline-white' : 'focus-visible:outline-[#111318]'
          }`}
          style={{
            touchAction: 'none',
            cursor: disabled ? 'not-allowed' : isDragging ? 'grabbing' : 'pointer',
            borderRadius: '12px',
          }}
        >
          {/* 6px Rounded Track (Figma I50:1372;5441:5238;5428:5504) */}
          <div
            className="relative w-full overflow-hidden"
            style={{
              height: '6px',
              borderRadius: '3px',
              backgroundColor: trackBg,
            }}
          >
            {/* Active Filled Track Portion */}
            <div
              data-testid="slider-track-fill"
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: percent <= 0 ? '0px' : knobLeftCalc,
                borderRadius: '3px',
                backgroundColor: accentColor,
                transition: isDragging ? 'none' : 'width 140ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          </div>

          {/* 5 Evenly Spaced 4px Circular Ticks (inset 16px from track edges, 4px below track) */}
          {showTicks && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex items-center justify-between"
              style={{
                left: '16px',
                right: '16px',
                top: 'calc(50% + 7px)',
                height: '4px',
              }}
            >
              {Array.from({ length: safeTickCount }, (_, idx) => {
                const tickRatio = idx / (safeTickCount - 1);
                const passed = percent / 100 >= tickRatio - 0.001 && percent > 0;
                return (
                  <span
                    key={idx}
                    style={{
                      width: '4px',
                      height: '4px',
                      borderRadius: '9999px',
                      backgroundColor: passed ? accentColor : tickColor,
                      opacity: passed ? 0.55 : 1,
                      transition: 'background-color 140ms ease, opacity 140ms ease',
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Elongated Capsule Knob — morphs from solid #FFFFFF (38×24) to optical Liquid Glass (50×32) */}
          <div
            data-testid="slider-knob"
            style={{
              position: 'absolute',
              left: knobLeftCalc,
              top: '50%',
              width: `${isActiveGlass ? KNOB_ACTIVE_W : KNOB_IDLE_W}px`,
              height: `${isActiveGlass ? KNOB_ACTIVE_H : KNOB_IDLE_H}px`,
              transform: 'translate(-50%, -50%)',
              transition: isDragging
                ? 'width 160ms cubic-bezier(0.22, 1, 0.36, 1), height 160ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'left 140ms cubic-bezier(0.16, 1, 0.3, 1), width 180ms cubic-bezier(0.22, 1, 0.36, 1), height 180ms cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: 10,
            }}
          >
            {isActiveGlass ? (
              <LiquidGlassSurface
                cornerRadius={100}
                mode={mode}
                glass={activeGlassTokens}
                backdropRef={backdropRef}
                backdropRevision={backdropRevision}
                positionKey={`${positionKey ?? ''}-${Math.round(percent)}`}
                className="h-full w-full"
              >
                <div className="h-full w-full" />
              </LiquidGlassSurface>
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '100px',
                  backgroundColor: '#FFFFFF',
                  boxShadow:
                    '0 6px 13px rgba(0, 0, 0, 0.12), 0 0.5px 4px rgba(0, 0, 0, 0.12)',
                }}
              />
            )}
          </div>
        </div>

        {/* Symbol - Max (32×50) */}
        {showSymbols && (
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            aria-label="Set maximum value"
            onClick={() => !disabled && onChange?.(max)}
            className="flex shrink-0 items-center justify-center border-0 bg-transparent transition-opacity hover:opacity-85 disabled:cursor-not-allowed"
            style={{
              width: '32px',
              height: '50px',
              color: symbolColor,
              cursor: disabled ? 'not-allowed' : 'pointer',
            }}
          >
            {maxSymbol ?? symbols.max}
          </button>
        )}
      </div>
    </div>
  );
};
