import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import { FileText, Folder, Layers, Maximize2, Minus, Sparkles, Terminal, X } from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import { FIGMA_GLASS_DEFAULTS, type FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_WINDOW_COLORS,
  clampWindowHeight,
  clampWindowRadius,
  clampWindowWidth,
  computeScrollbarThumbMetrics,
  type WindowMode,
  type WindowSizeBounds,
  type WindowSurface,
  type WindowSymbolName,
  type WindowType,
} from './windowTokens';

interface ElectronBridgeLike {
  close?: () => void;
  minimize?: () => void;
  toggleMaximize?: () => void;
  toggleFullscreen?: () => void;
  isMaximized?: () => Promise<boolean>;
  isFullScreen?: () => Promise<boolean>;
  getState?: () => Promise<{
    maximized?: boolean;
    minimized?: boolean;
    fullScreen?: boolean;
    focused?: boolean;
  }>;
  onStateChange?: (
    cb: (state: {
      maximized?: boolean;
      minimized?: boolean;
      fullScreen?: boolean;
      focused?: boolean;
    }) => void
  ) => () => void;
}

function getElectronBridge(): ElectronBridgeLike | undefined {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as {
    slightlyIOS?: ElectronBridgeLike;
    electronAPI?: ElectronBridgeLike;
  };
  return w.slightlyIOS ?? w.electronAPI;
}

function detectElectronEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  if (getElectronBridge()) return true;
  return typeof navigator !== 'undefined' && /Electron/i.test(navigator.userAgent);
}

export interface WindowProps {
  title?: string;
  subtitle?: string;
  showSubtitle?: boolean;
  edited?: boolean;
  showSymbol?: boolean;
  symbol?: WindowSymbolName;
  mode?: WindowMode;
  active?: boolean;
  windowType?: WindowType;
  surface?: WindowSurface;
  width?: number | string;
  height?: number | string;
  /** Optional custom min/max size bounds. Unclamped by default. */
  sizeBounds?: WindowSizeBounds;
  cornerRadius?: number;
  showScrollbar?: boolean;
  /**
   * Render the outer CSS drop shadow around the shell.
   * Defaults to `false` inside Electron (where Windows/macOS provide native OS drop shadows outside the window)
   * and `true` on regular web canvases.
   */
  showOuterShadow?: boolean;
  /**
   * Automatically fit the Window to 100% of the Electron BrowserWindow viewport, strip outer CSS shadow
   * clipping, and collapse corner radius + margins when maximized or fullscreen.
   * Defaults to `true` when running inside Electron and `false` on web pages.
   */
  fitElectronViewport?: boolean;
  /** Emits Electron `-webkit-app-region: drag` on the title bar and `no-drag` on controls. */
  electronDragRegion?: boolean;
  glass?: FigmaGlassTokens;
  /** @deprecated No longer required; native CSS backdrop-filter blurs live layers automatically. */
  backdropRef?: RefObject<HTMLElement | null>;
  /** @deprecated Kept for backward compatibility. */
  backdropRevision?: string | number;
  sidebarContent?: ReactNode;
  toolbarContent?: ReactNode;
  onClose?: () => void;
  onMinimize?: () => void;
  onZoom?: () => void;
  onTitleBarPointerDown?: (e: PointerEvent<HTMLDivElement>) => void;
  children?: ReactNode;
  className?: string;
}

const SYMBOL_ICONS: Record<WindowSymbolName, typeof FileText> = {
  document: FileText,
  folder: Folder,
  terminal: Terminal,
  layers: Layers,
  sparkles: Sparkles,
};

