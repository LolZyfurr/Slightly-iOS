import React, { useEffect, useId, useRef, useState } from 'react';
import {
  FIGMA_TOOLTIP_COLORS,
  FIGMA_TOOLTIP_DEFAULTS,
  FIGMA_TOOLTIP_DIMENSIONS,
  clampTooltipDelay,
  type TooltipMode,
  type TooltipPlacement,
} from './tooltipTokens';

export interface TooltipProps {
  label: string;
  shortcut?: string;
  placement?: TooltipPlacement;
  mode?: TooltipMode;
  delayMs?: number;
  open?: boolean;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Tooltip: React.FC<TooltipProps> = ({
  label = FIGMA_TOOLTIP_DEFAULTS.label,
  shortcut,
  placement = FIGMA_TOOLTIP_DEFAULTS.placement,
  mode = FIGMA_TOOLTIP_DEFAULTS.mode,
  delayMs = FIGMA_TOOLTIP_DEFAULTS.delayMs,
  open: controlledOpen,
  children,
  className = '',
  style,
}) => {
  const [hoveredOrFocused, setHoveredOrFocused] = useState(false);
  const timerRef = useRef<number | null>(null);
  const tooltipId = useId();
  const colors = FIGMA_TOOLTIP_COLORS[mode];
  const resolvedDelay = clampTooltipDelay(delayMs);

  const isVisible =
    controlledOpen !== undefined ? controlledOpen : children ? hoveredOrFocused : true;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHoveredOrFocused(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isVisible]);

  const showWithDelay = () => {
    if (controlledOpen !== undefined) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (resolvedDelay === 0) {
      setHoveredOrFocused(true);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      setHoveredOrFocused(true);
    }, resolvedDelay);
  };

  const hideNow = () => {
    if (controlledOpen !== undefined) return;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHoveredOrFocused(false);
  };

  const bubbleElement = (
    <div
      id={tooltipId}
      role="tooltip"
      data-testid="slightly-ios-tooltip"
      data-slightly-ios="tooltip"
      data-mode={mode}
      data-placement={placement}
      className={`font-sf-pro inline-flex items-center gap-1.5 whitespace-nowrap select-none ${
        children ? '' : className
      }`}
      style={{
        minWidth: `${FIGMA_TOOLTIP_DIMENSIONS.minWidth}px`,
        minHeight: `${FIGMA_TOOLTIP_DIMENSIONS.minHeight}px`,
        justifyContent: 'center',
        padding: `${FIGMA_TOOLTIP_DIMENSIONS.paddingTop}px ${FIGMA_TOOLTIP_DIMENSIONS.paddingRight}px ${FIGMA_TOOLTIP_DIMENSIONS.paddingBottom}px ${FIGMA_TOOLTIP_DIMENSIONS.paddingLeft}px`,
        borderRadius: `${FIGMA_TOOLTIP_DIMENSIONS.cornerRadius}px`,
        backgroundColor: colors.background,
        border: `${FIGMA_TOOLTIP_DIMENSIONS.strokeWeight}px solid ${colors.border}`,
        boxShadow: colors.shadow,
        backdropFilter: `blur(${FIGMA_TOOLTIP_DIMENSIONS.blurRadius}px) saturate(1.8)`,
        WebkitBackdropFilter: `blur(${FIGMA_TOOLTIP_DIMENSIONS.blurRadius}px) saturate(1.8)`,
        color: colors.label,
        fontSize: `${FIGMA_TOOLTIP_DIMENSIONS.fontSize}px`,
        lineHeight: `${FIGMA_TOOLTIP_DIMENSIONS.lineHeight}px`,
        fontWeight: FIGMA_TOOLTIP_DIMENSIONS.fontWeight,
        letterSpacing: '0px',
        ...(children ? {} : style),
      }}
    >
      <span>{label}</span>
      {shortcut && (
        <kbd
          style={{
            fontFamily: 'inherit',
            fontSize: '10px',
            lineHeight: '12px',
            fontWeight: 510,
            color: colors.shortcut,
          }}
        >
          {shortcut}
        </kbd>
      )}
    </div>
  );

  if (!children) {
    return bubbleElement;
  }

  const positionStyle: React.CSSProperties =
    placement === 'bottom'
      ? { top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' }
      : placement === 'left'
        ? { right: 'calc(100% + 8px)', top: '50%', transform: 'translateY(-50%)' }
        : placement === 'right'
          ? { left: 'calc(100% + 8px)', top: '50%', transform: 'translateY(-50%)' }
          : { bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' };

  return (
    <span
      className={`relative inline-flex items-center ${className}`}
      style={style}
      aria-describedby={isVisible ? tooltipId : undefined}
      onMouseEnter={showWithDelay}
      onMouseLeave={hideNow}
      onFocus={showWithDelay}
      onBlur={hideNow}
    >
      {children}
      {isVisible && (
        <span
          className="pointer-events-none absolute z-40"
          style={positionStyle}
        >
          {bubbleElement}
        </span>
      )}
    </span>
  );
};
