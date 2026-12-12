import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  FIGMA_TEXT_FIELD_ARCHETYPES,
  TEXT_FIELD_VARIANT_METRICS,
  TextField,
  clampTextFieldWidth,
  generateTextFieldCssTokens,
  generateTextFieldJsx,
  resolveTextFieldContainerHeight,
  type TextFieldConfig,
  type TextFieldMode,
  type TextFieldVariant,
} from '../design-system/text-field';
import { LiquidGlassSurface, FIGMA_GLASS_DEFAULTS } from '../design-system/action-sheet';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface TextFieldStageProps {
  config: TextFieldConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: TextFieldMode) => void;
  onApplyArchetype: (variant: TextFieldVariant) => void;
  onValueChange: (nextValue: string) => void;
  onSecondaryValueChange: (nextValue: string) => void;
  lastActionNote: string;
  onActionNote: (note: string) => void;
}

const ARCHETYPE_ORDER: readonly TextFieldVariant[] = ['grouped', 'list-row', 'compact'];

export function TextFieldStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onApplyArchetype,
  onValueChange,
  onSecondaryValueChange,
  lastActionNote,
  onActionNote,
}: TextFieldStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const isDark = config.mode === 'dark';
  const metrics = TEXT_FIELD_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampTextFieldWidth(config.width, config.variant);
  const resolvedHeight =
    config.variant === 'grouped'
      ? resolveTextFieldContainerHeight('grouped', config.secondField ? 2 : 1)
      : metrics.rowHeight;

  const tsxCode = useMemo(() => generateTextFieldJsx(config), [config]);
  const cssCode = useMemo(() => generateTextFieldCssTokens(config), [config]);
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
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5" data-testid="text-field-stage">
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
          aria-label="Text field appearance mode"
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

      {/* Main Preview Stage */}
      <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EE] bg-white shadow-xs">
        <div className="relative flex min-h-[380px] w-full flex-col items-center justify-center overflow-hidden p-6 sm:p-10">
          <div ref={backdropRef} className="pointer-events-none absolute inset-0">
            <StageBackdropLayer backdrop={backdrop} />
          </div>

          {/* Quick Variant Switcher */}
          <div
            role="group"
            aria-label="Text field archetype"
            className="relative z-10 mb-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-white/30 bg-white/80 p-1 shadow-xs backdrop-blur-md"
          >
            {ARCHETYPE_ORDER.map((id) => {
              const preset = FIGMA_TEXT_FIELD_ARCHETYPES[id];
              const isSelected = config.variant === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onApplyArchetype(id)}
                  aria-pressed={isSelected}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#111318] text-white'
                      : 'text-[#344054] hover:bg-black/5 hover:text-[#111318]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Interactive Surface Host */}
          <div className="relative z-10 flex w-full max-w-[490px] items-center justify-center">
            {config.variant === 'compact' ? (
              <div
                className={`flex max-w-full items-center justify-center rounded-2xl border px-10 py-8 shadow-lg backdrop-blur-md ${
                  isDark
                    ? 'border-white/15 bg-[#1C1C1E]/90'
                    : 'border-black/10 bg-[#F5F6F8]/95'
                }`}
              >
                <TextField
                  variant={config.variant}
                  mode={config.mode}
                  width={config.width}
                  value={config.value}
                  onChange={(next) => {
                    onValueChange(next);
                    onActionNote(next ? `Value: "${next}"` : 'Cleared');
                  }}
                  placeholder={config.placeholder}
                  showText={config.showText}
                  showClearButton={config.showClearButton}
                  secure={config.secure}
                  disabled={config.disabled}
                  onSubmit={(val) => onActionNote(`Submitted "${val || '(empty)'}"`)}
                />
              </div>
            ) : (
              <LiquidGlassSurface
                cornerRadius={30}
                mode={config.mode}
                glass={FIGMA_GLASS_DEFAULTS}
                backdropRef={backdropRef}
                backdropRevision={`${backdrop}-${config.mode}-${config.variant}`}
                className="max-w-full"
              >
                <div className="flex max-w-full flex-col items-center justify-center px-4 py-7 sm:px-8">
                  <TextField
                    variant={config.variant}
                    mode={config.mode}
                    width={config.width}
                    value={config.value}
                    onChange={(next) => {
                      onValueChange(next);
                      onActionNote(next ? `Row 1: "${next}"` : 'Row 1 cleared');
                    }}
                    placeholder={config.placeholder}
                    secondField={config.secondField}
                    secondaryValue={config.secondaryValue}
                    onSecondaryChange={(next) => {
                      onSecondaryValueChange(next);
                      onActionNote(next ? `Row 2: "${next}"` : 'Row 2 cleared');
                    }}
                    secondaryPlaceholder={config.secondaryPlaceholder}
                    showTopSeparator={config.showTopSeparator}
                    showClearButton={config.showClearButton}
                    secure={config.secure}
                    disabled={config.disabled}
                    onSubmit={(val) => onActionNote(`Submitted "${val || '(empty)'}"`)}
                  />
                </div>
              </LiquidGlassSurface>
            )}
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEEF2] bg-white px-4 py-2.5 text-xs text-[#5B6170]">
          <span>{lastActionNote}</span>
          <span className="font-mono text-[11px] tabular-nums">
            Figma {metrics.figmaNodeId} · {resolvedWidth}×{resolvedHeight}px · r:{metrics.cornerRadius}
            px
          </span>
        </div>
      </div>

      {/* Live Code Output */}
      <section
        aria-label="Live code output"
        className="overflow-hidden rounded-2xl border border-[#E5E7EE] bg-white"
      >
        <div className="flex items-center justify-between border-b border-[#EEF0F5] px-4 py-2.5">
          <div role="tablist" aria-label="Export format" className="flex items-center gap-4">
            <button
              type="button"
              role="tab"
              aria-selected={codeTab === 'tsx'}
              onClick={() => setCodeTab('tsx')}
              className={`relative py-1 text-xs font-semibold transition-colors ${
                codeTab === 'tsx' ? 'text-[#111318]' : 'text-[#667085] hover:text-[#111318]'
              }`}
            >
              React TSX
              {codeTab === 'tsx' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[11px] h-[2px] bg-[#111318]"
                />
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={codeTab === 'css'}
              onClick={() => setCodeTab('css')}
              className={`relative py-1 text-xs font-semibold transition-colors ${
                codeTab === 'css' ? 'text-[#111318]' : 'text-[#667085] hover:text-[#111318]'
              }`}
            >
              CSS Tokens
              {codeTab === 'css' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[11px] h-[2px] bg-[#111318]"
                />
              )}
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
