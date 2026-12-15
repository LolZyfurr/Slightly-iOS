import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  Check,
  ChevronDown,
  ChevronsUpDown,
  Command,
  Layers,
  Plus,
  Search,
  Share,
  SlidersHorizontal,
  Sparkles,
  Star,
} from 'lucide-react';
import { CustomIconGlyph } from '../shared/CustomIconGlyph';
import {
  DEFAULT_TOOLBAR_GROUP_ITEMS,
  DEFAULT_TOOLBAR_POPUP_OPTIONS,
  DEFAULT_TOOLBAR_PULLDOWN_OPTIONS,
  DEFAULT_TOOLBAR_SEGMENTED_ITEMS,
  FIGMA_TOOLBAR_COLORS,
  FIGMA_TOOLBAR_GLASS_MATERIAL,
  FIGMA_TOOLBAR_METRICS,
  isToolbarSeparatorVisible,
  resolveToolbarButtonGroupWidth,
  resolveToolbarSegmentedWidth,
  type ToolbarButtonItem,
  type ToolbarElementKind,
  type ToolbarMode,
  type ToolbarOption,
  type ToolbarSymbolName,
} from './toolbarsTokens';

const TOOLBAR_SYMBOL_ICONS: Record<ToolbarSymbolName, typeof Command> = {
  command: Command,
  sparkles: Sparkles,
  plus: Plus,
  share: Share,
  sliders: SlidersHorizontal,
  layers: Layers,
  star: Star,
  search: Search,
};

export const TOOLBAR_SYMBOLS: readonly { id: ToolbarSymbolName; label: string }[] = [
  { id: 'command', label: 'Command' },
  { id: 'sparkles', label: 'Sparkles' },
  { id: 'plus', label: 'Plus' },
  { id: 'share', label: 'Share' },
  { id: 'sliders', label: 'Adjust' },
  { id: 'layers', label: 'Layers' },
  { id: 'star', label: 'Star' },
  { id: 'search', label: 'Search' },
];

function ToolbarGlyph({
  symbol = 'command',
  customIcon,
  color,
  weight = 1.75,
}: {
  symbol?: ToolbarSymbolName;
  customIcon?: ReactNode;
  color: string;
  weight?: number;
}) {
  if (
    customIcon !== undefined &&
    customIcon !== null &&
    (typeof customIcon !== 'string' || customIcon.trim().length > 0)
  ) {
    return <CustomIconGlyph value={customIcon} size={13} strokeWidth={weight} />;
  }
  const Icon = TOOLBAR_SYMBOL_ICONS[symbol] ?? Command;
  return (
    <Icon
      aria-hidden="true"
      style={{ width: '13px', height: '13px', color }}
      strokeWidth={weight}
      className="shrink-0"
    />
  );
}

/**
 * Exact Figma Liquid Glass capsule surface from toolbars_e09d4249.json
 * (Fill + Shadow 4311:12241 & Glass Effect 4311:12242). Zero extra effects.
 */
