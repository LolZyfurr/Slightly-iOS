import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sparkles, Sun } from 'lucide-react';
import {
  SEGMENTED_CONTROL_SIZE_METRICS,
  SegmentedControl,
  generateSegmentedControlCssTokens,
  generateSegmentedControlJsx,
  type SegmentedControlConfig,
  type SegmentedControlMode,
  type SegmentedControlSurface,
} from '../design-system/segmented-control';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface SegmentedControlStageProps {
  config: SegmentedControlConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: SegmentedControlMode) => void;
  onSurfaceChange: (surface: SegmentedControlSurface) => void;
  onSelect: (value: string) => void;
}

export function SegmentedControlStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onSurfaceChange,
  onSelect,
}: SegmentedControlStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const metrics = SEGMENTED_CONTROL_SIZE_METRICS[config.size];
  const activeIndex = Math.max(
    0,
    config.options.findIndex((o) => o.id === config.value)
  );
  const activeOption = config.options[activeIndex] ?? config.options[0];

  const tsxCode = useMemo(() => generateSegmentedControlJsx(config), [config]);
  const cssCode = useMemo(() => generateSegmentedControlCssTokens(config), [config]);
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

  const isGlass = config.surface === 'glass';
  const isDark = config.mode === 'dark';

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
            aria-label="Segmented control material surface"
          >
            <button
              type="button"
              onClick={() => onSurfaceChange('standard')}
              aria-pressed={!isGlass}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                !isGlass
                  ? 'bg-[#111318] text-white'
                  : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
              }`}
            >
              Standard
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
            aria-label="Segmented control appearance mode"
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

      {/* Main Optical Stage */}
      <div
        data-testid="segmented-control-stage"
        className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div ref={backdropRef} className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        {/* Center Showcase Surface */}
        <div className="relative z-10 flex flex-1 items-center justify-center p-6 sm:p-10">
          {isGlass ? (
            <div className="flex w-full justify-center">
              <SegmentedControl
                options={config.options}
                value={config.value}
                onChange={onSelect}
                size={config.size}
                mode={config.mode}
                surface="glass"
                width={config.width}
                fullWidth={config.fullWidth}
                disabled={!config.enabled}
                glass={config.glass}
                backdropRef={backdropRef}
                backdropRevision={`${backdrop}-${config.mode}`}
                ariaLabel="Interactive segmented control"
              />
            </div>
          ) : (
            <div
              className={`flex w-full max-w-[520px] flex-col items-center gap-4 rounded-[28px] border p-6 shadow-lg transition-colors sm:p-8 ${
                isDark
                  ? 'border-white/12 bg-[#16181E]/95'
                  : 'border-black/6 bg-white/95'
              }`}
            >
              <SegmentedControl
                options={config.options}
                value={config.value}
                onChange={onSelect}
                size={config.size}
                mode={config.mode}
                surface="standard"
                width={config.width}
                fullWidth={config.fullWidth}
                disabled={!config.enabled}
                ariaLabel="Interactive segmented control"
              />
              <div
                className={`flex w-full items-center justify-between font-mono text-[11px] tabular-nums ${
                  isDark ? 'text-white/50' : 'text-[#667085]'
                }`}
              >
                <span>Click or drag across segments</span>
                <span>
                  {config.fullWidth ? '100%' : `${config.width}px`} × {metrics.height}px
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Interactive Status Readout */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Click, drag horizontally, or use Arrow keys ·{' '}
            <span className="font-mono text-[11px] text-[#111318]">
              w{590} active / w{510} idle
            </span>
          </div>
          <div
            data-testid="segmented-control-live-status"
            className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums"
          >
            Selected: <strong>{activeOption?.label ?? '—'}</strong> ({activeIndex + 1}/
            {config.options.length})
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
