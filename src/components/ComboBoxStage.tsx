import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  ComboBox,
  FIGMA_COMBO_BOX_DIMENSIONS,
  clampComboBoxWidth,
  generateComboBoxCssTokens,
  generateComboBoxJsx,
  type ComboBoxConfig,
  type ComboBoxMode,
} from '../design-system/combo-box';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface ComboBoxStageProps {
  config: ComboBoxConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: ComboBoxMode) => void;
  onValueChange: (nextValue: string) => void;
  onWidthChange: (nextWidth: number) => void;
}

const WIDTH_PRESETS = [
  { width: 100, label: '100px · Figma 63:1669' },
  { width: 180, label: '180px · Compact Form' },
  { width: 240, label: '240px · Wide Field' },
] as const;

export function ComboBoxStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onValueChange,
  onWidthChange,
}: ComboBoxStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const isDark = config.mode === 'dark';
  const resolvedWidth = clampComboBoxWidth(config.width);
  const tsxCode = useMemo(() => generateComboBoxJsx(config), [config]);
  const cssCode = useMemo(() => generateComboBoxCssTokens(config), [config]);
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
          aria-label="Combo box appearance mode"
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
        data-testid="combo-box-stage"
        className="relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div ref={backdropRef} className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        {/* Center Interactive Specimen */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-between gap-32 px-6 pt-12 pb-6">
          <div
            className={`flex w-full max-w-[460px] flex-col items-center gap-5 rounded-2xl border p-6 shadow-md transition-colors ${
              isDark
                ? 'border-white/12 bg-[#16181E]/92 text-white'
                : 'border-black/6 bg-white/92 text-[#111318]'
            }`}
          >
            <div className="flex w-full items-center justify-between gap-4">
              <span
                className={`text-xs font-medium ${
                  isDark ? 'text-white/75' : 'text-[#344054]'
                }`}
              >
                Preset Format
              </span>

              <ComboBox
                value={config.value}
                onChange={onValueChange}
                options={config.options}
                placeholder={config.placeholder}
                showText={config.showText}
                mode={config.mode}
                width={config.width}
                menuSurface={config.menuSurface}
                filterable={config.filterable}
                allowCustomValue={config.allowCustomValue}
                disabled={config.disabled}
                glass={config.glass}
                backdropRef={backdropRef}
                backdropRevision={`${backdrop}-${config.mode}-${config.menuSurface}`}
                ariaLabel="Preset format combo box"
              />
            </div>

            <div
              className={`flex w-full items-center justify-between border-t pt-3 font-mono text-[11px] tabular-nums ${
                isDark ? 'border-white/10 text-white/55' : 'border-black/6 text-[#667085]'
              }`}
            >
              <span>
                {resolvedWidth}×{FIGMA_COMBO_BOX_DIMENSIONS.height}px · r:
                {FIGMA_COMBO_BOX_DIMENSIONS.borderRadius}px
              </span>
              <span>
                Btn {FIGMA_COMBO_BOX_DIMENSIONS.buttonWidth}×
                {FIGMA_COMBO_BOX_DIMENSIONS.buttonHeight}px · r:
                {FIGMA_COMBO_BOX_DIMENSIONS.buttonRadius}px
              </span>
            </div>
          </div>

          {/* Width Quick Switch */}
          <div
            className={`flex flex-wrap items-center justify-center gap-1.5 rounded-xl border p-1.5 backdrop-blur-md ${
              isDark
                ? 'border-white/15 bg-[#12141A]/75'
                : 'border-black/8 bg-white/85'
            }`}
          >
            {WIDTH_PRESETS.map((preset) => {
              const active = resolvedWidth === preset.width;
              return (
                <button
                  key={preset.width}
                  type="button"
                  onClick={() => onWidthChange(preset.width)}
                  className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] tabular-nums transition-colors ${
                    active
                      ? isDark
                        ? 'bg-white text-[#111318] font-semibold'
                        : 'bg-[#111318] text-white font-semibold'
                      : isDark
                        ? 'text-white/70 hover:text-white'
                        : 'text-[#4B5565] hover:text-[#111318]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Status Readout */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Type to filter or click the 24×20px chevron button to open options
          </div>
          <div
            data-testid="combo-box-live-status"
            className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums"
          >
            {resolvedWidth}×24px · {config.menuSurface} · &ldquo;{config.value || '(empty)'}&rdquo; (
            {config.options.length} opts)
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
