import React, { useRef, useState } from 'react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_TOGGLE_SWITCH_DEFAULTS,
  TOGGLE_ACCENT_COLORS,
  resolveToggleNextChecked,
  type ToggleAccentPreset,
  type ToggleSwitchMode,
  type ToggleSwitchVisualState,
} from './toggleSwitchTokens';

export interface ToggleSwitchProps {
  /** Controlled boolean state (Figma Is On: True) */
  checked?: boolean;
  /** Callback invoked when toggled via click, swipe, or keyboard */
  onChange?: (nextChecked: boolean) => void;
  /** Disable interaction (Figma Is Enabled: False) */
  disabled?: boolean;
  /** Light or Dark appearance (Figma default: "light") */
  mode?: ToggleSwitchMode;
  /** Visual state ("idle" shows white 38×24 capsule; "active" lifts into Liquid Glass lens) */
  state?: ToggleSwitchVisualState;
  /** Render Apple Accessibility On/Off glyphs inside track gutter (Figma Show AX Label: false) */
  showAxLabel?: boolean;
  /** Active track accent color (Figma default: Accents/Green #34C759) */
  accent?: ToggleAccentPreset;
  /** Optional Liquid Glass optical overrides for the active pressed capsule */
  glass?: Partial<FigmaGlassTokens>;
  /** @deprecated No longer required; native CSS backdrop-filter blurs layers automatically. */
  backdropRef?: React.RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  positionKey?: string;
  ariaLabel?: string;
  className?: string;
}

/**
 * Slightly iOS Toggle Switch (Figma Node 50:1442)
 *
 * 64×28 wide capsule switch with Accents/Green (#34C759) active fill, optional
 * Accessibility On/Off glyphs (Show AX Label), and a 38×24 elongated pill knob that
 * morphs into a native CSS backdrop-filter glass lens while pressed or active.
 */
export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked = FIGMA_TOGGLE_SWITCH_DEFAULTS.checked,
  onChange,
  disabled = !FIGMA_TOGGLE_SWITCH_DEFAULTS.enabled,
  mode = FIGMA_TOGGLE_SWITCH_DEFAULTS.mode,
  state = FIGMA_TOGGLE_SWITCH_DEFAULTS.state,
  showAxLabel = FIGMA_TOGGLE_SWITCH_DEFAULTS.showAxLabel,
  accent = FIGMA_TOGGLE_SWITCH_DEFAULTS.accent,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  ariaLabel = 'Toggle switch',
  className = '',
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const dragStartRef = useRef<{ x: number; moved: boolean } | null>(null);

  const isDark = mode === 'dark';
  const isActiveGlass = !disabled && (isPressed || state === 'active');

  const onTrackColor = isDark
    ? TOGGLE_ACCENT_COLORS[accent].dark
    : TOGGLE_ACCENT_COLORS[accent].light;
  const offTrackColor = isDark ? 'rgba(120, 120, 128, 0.34)' : 'rgba(120, 120, 128, 0.18)';
  const axOffStroke = isDark ? 'rgba(235, 235, 245, 0.55)' : 'rgba(60, 60, 67, 0.45)';

  // Exact Figma geometry: Track 64×28, Idle Knob 38×24 (2px inset => left 2px Off, 24px On)
  // Active Liquid Glass pill expands to 46×30 centered over the knob position
  const knobWidth = isActiveGlass ? 46 : 38;
  const knobHeight = isActiveGlass ? 30 : 24;
  const knobLeft = checked
    ? isActiveGlass
      ? 20
      : 24
    : isActiveGlass
      ? -2
      : 2;

  const activeGlassTokens: Partial<FigmaGlassTokens> = {
    frost: 4,
    refraction: 0.9,
    depth: 14,
    dispersion: 0.35,
    lightAngle: 30,
    lightIntensity: 0.4,
    splay: 0.35,
    surfaceOpacity: 0.24,
    ...glass,
  };

  const commitToggle = (forced?: boolean) => {
    const next = resolveToggleNextChecked(checked, !disabled, forced);
    if (next !== checked) {
      onChange?.(next);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPressed(true);
    dragStartRef.current = { x: e.clientX, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isPressed || !dragStartRef.current || disabled) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 10) {
      dragStartRef.current.moved = true;
      if (dx > 10 && !checked) commitToggle(true);
      else if (dx < -10 && checked) commitToggle(false);
    }
  };

  const handlePointerUp = () => {
    if (!isPressed) return;
    const wasSwipe = dragStartRef.current?.moved ?? false;
    setIsPressed(false);
    dragStartRef.current = null;
    if (!wasSwipe) {
      commitToggle();
    }
  };

  const handlePointerCancel = () => {
    setIsPressed(false);
    dragStartRef.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      commitToggle();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      commitToggle(true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      commitToggle(false);
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      data-testid="slightly-ios-toggle-switch"
      data-checked={checked ? 'true' : 'false'}
      data-state={isActiveGlass ? 'active' : 'idle'}
      data-mode={mode}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      className={`relative inline-flex shrink-0 items-center border-0 p-0 select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 ${
        disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'
      } ${isDark ? 'focus-visible:outline-white' : 'focus-visible:outline-[#111318]'} ${className}`}
      style={{
        width: '64px',
        height: '28px',
        borderRadius: '100px',
        backgroundColor: checked ? onTrackColor : offTrackColor,
        touchAction: 'none',
      }}
    >
      {/* AX Label: On vertical bar (left 21px gutter) / Off ring (right 21px gutter) */}
      {showAxLabel && (
        <>
          <span
            aria-hidden="true"
            data-testid="toggle-ax-on"
            className="pointer-events-none absolute left-[2px] top-1/2 flex -translate-y-1/2 items-center justify-center transition-opacity duration-150"
            style={{
              width: '21px',
              height: '10px',
              opacity: checked ? 1 : 0,
            }}
          >
            <span
              style={{
                width: '1.5px',
                height: '10px',
                borderRadius: '1px',
                backgroundColor: '#FFFFFF',
              }}
            />
          </span>

          <span
            aria-hidden="true"
            data-testid="toggle-ax-off"
            className="pointer-events-none absolute right-[2px] top-1/2 flex -translate-y-1/2 items-center justify-center transition-opacity duration-150"
            style={{
              width: '21px',
              height: '10px',
              opacity: checked ? 0 : 1,
            }}
          >
            <span
              style={{
                width: '9px',
                height: '9px',
                borderRadius: '9999px',
                border: `1.5px solid ${axOffStroke}`,
              }}
            />
          </span>
        </>
      )}

      {/* Elongated Pill Knob (38×24 idle -> 46×30 optical Liquid Glass active) */}
      <span
        data-testid="toggle-knob"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: `${knobLeft}px`,
          top: '50%',
          width: `${knobWidth}px`,
          height: `${knobHeight}px`,
          transform: 'translateY(-50%)',
          transition:
            'left 200ms cubic-bezier(0.22, 1, 0.36, 1), width 180ms cubic-bezier(0.22, 1, 0.36, 1), height 180ms cubic-bezier(0.22, 1, 0.36, 1)',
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
            positionKey={`${positionKey ?? ''}-${checked ? 'on' : 'off'}`}
            className="h-full w-full"
          >
            <div className="h-full w-full" />
          </LiquidGlassSurface>
        ) : (
          <span
            className="block h-full w-full"
            style={{
              borderRadius: '100px',
              backgroundColor: '#FFFFFF',
              boxShadow:
                '0 3px 8px rgba(0, 0, 0, 0.12), 0 1px 1px rgba(0, 0, 0, 0.08)',
            }}
          />
        )}
      </span>
    </button>
  );
};
