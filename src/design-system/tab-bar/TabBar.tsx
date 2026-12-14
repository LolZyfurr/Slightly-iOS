import React from 'react';
import {
  Bell,
  Bookmark,
  Compass,
  Folder,
  Home,
  Layers,
  Search,
  Settings,
  Sparkles,
  Star,
  User,
} from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import { CustomIconGlyph } from '../shared/CustomIconGlyph';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_TAB_BAR_DEFAULTS,
  FIGMA_TAB_BAR_GLASS_DEFAULTS,
  type TabBarIconName,
  type TabBarItem,
  type TabBarMode,
  type TabBarOrientation,
  type TabBarType,
} from './tabBarTokens';

export interface TabBarProps<TCustomIcon = React.ReactNode> {
  /** Horizontal bottom pill (Figma 50:1447) or vertical duo rail (Figma 50:1672) */
  orientation?: TabBarOrientation;
  /** Light or Dark Liquid Glass Regular appearance */
  mode?: TabBarMode;
  /** Default tab pill or paired with a detached circular Liquid Glass Search button */
  type?: TabBarType;
  /** Compact scroll-minimized capsule showing only the active tab until tapped */
  minimized?: boolean;
  /** Controlled active tab ID */
  activeId?: string;
  /** Ordered tab items (2 to 5 recommended) */
  items?: TabBarItem<TCustomIcon>[];
  /** Invoked when a tab is clicked or activated via keyboard navigation */
  onSelect?: (id: string, item: TabBarItem<TCustomIcon>) => void;
  /** Invoked when the detached Search pill is clicked (when type="search") */
  onSearchClick?: () => void;
  /** Optional Liquid Glass Regular optical overrides */
  glass?: Partial<FigmaGlassTokens>;
  /** @deprecated No longer required; native CSS backdrop-filter blurs layers automatically. */
  backdropRef?: React.RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  positionKey?: string;
  ariaLabel?: string;
  className?: string;
}

export const TAB_BAR_ICONS: readonly { id: TabBarIconName; label: string }[] = [
  { id: 'sparkles', label: 'Sparkles' },
  { id: 'home', label: 'Home' },
  { id: 'compass', label: 'Explore' },
  { id: 'layers', label: 'Library' },
  { id: 'bell', label: 'Alerts' },
  { id: 'bookmark', label: 'Saved' },
  { id: 'folder', label: 'Files' },
  { id: 'user', label: 'Profile' },
  { id: 'settings', label: 'Settings' },
  { id: 'star', label: 'Favorites' },
];

