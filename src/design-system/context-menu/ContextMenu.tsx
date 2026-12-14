import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronRight,
  Copy,
  Download,
  Folder,
  Pencil,
  Pin,
  Share,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_CONTEXT_MENU_DEFAULTS,
  type ContextMenuAlignment,
  type ContextMenuControlAction,
  type ContextMenuEntry,
  type ContextMenuIconName,
  type ContextMenuMode,
  type ContextMenuSide,
} from './contextMenuTokens';

export interface ContextMenuSelectionEvent {
  id: string;
  label: string;
  source: 'control' | 'item' | 'submenu-item';
  destructive?: boolean;
}

export interface ContextMenuProps {
  /** Light or Dark vibrant appearance (Figma default: "light") */
  mode?: ContextMenuMode;
  /** Vertical stacks menu below content area; horizontal places menu beside it */
  alignment?: ContextMenuAlignment;
  /** Aligns menu to leading (left/top) or trailing (right/bottom) edge */
  side?: ContextMenuSide;
  /** Render the elevated Content Area preview surface (Figma default: true) */
  showContentArea?: boolean;
  /** Default label shown inside the Content Area when no custom children are provided */
  contentLabel?: string;
  /** Optional custom content rendered inside the elevated 30px-radius Content Area */
  children?: React.ReactNode;
  /** Fixed menu surface width in CSS px (Figma default: 250) */
  menuWidth?: number;
  /** Menu Liquid Glass corner radius in CSS px (Figma default: 34) */
  cornerRadius?: number;
  /** Show top quick-action Control Group row (Figma default: true) */
  showControlGroup?: boolean;
  /** Reserve leading checkmark column for selectable menu items (Figma variant: Menu has Selection) */
  menuHasSelection?: boolean;
  /** Top quick-action control group buttons */
  controlActions?: ContextMenuControlAction[];
  /** Ordered menu entries (separators, items, and submenus) */
  entries?: ContextMenuEntry[];
  /** Optional Figma Liquid Glass optical overrides */
  glass?: Partial<FigmaGlassTokens>;
  /** Callback invoked whenever a control action, menu item, or submenu item is triggered */
  onSelect?: (event: ContextMenuSelectionEvent) => void;
  /** @deprecated No longer required; native CSS backdrop-filter blurs layers automatically. */
  backdropRef?: React.RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  positionKey?: string;
  className?: string;
}

export const CONTEXT_MENU_ICONS: readonly { id: ContextMenuIconName; label: string }[] = [
  { id: 'star', label: 'Star' },
  { id: 'sparkles', label: 'Sparkles' },
  { id: 'copy', label: 'Copy' },
  { id: 'share', label: 'Share' },
  { id: 'pencil', label: 'Edit' },
  { id: 'pin', label: 'Pin' },
  { id: 'bookmark', label: 'Bookmark' },
  { id: 'folder', label: 'Folder' },
  { id: 'download', label: 'Download' },
  { id: 'trash', label: 'Trash' },
];

