import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from 'react';
import {
  FIGMA_SCROLLBAR_COLORS,
  FIGMA_SCROLLBAR_DIMENSIONS,
  clampScrollbarProgress,
  computeScrollbarGeometry,
  resolveScrollbarProgressFromPointer,
  type ScrollbarAppearance,
  type ScrollbarMode,
  type ScrollbarOrientation,
} from './scrollbarTokens';

export interface ScrollbarProps {
  orientation?: ScrollbarOrientation;
  mode?: ScrollbarMode;
  /** Total outer length in px along the scroll axis (Figma default: 64px). */
  length?: number;
  /** Content-to-viewport multiplier (`2` = Figma `x 2` / `200%`, i.e. 50% thumb). */
  pageScale?: number;
  /** Normalized scroll position from `0` (Top/Leading) to `1` (Bottom/Trailing). */
  progress?: number;
  onProgressChange?: (nextProgress: number) => void;
  appearance?: ScrollbarAppearance;
  expandOnHover?: boolean;
  interactive?: boolean;
  /** Optional scrollable container ref for automatic bi-directional DOM scroll syncing. */
  targetRef?: RefObject<HTMLElement | null>;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Scrollbar component implementing Figma nodes:
 * - 63:476 ("Scrollbar - Vertical"): 12px lane, 3px inset frame, 6px capsule thumb
 * - 63:472 ("Scrollbar - Horizontal"): 12px lane, 3px inset frame, 6px capsule thumb
 */
export function Scrollbar({
  orientation = 'vertical',
  mode = 'light',
  length,
  pageScale = 2,
  progress = 0,
  onProgressChange,
  appearance = 'overlay',
  expandOnHover = false,
  interactive = true,
  targetRef,
  ariaLabel,
  className = '',
  style,
}: ScrollbarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [syncedMetrics, setSyncedMetrics] = useState<{
    length: number;
    pageScale: number;
    progress: number;
    overflows: boolean;
  } | null>(null);

  const dragStateRef = useRef<{
    active: boolean;
    grabOffsetInThumb: number;
  }>({ active: false, grabOffsetInThumb: 0 });

  const isVertical = orientation === 'vertical';
  const colors = FIGMA_SCROLLBAR_COLORS[mode];

  // Sync automatically with an attached scrollable target container when `targetRef` is provided.
  useEffect(() => {
    const el = targetRef?.current;
    if (!el) {
      setSyncedMetrics(null);
      return;
    }

    const syncFromTarget = () => {
      const clientSize = isVertical ? el.clientHeight : el.clientWidth;
      const scrollSize = isVertical ? el.scrollHeight : el.scrollWidth;
      const scrollPos = isVertical ? el.scrollTop : el.scrollLeft;
      const maxScroll = Math.max(0, scrollSize - clientSize);

      if (clientSize <= 0) return;

      const overflows = maxScroll > 1;
      const nextPageScale = overflows ? scrollSize / clientSize : 1.1;
      const nextProgress = overflows ? scrollPos / maxScroll : 0;

      setSyncedMetrics({
        length: length ?? clientSize,
        pageScale: nextPageScale,
        progress: nextProgress,
        overflows,
      });
    };

    syncFromTarget();
    el.addEventListener('scroll', syncFromTarget, { passive: true });
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncFromTarget) : null;
    observer?.observe(el);

    return () => {
      el.removeEventListener('scroll', syncFromTarget);
      observer?.disconnect();
    };
  }, [targetRef, isVertical, length]);

  const effectiveLength = length ?? syncedMetrics?.length ?? FIGMA_SCROLLBAR_DIMENSIONS.defaultLength;
  const effectivePageScale = targetRef && syncedMetrics ? syncedMetrics.pageScale : pageScale;
  const effectiveProgress =
    targetRef && syncedMetrics ? syncedMetrics.progress : clampScrollbarProgress(progress);

  const geometry = computeScrollbarGeometry(
    effectiveLength,
    effectivePageScale,
    effectiveProgress
  );

  const applyProgress = useCallback(
    (next: number) => {
      const clamped = clampScrollbarProgress(next);
      const el = targetRef?.current;
      if (el) {
        const clientSize = isVertical ? el.clientHeight : el.clientWidth;
        const scrollSize = isVertical ? el.scrollHeight : el.scrollWidth;
        const maxScroll = Math.max(0, scrollSize - clientSize);
        if (isVertical) {
          el.scrollTop = clamped * maxScroll;
        } else {
          el.scrollLeft = clamped * maxScroll;
        }
      }
      onProgressChange?.(clamped);
    },
    [targetRef, isVertical, onProgressChange]
  );