function TabIcon({ name, size = 18 }: { name: TabBarIconName; size?: number }) {
  const props = { size, strokeWidth: 2, 'aria-hidden': true as const };
  switch (name) {
    case 'home':
      return <Home {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'bell':
      return <Bell {...props} />;
    case 'bookmark':
      return <Bookmark {...props} />;
    case 'folder':
      return <Folder {...props} />;
    case 'user':
      return <User {...props} />;
    case 'settings':
      return <Settings {...props} />;
    case 'star':
      return <Star {...props} />;
    case 'sparkles':
    default:
      return <Sparkles {...props} />;
  }
}

/**
 * Slightly iOS Tab Bar (Figma Horizontal 50:1447 & Vertical 50:1672)
 *
 * Floating full-capsule Liquid Glass Regular navigation bar using native CSS backdrop-filter,
 * featuring Accents/Blue (#0088FF) active tinting, a smooth sliding vibrant selection pill,
 * optional detached Search orb, and minimized scroll-compact mode.
 */
export function TabBar<TCustomIcon = React.ReactNode>({
  orientation = FIGMA_TAB_BAR_DEFAULTS.orientation,
  mode = FIGMA_TAB_BAR_DEFAULTS.mode,
  type = FIGMA_TAB_BAR_DEFAULTS.type,
  minimized = FIGMA_TAB_BAR_DEFAULTS.minimized,
  activeId,
  items = FIGMA_TAB_BAR_DEFAULTS.items as TabBarItem<TCustomIcon>[],
  onSelect,
  onSearchClick,
  glass,
  backdropRef,
  backdropRevision,
  positionKey,
  ariaLabel = 'Tab bar navigation',
  className = '',
}: TabBarProps<TCustomIcon>) {
  const isDark = mode === 'dark';
  const isVertical = orientation === 'vertical';

  const resolvedActiveIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[resolvedActiveIndex] ?? items[0];

  const selectedColor = isDark ? '#0A84FF' : '#0088FF';
  const idleColor = isDark ? '#FFFFFF' : 'rgb(26, 26, 26)';
  const selectionBg = isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgb(237, 237, 237)';

  const mergedGlass: FigmaGlassTokens = {
    ...FIGMA_TAB_BAR_GLASS_DEFAULTS,
    ...glass,
  };

  const visibleItems = minimized && activeItem ? [activeItem] : items;
  const activeVisibleIndex = minimized ? 0 : resolvedActiveIndex;

  // Horizontal button width scales gracefully from 90px (2 tabs) down to 68px (5 tabs)
  const horizontalTabWidth =
    visibleItems.length <= 2 ? 90 : visibleItems.length === 3 ? 82 : visibleItems.length === 4 ? 76 : 68;
  const horizontalPillHeight = minimized ? 50 : 62;
  const horizontalInnerHeight = minimized ? 42 : 54;

  // Vertical exact Figma 50:1672 dimensions: 48px wide, 6px top/bottom padding, 48px tabs, 2px gap
  const verticalTabSize = 48;
  const verticalGap = 2;
  const verticalPaddingY = minimized ? 4 : 6;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (minimized || visibleItems.length <= 1) return;
    const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft';
    const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight';

    let nextIndex: number | null = null;
    if (e.key === nextKey) {
      nextIndex = (activeVisibleIndex + 1) % visibleItems.length;
    } else if (e.key === prevKey) {
      nextIndex = (activeVisibleIndex - 1 + visibleItems.length) % visibleItems.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = visibleItems.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const target = visibleItems[nextIndex];
      if (target) onSelect?.(target.id, target);
    }
  };

  const searchSize = isVertical ? 48 : horizontalPillHeight;

  return (
    <div
      data-testid="slightly-ios-tab-bar"
      data-orientation={orientation}
      data-mode={mode}
      data-type={type}
      data-minimized={minimized ? 'true' : 'false'}
      className={`font-sf-pro inline-flex max-w-full items-center select-none ${
        isVertical ? 'flex-col' : 'flex-row'
      } ${className}`}
      style={{ gap: '12px' }}
    >
      {/* Main Floating Liquid Glass Capsule */}
      <LiquidGlassSurface
        cornerRadius={1000}
        mode={mode}
        glass={mergedGlass}
        backdropRef={backdropRef}
        backdropRevision={backdropRevision}
        positionKey={`${positionKey ?? ''}-${orientation}-${minimized ? 'min' : 'full'}-${visibleItems.length}`}
        className="max-w-full"
      >
        <div
          role="tablist"
          aria-label={ariaLabel}
          aria-orientation={orientation}
          onKeyDown={handleKeyDown}
          className={`relative flex items-center ${isVertical ? 'flex-col' : 'flex-row'}`}
          style={
            isVertical
              ? {
                  width: '48px',
                  paddingTop: `${verticalPaddingY}px`,
                  paddingBottom: `${verticalPaddingY}px`,
                  gap: `${verticalGap}px`,
                }
              : {
                  height: `${horizontalPillHeight}px`,
                  paddingLeft: '4px',
                  paddingRight: '4px',
                  paddingTop: '4px',
                  paddingBottom: '4px',
                }
          }
        >
          {/* Sliding Vibrant Selection Capsule (Figma Fills - Vibrant/Tertiary #EDEDED) */}
          {!minimized && visibleItems.length > 0 && (
            <span
              aria-hidden="true"
              data-testid="tab-bar-selection-pill"
              className="pointer-events-none absolute"
              style={
                isVertical
                  ? {
                      left: '2px',
                      width: '44px',
                      height: '52px',
                      top: `${verticalPaddingY - 2}px`,
                      borderRadius: '100px',
                      backgroundColor: selectionBg,
                      mixBlendMode: isDark ? 'normal' : 'plus-darker',
                      transform: `translate3d(0, ${
                        activeVisibleIndex * (verticalTabSize + verticalGap)
                      }px, 0)`,
                      transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }
                  : {
                      top: '4px',
                      height: `${horizontalInnerHeight}px`,
                      left: '4px',
                      width: `calc((100% - 8px) / ${visibleItems.length})`,
                      borderRadius: '100px',
                      backgroundColor: selectionBg,
                      mixBlendMode: isDark ? 'normal' : 'plus-darker',
                      transform: `translate3d(${activeVisibleIndex * 100}%, 0, 0)`,
                      transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }
              }
            />
          )}

          {visibleItems.map((item) => {
            const isSelected = activeItem?.id === item.id;
            const color = isSelected ? selectedColor : idleColor;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={item.label}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onSelect?.(item.id, item)}
                className={`relative z-10 flex flex-col items-center justify-center border-0 bg-transparent transition-transform duration-150 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
                  isDark ? 'focus-visible:outline-white' : 'focus-visible:outline-[#111318]'
                }`}
                style={
                  isVertical
                    ? {
                        width: `${verticalTabSize}px`,
                        height: `${verticalTabSize}px`,
                        borderRadius: '100px',
                        cursor: 'pointer',
                        color,
                      }
                    : {
                        width: minimized ? '56px' : `${horizontalTabWidth}px`,
                        maxWidth: '100%',
                        flex: minimized ? '0 0 auto' : '1 1 0%',
                        height: `${horizontalInnerHeight}px`,
                        paddingTop: minimized ? '4px' : '6px',
                        paddingBottom: minimized ? '4px' : '7px',
                        paddingLeft: '6px',
                        paddingRight: '6px',
                        gap: '1px',
                        borderRadius: '100px',
                        cursor: 'pointer',
                        color,
                      }
                }
              >
                <span
                  className="relative flex items-center justify-center"
                  style={{ height: isVertical ? '28px' : minimized ? '24px' : '28px' }}
                >
                  {(() => {
                    const hasCustomValue =
                      item.customIcon !== undefined &&
                      item.customIcon !== null &&
                      (typeof item.customIcon !== 'string' || item.customIcon.trim().length > 0);
                    const useCustomIcon =
                      item.iconSource === 'custom'
                        ? hasCustomValue
                        : item.iconSource !== 'preset' && hasCustomValue;
                    const iconPx = isVertical ? 18 : 19;
                    if (useCustomIcon) {
                      return (
                        <CustomIconGlyph
                          value={item.customIcon as React.ReactNode}
                          size={iconPx}
                          strokeWidth={2}
                        />
                      );
                    }
                    return <TabIcon name={item.icon ?? 'sparkles'} size={iconPx} />;
                  })()}
                  {item.badge && (
                    <span
                      className="absolute -right-2.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF383C] px-1 font-sf-pro text-[10px] font-semibold leading-none text-white tabular-nums"
                    >
                      {item.badge}
                    </span>
                  )}
                </span>

                {!isVertical && !minimized && (
                  <span
                    className="w-full truncate text-center"
                    style={{
                      fontFamily: 'var(--si-sf-pro)',
                      fontWeight: 590,
                      fontSize: '10px',
                      lineHeight: '12px',
                      letterSpacing: isSelected ? '-0.1px' : '0px',
                      color,
                    }}
                  >
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </LiquidGlassSurface>

      {/* Optional Detached Liquid Glass Search Orb (Figma Variant Type = Search) */}
      {type === 'search' && (
        <LiquidGlassSurface
          cornerRadius={1000}
          mode={mode}
          glass={mergedGlass}
          backdropRef={backdropRef}
          backdropRevision={backdropRevision}
          positionKey={`${positionKey ?? ''}-search-${orientation}-${minimized ? 'min' : 'full'}`}
        >
          <button
            type="button"
            data-testid="tab-bar-search-button"
            aria-label="Search"
            onClick={() => onSearchClick?.()}
            className={`flex items-center justify-center border-0 bg-transparent transition-transform duration-150 active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
              isDark ? 'focus-visible:outline-white' : 'focus-visible:outline-[#111318]'
            }`}
            style={{
              width: `${searchSize}px`,
              height: `${searchSize}px`,
              borderRadius: '1000px',
              cursor: 'pointer',
              color: idleColor,
            }}
          >
            <Search size={isVertical ? 18 : 20} strokeWidth={2.1} aria-hidden="true" />
          </button>
        </LiquidGlassSurface>
      )}
    </div>
  );
}
