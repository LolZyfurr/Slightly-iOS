import { useMemo, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  SPINNER_SIZE_METRICS,
  Spinner,
  generateSpinnerCssTokens,
  generateSpinnerJsx,
  type SpinnerConfig,
  type SpinnerMode,
  type SpinnerSize,
} from '../design-system/spinner';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface SpinnerStageProps {
  config: SpinnerConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: SpinnerMode) => void;
  onSizeChange: (size: SpinnerSize) => void;
}

const SIZE_ORDER: readonly SpinnerSize[] = ['small', 'medium', 'large'];

export function SpinnerStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onSizeChange,
}: SpinnerStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);

  const isDark = config.mode === 'dark';
  const metrics = SPINNER_SIZE_METRICS[config.size];

  const tsxCode = useMemo(() => generateSpinnerJsx(config), [config]);
  const cssCode = useMemo(() => generateSpinnerCssTokens(config), [config]);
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
          aria-label="Spinner appearance mode"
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
        data-testid="spinner-stage"
        className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10 sm:px-6">
          <div
            className={`flex min-w-[260px] flex-col items-center gap-5 rounded-2xl border px-10 py-8 shadow-md backdrop-blur-xl transition-colors ${
              isDark
                ? 'border-white/14 bg-[#16181E]/86 text-white'
                : 'border-black/6 bg-white/90 text-[#111318]'
            }`}
          >
            <Spinner
              size={config.size}
              showLabel={config.showLabel}
              label={config.label}
              mode={config.mode}
              paused={config.paused}
              color={config.useCustomColor ? config.customColor : undefined}
            />

            <div className="font-mono text-[11px] opacity-65 tabular-nums">
              {metrics.boxSize}×{metrics.boxSize}px · {metrics.bladeWidth}×{metrics.bladeLength}px blades
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1 rounded-xl border p-1 backdrop-blur-md ${
              isDark ? 'border-white/15 bg-[#12141A]/75' : 'border-black/8 bg-white/88'
            }`}
            role="group"
            aria-label="Spinner sizes"
          >
            {SIZE_ORDER.map((sz) => {
              const active = config.size === sz;
              const m = SPINNER_SIZE_METRICS[sz];
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onSizeChange(sz)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? isDark
                        ? 'bg-white text-[#111318]'
                        : 'bg-[#111318] text-white'
                      : isDark
                        ? 'text-white/75 hover:bg-white/10'
                        : 'text-[#344054] hover:bg-black/5'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            8 radial blades · 0.8s steps(8, end) infinite
          </div>
          <div className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums">
            {config.size} · {metrics.boxSize}px · {config.paused ? 'paused' : 'active'}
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
