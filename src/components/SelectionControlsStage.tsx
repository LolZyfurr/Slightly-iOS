import { useMemo, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  Checkbox,
  FIGMA_SELECTION_CONTROLS_DIMENSIONS,
  RadioGroup,
  clampSelectionSpacing,
  generateSelectionControlsCssTokens,
  generateSelectionControlsJsx,
  type SelectionControlMode,
  type SelectionControlsConfig,
} from '../design-system/selection-controls';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface SelectionControlsStageProps {
  config: SelectionControlsConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: SelectionControlMode) => void;
  onKindChange: (kind: SelectionControlsConfig['kind']) => void;
  onToggleCheckbox: (id: string) => void;
  onRadioChange: (nextId: string) => void;
}

const KIND_OPTIONS: readonly { id: SelectionControlsConfig['kind']; label: string; node: string }[] = [
  { id: 'both', label: 'Checkbox + Radio', node: '63:2207 & 63:2217' },
  { id: 'checkbox', label: 'Checkboxes Only', node: '63:2207 · 16×16 r:5.5' },
  { id: 'radio', label: 'Radio Buttons Only', node: '63:2217 · 16×16 dot:4.8' },
];

export function SelectionControlsStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onKindChange,
  onToggleCheckbox,
  onRadioChange,
}: SelectionControlsStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);

  const isDark = config.mode === 'dark';
  const spacing = clampSelectionSpacing(config.spacing);
  const checkedCount = config.checkboxItems.filter((item) => item.checked).length;
  const mixedCount = config.checkboxItems.filter((item) => item.indeterminate).length;
  const selectedRadioLabel =
    config.radioOptions.find((o) => o.id === config.radioValue)?.label ?? config.radioValue;

  const tsxCode = useMemo(() => generateSelectionControlsJsx(config), [config]);
  const cssCode = useMemo(() => generateSelectionControlsCssTokens(config), [config]);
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

        <div
          className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
          role="group"
          aria-label="Selection controls appearance mode"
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

      {/* Main Optical Stage */}
      <div
        data-testid="selection-controls-stage"
        className="relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-4 py-10 sm:px-6">
          {/* Surface Card */}
          <div
            className={`flex w-full max-w-[520px] flex-col gap-5 rounded-2xl border p-6 shadow-md transition-colors ${
              isDark
                ? 'border-white/12 bg-[#16181E]/92 text-white'
                : 'border-black/6 bg-white/94 text-[#111318]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[11px] tabular-nums border-current/10">
              <span className={isDark ? 'text-white/65' : 'text-[#667085]'}>
                Checkboxes &amp; Radio Buttons
              </span>
              <span className={isDark ? 'text-white/65' : 'text-[#667085]'}>
                16×16px · {spacing}px spacing · accent:{config.accent}
              </span>
            </div>

            <div
              className={`grid gap-6 ${
                config.kind === 'both' ? 'sm:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {(config.kind === 'both' || config.kind === 'checkbox') && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold tracking-wide uppercase ${
                        isDark ? 'text-white/55' : 'text-[#667085]'
                      }`}
                    >
                      Checkboxes · 63:2207
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isDark ? 'text-white/55' : 'text-[#667085]'
                      }`}
                    >
                      {checkedCount}/{config.checkboxItems.length}
                      {mixedCount > 0 ? ` (${mixedCount} mixed)` : ''}
                    </span>
                  </div>

                  <div className="flex flex-col items-start gap-2.5">
                    {config.checkboxItems.map((item) => (
                      <Checkbox
                        key={item.id}
                        label={item.label}
                        checked={Boolean(item.checked)}
                        indeterminate={Boolean(item.indeterminate)}
                        disabled={config.disabled || Boolean(item.disabled)}
                        mode={config.mode}
                        accent={config.accent}
                        active={config.active}
                        spacing={spacing}
                        onChange={() => onToggleCheckbox(item.id)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {(config.kind === 'both' || config.kind === 'radio') && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold tracking-wide uppercase ${
                        isDark ? 'text-white/55' : 'text-[#667085]'
                      }`}
                    >
                      Radio Group · 63:2217
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isDark ? 'text-white/55' : 'text-[#667085]'
                      }`}
                    >
                      {config.radioOrientation}
                    </span>
                  </div>

                  <RadioGroup
                    value={config.radioValue}
                    onChange={(nextId) => onRadioChange(nextId)}
                    options={config.radioOptions}
                    orientation={config.radioOrientation}
                    mode={config.mode}
                    accent={config.accent}
                    active={config.active}
                    spacing={spacing}
                    disabled={config.disabled}
                    ariaLabel="Surface material radio group"
                  />
                </div>
              )}
            </div>

            <div
              className={`flex flex-wrap items-center justify-between gap-3 border-t pt-3 font-mono text-[11px] tabular-nums ${
                isDark ? 'border-white/10 text-white/55' : 'border-black/6 text-[#667085]'
              }`}
            >
              <span>
                Check r:{FIGMA_SELECTION_CONTROLS_DIMENSIONS.checkboxRadius}px · Glyph 9.31×8.93px
              </span>
              <span>
                Radio dot:{FIGMA_SELECTION_CONTROLS_DIMENSIONS.radioDotSize}px · SF Pro 13/16px
              </span>
            </div>
          </div>

          {/* 3-Mode Layout Switcher */}
          <div
            className={`grid w-full max-w-[540px] grid-cols-1 gap-1.5 rounded-xl border p-1.5 backdrop-blur-md sm:grid-cols-3 ${
              isDark
                ? 'border-white/15 bg-[#12141A]/75'
                : 'border-black/8 bg-white/88'
            }`}
          >
            {KIND_OPTIONS.map((opt) => {
              const active = config.kind === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onKindChange(opt.id)}
                  className={`flex flex-col items-start rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                    active
                      ? isDark
                        ? 'bg-white text-[#111318]'
                        : 'bg-[#111318] text-white'
                      : isDark
                        ? 'text-white/75 hover:bg-white/10 hover:text-white'
                        : 'text-[#344054] hover:bg-black/5 hover:text-[#111318]'
                  }`}
                >
                  <span className="text-[11px] font-semibold">{opt.label}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active
                        ? isDark
                          ? 'text-[#4B5565]'
                          : 'text-white/75'
                        : isDark
                          ? 'text-white/50'
                          : 'text-[#667085]'
                    }`}
                  >
                    {opt.node}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Status Readout */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Toggle checkboxes (including Mixed) or rove radio choices with Arrow keys
          </div>
          <div
            data-testid="selection-controls-live-status"
            className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums"
          >
            {checkedCount} checked{mixedCount > 0 ? `, ${mixedCount} mixed` : ''} · radio:{' '}
            &ldquo;{selectedRadioLabel}&rdquo;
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
