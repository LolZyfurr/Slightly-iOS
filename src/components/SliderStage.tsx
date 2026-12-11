import React, { useRef, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import { LiquidGlassSurface } from '../design-system/action-sheet';
import {
  Slider,
  generateSliderCssTokens,
  generateSliderJsx,
  type SliderConfig,
  type SliderMode,
} from '../design-system/slider';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface SliderStageProps {
  config: SliderConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (next: StageBackdropId) => void;
  onModeChange: (mode: SliderMode) => void;
  onValueChange: (value: number) => void;
}

const VALUE_PRESETS = [0, 25, 50, 75, 100] as const;

export const SliderStage: React.FC<SliderStageProps> = ({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onValueChange,
}) => {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const [surfaceStyle, setSurfaceStyle] = useState<'card' | 'bare'>('card');
  const [codeTab, setCodeTab] = useState<'jsx' | 'css'>('jsx');
  const [copied, setCopied] = useState(false);

  const isDark = config.mode === 'dark';
  const codeOutput =
    codeTab === 'jsx' ? generateSliderJsx(config) : generateSliderCssTokens(config);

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
            aria-label="Stage container surface"
            className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7EE] bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setSurfaceStyle('card')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                surfaceStyle === 'card'
                  ? 'bg-[#111318] text-white'
                  : 'text-[#5B6170] hover:text-[#111318]'
              }`}
            >
              Glass Sheet
            </button>
            <button
              type="button"
              onClick={() => setSurfaceStyle('bare')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                surfaceStyle === 'bare'
                  ? 'bg-[#111318] text-white'
                  : 'text-[#5B6170] hover:text-[#111318]'
              }`}
            >
              Standalone
            </button>
          </div>

          <div
            role="group"
            aria-label="Slider appearance mode"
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
        </div>
      </div>

      {/* Live Optical Refraction Stage */}
      <div
        data-testid="slider-stage"
        className="relative flex min-h-[420px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#E4E7EE] bg-white px-4 pb-16 pt-10 sm:min-h-[460px]"
      >
        <div ref={backdropRef} className="absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex w-full max-w-full flex-col items-center justify-center">
          {surfaceStyle === 'card' ? (
            <LiquidGlassSurface
              cornerRadius={28}
              mode={config.mode}
              backdropRef={backdropRef}
              backdropRevision={backdrop}
              className="max-w-full"
            >
              <div className="flex flex-col py-3">
                <div className="flex items-center justify-between px-4 pb-2">
                  <span
                    className="font-sf-pro text-sm font-semibold"
                    style={{ color: isDark ? '#FFFFFF' : '#1A1A1A' }}
                  >
                    Display Level
                  </span>
                  <span
                    data-testid="slider-live-value"
                    className="font-mono text-xs tabular-nums"
                    style={{ color: isDark ? 'rgba(255,255,255,0.68)' : 'rgba(26,26,26,0.62)' }}
                  >
                    {config.value}%
                  </span>
                </div>

                <Slider
                  value={config.value}
                  onChange={onValueChange}
                  min={config.min}
                  max={config.max}
                  step={config.step}
                  mode={config.mode}
                  width={config.width}
                  state={config.state}
                  showTicks={config.showTicks}
                  tickCount={config.tickCount}
                  snapToTicks={config.snapToTicks}
                  showSymbols={config.showSymbols}
                  symbolPreset={config.symbolPreset}
                  showSeparator={config.showSeparator}
                  accent={config.accent}
                  disabled={config.disabled}
                  glass={config.glass}
                  backdropRef={backdropRef}
                  backdropRevision={backdrop}
                  ariaLabel="Display level"
                />
              </div>
            </LiquidGlassSurface>
          ) : (
            <div
              className={`max-w-full rounded-2xl px-2 py-4 ${
                isDark ? 'bg-[#1C1C1E]/90' : 'bg-white/90'
              } shadow-lg backdrop-blur-md`}
            >
              <Slider
                value={config.value}
                onChange={onValueChange}
                min={config.min}
                max={config.max}
                step={config.step}
                mode={config.mode}
                width={config.width}
                state={config.state}
                showTicks={config.showTicks}
                tickCount={config.tickCount}
                snapToTicks={config.snapToTicks}
                showSymbols={config.showSymbols}
                symbolPreset={config.symbolPreset}
                showSeparator={config.showSeparator}
                accent={config.accent}
                disabled={config.disabled}
                glass={config.glass}
                backdropRef={backdropRef}
                backdropRevision={backdrop}
                ariaLabel="Slider preview"
              />
            </div>
          )}
        </div>

        {/* Bottom Utility Strip: Quick Value Presets */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4">
          <div className="rounded-md bg-white/85 px-2.5 py-1 text-xs font-medium text-[#3B404E] backdrop-blur-md">
            Drag knob to preview live <span className="font-mono">liquidglass.dev</span> active lens
          </div>

          <div
            role="group"
            aria-label="Quick slider values"
            className="pointer-events-auto inline-flex items-center gap-1 rounded-md bg-white/90 p-1 backdrop-blur-md"
          >
            {VALUE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={config.disabled}
                onClick={() => onValueChange(preset)}
                className={`rounded px-2 py-0.5 font-mono text-[11px] tabular-nums transition-colors disabled:opacity-40 ${
                  config.value === preset
                    ? 'bg-[#111318] font-semibold text-white'
                    : 'text-[#4B5262] hover:bg-[#ECEEF2]'
                }`}
              >
                {preset}%
              </button>
            ))}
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
