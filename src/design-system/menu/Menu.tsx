import {
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  Check,
  ChevronRight,
  Clipboard,
  Command,
  Copy,
  Folder,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  clampMenuWidth,
  DEFAULT_MENU_ENTRIES,
  FIGMA_MENU_COLORS,
  FIGMA_MENU_GLASS_MATERIAL,
  FIGMA_MENU_METRICS,
  splitMenuShortcutTokens,
  type MenuEntry,
  type MenuMode,
  type MenuSubmenuEntry,
  type MenuSubmenuItem,
  type MenuSymbolName,
} from './menuTokens';

const MENU_SYMBOL_ICONS: Record<MenuSymbolName, typeof Command> = {
  command: Command,
  copy: Copy,
  scissors: Scissors,
  clipboard: Clipboard,
  sparkles: Sparkles,
  folder: Folder,
};

export interface MenuSelectionEvent {
  id: string;
  label: string;
  source: 'item' | 'submenu-item';
  parentId?: string;
}

export interface MenuProps {
  mode?: MenuMode;
  width?: number;
  entries?: readonly MenuEntry[];
  onSelect?: (event: MenuSelectionEvent) => void;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  renderSymbol?: (symbol: MenuSymbolName, color: string) => ReactNode;
}

/**
 * Exact Figma BG (488:1829) glass container from menu_ea4a38ef.json:
 * - Fill + Shadow: #D9D9D9 luminosity 0.55 + normal 0.40 + exact 4 drop shadows
 * - Glass Effect: blur(25px) saturate(1.735) + exact 3 visible plus-lighter inner shadows
 *   (hidden visible:false inner shadow excluded, zero extra sheen/effects)
 */
