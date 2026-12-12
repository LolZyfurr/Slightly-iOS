import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  BUTTON_SIZE_METRICS,
  Button,
  FIGMA_BUTTON_ARCHETYPES,
  generateButtonCssTokens,
  generateButtonJsx,
  isGlassButtonStyle,
  type ButtonArchetypePresetId,
  type ButtonConfig,
  type ButtonMode,
} from '../design-system/button';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface ButtonStageProps {
  config: ButtonConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: ButtonMode) => void;
  onApplyArchetype: (presetId: ButtonArchetypePresetId) => void;
}

export function ButtonStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onApplyArchetype,
}: ButtonStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const [pressCount, setPressCount] = useState(0);
  const [lastPressedLabel, setLastPressedLabel] = useState<string>('Ready');
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const metrics = BUTTON_SIZE_METRICS[config.size];
  const isDark = config.mode === 'dark';
  const usesGlass = isGlassButtonStyle(config.buttonStyle);

  const tsxCode = useMemo(() => generateButtonJsx(config), [config]);
  const cssCode = useMemo(() => generateButtonCssTokens(config), [config]);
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

  const activeCustomIcon =
    config.iconSource === 'custom' && config.customIcon?.trim()
      ? config.customIcon
      : undefined;

  const handleHeroPress = () => {
    setPressCount((c) => c + 1);
    setLastPressedLabel(
      config.labelStyle === 'icon-only'
        ? activeCustomIcon
          ? 'Custom Icon'
          : `Symbol (${config.symbol})`
        : config.label
    );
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
          aria-label="Button appearance mode"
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
        data-testid="button-stage"
        className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div ref={backdropRef} className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        {/* Interactive Center Showcase */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 p-6 sm:p-10">
          {usesGlass ? (
            <div className="flex w-full max-w-[440px] flex-col items-center justify-center gap-3 py-4">
              <Button
                label={config.label}
                symbol={config.symbol}
                customIcon={activeCustomIcon}
                buttonStyle={config.buttonStyle}
                size={config.size}
                labelStyle={config.labelStyle}
                mode={config.mode}
                accent={config.accent}
                destructive={config.destructive}
                disabled={!config.enabled}
                fullWidth={config.fullWidth}
                glass={config.glass}
                backdropRef={backdropRef}
                backdropRevision={`${backdrop}-${config.mode}-${config.accent}-${config.destructive}`}
                onClick={handleHeroPress}
              />
            </div>
          ) : (
            <div
              className={`flex w-full max-w-[440px] flex-col items-center gap-4 rounded-[26px] border p-6 shadow-lg transition-colors sm:p-8 ${
                isDark
                  ? 'border-white/12 bg-[#16181E]/95'
                  : 'border-black/6 bg-white/95'
              }`}
            >
              <Button
                label={config.label}
                symbol={config.symbol}
                customIcon={activeCustomIcon}
                buttonStyle={config.buttonStyle}
                size={config.size}
                labelStyle={config.labelStyle}
                mode={config.mode}
                accent={config.accent}
                destructive={config.destructive}
                disabled={!config.enabled}
                fullWidth={config.fullWidth}
                onClick={handleHeroPress}
              />
              <div
                className={`flex w-full items-center justify-between font-mono text-[11px] tabular-nums ${
                  isDark ? 'text-white/50' : 'text-[#667085]'
                }`}
              >
                <span>Content Area Container</span>
                <span>
                  H:{metrics.height}px · {metrics.fontSize}/{metrics.lineHeight}px
                </span>
              </div>
            </div>
          )}

          {/* Exported Figma Trio Quick Switch */}
          <div
            className={`grid w-full max-w-[600px] gap-2.5 rounded-2xl border p-3.5 backdrop-blur-md sm:grid-cols-3 ${
              isDark
                ? 'border-white/15 bg-[#12141A]/75 text-white'
                : 'border-black/8 bg-white/80 text-[#111318]'
            }`}
          >
            {(
              [
                { id: 'glass-text', subtitle: '61:964 · 50px Pill' },
                { id: 'glass-symbol', subtitle: '61:955 · 50×50 Orb' },
                { id: 'content-area', subtitle: '61:951 · 28px Small' },
              ] as { id: ButtonArchetypePresetId; subtitle: string }[]
            ).map((item) => {
              const preset = FIGMA_BUTTON_ARCHETYPES[item.id];
              return (
                <div
                  key={item.id}
                  className={`flex flex-col items-center justify-between gap-2.5 rounded-xl border p-3 ${
                    isDark
                      ? 'border-white/10 bg-white/[0.04]'
                      : 'border-black/6 bg-white/70'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-[11px] font-semibold">{preset.name}</div>
                    <div
                      className={`font-mono text-[10px] tabular-nums ${
                        isDark ? 'text-white/55' : 'text-[#667085]'
                      }`}
                    >
                      {item.subtitle}
                    </div>
                  </div>
                  <Button
                    label={preset.patch.label ?? 'Label'}
                    symbol={preset.patch.symbol ?? 'check'}
                    buttonStyle={preset.patch.buttonStyle ?? 'glass-prominent'}
                    size={preset.patch.size ?? 'large'}
                    labelStyle={preset.patch.labelStyle ?? 'title-only'}
                    mode={config.mode}
                    accent={config.accent}
                    glass={config.glass}
                    backdropRef={backdropRef}
                    backdropRevision={`${backdrop}-${config.mode}`}
                    ariaLabel={`Apply ${preset.name} preset`}
                    onClick={() => onApplyArchetype(item.id)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Status Readout */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Click any Figma preset card below to load its exact node geometry
          </div>
          <div
            data-testid="button-live-status"
            className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums"
          >
            {config.buttonStyle} · {metrics.height}px · {lastPressedLabel} ({pressCount})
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