const TRAFFIC_LIGHT_STYLES = {
  close: {
    background: 'radial-gradient(circle at 50% 30%, #FF827A 0%, #FA6157 62%, #E2483E 100%)',
    boxShadow:
      '0 1.5px 1px rgba(250, 129, 120, 0.15), inset 0 0 1px rgba(196, 0, 0, 0.55), inset 0 1px 2px rgba(255, 255, 255, 0.35)',
    glyphColor: '#5C0B06',
  },
  minimize: {
    background: 'radial-gradient(circle at 50% 30%, #FFE07D 0%, #FFBD2E 62%, #E19E18 100%)',
    boxShadow:
      '0 1.5px 1px rgba(255, 215, 89, 0.15), inset 0 0 1px rgba(158, 10, 0, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.4)',
    glyphColor: '#6D4200',
  },
  zoom: {
    background: 'radial-gradient(circle at 50% 30%, #86E676 0%, #28C840 62%, #19A82F 100%)',
    boxShadow:
      '0 1.5px 1px rgba(173, 227, 146, 0.15), inset 0 0 1px rgba(0, 86, 0, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.38)',
    glyphColor: '#004E0E',
  },
} as const;

/**
 * Slightly iOS Window component implementing Figma node 56:5129 ("Windows - Composed")
 * for Electron desktop apps and floating web panels.
 */
