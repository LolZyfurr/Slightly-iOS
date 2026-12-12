import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Moon, Play, RotateCcw, Sun } from 'lucide-react';
import {
  ProgressBar,
  clampProgressWidth,
  generateProgressBarCssTokens,
  generateProgressBarJsx,
  progressToPercent,
  type ProgressBarConfig,
  type ProgressBarMode,
} from '../design-system/progress-bar';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface ProgressBarStageProps {
  config: ProgressBarConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: ProgressBarMode) => void;
  onValueChange: (value: number) => void;
}

export function ProgressBarStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onValueChange,
}: ProgressBarStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const [simulating, setSimulating] = useState(false);

  const isDark = config.mode === 'dark';
  const resolvedWidth = clampProgressWidth(config.width);
  const percent = progressToPercent(config.value, config.max);

  useEffect(() => {
    if (!simulating) return;
    const timer = window.setInterval(() => {
      onValueChange(
        config.value >= config.max
          ? config.max
          : Math.min(config.max, config.value + Math.max(1, Math.round(config.max * 0.08)))
      );
      if (config.value >= config.max) setSimulating(false);
    }, 240);
    return () => window.clearInterval(timer);
  }, [simulating, config.value, config.max, onValueChange]);

  const tsxCode = useMemo(() => generateProgressBarJsx(config), [config]);
  const cssCode = useMemo(() => generateProgressBarCssTokens(config), [config]);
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
          aria-label="Progress bar appearance mode"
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
        data-testid="progress-bar-stage"
        className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10 sm:px-6">
          <div
            className={`flex max-w-full flex-col items-center rounded-2xl border p-4 shadow-md backdrop-blur-xl transition-colors ${
              isDark
                ? 'border-white/14 bg-[#16181E]/88 text-white'
                : 'border-black/6 bg-white/92 text-[#111318]'
            }`}
          >
            <ProgressBar
              value={config.value}
              max={config.max}
              indeterminate={config.indeterminate}
              showLabel={config.showLabel}
              label={config.label}
              showPercent={config.showPercent}
              accent={config.accent}
              mode={config.mode}
              width={resolvedWidth}
            />
          </div>

          <div
            className={`inline-flex flex-wrap items-center gap-2 rounded-xl border p-1.5 backdrop-blur-md ${
              isDark ? 'border-white/15 bg-[#12141A]/75' : 'border-black/8 bg-white/88'
            }`}
          >
            <button
              type="button"
              disabled={config.indeterminate}
              onClick={() => {
                if (config.value >= config.max) onValueChange(0);
                setSimulating((s) => !s);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-40 ${
                isDark
                  ? 'bg-white text-[#111318]'
                  : 'bg-[#111318] text-white'
              }`}
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              {simulating ? 'Pause Fill' : 'Simulate Upload'}
            </button>
            <button
              type="button"
              disabled={config.indeterminate}
              onClick={() => {
                setSimulating(false);
                onValueChange(0);
              }}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-40 ${
                isDark
                  ? 'text-white/80 hover:bg-white/10'
                  : 'text-[#344054] hover:bg-black/5'
              }`}
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset 0%
            </button>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            4px track pill · 6px minimum visible fill cap
          </div>
          <div className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums">
            {config.indeterminate ? 'indeterminate' : `${Math.round(percent)}%`} · {resolvedWidth}px ·{' '}
            {config.accent}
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
