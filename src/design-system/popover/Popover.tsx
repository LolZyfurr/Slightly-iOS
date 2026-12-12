import React, { useEffect, useRef } from 'react';
import {
  FIGMA_POPOVER_COLORS,
  FIGMA_POPOVER_DEFAULTS,
  FIGMA_POPOVER_DIMENSIONS,
  clampPopoverDimension,
  clampPopoverRadius,
  type PopoverArrowPosition,
  type PopoverEdge,
  type PopoverMode,
} from './popoverTokens';

export interface PopoverProps {
  open?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
  edge?: PopoverEdge;
  arrowPosition?: PopoverArrowPosition;
  showArrow?: boolean;
  mode?: PopoverMode;
  width?: number;
  height?: number;
  cornerRadius?: number;
  anchor?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

function getArrowPlacement(
  edge: PopoverEdge,
  arrowPosition: PopoverArrowPosition,
  radius: number
): { style: React.CSSProperties; rotateDeg: number } {
  const safeVerticalOffset = Math.max(radius + 2, 40);
  const safeHorizontalOffset = Math.max(radius + 24, 62);
  const alignAlongAxis: React.CSSProperties =
    edge === 'leading' || edge === 'trailing'
      ? arrowPosition === 'start'
        ? { top: `${safeVerticalOffset}px` }
        : arrowPosition === 'end'
          ? { bottom: `${safeVerticalOffset}px` }
          : { top: '50%', transform: 'translateY(-50%)' }
      : arrowPosition === 'start'
        ? { left: `${safeHorizontalOffset}px` }
        : arrowPosition === 'end'
          ? { right: `${safeHorizontalOffset}px` }
          : { left: '50%', transform: 'translateX(-50%)' };

  if (edge === 'leading') {
    return {
      style: { left: '-12.5px', ...alignAlongAxis },
      rotateDeg: 0,
    };
  }
  if (edge === 'trailing') {
    return {
      style: { right: '-12.5px', ...alignAlongAxis },
      rotateDeg: 180,
    };
  }
  if (edge === 'top') {
    return {
      style: { top: '-34px', ...alignAlongAxis },
      rotateDeg: 90,
    };
  }
  return {
    style: { bottom: '-34px', ...alignAlongAxis },
    rotateDeg: -90,
  };
}

export const Popover: React.FC<PopoverProps> = ({
  open = true,
  onOpenChange,
  edge = FIGMA_POPOVER_DEFAULTS.edge,
  arrowPosition = FIGMA_POPOVER_DEFAULTS.arrowPosition,
  showArrow = FIGMA_POPOVER_DEFAULTS.showArrow,
  mode = FIGMA_POPOVER_DEFAULTS.mode,
  width = 200,
  height = 200,
  cornerRadius = FIGMA_POPOVER_DEFAULTS.cornerRadius,
  anchor,
  children,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const colors = FIGMA_POPOVER_COLORS[mode];
  const resolvedWidth = clampPopoverDimension(
    width,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxWidth
  );
  const resolvedHeight = clampPopoverDimension(
    height,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxHeight
  );
  const resolvedRadius = clampPopoverRadius(cornerRadius);
  const arrowPlacement = getArrowPlacement(edge, arrowPosition, resolvedRadius);

  useEffect(() => {
    if (!open || !anchor || !onOpenChange) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open, anchor, onOpenChange]);

  const popoverSurface = open ? (
    <div
      data-testid="slightly-ios-popover"
      data-slightly-ios="popover"
      data-mode={mode}
      data-edge={edge}
      role="dialog"
      aria-label="Popover"
      className={`font-sf-pro relative select-none ${anchor ? '' : className}`}
      style={{
        width: `${resolvedWidth}px`,
        minHeight: `${resolvedHeight}px`,
        maxWidth: '100%',
        borderRadius: `${resolvedRadius}px`,
        backgroundColor: colors.materialBg,
        border: `0.5px solid ${colors.materialBorder}`,
        boxShadow: colors.shadow,
        backdropFilter: `blur(${FIGMA_POPOVER_DIMENSIONS.blurRadius}px) saturate(1.85)`,
        WebkitBackdropFilter: `blur(${FIGMA_POPOVER_DIMENSIONS.blurRadius}px) saturate(1.85)`,
        color: colors.title,
        ...(anchor ? {} : style),
      }}
    >
      {/* Curved directional iPadOS Popover Arrow (13×56px) */}
      {showArrow && (
        <svg
          aria-hidden="true"
          width={13}
          height={56}
          viewBox="0 0 13 56"
          style={{
            position: 'absolute',
            pointerEvents: 'none',
            zIndex: 1,
            ...arrowPlacement.style,
            transform: `${
              arrowPlacement.style.transform ? `${arrowPlacement.style.transform} ` : ''
            }rotate(${arrowPlacement.rotateDeg}deg)`,
          }}
        >
          <path
            d="M13 0 C13 13 0 21 0 28 C0 35 13 43 13 56 Z"
            fill={colors.materialBg}
            stroke={colors.materialBorder}
            strokeWidth="0.6"
          />
        </svg>
      )}

      <div className="relative z-10 h-full w-full overflow-hidden" style={{ borderRadius: `${resolvedRadius}px` }}>
        {children}
      </div>
    </div>
  ) : null;

  if (!anchor) {
    return popoverSurface;
  }

  const anchoredOffset: React.CSSProperties =
    edge === 'leading'
      ? { left: 'calc(100% + 18px)', top: '50%', transform: 'translateY(-50%)' }
      : edge === 'trailing'
        ? { right: 'calc(100% + 18px)', top: '50%', transform: 'translateY(-50%)' }
        : edge === 'top'
          ? { top: 'calc(100% + 18px)', left: '50%', transform: 'translateX(-50%)' }
          : { bottom: 'calc(100% + 18px)', left: '50%', transform: 'translateX(-50%)' };

  return (
    <div ref={containerRef} className={`relative inline-flex items-center ${className}`} style={style}>
      {anchor}
      {popoverSurface && (
        <div className="absolute z-40" style={anchoredOffset}>
          {popoverSurface}
        </div>
      )}
    </div>
  );
};
