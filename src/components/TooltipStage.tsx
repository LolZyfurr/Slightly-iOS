import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import { Button } from '../design-system/button';
import {
  Tooltip,
  clampTooltipDelay,
  generateTooltipCssTokens,
  generateTooltipJsx,
  type TooltipConfig,
  type TooltipMode,
  type TooltipPlacement,
} from '../design-system/tooltip';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface TooltipStageProps {
  config: TooltipConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: TooltipMode) => void;
  onPlacementChange: (placement: TooltipPlacement) => void;
}

const PLACEMENTS: readonly TooltipPlacement[] = ['top', 'bottom', 'left', 'right'];

export function TooltipStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onPlacementChange,
}: TooltipStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const isDark = config.mode === 'dark';
  const resolvedDelay = clampTooltipDelay(config.delayMs);

  const tsxCode = useMemo(() => generateTooltipJsx(config), [config]);
  const cssCode = useMemo(() => generateTooltipCssTokens(config), [config]);
  const activeCode = codeTab === 'tsx' ? tsxCode : cssCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5">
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

        <div
          className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
          role="group"
          aria-label="Tooltip appearance mode"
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

      <div
        data-testid="tooltip-stage"
        className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div ref={backdropRef} className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-10">
            {/* Standalone Figma Specimen */}
            <div className="flex flex-col items-center gap-2.5">
              <Tooltip
                label={config.label}
                shortcut={config.showShortcut ? config.shortcut : undefined}
                placement={config.placement}
                mode={config.mode}
              />
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] backdrop-blur-md ${
                  isDark ? 'bg-[#14161D]/72 text-white/75' : 'bg-white/80 text-[#4B5565]'
                }`}
              >
                Standalone Capsule
              </span>
            </div>

            {/* Interactive Trigger Target */}
            <div className="flex flex-col items-center gap-2.5">
              <Tooltip
                label={config.label}
                shortcut={config.showShortcut ? config.shortcut : undefined}
                placement={config.placement}
                mode={config.mode}
                delayMs={resolvedDelay}
                open={config.alwaysVisiblePreview ? true : undefined}
              >
                <Button
                  label="Inspect"
                  symbol="sparkles"
                  labelStyle="title-and-icon"
                  buttonStyle="glass"
                  size="medium"
                  mode={config.mode}
                  backdropRef={backdropRef}
                  backdropRevision={`${backdrop}-${config.mode}`}
                />
              </Tooltip>
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] backdrop-blur-md ${
                  isDark ? 'bg-[#14161D]/72 text-white/75' : 'bg-white/80 text-[#4B5565]'
                }`}
              >
                {config.alwaysVisiblePreview ? 'Pinned Target Preview' : 'Hover or Focus Button'}
              </span>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1 rounded-xl border p-1 backdrop-blur-md ${
              isDark ? 'border-white/15 bg-[#12141A]/75' : 'border-black/8 bg-white/88'
            }`}
            role="group"
            aria-label="Tooltip placement"
          >
            {PLACEMENTS.map((pl) => {
              const active = config.placement === pl;
              return (
                <button
                  key={pl}
                  type="button"
                  onClick={() => onPlacementChange(pl)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    active
                      ? isDark
                        ? 'bg-white text-[#111318]'
                        : 'bg-[#111318] text-white'
                      : isDark
                        ? 'text-white/75 hover:bg-white/10'
                        : 'text-[#344054] hover:bg-black/5'
                  }`}
                >
                  {pl}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Materials/Ultrathick · Press Esc to dismiss hovered tooltip
          </div>
          <div className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums">
            placement={config.placement} · delay={resolvedDelay}ms · r:6px
          </div>
        </div>
      </div>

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
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E5EC] px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy {codeTab === 'tsx' ? 'TSX' : 'CSS'}
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2430]">
          <code>{activeCode}</code>
        </pre>
      </section>
    </div>
  );
}
