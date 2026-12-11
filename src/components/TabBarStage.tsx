import React, { useRef, useState } from 'react';
import { Check, Copy, Moon, Move, RotateCcw, Sun } from 'lucide-react';
import {
  TabBar,
  generateTabBarCssTokens,
  generateTabBarJsx,
  type TabBarConfig,
  type TabBarItem,
  type TabBarMode,
  type TabBarOrientation,
} from '../design-system/tab-bar';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface TabBarStageProps {
  config: TabBarConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (next: StageBackdropId) => void;
  onModeChange: (mode: TabBarMode) => void;
  onOrientationChange: (orientation: TabBarOrientation) => void;
  onSelectTab: (id: string, item: TabBarItem) => void;
  onSearchClick: () => void;
  searchTriggeredCount: number;
}

export const TabBarStage: React.FC<TabBarStageProps> = ({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onOrientationChange,
  onSelectTab,
  onSearchClick,
  searchTriggeredCount,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const [codeTab, setCodeTab] = useState<'jsx' | 'css'>('jsx');
  const [copied, setCopied] = useState(false);

  const activeTab = config.items.find((item) => item.id === config.activeId) ?? config.items[0];
  const isMoved = offset.x !== 0 || offset.y !== 0;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOriginRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const maxX = Math.max(48, rect.width / 2 - 120);
    const maxY = Math.max(48, rect.height / 2 - 90);
    const dx = e.clientX - dragOriginRef.current.startX;
    const dy = e.clientY - dragOriginRef.current.startY;
    setOffset({
      x: Math.round(Math.max(-maxX, Math.min(maxX, dragOriginRef.current.origX + dx))),
      y: Math.round(Math.max(-maxY, Math.min(maxY, dragOriginRef.current.origY + dy))),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  const codeOutput =
    codeTab === 'jsx' ? generateTabBarJsx(config) : generateTabBarCssTokens(config);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeOutput);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = codeOutput;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex min-w-0 w-full flex-1 flex-col gap-5">
      {/* Stage Controls Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          role="group"
          aria-label="Backdrop scene"
          className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-[#E4E7EE] bg-white p-1"
        >
          {STAGE_BACKDROPS.map((item) => {
            const active = backdrop === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onBackdropChange(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111318] ${
                  active
                    ? 'bg-[#111318] text-white'
                    : 'text-[#5B6170] hover:bg-[#F3F5F9] hover:text-[#111318]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Tab Bar orientation"
            className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7EE] bg-white p-1"
          >
            {(['horizontal', 'vertical'] as TabBarOrientation[]).map((orient) => (
              <button
                key={orient}
                type="button"
                onClick={() => onOrientationChange(orient)}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                  config.orientation === orient
                    ? 'bg-[#111318] text-white'
                    : 'text-[#5B6170] hover:text-[#111318]'
                }`}
              >
                {orient}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Tab Bar appearance mode"
            className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7EE] bg-white p-1"
          >
            <button
              type="button"
              onClick={() => onModeChange('light')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                config.mode === 'light'
                  ? 'bg-[#111318] text-white'
                  : 'text-[#5B6170] hover:text-[#111318]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              Light
            </button>
            <button
              type="button"
              onClick={() => onModeChange('dark')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                config.mode === 'dark'
                  ? 'bg-[#111318] text-white'
                  : 'text-[#5B6170] hover:text-[#111318]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              Dark
            </button>
          </div>

          {isMoved && (
            <button
              type="button"
              onClick={() => setOffset({ x: 0, y: 0 })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#E4E7EE] bg-white px-2.5 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F3F5F9]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Center
            </button>
          )}
        </div>
      </div>

      {/* Live Optical Refraction Stage */}
      <div
        ref={stageRef}
        data-testid="tab-bar-stage"
        className="relative flex min-h-[440px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E4E7EE] bg-white sm:min-h-[480px]"
      >
        <div ref={backdropRef} className="absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: 'none',
          }}
          className="relative z-10 flex max-w-full items-center justify-center px-3 pb-14 pt-6 sm:px-6"
        >
          <TabBar
            orientation={config.orientation}
            mode={config.mode}
            type={config.type}
            minimized={config.minimized}
            activeId={config.activeId}
            items={config.items}
            glass={config.glass}
            backdropRef={backdropRef}
            backdropRevision={backdrop}
            positionKey={`${offset.x},${offset.y}`}
            onSelect={onSelectTab}
            onSearchClick={onSearchClick}
          />
        </div>

        {/* Bottom Stage Utility Strip */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4">
          <div className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-white/85 px-2.5 py-1 text-xs font-medium text-[#3B404E] backdrop-blur-md">
            <Move className="h-3.5 w-3.5 shrink-0 text-[#5B6170]" aria-hidden="true" />
            <span className="truncate sm:hidden">Drag pill to inspect Frost 6px glass</span>
            <span className="hidden sm:inline">
              Drag floating tab bar across backdrop to inspect Liquid Glass Regular (Frost 6px)
            </span>
          </div>

          <div
            data-testid="tab-bar-live-status"
            className="rounded-md bg-[#111318]/90 px-3 py-1 font-mono text-xs text-white backdrop-blur-md"
          >
            Active: <strong className="font-semibold">{activeTab?.label}</strong>
            {searchTriggeredCount > 0 ? ` · Search ×${searchTriggeredCount}` : ''}
          </div>
        </div>
      </div>

      {/* Live Code Export Panel */}
      <section
        aria-label="Live code output"
        className="overflow-hidden rounded-xl border border-[#E4E7EE] bg-white"
      >
        <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 py-2.5">
          <div role="tablist" aria-label="Export format" className="flex items-center gap-4">
            <button
              type="button"
              role="tab"
              aria-selected={codeTab === 'jsx'}
              onClick={() => setCodeTab('jsx')}
              className={`border-b-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                codeTab === 'jsx'
                  ? 'border-[#111318] text-[#111318]'
                  : 'border-transparent text-[#6B7280] hover:text-[#111318]'
              }`}
            >
              React TSX
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={codeTab === 'css'}
              onClick={() => setCodeTab('css')}
              className={`border-b-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                codeTab === 'css'
                  ? 'border-[#111318] text-[#111318]'
                  : 'border-transparent text-[#6B7280] hover:text-[#111318]'
              }`}
            >
              CSS Tokens
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#E4E7EE] bg-[#F8F9FB] px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:bg-[#EEF0F5]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#5B6170]" aria-hidden="true" />
                Copy {codeTab === 'jsx' ? 'TSX' : 'CSS'}
              </>
            )}
          </button>
        </div>

        <pre className="max-h-56 overflow-x-auto overflow-y-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2330]">
          <code>{codeOutput}</code>
        </pre>
      </section>
    </div>
  );
};