export function Window({
  title = 'Title',
  subtitle = 'Subtitle',
  showSubtitle = false,
  edited = false,
  showSymbol = false,
  symbol = 'document',
  mode = 'light',
  active = true,
  windowType = 'default-title',
  surface = 'solid',
  width = 840,
  height = 400,
  sizeBounds,
  cornerRadius = 16,
  showScrollbar = true,
  showOuterShadow,
  fitElectronViewport,
  electronDragRegion = true,
  glass = FIGMA_GLASS_DEFAULTS,
  sidebarContent,
  toolbarContent,
  onClose,
  onMinimize,
  onZoom,
  onTitleBarPointerDown,
  children,
  className = '',
}: WindowProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [controlsHovered, setControlsHovered] = useState(false);
  const [electronDetected, setElectronDetected] = useState(false);
  const [hostMaximizedOrFullscreen, setHostMaximizedOrFullscreen] = useState(false);
  const [thumbMetrics, setThumbMetrics] = useState({
    visible: false,
    thumbHeight: 0,
    thumbTop: 0,
  });

  useEffect(() => {
    const inElectron = detectElectronEnvironment();
    setElectronDetected(inElectron);
    const shouldSyncState = fitElectronViewport ?? inElectron;
    if (!shouldSyncState) return;

    const bridge = getElectronBridge();
    let activeSub = true;

    const readDomFullscreen = (): boolean => {
      if (typeof document === 'undefined') return false;
      const domFs = Boolean(document.fullscreenElement);
      const mediaFs =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(display-mode: fullscreen)').matches;
      return domFs || mediaFs;
    };

    const syncFromHost = () => {
      const domOrMediaFs = readDomFullscreen();
      if (bridge?.getState) {
        bridge.getState().then((st) => {
          if (!activeSub) return;
          if (st) {
            setHostMaximizedOrFullscreen(Boolean(st.maximized || st.fullScreen || domOrMediaFs));
          } else {
            setHostMaximizedOrFullscreen(domOrMediaFs);
          }
        });
        return;
      }

      if (bridge?.isMaximized || bridge?.isFullScreen) {
        Promise.all([
          bridge.isMaximized ? bridge.isMaximized().catch(() => false) : Promise.resolve(false),
          bridge.isFullScreen ? bridge.isFullScreen().catch(() => false) : Promise.resolve(false),
        ]).then(([isMax, isFs]) => {
          if (!activeSub) return;
          setHostMaximizedOrFullscreen(Boolean(isMax || isFs || domOrMediaFs));
        });
        return;
      }

      setHostMaximizedOrFullscreen(domOrMediaFs);
    };

    const unsubBridge = bridge?.onStateChange?.((st) => {
      if (!activeSub) return;
      setHostMaximizedOrFullscreen(Boolean(st.maximized || st.fullScreen || readDomFullscreen()));
    });

    document.addEventListener('fullscreenchange', syncFromHost);
    window.addEventListener('resize', syncFromHost);
    const mq =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(display-mode: fullscreen)')
        : null;
    mq?.addEventListener?.('change', syncFromHost);
    syncFromHost();

    return () => {
      activeSub = false;
      unsubBridge?.();
      document.removeEventListener('fullscreenchange', syncFromHost);
      window.removeEventListener('resize', syncFromHost);
      mq?.removeEventListener?.('change', syncFromHost);
    };
  }, [fitElectronViewport]);

  const isElectronViewport = fitElectronViewport ?? electronDetected;
  const resolvedShowOuterShadow = showOuterShadow ?? !isElectronViewport;
  const isEdgeToEdgeFullscreen = isElectronViewport && hostMaximizedOrFullscreen;

  const palette = FIGMA_WINDOW_COLORS[mode];
  const resolvedRadius = isEdgeToEdgeFullscreen ? 0 : clampWindowRadius(cornerRadius);
  const resolvedHeight = isEdgeToEdgeFullscreen
    ? '100%'
    : isElectronViewport
      ? '100%'
      : typeof height === 'number'
        ? `${clampWindowHeight(
            height,
            sizeBounds ? { min: sizeBounds.minHeight, max: sizeBounds.maxHeight } : undefined
          )}px`
        : height;
  const resolvedWidth = isEdgeToEdgeFullscreen
    ? '100%'
    : isElectronViewport
      ? '100%'
      : typeof width === 'number'
        ? `${clampWindowWidth(
            width,
            sizeBounds ? { min: sizeBounds.minWidth, max: sizeBounds.maxWidth } : undefined
          )}px`
        : width;

  const SymbolIcon = SYMBOL_ICONS[symbol] ?? FileText;
  const isDark = mode === 'dark';
  const showColoredControls = active || controlsHovered;

  const updateScrollbar = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const trackHeight = Math.max(0, el.clientHeight - 12);
    const next = computeScrollbarThumbMetrics(
      el.scrollTop,
      el.scrollHeight,
      el.clientHeight,
      trackHeight
    );
    setThumbMetrics(next);
  }, []);

  useEffect(() => {
    updateScrollbar();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => updateScrollbar());
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateScrollbar, resolvedHeight, resolvedWidth, windowType, children]);

  const titleBarDragStyle: CSSProperties = electronDragRegion
    ? ({ WebkitAppRegion: 'drag' } as CSSProperties)
    : {};
  const noDragStyle: CSSProperties = electronDragRegion
    ? ({ WebkitAppRegion: 'no-drag' } as CSSProperties)
    : {};

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
      return;
    }
    getElectronBridge()?.close?.();
  }, [onClose]);

  const handleMinimize = useCallback(() => {
    if (onMinimize) {
      onMinimize();
      return;
    }
    getElectronBridge()?.minimize?.();
  }, [onMinimize]);

  const handleZoom = useCallback(() => {
    if (onZoom) {
      onZoom();
      return;
    }
    const bridge = getElectronBridge();
    if (bridge?.toggleMaximize) {
      bridge.toggleMaximize();
    } else {
      bridge?.toggleFullscreen?.();
    }
  }, [onZoom]);

  const renderTrafficLights = () => (
    <div
      data-testid="window-traffic-lights"
      onMouseEnter={() => setControlsHovered(true)}
      onMouseLeave={() => setControlsHovered(false)}
      style={noDragStyle}
      className="flex shrink-0 items-center gap-[9px] pr-2"
    >
      {(
        [
          {
            id: 'close',
            label: 'Close window',
            handler: handleClose,
            icon: <X className="h-2.5 w-2.5 stroke-[2.6]" aria-hidden="true" />,
          },
          {
            id: 'minimize',
            label: 'Minimize window',
            handler: handleMinimize,
            icon: <Minus className="h-2.5 w-2.5 stroke-[2.6]" aria-hidden="true" />,
          },
          {
            id: 'zoom',
            label: 'Zoom window',
            handler: handleZoom,
            icon: <Maximize2 className="h-2 w-2 stroke-[2.6]" aria-hidden="true" />,
          },
        ] as const
      ).map((ctrl) => {
        const spec = TRAFFIC_LIGHT_STYLES[ctrl.id];
        return (
          <button
            key={ctrl.id}
            type="button"
            aria-label={ctrl.label}
            data-testid={`window-control-${ctrl.id}`}
            onClick={(e) => {
              e.stopPropagation();
              ctrl.handler?.();
            }}
            className="flex h-[14px] w-[14px] items-center justify-center rounded-full transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0088FF]"
            style={
              showColoredControls
                ? {
                    background: spec.background,
                    boxShadow: spec.boxShadow,
                    color: spec.glyphColor,
                  }
                : {
                    backgroundColor: palette.inactiveControlFill,
                    boxShadow: `inset 0 0 0 0.5px ${palette.inactiveControlBorder}`,
                    color: 'transparent',
                  }
            }
          >
            <span
              className="flex items-center justify-center transition-opacity duration-100"
              style={{ opacity: controlsHovered ? 0.88 : 0 }}
            >
              {ctrl.icon}
            </span>
          </button>
        );
      })}
    </div>
  );

  const renderTitleBlock = () => (
    <div className="flex min-w-0 items-center gap-[3px]">
      {showSymbol && (
        <SymbolIcon
          className="h-[15px] w-[15px] shrink-0"
          style={{ color: active ? palette.labelPrimary : palette.labelInactive }}
          aria-hidden="true"
        />
      )}
      <div className="flex min-w-0 flex-col justify-center gap-[1px]">
        <div
          data-testid="window-title"
          className="font-sf-pro truncate text-[13px] leading-[15px] font-bold"
          style={{ color: active ? palette.labelPrimary : palette.labelInactive }}
        >
          {title}
        </div>
        {(showSubtitle || edited) && (
          <div
            data-testid="window-subtitle"
            className="font-sf-pro flex items-center gap-[3px] truncate text-[11px] leading-[13px] font-[510]"
            style={{ color: palette.subtitle }}
          >
            {showSubtitle && <span className="truncate">{subtitle}</span>}
            {edited && <span className="shrink-0">&mdash; Edited</span>}
          </div>
        )}
      </div>
    </div>
  );

  const titleBarHeight =
    windowType === 'toolbar' ? 44 : showSubtitle || edited ? 38 : 32;

  const windowBody = (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{
        borderRadius: `${resolvedRadius}px`,
        backgroundColor: surface === 'glass' ? 'transparent' : palette.windowBackground,
      }}
    >
      {/* Title Bar with Scroll Edge Effect - Hard (blur 6px, 0.67px hairline) */}
      {windowType !== 'frameless' ? (
        <div
          data-testid="window-title-bar"
          onPointerDown={onTitleBarPointerDown}
          onDoubleClick={(e) => {
            if (isElectronViewport && electronDragRegion) {
              e.stopPropagation();
              handleZoom();
            }
          }}
          style={{
            minHeight: `${titleBarHeight}px`,
            backgroundColor:
              surface === 'glass'
                ? isDark
                  ? 'rgba(24, 24, 28, 0.42)'
                  : 'rgba(255, 255, 255, 0.48)'
                : palette.titleBarFill,
            borderBottom: `0.67px solid ${palette.titleBarBorder}`,
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            ...titleBarDragStyle,
          }}
          className="relative z-20 flex shrink-0 select-none items-center justify-between gap-4 px-2 py-2"
        >
          <div className="flex min-w-0 items-center gap-4">
            {renderTrafficLights()}
            {renderTitleBlock()}
          </div>

          {windowType === 'toolbar' && toolbarContent && (
            <div style={noDragStyle} className="flex shrink-0 items-center gap-2 pr-1">
              {toolbarContent}
            </div>
          )}
        </div>
      ) : (
        <div
          data-testid="window-title-bar"
          onPointerDown={onTitleBarPointerDown}
          onDoubleClick={(e) => {
            if (isElectronViewport && electronDragRegion) {
              e.stopPropagation();
              handleZoom();
            }
          }}
          style={titleBarDragStyle}
          className="absolute top-0 right-0 left-0 z-20 flex items-center justify-between px-3 py-2.5"
        >
          {renderTrafficLights()}
        </div>
      )}

      {/* Main Content Area + Optional Sidebar + Synced Vertical Scrollbar */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {windowType === 'sidebar' && (
          <aside
            data-testid="window-sidebar"
            className="hidden w-44 shrink-0 flex-col border-r p-3 sm:flex"
            style={{
              backgroundColor:
                surface === 'glass'
                  ? isDark
                    ? 'rgba(18, 18, 22, 0.35)'
                    : 'rgba(255, 255, 255, 0.38)'
                  : palette.sidebarFill,
              borderColor: palette.titleBarBorder,
            }}
          >
            {sidebarContent}
          </aside>
        )}

        <div
          ref={scrollRef}
          onScroll={updateScrollbar}
          data-testid="window-content-area"
          className={`min-w-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            windowType === 'frameless' ? 'px-5 pt-11 pb-5' : 'p-5'
          }`}
        >
          {children}
        </div>

        {/* Figma Scrollbar - Vertical (12px lane, 6px capsule thumb, Miscellaneous/Scrollbar) */}
        {showScrollbar && (
          <div
            aria-hidden="true"
            data-testid="window-scrollbar"
            className="pointer-events-none relative flex w-3 shrink-0 justify-center py-1.5"
          >
            <div className="relative h-full w-1.5">
              <div
                data-testid="window-scrollbar-thumb"
                className="absolute left-0 w-1.5 rounded-full transition-[height,opacity] duration-150"
                style={{
                  backgroundColor: palette.scrollbarThumb,
                  height: thumbMetrics.visible ? `${thumbMetrics.thumbHeight}px` : '0px',
                  transform: `translateY(${thumbMetrics.visible ? thumbMetrics.thumbTop : 0}px)`,
                  opacity: thumbMetrics.visible ? 1 : 0,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const outerShadow =
    !resolvedShowOuterShadow || isEdgeToEdgeFullscreen
      ? 'none'
      : active
        ? palette.shadowActive
        : palette.shadowInactive;

  const shellStyle: CSSProperties = {
    width: resolvedWidth,
    height: resolvedHeight,
    borderRadius: `${resolvedRadius}px`,
    boxShadow: outerShadow,
    ...(isElectronViewport
      ? {
          minWidth: 0,
          minHeight: 0,
        }
      : {}),
    ...(isEdgeToEdgeFullscreen
      ? {
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          width: '100%',
          height: '100%',
          margin: 0,
          zIndex: 50,
        }
      : {}),
  };

  if (surface === 'glass') {
    return (
      <section
        aria-label={`${title} window`}
        data-testid="slightly-ios-window"
        data-mode={mode}
        data-active={active ? 'true' : 'false'}
        data-window-type={windowType}
        data-surface="glass"
        data-electron-viewport={isElectronViewport ? 'true' : 'false'}
        data-fullscreen={isEdgeToEdgeFullscreen ? 'true' : 'false'}
        className={`relative max-w-full transition-shadow ${className}`.trim()}
        style={shellStyle}
      >
        <LiquidGlassSurface
          cornerRadius={resolvedRadius}
          mode={mode}
          glass={glass}
          showShadow={resolvedShowOuterShadow && !isEdgeToEdgeFullscreen}
          className="h-full w-full"
        >
          <div className="h-full w-full">{windowBody}</div>
        </LiquidGlassSurface>
      </section>
    );
  }

  return (
    <section
      aria-label={`${title} window`}
      data-testid="slightly-ios-window"
      data-mode={mode}
      data-active={active ? 'true' : 'false'}
      data-window-type={windowType}
      data-surface="solid"
      data-electron-viewport={isElectronViewport ? 'true' : 'false'}
      data-fullscreen={isEdgeToEdgeFullscreen ? 'true' : 'false'}
      className={`relative max-w-full overflow-hidden transition-shadow ${className}`.trim()}
      style={shellStyle}
    >
      {windowBody}
    </section>
  );
}
