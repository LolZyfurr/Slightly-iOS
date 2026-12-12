import { useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Cpu,
  FolderOpen,
  Layers,
  Moon,
  RotateCcw,
  Sliders,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';
import {
  Window as SlightlyWindow,
  generateWindowCssTokens,
  generateWindowJsx,
  resolveWindowSize,
  type WindowConfig,
  type WindowMode,
  type WindowSurface,
} from '../design-system/window';
import { SegmentedControl } from '../design-system/segmented-control';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface WindowStageProps {
  config: WindowConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: WindowMode) => void;
  onSurfaceChange: (surface: WindowSurface) => void;
}

const SIDEBAR_SECTIONS = [
  { id: 'overview', label: 'Workspace', icon: FolderOpen },
  { id: 'components', label: 'Components', icon: Layers },
  { id: 'ipc', label: 'Electron IPC', icon: Cpu },
  { id: 'terminal', label: 'Build Output', icon: Terminal },
] as const;

const SCROLLABLE_MODULES = [
  {
    name: 'BrowserWindow Frame',
    channel: 'titleBarStyle: hidden',
    detail: 'Native traffic light geometry with -webkit-app-region: drag enabled on the 32px header.',
  },
  {
    name: 'Scroll Edge Effect - Hard',
    channel: 'blur(6px) · 0.67px',
    detail: 'Frosted top bar separates scrolled canvas rows cleanly without losing context behind it.',
  },
  {
    name: 'Vertical Scrollbar Track',
    channel: '12px lane · 6px pill',
    detail: 'Synced to Content Area scrollHeight and clientHeight via ResizeObserver and scroll listeners.',
  },
  {
    name: 'Dual Elevation Depth',
    channel: '0 18px 54px · 1px rim',
    detail: 'Active desktop window shadow softens smoothly when focus shifts to background windows.',
  },
  {
    name: 'Liquid Glass Vibrancy',
    channel: 'liquidglass.dev',
    detail: 'Optional optical glass shell for floating inspector palettes, HUDs, and translucent Electron panels.',
  },
  {
    name: 'Keyboard & Focus Safety',
    channel: 'no-drag controls',
    detail: 'Traffic lights and toolbar controls remain clickable with crisp focus outlines and hover glyphs.',
  },
  {
    name: 'Title Metadata & State',
    channel: 'SF Pro 700 · 510',
    detail: 'Supports optional leading SF symbol, secondary subtitle line, and "— Edited" document state.',
  },
  {
    name: 'Inactive Focus Dimming',
    channel: 'Active: True / False',
    detail: 'Traffic light orbs neutralize to subtle gray when unfocused and re-illuminate immediately on hover.',
  },
];