function MenuIcon({
  name,
  size = 16,
  strokeWidth = 1.85,
  className = '',
}: {
  name?: ContextMenuIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const props = { size, strokeWidth, className, 'aria-hidden': true as const };
  switch (name) {
    case 'copy':
      return <Copy {...props} />;
    case 'share':
      return <Share {...props} />;
    case 'trash':
      return <Trash2 {...props} />;
    case 'pencil':
      return <Pencil {...props} />;
    case 'pin':
      return <Pin {...props} />;
    case 'folder':
      return <Folder {...props} />;
    case 'download':
      return <Download {...props} />;
    case 'bookmark':
      return <Bookmark {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'star':
    default:
      return <Star {...props} />;
  }
}

/**
 * Slightly iOS Context Menu (Figma Node 52:2319)
 *
 * Combines the elevated Content Area preview surface (351×160, r:30px) with the
 * 250px Liquid Glass Menu featuring a top Control Group, vibrant separators,
 * Default / Disabled / Destructive item states, optional subtitles & keyboard shortcuts,
 * and interactive submenus powered by native CSS backdrop-filter blur.
 */
export const ContextMenu: React.FC<ContextMenuProps> = ({
  mode = FIGMA_CONTEXT_MENU_DEFAULTS.mode,
  alignment = FIGMA_CONTEXT_MENU_DEFAULTS.alignment,
  side = FIGMA_CONTEXT_MENU_DEFAULTS.side,
  showContentArea = FIGMA_CONTEXT_MENU_DEFAULTS.showContentArea,
  contentLabel = FIGMA_CONTEXT_MENU_DEFAULTS.contentLabel,
  children,
  menuWidth = FIGMA_CONTEXT_MENU_DEFAULTS.menuWidth,
  cornerRadius = FIGMA_CONTEXT_MENU_DEFAULTS.cornerRadius,
  showControlGroup = FIGMA_CONTEXT_MENU_DEFAULTS.showControlGroup,
  menuHasSelection = FIGMA_CONTEXT_MENU_DEFAULTS.menuHasSelection,
  controlActions = FIGMA_CONTEXT_MENU_DEFAULTS.controlActions,
  entries = FIGMA_CONTEXT_MENU_DEFAULTS.entries,
  glass,
  onSelect,
  backdropRef,
  backdropRevision,
  positionKey,
  className = '',
}) => {
  const [openSubmenuId, setOpenSubmenuId] = useState<string | null>(null);
  const isDark = mode === 'dark';

  // Exact Figma vibrant semantic palette
  const primaryLabelColor = isDark ? '#FFFFFF' : 'rgb(26, 26, 26)';
  const secondaryLabelColor = isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgb(114, 114, 114)';
  const disabledLabelColor = isDark ? 'rgba(255, 255, 255, 0.32)' : 'rgb(191, 191, 191)';
  const disabledSubColor = isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgb(217, 217, 217)';
  const destructiveColor = isDark ? '#FF453A' : 'rgb(255, 56, 60)';
  const separatorColor = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgb(230, 230, 230)';
  const controlSelectedBg = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgb(237, 237, 237)';

  const containerFlexClass =
    alignment === 'horizontal'
      ? side === 'trailing'
        ? 'flex-row-reverse items-start'
        : 'flex-row items-start'
      : side === 'trailing'
        ? 'flex-col items-end'
        : 'flex-col items-start';

  return (
    <div
      data-testid="slightly-ios-context-menu"
      data-mode={mode}
      data-alignment={alignment}
      data-side={side}
      className={`font-sf-pro inline-flex max-w-full select-none ${containerFlexClass} ${className}`}
      style={{ gap: '16px' }}
    >
      {/* Elevated Content Area (Figma 351×160, cornerRadius: 30, shadow 0 0 32 rgba(0,0,0,0.2)) */}
      {showContentArea && (
        <div
          data-testid="context-menu-content-area"
          className="flex shrink-0 items-center justify-center overflow-hidden"
          style={{
            width: alignment === 'horizontal' ? '240px' : '351px',
            maxWidth: '100%',
            height: '160px',
            borderRadius: '30px',
            backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
            boxShadow: isDark
              ? '0 0 32px rgba(0, 0, 0, 0.45), inset 0 0 0 0.5px rgba(255, 255, 255, 0.12)'
              : '0 0 32px rgba(0, 0, 0, 0.2)',
          }}
        >
          {children ?? (
            <span
              style={{
                fontFamily: 'var(--si-sf-pro)',
                fontWeight: 400,
                fontSize: '17px',
                lineHeight: '22px',
                letterSpacing: '-0.43px',
                color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)',
              }}
            >
              {contentLabel}
            </span>
          )}
        </div>
      )}

      {/* Liquid Glass Menu Surface (Figma 250px wide, r:34px, py:10px) */}
      <div
        role="menu"
        aria-label="Context Menu"
        data-testid="context-menu-surface"
        style={{
          width: `${menuWidth}px`,
          maxWidth: '100%',
        }}
      >
        <LiquidGlassSurface
          cornerRadius={cornerRadius}
          mode={mode}
          glass={glass}
          backdropRef={backdropRef}
          backdropRevision={backdropRevision}
          positionKey={`${positionKey ?? ''}-${alignment}-${side}-${openSubmenuId ?? ''}`}
        >
          <div className="flex flex-col" style={{ paddingTop: '10px', paddingBottom: '10px' }}>
            {/* Control Group: Horizontal quick-action tiles (px:10, gap:6, height:56) */}
            {showControlGroup && controlActions.length > 0 && (
              <div
                className="flex w-full items-center"
                style={{
                  paddingLeft: '10px',
                  paddingRight: '10px',
                  gap: '6px',
                }}
              >
                {controlActions.map((ctrl) => {
                  const color = ctrl.destructive ? destructiveColor : primaryLabelColor;
                  return (
                    <button
                      key={ctrl.id}
                      type="button"
                      role="menuitem"
                      onClick={() =>
                        onSelect?.({
                          id: ctrl.id,
                          label: ctrl.label,
                          source: 'control',
                          destructive: ctrl.destructive,
                        })
                      }
                      className={`group relative flex flex-1 flex-col items-center justify-start overflow-hidden border-0 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 active:scale-[0.97] ${
                        isDark ? 'focus-visible:outline-white' : 'focus-visible:outline-black'
                      }`}
                      style={{
                        height: '56px',
                        paddingTop: '6px',
                        paddingBottom: '6px',
                        paddingLeft: '4px',
                        paddingRight: '4px',
                        gap: '5px',
                        borderRadius: '20px',
                        cursor: 'pointer',
                      }}
                    >
                      {/* Tile background (shown when selected, or softly on hover) */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-150 ${
                          ctrl.selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-65'
                        }`}
                        style={{
                          backgroundColor: controlSelectedBg,
                          mixBlendMode: isDark ? 'normal' : 'plus-darker',
                        }}
                      />

                      {/* Symbol slot: exact Figma height 22px */}
                      <span
                        className="relative z-10 flex w-full items-center justify-center"
                        style={{ height: '22px', color }}
                      >
                        <MenuIcon name={ctrl.icon} size={16} strokeWidth={1.9} />
                      </span>

                      {/* Label: SF Pro 510, 12px/18px */}
                      <span
                        className="relative z-10 w-full truncate text-center"
                        style={{
                          fontFamily: 'var(--si-sf-pro)',
                          fontWeight: 510,
                          fontSize: '12px',
                          lineHeight: '18px',
                          color,
                        }}
                      >
                        {ctrl.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Menu Items Slot (Figma paddingLeft/Right: 16px) */}
            <div
              className="flex w-full flex-col"
              style={{
                paddingLeft: '16px',
                paddingRight: '16px',
              }}
            >
              {entries.map((entry) => {
                if (entry.type === 'separator') {
                  return (
                    <div
                      key={entry.id}
                      role="separator"
                      style={{
                        paddingTop: '10px',
                        paddingBottom: '10px',
                        paddingLeft: '8px',
                        paddingRight: '8px',
                      }}
                    >
                      <div
                        style={{
                          height: '1px',
                          width: '100%',
                          backgroundColor: separatorColor,
                          mixBlendMode: isDark ? 'normal' : 'plus-darker',
                        }}
                      />
                    </div>
                  );
                }

                if (entry.type === 'submenu') {
                  const isDisabled = entry.state === 'disabled';
                  const isOpen = openSubmenuId === entry.id;
                  const rowColor = isDisabled ? disabledLabelColor : primaryLabelColor;

                  return (
                    <div key={entry.id} className="flex flex-col">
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
                        className={`group flex w-full items-center rounded-xl border-0 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 ${
                          isDisabled
                            ? 'cursor-not-allowed'
                            : isDark
                              ? 'cursor-pointer hover:bg-white/10 focus-visible:outline-white'
                              : 'cursor-pointer hover:bg-black/[0.06] focus-visible:outline-black'
                        }`}
                        style={{
                          paddingLeft: '6px',
                          paddingRight: '8px',
                          gap: '6px',
                        }}
                      >
                        <div className="flex min-w-0 flex-1 items-center" style={{ gap: '8px' }}>
                          {menuHasSelection && (
                            <span className="flex w-4 shrink-0 items-center justify-center" />
                          )}
                          {entry.showSymbol && (
                            <span
                              className="flex shrink-0 items-center justify-center"
                              style={{ width: '28px', height: '20px', color: rowColor }}
                            >
                              <MenuIcon name={entry.icon ?? 'folder'} size={17} strokeWidth={1.8} />
                            </span>
                          )}
                          <div
                            className="flex min-w-0 flex-1 flex-col justify-center"
                            style={{ paddingTop: '10px', paddingBottom: '10px', gap: '2px' }}
                          >
                            <span
                              className="truncate"
                              style={{
                                fontFamily: 'var(--si-sf-pro)',
                                fontWeight: 400,
                                fontSize: '17px',
                                lineHeight: '20px',
                                letterSpacing: '-0.43px',
                                color: rowColor,
                              }}
                            >
                              {entry.label}
                            </span>
                            {entry.showSubtitle && entry.subtitle && (
                              <span
                                className="truncate"
                                style={{
                                  fontFamily: 'var(--si-sf-pro)',
                                  fontWeight: 400,
                                  fontSize: '13px',
                                  lineHeight: '18px',
                                  color: isDisabled ? disabledSubColor : secondaryLabelColor,
                                }}
                              >
                                {entry.subtitle}
                              </span>
                            )}
                          </div>
                        </div>

                        <ChevronRight
                          size={15}
                          strokeWidth={2.5}
                          aria-hidden="true"
                          className={`shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-90' : ''
                          }`}
                          style={{ color: rowColor }}
                        />
                      </button>

                      {/* Expanded inline submenu items */}
                      {isOpen && entry.items.length > 0 && (
                        <div
                          role="menu"
                          aria-label={`${entry.label} items`}
                          className={`mb-1 ml-3 mt-0.5 flex flex-col rounded-2xl p-1 ${
                            isDark ? 'bg-white/8' : 'bg-black/[0.045]'
                          }`}
                        >
                          {entry.items.map((sub) => {
                            const subColor = sub.destructive ? destructiveColor : primaryLabelColor;
                            return (
                              <button
                                key={sub.id}
                                type="button"
                                role="menuitem"
                                onClick={() =>
                                  onSelect?.({
                                    id: sub.id,
                                    label: `${entry.label} / ${sub.label}`,
                                    source: 'submenu-item',
                                    destructive: sub.destructive,
                                  })
                                }
                                className={`flex w-full items-center gap-2 rounded-xl border-0 px-2.5 py-2 text-left transition-colors ${
                                  isDark ? 'hover:bg-white/10' : 'hover:bg-black/[0.06]'
                                }`}
                                style={{ cursor: 'pointer' }}
                              >
                                {sub.icon && (
                                  <span style={{ color: subColor }}>
                                    <MenuIcon name={sub.icon} size={15} strokeWidth={1.85} />
                                  </span>
                                )}
                                <span
                                  className="truncate"
                                  style={{
                                    fontFamily: 'var(--si-sf-pro)',
                                    fontWeight: 400,
                                    fontSize: '15px',
                                    lineHeight: '18px',
                                    letterSpacing: '-0.3px',
                                    color: subColor,
                                  }}
                                >
                                  {sub.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                // Standard Menu Item (Default | Disabled | Destructive)
                const isDisabled = entry.state === 'disabled';
                const isDestructive = entry.state === 'destructive';
                const rowColor = isDisabled
                  ? disabledLabelColor
                  : isDestructive
                    ? destructiveColor
                    : primaryLabelColor;
                const subColor = isDisabled ? disabledSubColor : secondaryLabelColor;

                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="menuitem"
                    disabled={isDisabled}
                    onClick={() => {
                      if (isDisabled) return;
                      onSelect?.({
                        id: entry.id,
                        label: entry.label,
                        source: 'item',
                        destructive: isDestructive,
                      });
                    }}
                    className={`group flex w-full items-center rounded-xl border-0 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 ${
                      isDisabled
                        ? 'cursor-not-allowed'
                        : isDark
                          ? 'cursor-pointer hover:bg-white/10 focus-visible:outline-white'
                          : 'cursor-pointer hover:bg-black/[0.06] focus-visible:outline-black'
                    }`}
                    style={{
                      paddingLeft: '6px',
                      paddingRight: '8px',
                      gap: '6px',
                    }}
                  >
                    <div className="flex min-w-0 flex-1 items-center" style={{ gap: '8px' }}>
                      {menuHasSelection && (
                        <span
                          className="flex w-4 shrink-0 items-center justify-center"
                          style={{ color: rowColor }}
                        >
                          {entry.checked && <Check size={14} strokeWidth={2.4} aria-hidden="true" />}
                        </span>
                      )}

                      {entry.showSymbol && (
                        <span
                          className="flex shrink-0 items-center justify-center"
                          style={{ width: '28px', height: '20px', color: rowColor }}
                        >
                          <MenuIcon name={entry.icon ?? 'sparkles'} size={17} strokeWidth={1.8} />
                        </span>
                      )}

                      <div
                        className="flex min-w-0 flex-1 flex-col justify-center"
                        style={{ paddingTop: '10px', paddingBottom: '10px', gap: '2px' }}
                      >
                        <span
                          className="truncate"
                          style={{
                            fontFamily: 'var(--si-sf-pro)',
                            fontWeight: 400,
                            fontSize: '17px',
                            lineHeight: '20px',
                            letterSpacing: '-0.43px',
                            color: rowColor,
                          }}
                        >
                          {entry.label}
                        </span>
                        {entry.showSubtitle && entry.subtitle && (
                          <span
                            className="truncate"
                            style={{
                              fontFamily: 'var(--si-sf-pro)',
                              fontWeight: 400,
                              fontSize: '13px',
                              lineHeight: '18px',
                              color: subColor,
                            }}
                          >
                            {entry.subtitle}
                          </span>
                        )}
                      </div>
                    </div>

                    {entry.showShortcut && entry.shortcut && (
                      <span
                        className="shrink-0 font-sf-pro"
                        style={{
                          fontWeight: 510,
                          fontSize: '15px',
                          lineHeight: '20px',
                          color: subColor,
                        }}
                      >
                        {entry.shortcut}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </LiquidGlassSurface>
      </div>
    </div>
  );
};

export interface ContextMenuOverlayProps extends ContextMenuProps {
  open: boolean;
  onClose: () => void;
  closeOnSelect?: boolean;
}

/**
 * Interactive dimmed overlay presentation for ContextMenu with Escape & outside-click dismissal.
 */
export const ContextMenuOverlay: React.FC<ContextMenuOverlayProps> = ({
  open,
  onClose,
  closeOnSelect = true,
  onSelect,
  ...menuProps
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-testid="context-menu-modal-overlay"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/30 backdrop-blur-[4px] transition-opacity duration-150"
      />
      <div className="relative z-10 animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
        <ContextMenu
          {...menuProps}
          onSelect={(ev) => {
            onSelect?.(ev);
            if (closeOnSelect) onClose();
          }}
        />
      </div>
    </div>
  );
};