  const getPointerOffsetInTrack = (clientX: number, clientY: number): number => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    const raw = isVertical ? clientY - rect.top : clientX - rect.left;
    return Math.min(geometry.innerTrackLength, Math.max(0, raw));
  };

  const handleTrackPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || geometry.maxThumbOffset <= 0) return;
    e.preventDefault();
    const pointerOffset = getPointerOffsetInTrack(e.clientX, e.clientY);
    const inThumb =
      pointerOffset >= geometry.thumbOffset &&
      pointerOffset <= geometry.thumbOffset + geometry.thumbLength;

    const grabOffset = inThumb ? pointerOffset - geometry.thumbOffset : geometry.thumbLength / 2;
    dragStateRef.current = { active: true, grabOffsetInThumb: grabOffset };
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);

    if (!inThumb) {
      const next = resolveScrollbarProgressFromPointer(
        pointerOffset,
        geometry.innerTrackLength,
        geometry.thumbLength,
        geometry.thumbLength / 2
      );
      applyProgress(next);
    }
  };

  const handleTrackPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || !interactive) return;
    const pointerOffset = getPointerOffsetInTrack(e.clientX, e.clientY);
    const next = resolveScrollbarProgressFromPointer(
      pointerOffset,
      geometry.innerTrackLength,
      geometry.thumbLength,
      dragStateRef.current.grabOffsetInThumb
    );
    applyProgress(next);
  };

  const handleTrackPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // Ignore release errors if capture already ended
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const smallStep = 0.08;
    const pageStep = 0.25;
    let next: number | null = null;

    if ((isVertical && e.key === 'ArrowDown') || (!isVertical && e.key === 'ArrowRight')) {
      next = effectiveProgress + smallStep;
    } else if ((isVertical && e.key === 'ArrowUp') || (!isVertical && e.key === 'ArrowLeft')) {
      next = effectiveProgress - smallStep;
    } else if (e.key === 'PageDown') {
      next = effectiveProgress + pageStep;
    } else if (e.key === 'PageUp') {
      next = effectiveProgress - pageStep;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = 1;
    }

    if (next !== null) {
      e.preventDefault();
      applyProgress(next);
    }
  };

  const activeThickness =
    expandOnHover && (hovered || dragging)
      ? FIGMA_SCROLLBAR_DIMENSIONS.activeThumbThickness
      : FIGMA_SCROLLBAR_DIMENSIONS.thumbThickness;

  const laneSize = FIGMA_SCROLLBAR_DIMENSIONS.laneThickness;
  const inset = FIGMA_SCROLLBAR_DIMENSIONS.insetPadding;

  const hiddenBecauseNoOverflow = Boolean(targetRef && syncedMetrics && !syncedMetrics.overflows);

  return (
    <div
      data-testid="slightly-ios-scrollbar"
      data-orientation={orientation}
      data-mode={mode}
      role="scrollbar"
      tabIndex={interactive ? 0 : -1}
      aria-label={ariaLabel ?? (isVertical ? 'Vertical scrollbar' : 'Horizontal scrollbar')}
      aria-orientation={orientation}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(geometry.progress * 100)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative shrink-0 select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] focus-visible:ring-offset-1 ${
        interactive ? 'cursor-pointer' : 'cursor-default'
      } ${className}`}
      style={{
        width: isVertical ? laneSize : geometry.outerLength,
        height: isVertical ? geometry.outerLength : laneSize,
        padding: inset,
        borderRadius: appearance === 'track' ? FIGMA_SCROLLBAR_DIMENSIONS.cornerRadius : 0,
        backgroundColor: appearance === 'track' ? colors.track : 'transparent',
        boxShadow: appearance === 'track' ? `inset 0 0 0 0.5px ${colors.trackBorder}` : 'none',
        opacity: hiddenBecauseNoOverflow ? 0 : 1,
        pointerEvents: hiddenBecauseNoOverflow ? 'none' : 'auto',
        transition: 'opacity 150ms ease, background-color 150ms ease',
        touchAction: 'none',
        ...style,
      }}
    >
      {/* Inner Figma Frame (6×58 vertical or 58×6 horizontal at 3px inset) */}
      <div
        ref={trackRef}
        onPointerDown={handleTrackPointerDown}
        onPointerMove={handleTrackPointerMove}
        onPointerUp={handleTrackPointerEnd}
        onPointerCancel={handleTrackPointerEnd}
        className="relative flex h-full w-full items-center justify-center"
        style={{
          width: isVertical ? activeThickness : geometry.innerTrackLength,
          height: isVertical ? geometry.innerTrackLength : activeThickness,
          margin: 'auto',
        }}
      >
        {/* Capsule Thumb (r: 1000, Miscellaneous/Scrollbar) */}
        <div
          data-testid="slightly-ios-scrollbar-thumb"
          style={{
            position: 'absolute',
            borderRadius: FIGMA_SCROLLBAR_DIMENSIONS.cornerRadius,
            backgroundColor: hovered || dragging ? colors.thumbHover : colors.thumb,
            transition: dragging
              ? 'width 120ms ease, height 120ms ease, background-color 120ms ease'
              : 'width 120ms ease, height 120ms ease, background-color 150ms ease',
            ...(isVertical
              ? {
                  width: activeThickness,
                  height: geometry.thumbLength,
                  top: geometry.thumbOffset,
                  left: '50%',
                  transform: 'translateX(-50%)',
                }
              : {
                  width: geometry.thumbLength,
                  height: activeThickness,
                  left: geometry.thumbOffset,
                  top: '50%',
                  transform: 'translateY(-50%)',
                }),
          }}
        />
      </div>
    </div>
  );
}
