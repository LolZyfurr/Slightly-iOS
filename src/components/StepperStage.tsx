import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  FIGMA_STEPPER_ARCHETYPES,
  STEPPER_VARIANT_METRICS,
  Stepper,
  clampStepperWidth,
  generateStepperCssTokens,
  generateStepperJsx,
  type StepperArchetypePresetId,
  type StepperConfig,
  type StepperMode,
} from '../design-system/stepper';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface StepperStageProps {
  config: StepperConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: StepperMode) => void;
  onValueChange: (nextValue: number) => void;
  onApplyArchetype: (presetId: StepperArchetypePresetId) => void;
}

const ARCHETYPE_ORDER: readonly StepperArchetypePresetId[] = [
  'pill',
  'inside-field',
  'outside-field',
  'no-field',
];

export function StepperStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onValueChange,
  onApplyArchetype,
}: StepperStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const isDark = config.mode === 'dark';
  const metrics = STEPPER_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampStepperWidth(config.width, config.variant);
  const usesGlass = config.variant === 'pill' && config.surface === 'glass';

  const tsxCode = useMemo(() => generateStepperJsx(config), [config]);
  const cssCode = useMemo(() => generateStepperCssTokens(config), [config]);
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
          aria-label="Stepper appearance mode"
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
        data-testid="stepper-stage"
        className="relative flex min-h-[450px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div ref={backdropRef} className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        {/* Center Interactive Specimen */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-4 py-10 sm:px-6">
          <div className="flex max-w-full flex-col items-center gap-5">
            {usesGlass ? (
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-4">
                  {config.showExternalValue && (
                    <span
                      className={`rounded-xl px-3 py-1.5 font-mono text-sm font-semibold tabular-nums shadow-xs backdrop-blur-md ${
                        isDark
                          ? 'bg-[#16181E]/80 text-white'
                          : 'bg-white/88 text-[#111318]'
                      }`}
                    >
                      {config.value}
                    </span>
                  )}
                  <Stepper
                    variant={config.variant}
                    value={config.value}
                    onChange={onValueChange}
                    min={config.min}
                    max={config.max}
                    step={config.step}
                    wraps={config.wraps}
                    editable={config.editable}
                    mode={config.mode}
                    surface={config.surface}
                    width={resolvedWidth}
                    disabled={config.disabled}
                    glass={config.glass}
                    backdropRef={backdropRef}
                    backdropRevision={`${backdrop}-${config.mode}-${config.variant}-${resolvedWidth}-${config.surface}`}
                    ariaLabel={`${metrics.label} stepper`}
                  />
                </div>
                <span
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] tabular-nums backdrop-blur-md ${
                    isDark ? 'bg-[#14161D]/72 text-white/80' : 'bg-white/82 text-[#344054]'
                  }`}
                >
                  Figma {metrics.figmaNodeId} · {resolvedWidth}×{metrics.height}px · Liquid Glass
                </span>
              </div>
            ) : (
              <div
                className={`flex w-full min-w-[300px] max-w-[420px] flex-col gap-4 rounded-2xl border p-6 shadow-md transition-colors ${
                  isDark
                    ? 'border-white/12 bg-[#16181E]/92 text-white'
                    : 'border-black/6 bg-white/94 text-[#111318]'
                }`}
              >
                <div className="flex items-center justify-between gap-4 font-mono text-[11px] tabular-nums">
                  <span className={isDark ? 'text-white/60' : 'text-[#667085]'}>
                    {metrics.label}
                  </span>
                  <span className={isDark ? 'text-white/60' : 'text-[#667085]'}>
                    Figma {metrics.figmaNodeId}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-6 py-1">
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium">
                      {config.variant === 'pill'
                        ? 'Copy Count'
                        : config.variant === 'no-field'
                          ? 'Layer Z-Index'
                          : 'Corner Radius'}
                    </span>
                    {config.showExternalValue && (
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isDark ? 'text-white/55' : 'text-[#667085]'
                        }`}
                      >
                        Current value: {config.value} (step {config.step})
                      </span>
                    )}
                  </div>

                  <Stepper
                    variant={config.variant}
                    value={config.value}
                    onChange={onValueChange}
                    min={config.min}
                    max={config.max}
                    step={config.step}
                    wraps={config.wraps}
                    editable={config.editable}
                    mode={config.mode}
                    surface={config.surface}
                    width={resolvedWidth}
                    disabled={config.disabled}
                    glass={config.glass}
                    backdropRef={backdropRef}
                    backdropRevision={`${backdrop}-${config.mode}-${config.variant}-${resolvedWidth}`}
                    ariaLabel={`${metrics.label} stepper`}
                  />
                </div>

                <div
                  className={`flex items-center justify-between gap-4 border-t pt-3 font-mono text-[11px] tabular-nums ${
                    isDark ? 'border-white/10 text-white/55' : 'border-black/6 text-[#667085]'
                  }`}
                >
                  <span>
                    {resolvedWidth}×{metrics.height}px · r:{metrics.cornerRadius}px
                  </span>
                  <span>
                    Sep {metrics.separatorSize} · {metrics.fontSize}px SF Pro
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 4-Variant Figma Archetype Switcher */}
          <div
            className={`grid w-full max-w-[660px] grid-cols-2 gap-1.5 rounded-xl border p-1.5 backdrop-blur-md sm:grid-cols-4 ${
              isDark
                ? 'border-white/15 bg-[#12141A]/75'
                : 'border-black/8 bg-white/88'
            }`}
          >
            {ARCHETYPE_ORDER.map((presetId) => {
              const preset = FIGMA_STEPPER_ARCHETYPES[presetId];
              const m = STEPPER_VARIANT_METRICS[presetId];
              const active = config.variant === presetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyArchetype(preset.id)}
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
                  <span className="text-[11px] font-semibold">{preset.label}</span>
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
                    {preset.figmaNodeId} · {m.defaultWidth}×{m.height}px
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Status Readout */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Click or hold − / + buttons, or use ArrowUp / ArrowDown keys
          </div>
          <div
            data-testid="stepper-live-status"
            className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums"
          >
            {config.variant} · val={config.value} · [{config.min}..{config.max}] · step {config.step}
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