function ToolbarGlassCapsule({
  mode = 'light',
  width,
  height = FIGMA_TOOLBAR_METRICS.height,
  className = '',
  style,
  children,
}: {
  mode?: ToolbarMode;
  width?: number | string;
  height?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const mat = FIGMA_TOOLBAR_GLASS_MATERIAL[mode];
  const isLight = mode === 'light';
  const r = `${mat.cornerRadius}px`;

  // Exact Light mode Figma math:
  // 4 fills (0.25 black + 0.25 white + 0.60 #444444 linear-dodge + 0.20 #F8F8F8 luminosity) = 0.522 + 0.45 * backdrop
  // LINEAR_BURN drop shadows (#E8E8E8 = -0.09, #D0D0D0 = -0.18) and LINEAR_DODGE inner bevels (#282828 = +0.16 white)
  const outerShadow = isLight
    ? [
        '0px 8px 15px 0px rgba(0, 0, 0, 0.04)',
        '0px 0px 0px 0.5px rgba(0, 0, 0, 0.09)',
        '-1.25px 0px 0px -0.75px rgba(0, 0, 0, 0.16)',
        '1.25px 0px 0px -0.75px rgba(0, 0, 0, 0.16)',
      ].join(', ')
    : mat.dropShadows.join(', ');

  const innerShadowStack = isLight
    ? [
        'inset 0px 40px 30px -40px rgba(0, 0, 0, 0.08)',
        'inset 0px -40px 10px -40px rgba(255, 255, 255, 0.28)',
        'inset 0px 40px 10px -40px rgba(255, 255, 255, 0.34)',
      ].join(', ')
    : [
        'inset 0px 40px 30px -40px rgba(0, 0, 0, 0.35)',
        'inset 0px -40px 10px -40px rgba(255, 255, 255, 0.16)',
        'inset 0px 40px 10px -40px rgba(255, 255, 255, 0.2)',
      ].join(', ');

  return (
    <div
      className={`relative isolate inline-flex items-center ${className}`.trim()}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: `${height}px`,
        borderRadius: r,
        boxShadow: outerShadow,
        ...style,
      }}
    >
      {/* Dedicated child-free backdrop blur layer (prevents Chromium backdrop-filter child isolation) */}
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
          backgroundColor: isLight ? 'rgba(246, 246, 248, 0.55)' : 'rgba(28, 28, 30, 0.68)',
          boxShadow: innerShadowStack,
        }}
      />

      {/* Foreground Controls */}
      <div className="relative flex h-full w-full items-center" style={{ zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
}

export interface ToolbarButtonProps {
  symbol?: ToolbarSymbolName;
  customIcon?: ReactNode;
  mode?: ToolbarMode;
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Toolbar Button (Figma Node 65:1206 · 36×36px)
 */
export function ToolbarButton({
  symbol = 'command',
  customIcon,
  mode = 'light',
  disabled = false,
  onClick,
  ariaLabel = 'Toolbar button',
  className = '',
  style,
}: ToolbarButtonProps) {
  const m = FIGMA_TOOLBAR_METRICS.button;
  const c = FIGMA_TOOLBAR_COLORS[mode];
  const isLight = mode === 'light';

  return (
    <ToolbarGlassCapsule
      mode={mode}
      width={m.width}
      height={m.height}
      className={`select-none ${disabled ? 'opacity-45' : ''} ${className}`.trim()}
      style={style}
    >
      <div
        data-testid="slightly-ios-toolbar-button"
        data-mode={mode}
        className="flex h-full w-full items-center justify-start"
        style={{ padding: `${m.padding}px` }}
      >
        <button
          type="button"
          disabled={disabled}
          onClick={onClick}
          aria-label={ariaLabel}
          className="inline-flex shrink-0 items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] disabled:cursor-not-allowed"
          style={{
            width: `${m.innerWidth}px`,
            height: `${m.innerHeight}px`,
            paddingLeft: `${m.innerPaddingX}px`,
            paddingRight: `${m.innerPaddingX}px`,
            borderRadius: `${m.innerRadius}px`,
            mixBlendMode: isLight ? 'plus-darker' : 'normal',
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
        >
          <span
            className="flex items-center justify-center"
            style={{ width: `${m.symbolWidth}px`, height: `${m.symbolHeight}px` }}
          >
            <ToolbarGlyph symbol={symbol} customIcon={customIcon} color={c.vibrantPrimary} />
          </span>
        </button>
      </div>
    </ToolbarGlassCapsule>
  );
}

export interface ToolbarButtonGroupProps {
  items?: readonly ToolbarButtonItem[];
  mode?: ToolbarMode;
  disabled?: boolean;
  onSelect?: (item: ToolbarButtonItem) => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Toolbar Button Group (Figma Node 65:1290 · 100×36px for 3 buttons)
 */
export function ToolbarButtonGroup({
  items = DEFAULT_TOOLBAR_GROUP_ITEMS,
  mode = 'light',
  disabled = false,
  onSelect,
  ariaLabel = 'Toolbar button group',
  className = '',
  style,
}: ToolbarButtonGroupProps) {
  const m = FIGMA_TOOLBAR_METRICS.buttonGroup;
  const c = FIGMA_TOOLBAR_COLORS[mode];
  const isLight = mode === 'light';
  const width = resolveToolbarButtonGroupWidth(items.length);

  return (
    <ToolbarGlassCapsule
      mode={mode}
      width={width}
      height={m.height}
      className={`select-none ${disabled ? 'opacity-45' : ''} ${className}`.trim()}
      style={style}
    >
      <div
        role="group"
        aria-label={ariaLabel}
        data-testid="slightly-ios-toolbar-button-group"
        data-mode={mode}
        className="flex h-full w-full items-center"
        style={{ padding: `${m.padding}px`, gap: `${m.gap}px` }}
      >
        <div
          className="flex items-center"
          style={{ height: `${m.innerHeight}px`, gap: `${m.gap}px` }}
        >
          {items.map((item) => {
            const isDisabled = disabled || Boolean(item.disabled);
            return (
              <button
                key={item.id}
                type="button"
                disabled={isDisabled}
                aria-label={item.label}
                title={item.label}
                onClick={() => onSelect?.(item)}
                className="inline-flex shrink-0 items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] disabled:cursor-not-allowed disabled:opacity-40"
                style={{
                  width: `${m.itemWidth}px`,
                  height: `${m.itemHeight}px`,
                  paddingLeft: `${m.itemPaddingX}px`,
                  paddingRight: `${m.itemPaddingX}px`,
                  borderRadius: `${m.itemRadius}px`,
                  mixBlendMode: isLight ? 'plus-darker' : 'normal',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                }}
              >
                <span
                  className="flex items-center justify-center"
                  style={{ width: `${m.symbolWidth}px`, height: `${m.symbolHeight}px` }}
                >
                  <ToolbarGlyph symbol={item.symbol} color={c.vibrantPrimary} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </ToolbarGlassCapsule>
  );
}

export interface ToolbarPopupButtonProps {
  value?: string;
  defaultValue?: string;
  options?: readonly ToolbarOption[];
  onChange?: (nextValue: string, option?: ToolbarOption) => void;
  mode?: ToolbarMode;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Toolbar Pop-Up Button (Figma Node 65:1372 · 63×36px HUG)
 */
export function ToolbarPopupButton({
  value,
  defaultValue,
  options = DEFAULT_TOOLBAR_POPUP_OPTIONS,
  onChange,
  mode = 'light',
  disabled = false,
  ariaLabel = 'Toolbar pop-up button',
  className = '',
  style,
}: ToolbarPopupButtonProps) {
  const m = FIGMA_TOOLBAR_METRICS.popupButton;
  const c = FIGMA_TOOLBAR_COLORS[mode];
  const isLight = mode === 'light';
  const rootRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();

  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    () => defaultValue ?? options[0]?.id ?? 'label'
  );
  const currentValue = isControlled ? value : uncontrolledValue;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const activeOption = options.find((o) => o.id === currentValue) ?? options[0];

  const selectOption = (opt: ToolbarOption) => {
    if (disabled || opt.disabled) return;
    if (!isControlled) setUncontrolledValue(opt.id);
    setOpen(false);
    onChange?.(opt.id, opt);
  };

  return (
    <div
      ref={rootRef}
      data-testid="slightly-ios-toolbar-popup-button"
      data-mode={mode}
      data-open={open ? 'true' : 'false'}
      className={`relative inline-flex shrink-0 select-none ${disabled ? 'opacity-45' : ''} ${className}`.trim()}
      style={style}
    >
      <ToolbarGlassCapsule mode={mode} height={m.height} style={{ minWidth: `${m.defaultWidth}px` }}>
        <button
          type="button"
          disabled={disabled}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          onClick={() => !disabled && setOpen((prev) => !prev)}
          className="font-sf-pro inline-flex h-full w-full items-center whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] disabled:cursor-not-allowed"
          style={{
            paddingTop: `${m.paddingTop}px`,
            paddingBottom: `${m.paddingBottom}px`,
            paddingLeft: `${m.paddingLeft}px`,
            paddingRight: `${m.paddingRight}px`,
            gap: `${m.gap}px`,
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
        >
          <span
            style={{
              fontSize: `${m.fontSize}px`,
              lineHeight: `${m.lineHeight}px`,
              fontWeight: m.fontWeight,
              color: c.vibrantPrimary,
              mixBlendMode: isLight ? 'plus-darker' : 'normal',
            }}
          >
            {activeOption?.label ?? 'Label'}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center justify-center"
            style={{
              width: `${m.indicatorWidth}px`,
              height: `${m.indicatorHeight}px`,
              color: c.vibrantPrimary,
              mixBlendMode: isLight ? 'plus-darker' : 'normal',
            }}
          >
            <ChevronsUpDown style={{ width: '10px', height: '12px' }} strokeWidth={2.2} />
          </span>
        </button>
      </ToolbarGlassCapsule>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute left-0 top-[calc(100%+6px)] z-40 min-w-[148px] overflow-hidden rounded-[12px] p-1"
          style={{
            backgroundColor: c.menuSolidBg,
            boxShadow: isLight
              ? '0 8px 32px rgba(0, 0, 0, 0.16), 0 0 0 0.5px rgba(0, 0, 0, 0.08)'
              : '0 10px 34px rgba(0, 0, 0, 0.52), 0 0 0 0.5px rgba(255, 255, 255, 0.14)',
          }}
        >
          {options.map((opt) => {
            const isSelected = opt.id === currentValue;
            return (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={opt.disabled}
                onClick={() => selectOption(opt)}
                className="font-sf-pro flex w-full items-center gap-1.5 rounded-[8px] px-2 py-1 text-left text-[13px] leading-[16px] hover:bg-[#0088FF] hover:text-white disabled:opacity-40"
                style={{
                  fontWeight: isSelected ? 600 : 510,
                  color: c.vibrantPrimary,
                }}
              >
                <span className="flex h-3 w-3 shrink-0 items-center justify-center">
                  {isSelected && <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />}
                </span>
                <span className="truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export interface ToolbarPullDownButtonProps {
  symbol?: ToolbarSymbolName;
  customIcon?: ReactNode;
  options?: readonly ToolbarOption[];
  onSelect?: (option: ToolbarOption) => void;
  mode?: ToolbarMode;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Toolbar Pull Down Button (Figma Node 65:1446 · 50×36px)
 */
export function ToolbarPullDownButton({
  symbol = 'command',
  customIcon,
  options = DEFAULT_TOOLBAR_PULLDOWN_OPTIONS,
  onSelect,
  mode = 'light',
  disabled = false,
  ariaLabel = 'Toolbar pull down menu',
  className = '',
  style,
}: ToolbarPullDownButtonProps) {
  const m = FIGMA_TOOLBAR_METRICS.pullDownButton;
  const c = FIGMA_TOOLBAR_COLORS[mode];
  const isLight = mode === 'light';
  const rootRef = useRef<HTMLDivElement | null>(null);
  const menuId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      data-testid="slightly-ios-toolbar-pulldown-button"
      data-mode={mode}
      data-open={open ? 'true' : 'false'}
      className={`relative inline-flex shrink-0 select-none ${disabled ? 'opacity-45' : ''} ${className}`.trim()}
      style={style}
    >
      <ToolbarGlassCapsule mode={mode} width={m.defaultWidth} height={m.height}>
        <button
          type="button"
          disabled={disabled}
          aria-label={ariaLabel}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => !disabled && setOpen((prev) => !prev)}
          className="inline-flex h-full w-full items-center outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] disabled:cursor-not-allowed"
          style={{
            paddingLeft: `${m.paddingLeft}px`,
            paddingRight: `${m.paddingRight}px`,
            gap: `${m.gap}px`,
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
        >
          <span
            className="inline-flex shrink-0 items-center justify-center"
            style={{ width: `${m.symbolWidth}px`, height: `${m.symbolHeight}px` }}
          >
            <ToolbarGlyph symbol={symbol} customIcon={customIcon} color={c.vibrantPrimary} />
          </span>
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center justify-center"
            style={{
              width: `${m.indicatorWidth}px`,
              height: `${m.indicatorHeight}px`,
              color: c.vibrantPrimary,
              mixBlendMode: isLight ? 'plus-darker' : 'normal',
            }}
          >
            <ChevronDown style={{ width: '11px', height: '11px' }} strokeWidth={2.3} />
          </span>
        </button>
      </ToolbarGlassCapsule>

      {open && (
        <div
          id={menuId}
          role="menu"
          className="absolute left-0 top-[calc(100%+6px)] z-40 min-w-[144px] overflow-hidden rounded-[12px] p-1"
          style={{
            backgroundColor: c.menuSolidBg,
            boxShadow: isLight
              ? '0 8px 32px rgba(0, 0, 0, 0.16), 0 0 0 0.5px rgba(0, 0, 0, 0.08)'
              : '0 10px 34px rgba(0, 0, 0, 0.52), 0 0 0 0.5px rgba(255, 255, 255, 0.14)',
          }}
        >
          {options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="menuitem"
              disabled={opt.disabled}
              onClick={() => {
                setOpen(false);
                onSelect?.(opt);
              }}
              className="font-sf-pro flex w-full items-center rounded-[8px] px-2.5 py-1 text-left text-[13px] leading-[16px] hover:bg-[#0088FF] hover:text-white disabled:opacity-40"
              style={{
                fontWeight: 510,
                color: c.vibrantPrimary,
              }}
            >
              <span className="truncate">{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export interface ToolbarSegmentedControlProps {
  items?: readonly ToolbarButtonItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (nextValue: string, item?: ToolbarButtonItem) => void;
  mode?: ToolbarMode;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Slightly iOS Toolbar Segmented Control (Figma Node 65:1554 · 145×36px for 4 items)
 */
export function ToolbarSegmentedControl({
  items = DEFAULT_TOOLBAR_SEGMENTED_ITEMS,
  value,
  defaultValue,
  onChange,
  mode = 'light',
  disabled = false,
  ariaLabel = 'Toolbar segmented control',
  className = '',
  style,
}: ToolbarSegmentedControlProps) {
  const m = FIGMA_TOOLBAR_METRICS.segmentedControl;
  const c = FIGMA_TOOLBAR_COLORS[mode];
  const isLight = mode === 'light';

  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    () => defaultValue ?? items[2]?.id ?? items[0]?.id ?? ''
  );
  const currentValue = isControlled ? value : uncontrolledValue;
  const selectedIndex = items.findIndex((i) => i.id === currentValue);
  const width = resolveToolbarSegmentedWidth(items.length);

  const selectItem = (item: ToolbarButtonItem) => {
    if (disabled || item.disabled) return;
    if (!isControlled) setUncontrolledValue(item.id);
    onChange?.(item.id, item);
  };

  return (
    <ToolbarGlassCapsule
      mode={mode}
      width={width}
      height={m.height}
      className={`select-none ${disabled ? 'opacity-45' : ''} ${className}`.trim()}
      style={style}
    >
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        data-testid="slightly-ios-toolbar-segmented-control"
        data-mode={mode}
        data-value={currentValue}
        className="flex h-full w-full items-center"
        style={{ padding: `${m.padding}px` }}
      >
        <div className="flex items-center" style={{ height: `${m.itemHeight}px`, gap: '0px' }}>
          {items.map((item, idx) => {
            const isSelected = item.id === currentValue;
            const isDisabled = disabled || Boolean(item.disabled);
            const showSepAfter =
              idx < items.length - 1 && isToolbarSeparatorVisible(idx, selectedIndex);

            return (
              <div key={item.id} className="inline-flex items-center">
                <button
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={item.label}
                  title={item.label}
                  disabled={isDisabled}
                  onClick={() => selectItem(item)}
                  className="inline-flex shrink-0 items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#0088FF] disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    width: `${m.itemWidth}px`,
                    height: `${m.itemHeight}px`,
                    paddingLeft: `${m.itemPaddingX}px`,
                    paddingRight: `${m.itemPaddingX}px`,
                    borderRadius: `${m.itemRadius}px`,
                    backgroundColor: isSelected ? c.selectedFill : 'transparent',
                    mixBlendMode: isLight ? 'plus-darker' : 'normal',
                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                  }}
                >
                  <span
                    className="flex items-center justify-center"
                    style={{ width: `${m.symbolWidth}px`, height: `${m.symbolHeight}px` }}
                  >
                    <ToolbarGlyph symbol={item.symbol} color={c.vibrantPrimary} />
                  </span>
                </button>

                {idx < items.length - 1 && (
                  <span
                    aria-hidden="true"
                    data-testid={`toolbar-segment-separator-${idx}`}
                    data-visible={showSepAfter ? 'true' : 'false'}
                    className="inline-flex shrink-0 items-center justify-center"
                    style={{
                      width: `${m.separatorBoxWidth}px`,
                      height: `${m.separatorBoxHeight}px`,
                      paddingLeft: `${m.separatorPadX}px`,
                      paddingRight: `${m.separatorPadX}px`,
                    }}
                  >
                    {showSepAfter && (
                      <span
                        style={{
                          width: `${m.separatorLineWidth}px`,
                          height: `${m.separatorLineHeight}px`,
                          backgroundColor: c.vibrantQuaternary,
                          mixBlendMode: isLight ? 'plus-darker' : 'normal',
                        }}
                      />
                    )}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </ToolbarGlassCapsule>
  );
}

export interface ToolbarProps {
  variant?: ToolbarElementKind;
  mode?: ToolbarMode;
  buttonSymbol?: ToolbarSymbolName;
  buttonGroupItems?: readonly ToolbarButtonItem[];
  popupValue?: string;
  popupOptions?: readonly ToolbarOption[];
  onPopupChange?: (nextValue: string, option?: ToolbarOption) => void;
  pullDownSymbol?: ToolbarSymbolName;
  pullDownOptions?: readonly ToolbarOption[];
  segmentedValue?: string;
  segmentedItems?: readonly ToolbarButtonItem[];
  onSegmentedChange?: (nextValue: string, item?: ToolbarButtonItem) => void;
  onButtonClick?: () => void;
  onGroupSelect?: (item: ToolbarButtonItem) => void;
  onPullDownSelect?: (option: ToolbarOption) => void;
  className?: string;
}

/**
 * Slightly iOS Toolbars showcase & unified container rendering exact Figma XL toolbar controls:
 * Button (65:1206), Button Group (65:1290), Pop-Up Button (65:1372),
 * Pull Down Button (65:1446), and Segmented Control (65:1554).
 */
export function Toolbar({
  variant = 'all',
  mode = 'light',
  buttonSymbol = 'command',
  buttonGroupItems = DEFAULT_TOOLBAR_GROUP_ITEMS,
  popupValue,
  popupOptions = DEFAULT_TOOLBAR_POPUP_OPTIONS,
  onPopupChange,
  pullDownSymbol = 'command',
  pullDownOptions = DEFAULT_TOOLBAR_PULLDOWN_OPTIONS,
  segmentedValue,
  segmentedItems = DEFAULT_TOOLBAR_SEGMENTED_ITEMS,
  onSegmentedChange,
  onButtonClick,
  onGroupSelect,
  onPullDownSelect,
  className = '',
}: ToolbarProps) {
  if (variant === 'button') {
    return (
      <ToolbarButton
        mode={mode}
        symbol={buttonSymbol}
        onClick={onButtonClick}
        className={className}
      />
    );
  }
  if (variant === 'button-group') {
    return (
      <ToolbarButtonGroup
        mode={mode}
        items={buttonGroupItems}
        onSelect={onGroupSelect}
        className={className}
      />
    );
  }
  if (variant === 'pop-up-button') {
    return (
      <ToolbarPopupButton
        mode={mode}
        value={popupValue}
        options={popupOptions}
        onChange={onPopupChange}
        className={className}
      />
    );
  }
  if (variant === 'pull-down-button') {
    return (
      <ToolbarPullDownButton
        mode={mode}
        symbol={pullDownSymbol}
        options={pullDownOptions}
        onSelect={onPullDownSelect}
        className={className}
      />
    );
  }
  if (variant === 'segmented-control') {
    return (
      <ToolbarSegmentedControl
        mode={mode}
        value={segmentedValue}
        items={segmentedItems}
        onChange={onSegmentedChange}
        className={className}
      />
    );
  }

  return (
    <div
      data-testid="slightly-ios-toolbars"
      data-mode={mode}
      className={`inline-flex flex-wrap items-center gap-3 ${className}`.trim()}
    >
      <ToolbarButton mode={mode} symbol={buttonSymbol} onClick={onButtonClick} />
      <ToolbarButtonGroup mode={mode} items={buttonGroupItems} onSelect={onGroupSelect} />
      <ToolbarPopupButton
        mode={mode}
        value={popupValue}
        options={popupOptions}
        onChange={onPopupChange}
      />
      <ToolbarPullDownButton
        mode={mode}
        symbol={pullDownSymbol}
        options={pullDownOptions}
        onSelect={onPullDownSelect}
      />
      <ToolbarSegmentedControl
        mode={mode}
        value={segmentedValue}
        items={segmentedItems}
        onChange={onSegmentedChange}
      />
    </div>
  );
}