function MenuGlassSurface({
  mode = 'light',
  width,
  className = '',
  style,
  children,
}: {
  mode?: MenuMode;
  width: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const mat = FIGMA_MENU_GLASS_MATERIAL[mode];
  const isLight = mode === 'light';
  const r = `${mat.cornerRadius}px`;

  // Figma LINEAR_BURN (#DBDBDB = 1 - 0.859 = 0.141 darken) and LINEAR_DODGE (#262626 = +15% white, #0D0D0D = +5% white)
  // must be rendered without backdrop-filter isolating child blend layers to transparent black.
  const outerShadow = isLight
    ? [
        '0 8px 48px 0 rgba(0, 0, 0, 0.25)',
        '0 0 0 0.5px rgba(0, 0, 0, 0.12)',
        '-1.25px 0 0 -0.75px rgba(0, 0, 0, 0.10)',
        '1.25px 0 0 -0.75px rgba(0, 0, 0, 0.10)',
      ].join(', ')
    : mat.dropShadows.join(', ');

  const innerShadowStack = isLight
    ? [
        'inset 0 0 0 0.5px rgba(255, 255, 255, 0.45)',
        'inset 0 -40px 10px -40px rgba(255, 255, 255, 0.15)',
        'inset 0 40px 10px -40px rgba(255, 255, 255, 0.15)',
      ].join(', ')
    : mat.innerShadows.map((inner) => inner.shadow).join(', ');

  return (
    <div
      className={`relative isolate select-none ${className}`.trim()}
      style={{
        width: `${width}px`,
        borderRadius: r,
        boxShadow: outerShadow,
        ...style,
      }}
    >
      {/* Dedicated child-free backdrop blur layer (prevents CSS backdrop-filter isolation on siblings) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          borderRadius: r,
          zIndex: 0,
          backdropFilter: mat.backdropFilter,
          WebkitBackdropFilter: mat.backdropFilter,
        }}
      />

      {/* Fill + Glass inner rim highlight layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          borderRadius: r,
          zIndex: 1,
          backgroundColor: isLight ? 'rgba(244, 244, 246, 0.74)' : 'rgba(34, 34, 38, 0.68)',
          boxShadow: innerShadowStack,
        }}
      />

      {/* Menu Content Slot */}
      <div className="relative flex flex-col" style={{ zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
}

/**
 * Slightly iOS macOS-style Menu (Figma Node 65:723 · 244×284px)
 */
export function Menu({
  mode = 'light',
  width = FIGMA_MENU_METRICS.width,
  entries = DEFAULT_MENU_ENTRIES,
  onSelect,
  className = '',
  style,
  ariaLabel = 'Menu',
  renderSymbol,
}: MenuProps) {
  const safeWidth = clampMenuWidth(width);
  const m = FIGMA_MENU_METRICS;
  const c = FIGMA_MENU_COLORS[mode];
  const isLight = mode === 'light';
  const blend: CSSProperties['mixBlendMode'] = isLight ? 'plus-darker' : 'normal';

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openSubmenuId, setOpenSubmenuId] = useState<string | null>(null);

  const renderSymbolIcon = (symbol: MenuSymbolName = 'command', color: string) => {
    if (renderSymbol) return renderSymbol(symbol, color);
    const Icon = MENU_SYMBOL_ICONS[symbol] ?? Command;
    return <Icon aria-hidden="true" style={{ width: '12px', height: '12px', color }} strokeWidth={1.8} />;
  };

  const handleSubmenuSelect = (submenu: MenuSubmenuEntry, child: MenuSubmenuItem) => {
    if (child.disabled) return;
    setOpenSubmenuId(null);
    onSelect?.({
      id: child.id,
      label: child.label,
      source: 'submenu-item',
      parentId: submenu.id,
    });
  };

  return (
    <MenuGlassSurface mode={mode} width={safeWidth} className={className} style={style}>
      <div
        role="menu"
        aria-label={ariaLabel}
        data-testid="slightly-ios-menu"
        data-mode={mode}
        className="font-sf-pro flex flex-col"
        style={{
          paddingTop: `${m.paddingTop}px`,
          paddingRight: `${m.paddingRight}px`,
          paddingBottom: `${m.paddingBottom}px`,
          paddingLeft: `${m.paddingLeft}px`,
          gap: `${m.gap}px`,
        }}
      >
        {entries.map((entry) => {
          if (entry.type === 'separator') {
            return (
              <div
                key={entry.id}
                role="separator"
                className="relative w-full shrink-0"
                style={{ height: `${m.separatorHeight}px` }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: `${m.separatorLineOffsetX}px`,
                    right: `${m.separatorLineOffsetX}px`,
                    top: `${m.separatorLineTop}px`,
                    height: '1px',
                    backgroundColor: c.separatorFill,
                    mixBlendMode: blend,
                  }}
                />
              </div>
            );
          }

          if (entry.type === 'header') {
            return (
              <div
                key={entry.id}
                role="presentation"
                className="flex w-full shrink-0 items-start"
                style={{
                  height: `${m.headerHeight}px`,
                  paddingTop: `${m.headerTop}px`,
                  paddingBottom: '4px',
                  paddingLeft: entry.inset ? '20px' : '0px',
                }}
              >
                <span
                  style={{
                    fontSize: `${m.fontSize}px`,
                    lineHeight: `${m.lineHeight}px`,
                    fontWeight: m.headerFontWeight,
                    color: c.vibrantSecondary,
                    mixBlendMode: blend,
                  }}
                >
                  {entry.label}
                </span>
              </div>
            );
          }

          const isDisabled = entry.state === 'disabled';
          const isStaticHover = entry.state === 'hover';
          const isHovered = !isDisabled && (hoveredId === entry.id || isStaticHover || openSubmenuId === entry.id);
          const showSymbolBox =
            entry.type === 'item'
              ? Boolean(entry.preserveSymbolSpace && entry.showSymbol)
              : Boolean(entry.preserveSymbolSpace && entry.showSymbol);

          if (entry.type === 'submenu') {
            const isOpen = openSubmenuId === entry.id;
            return (
              <div
                key={entry.id}
                className="relative w-full shrink-0"
                onMouseEnter={() => {
                  if (!isDisabled) {
                    setHoveredId(entry.id);
                  }
                }}
                onMouseLeave={() => {
                  setHoveredId((prev) => (prev === entry.id ? null : prev));
                }}
              >
                {isHovered && (
                  <div
                    aria-hidden="true"
                    data-testid={`menu-hover-bg-${entry.id}`}
                    className="pointer-events-none absolute top-0 bottom-0"
                    style={{
                      left: `${m.hoverBgOffsetX}px`,
                      right: `${m.hoverBgOffsetX}px`,
                      borderRadius: `${m.hoverBgRadius}px`,
                      backgroundColor: c.hoverBgFill,
                      mixBlendMode: blend,
                    }}
                  />
                )}

                <button
                  type="button"
                  role="menuitem"
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  disabled={isDisabled}
                  onClick={() => {
                    if (isDisabled) return;
                    setOpenSubmenuId((prev) => (prev === entry.id ? null : entry.id));
                  }}
                  className="relative flex w-full items-center text-left outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] disabled:cursor-not-allowed"
                  style={{
                    height: `${m.itemHeight}px`,
                    gap: `${m.itemGap}px`,
                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                  }}
                >
                  <div
                    className="flex min-w-0 flex-1 items-center"
                    style={{ height: `${m.itemHeight}px`, gap: `${m.itemGap}px` }}
                  >
                    {showSymbolBox && (
                      <span
                        className="flex shrink-0 items-center justify-center"
                        style={{
                          width: `${m.symbolBoxWidth}px`,
                          height: `${m.symbolBoxHeight}px`,
                          mixBlendMode: blend,
                        }}
                      >
                        {renderSymbolIcon(
                          entry.symbol ?? 'command',
                          isDisabled ? c.vibrantTertiary : c.vibrantPrimary
                        )}
                      </span>
                    )}
                    <span
                      className="truncate"
                      style={{
                        fontSize: `${m.fontSize}px`,
                        lineHeight: `${m.lineHeight}px`,
                        fontWeight: m.itemFontWeight,
                        color: isDisabled ? c.vibrantTertiary : c.vibrantPrimary,
                        mixBlendMode: blend,
                      }}
                    >
                      {entry.label}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex shrink-0 items-center justify-center"
                    style={{
                      width: `${m.chevronBoxWidth}px`,
                      height: `${m.chevronBoxHeight}px`,
                      color: isDisabled ? c.vibrantTertiary : c.vibrantPrimary,
                      mixBlendMode: blend,
                    }}
                  >
                    <ChevronRight style={{ width: '12px', height: '12px' }} strokeWidth={2.4} />
                  </span>
                </button>

                {isOpen && entry.items.length > 0 && (
                  <div
                    role="menu"
                    aria-label={`${entry.label} submenu`}
                    className="absolute left-[calc(100%+10px)] top-[-5px] z-30 min-w-[172px] rounded-[12px] p-1.5"
                    style={{
                      backgroundColor: c.submenuPanelBg,
                      backdropFilter: 'blur(25px) saturate(1.735)',
                      WebkitBackdropFilter: 'blur(25px) saturate(1.735)',
                      boxShadow: isLight
                        ? '0 8px 36px rgba(0, 0, 0, 0.22), 0 0 0 0.5px rgba(0, 0, 0, 0.1)'
                        : '0 10px 36px rgba(0, 0, 0, 0.52), 0 0 0 0.5px rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    {entry.items.map((sub) => {
                      const tokens = splitMenuShortcutTokens(sub.shortcut ?? '');
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          role="menuitem"
                          disabled={sub.disabled}
                          onClick={() => handleSubmenuSelect(entry, sub)}
                          className="flex h-[24px] w-full items-center justify-between gap-2 rounded-[8px] px-2 text-left text-[13px] leading-[16px] hover:bg-[#0088FF] hover:text-white disabled:opacity-40"
                          style={{
                            fontWeight: m.itemFontWeight,
                            color: c.vibrantPrimary,
                          }}
                        >
                          <span className="truncate">{sub.label}</span>
                          {tokens.length > 0 && (
                            <span className="inline-flex shrink-0 items-center gap-[1px] opacity-65">
                              {tokens.map((tok, i) => (
                                <span
                                  key={`${sub.id}-k-${i}`}
                                  className="inline-flex h-4 w-3 items-center justify-center text-[13px]"
                                >
                                  {tok}
                                </span>
                              ))}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          const shortcutTokens =
            entry.showShortcut !== false && entry.shortcut
              ? splitMenuShortcutTokens(entry.shortcut)
              : [];

          return (
            <div
              key={entry.id}
              className="relative w-full shrink-0"
              onMouseEnter={() => {
                if (!isDisabled) setHoveredId(entry.id);
              }}
              onMouseLeave={() => {
                setHoveredId((prev) => (prev === entry.id ? null : prev));
              }}
            >
              {isHovered && (
                <div
                  aria-hidden="true"
                  data-testid={`menu-hover-bg-${entry.id}`}
                  className="pointer-events-none absolute top-0 bottom-0"
                  style={{
                    left: `${m.hoverBgOffsetX}px`,
                    right: `${m.hoverBgOffsetX}px`,
                    borderRadius: `${m.hoverBgRadius}px`,
                    backgroundColor: c.hoverBgFill,
                    mixBlendMode: blend,
                  }}
                />
              )}

              <button
                type="button"
                role="menuitem"
                disabled={isDisabled}
                onClick={() => {
                  if (isDisabled) return;
                  setOpenSubmenuId(null);
                  onSelect?.({
                    id: entry.id,
                    label: entry.label,
                    source: 'item',
                  });
                }}
                className="relative flex w-full items-center text-left outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] disabled:cursor-not-allowed"
                style={{
                  height: `${m.itemHeight}px`,
                  gap: `${m.itemGap}px`,
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                }}
              >
                <div
                  className="flex min-w-0 flex-1 items-center"
                  style={{ height: `${m.itemHeight}px`, gap: `${m.itemGap}px` }}
                >
                  {showSymbolBox && (
                    <span
                      className="flex shrink-0 items-center justify-center"
                      style={{
                        width: `${m.symbolBoxWidth}px`,
                        height: `${m.symbolBoxHeight}px`,
                        mixBlendMode: blend,
                      }}
                    >
                      {entry.checked ? (
                        <Check
                          aria-hidden="true"
                          style={{
                            width: '12px',
                            height: '12px',
                            color: isDisabled ? c.vibrantTertiary : c.vibrantPrimary,
                          }}
                          strokeWidth={2.4}
                        />
                      ) : (
                        renderSymbolIcon(
                          entry.symbol ?? 'command',
                          isDisabled ? c.vibrantTertiary : c.vibrantPrimary
                        )
                      )}
                    </span>
                  )}

                  <span
                    className="truncate"
                    style={{
                      fontSize: `${m.fontSize}px`,
                      lineHeight: `${m.lineHeight}px`,
                      fontWeight: m.itemFontWeight,
                      color: isDisabled ? c.vibrantTertiary : c.vibrantPrimary,
                      mixBlendMode: blend,
                    }}
                  >
                    {entry.label}
                  </span>
                </div>

                {shortcutTokens.length > 0 && (
                  <span
                    aria-label={`Shortcut ${entry.shortcut}`}
                    className="inline-flex shrink-0 items-center"
                    style={{
                      height: `${m.shortcutKeyHeight}px`,
                      gap: `${m.shortcutGap}px`,
                      mixBlendMode: blend,
                    }}
                  >
                    {shortcutTokens.map((tok, idx) => (
                      <span
                        key={`${entry.id}-sc-${idx}`}
                        className="inline-flex items-center justify-center"
                        style={{
                          width: `${m.shortcutKeyWidth}px`,
                          height: `${m.shortcutKeyHeight}px`,
                          fontSize: `${m.fontSize}px`,
                          lineHeight: `${m.shortcutKeyHeight}px`,
                          fontWeight: m.itemFontWeight,
                          color: c.vibrantTertiary,
                        }}
                      >
                        {tok}
                      </span>
                    ))}
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </MenuGlassSurface>
  );
}