export function WindowStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onSurfaceChange,
}: WindowStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const [windowState, setWindowState] = useState<'open' | 'minimized' | 'closed'>('open');
  const [isZoomed, setIsZoomed] = useState(false);
  const [lastAction, setLastAction] = useState<string>('Ready');
  const [activeSidebarId, setActiveSidebarId] = useState<string>('overview');
  const [toolbarView, setToolbarView] = useState<string>('design');
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const tsxCode = useMemo(() => generateWindowJsx(config), [config]);
  const cssCode = useMemo(() => generateWindowCssTokens(config), [config]);
  const activeCode = codeTab === 'tsx' ? tsxCode : cssCode;

  const isGlass = config.surface === 'glass';
  const isDark = config.mode === 'dark';
  const activeBounds = config.clampEnabled ? config.sizeBounds : undefined;
  const resolvedSize = resolveWindowSize(config.width, config.height, activeBounds);
  const effectiveHeight = resolveWindowSize(
    config.width,
    isZoomed ? config.height + 90 : config.height,
    activeBounds
  ).height;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const sidebarNode = (
    <div className="flex flex-col gap-1">
      <div
        className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider"
        style={{ color: isDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.42)' }}
      >
        Slightly iOS App
      </div>
      {SIDEBAR_SECTIONS.map((sec) => {
        const Icon = sec.icon;
        const selected = activeSidebarId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => {
              setActiveSidebarId(sec.id);
              setLastAction(`Sidebar: ${sec.label}`);
            }}
            className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-medium transition-colors ${
              selected
                ? isDark
                  ? 'bg-white/14 text-white'
                  : 'bg-black/8 text-[#111318]'
                : isDark
                  ? 'text-white/65 hover:bg-white/8 hover:text-white'
                  : 'text-[#4B5565] hover:bg-black/5 hover:text-[#111318]'
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{sec.label}</span>
          </button>
        );
      })}
    </div>
  );

  const toolbarNode = (
    <SegmentedControl
      size="small"
      width={148}
      mode={config.mode}
      surface={isGlass ? 'glass' : 'standard'}
      value={toolbarView}
      onChange={(val) => {
        setToolbarView(val);
        setLastAction(`Toolbar: ${val}`);
      }}
      options={[
        { id: 'design', label: 'Design' },
        { id: 'code', label: 'Code' },
      ]}
      ariaLabel="Window toolbar mode"
    />
  );

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5">
      {/* Stage Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
          role="group"
          aria-label="Backdrop scene"
        >
          {STAGE_BACKDROPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onBackdropChange(item.id)}
              aria-pressed={backdrop === item.id}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                backdrop === item.id
                  ? 'bg-[#111318] text-white'
                  : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
            role="group"
            aria-label="Window material surface"
          >
            <button
              type="button"
              onClick={() => onSurfaceChange('solid')}
              aria-pressed={!isGlass}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                !isGlass
                  ? 'bg-[#111318] text-white'
                  : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
              }`}
            >
              Solid
            </button>
            <button
              type="button"
              onClick={() => onSurfaceChange('glass')}
              aria-pressed={isGlass}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isGlass
                  ? 'bg-[#111318] text-white'
                  : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Glass
            </button>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
            role="group"
            aria-label="Window appearance mode"
          >
            <button
              type="button"
              onClick={() => onModeChange('light')}
              aria-pressed={!isDark}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                !isDark
                  ? 'bg-[#111318] text-white'
                  : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              Light
            </button>
            <button
              type="button"
              onClick={() => onModeChange('dark')}
              aria-pressed={isDark}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isDark
                  ? 'bg-[#111318] text-white'
                  : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              Dark
            </button>
          </div>
        </div>
      </div>

      {/* Main Desktop Optical Stage */}
      <div
        data-testid="window-stage"
        className="relative flex min-h-[470px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div ref={backdropRef} className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        {/* Window Canvas Viewport */}
        <div className="relative z-10 flex flex-1 items-center justify-center p-4 sm:p-8">
          {windowState === 'open' ? (
            <div className="flex w-full justify-center">
              <SlightlyWindow
                title={config.title}
                subtitle={config.subtitle}
                showSubtitle={config.showSubtitle}
                edited={config.edited}
                showSymbol={config.showSymbol}
                symbol={config.symbol}
                mode={config.mode}
                active={config.active}
                windowType={config.windowType}
                surface={config.surface}
                width={config.width}
                height={isZoomed ? config.height + 90 : config.height}
                sizeBounds={activeBounds}
                cornerRadius={config.cornerRadius}
                showScrollbar={config.showScrollbar}
                electronDragRegion={config.electronDragRegion}
                glass={config.glass}
                backdropRef={backdropRef}
                backdropRevision={`${backdrop}-${config.mode}-${config.windowType}`}
                sidebarContent={sidebarNode}
                toolbarContent={toolbarNode}
                onClose={() => {
                  setWindowState('closed');
                  setLastAction('Closed');
                }}
                onMinimize={() => {
                  setWindowState('minimized');
                  setLastAction('Minimized');
                }}
                onZoom={() => {
                  setIsZoomed((prev) => {
                    const next = !prev;
                    setLastAction(next ? 'Zoomed (Expanded)' : 'Zoomed (Default)');
                    return next;
                  });
                }}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <div
                        className="font-sf-pro text-[15px] leading-[20px] font-semibold"
                        style={{ color: isDark ? '#FFFFFF' : '#111318' }}
                      >
                        {config.windowType === 'sidebar'
                          ? SIDEBAR_SECTIONS.find((s) => s.id === activeSidebarId)?.label ??
                            'Workspace'
                          : config.windowType === 'toolbar' && toolbarView === 'code'
                            ? 'Electron Preload Configuration'
                            : 'Desktop Window Content Slot'}
                      </div>
                      <p
                        className="font-sf-pro mt-0.5 text-[12px] leading-[16px]"
                        style={{ color: isDark ? 'rgba(255,255,255,0.62)' : '#667085' }}
                      >
                        Scroll this canvas to test the 6px hard scroll-edge title bar and synced
                        vertical scrollbar.
                      </p>
                    </div>
                    <span
                      data-testid="window-stage-dimensions"
                      className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums"
                      style={{ color: isDark ? 'rgba(255,255,255,0.52)' : '#667085' }}
                    >
                      <Sliders className="h-3 w-3" aria-hidden="true" />
                      {resolvedSize.width} × {effectiveHeight}px
                    </span>
                  </div>

                  {config.windowType === 'toolbar' && toolbarView === 'code' ? (
                    <pre
                      className="overflow-x-auto rounded-xl border p-3 font-mono text-[11px] leading-relaxed"
                      style={{
                        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                        backgroundColor: isDark ? 'rgba(0,0,0,0.28)' : 'rgba(0,0,0,0.03)',
                        color: isDark ? 'rgba(255,255,255,0.85)' : '#1F2937',
                      }}
                    >
                      <code>{`const mainWindow = new BrowserWindow({
  width: ${resolvedSize.width},
  height: ${resolvedSize.height},
  frame: false,
  transparent: ${isGlass},
  titleBarStyle: 'hidden',
});`}</code>
                    </pre>
                  ) : null}

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {SCROLLABLE_MODULES.map((mod) => (
                      <div
                        key={mod.name}
                        className="rounded-xl border p-3 transition-colors"
                        style={{
                          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.07)',
                          backgroundColor: isGlass
                            ? isDark
                              ? 'rgba(255,255,255,0.06)'
                              : 'rgba(255,255,255,0.48)'
                            : isDark
                              ? 'rgba(255,255,255,0.04)'
                              : '#F9FAFC',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-sf-pro text-[12px] font-semibold"
                            style={{ color: isDark ? 'rgba(255,255,255,0.9)' : '#111318' }}
                          >
                            {mod.name}
                          </span>
                          <span
                            className="font-mono text-[10px] tabular-nums"
                            style={{ color: isDark ? 'rgba(255,255,255,0.48)' : '#667085' }}
                          >
                            {mod.channel}
                          </span>
                        </div>
                        <p
                          className="font-sf-pro mt-1 text-[11px] leading-[15px]"
                          style={{ color: isDark ? 'rgba(255,255,255,0.62)' : '#5B6170' }}
                        >
                          {mod.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </SlightlyWindow>
            </div>
          ) : (
            <div
              data-testid="window-restore-prompt"
              className="flex flex-col items-center gap-3 rounded-2xl border border-white/30 bg-white/88 px-6 py-5 text-center shadow-lg backdrop-blur-md"
            >
              <div className="text-sm font-semibold text-[#111318]">
                {windowState === 'minimized' ? 'Window Minimized to Dock' : 'Window Closed'}
              </div>
              <p className="max-w-xs text-xs text-[#5B6170]">
                Traffic light callbacks fire cleanly for Electron IPC handlers or floating web
                panels.
              </p>
              <button
                type="button"
                onClick={() => {
                  setWindowState('open');
                  setLastAction('Reopened');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#111318] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#272B36]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reopen Window
              </button>
            </div>
          )}
        </div>

        {/* Bottom Interactive Status Readout */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Hover traffic lights for glyphs · Scroll body to sync 6px scrollbar
          </div>
          <div
            data-testid="window-live-status"
            className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums"
          >
            {config.active ? 'Active' : 'Inactive'} · {config.windowType} · {lastAction}
          </div>
        </div>
      </div>

      {/* Live Code Export */}
      <section
        aria-label="Live code output"
        className="overflow-hidden rounded-2xl border border-[#E5E7EE] bg-white"
      >
        <div className="flex items-center justify-between border-b border-[#EEF0F5] px-4 py-2.5">
          <div className="flex items-center gap-4" role="tablist" aria-label="Export format">
            <button
              type="button"
              role="tab"
              aria-selected={codeTab === 'tsx'}
              onClick={() => setCodeTab('tsx')}
              className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                codeTab === 'tsx'
                  ? 'border-[#111318] text-[#111318]'
                  : 'border-transparent text-[#667085] hover:text-[#111318]'
              }`}
            >
              React TSX
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={codeTab === 'css'}
              onClick={() => setCodeTab('css')}
              className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                codeTab === 'css'
                  ? 'border-[#111318] text-[#111318]'
                  : 'border-transparent text-[#667085] hover:text-[#111318]'
              }`}
            >
              CSS Tokens
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E5EC] bg-white px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                Copy {codeTab === 'tsx' ? 'TSX' : 'CSS'}
              </>
            )}
          </button>
        </div>
        <pre className="max-h-72 overflow-x-auto overflow-y-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1F2937]">
          <code>{activeCode}</code>
        </pre>
      </section>
    </div>
  );
}
