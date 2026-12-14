import React, { useRef, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import { LiquidGlassSurface } from '../design-system/action-sheet';
import {
  ToggleSwitch,
  generateToggleSwitchCssTokens,
  generateToggleSwitchJsx,
  type ToggleSwitchConfig,
  type ToggleSwitchMode,
} from '../design-system/toggle-switch';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface ToggleSwitchStageProps {
  config: ToggleSwitchConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (next: StageBackdropId) => void;
  onModeChange: (mode: ToggleSwitchMode) => void;
  onCheckedChange: (checked: boolean) => void;
}

export const ToggleSwitchStage: React.FC<ToggleSwitchStageProps> = ({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onCheckedChange,
}) => {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const [surfaceStyle, setSurfaceStyle] = useState<'row' | 'zoom'>('row');
  const [codeTab, setCodeTab] = useState<'jsx' | 'css'>('jsx');
  const [copied, setCopied] = useState(false);

  const isDark = config.mode === 'dark';
  const codeOutput =
    codeTab === 'jsx'
      ? generateToggleSwitchJsx(config)
      : generateToggleSwitchCssTokens(config);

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
            aria-label="Toggle stage presentation"
            className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7EE] bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setSurfaceStyle('row')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                surfaceStyle === 'row'
                  ? 'bg-[#111318] text-white'
                  : 'text-[#5B6170] hover:text-[#111318]'
              }`}
            >
              Glass Row
            </button>
            <button
              type="button"
              onClick={() => setSurfaceStyle('zoom')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                surfaceStyle === 'zoom'
                  ? 'bg-[#111318] text-white'
                  : 'text-[#5B6170] hover:text-[#111318]'
              }`}
            >
              2× Optical
            </button>
          </div>

          <div
            role="group"
            aria-label="Toggle Switch appearance mode"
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
        data-testid="toggle-switch-stage"
        className="relative flex min-h-[420px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#E4E7EE] bg-white px-4 pb-16 pt-10 sm:min-h-[460px]"
      >
        <div ref={backdropRef} className="absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex w-full max-w-full flex-col items-center justify-center">
          {surfaceStyle === 'row' ? (
            <LiquidGlassSurface
              cornerRadius={26}
              mode={config.mode}
              backdropRef={backdropRef}
              backdropRevision={backdrop}
              className="w-full max-w-[360px]"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <div
                    className="font-sf-pro text-[17px] leading-[22px] tracking-[-0.43px]"
                    style={{ color: isDark ? '#FFFFFF' : '#1A1A1A' }}
                  >
                    Live Refraction
                  </div>
                  <div
                    className="mt-0.5 font-sf-pro text-[13px] leading-[18px]"
                    style={{ color: isDark ? 'rgba(255,255,255,0.6)' : '#727272' }}
                  >
                    {config.enabled
                      ? config.checked
                        ? 'Enabled · Optical lens active'
                        : 'Disabled · Standard fill'
                      : 'Control locked (Is Enabled = False)'}
                  </div>
                </div>

                <ToggleSwitch
                  checked={config.checked}
                  onChange={onCheckedChange}
                  disabled={!config.enabled}
                  mode={config.mode}
                  state={config.state}
                  showAxLabel={config.showAxLabel}
                  accent={config.accent}
                  glass={config.glass}
                  backdropRef={backdropRef}
                  backdropRevision={backdrop}
                  ariaLabel="Live Refraction"
                />
              </div>
            </LiquidGlassSurface>
          ) : (
            <div className="flex flex-col items-center gap-6">
              <div
                className="flex items-center justify-center rounded-3xl px-12 py-10 shadow-lg backdrop-blur-md"
                style={{
                  backgroundColor: isDark ? 'rgba(28, 28, 30, 0.85)' : 'rgba(255, 255, 255, 0.82)',
                }}
              >
                <div style={{ transform: 'scale(2)', transformOrigin: 'center' }}>
                  <ToggleSwitch
                    checked={config.checked}
                    onChange={onCheckedChange}
                    disabled={!config.enabled}
                    mode={config.mode}
                    state={config.state}
                    showAxLabel={config.showAxLabel}
                    accent={config.accent}
                    glass={config.glass}
                    backdropRef={backdropRef}
                    backdropRevision={backdrop}
                    ariaLabel="Toggle Switch zoomed preview"
                  />
                </div>
              </div>
              <div className="rounded-md bg-white/85 px-2.5 py-1 font-mono text-[11px] text-[#3B404E] backdrop-blur-md">
                2× magnification · 64×28 track · 38×24 knob
              </div>
            </div>
          )}
        </div>

        {/* Bottom Utility Strip */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4">
          <div className="rounded-md bg-white/85 px-2.5 py-1 text-xs font-medium text-[#3B404E] backdrop-blur-md">
            Click, press &amp; hold, or swipe the capsule to inspect <span className="font-mono">backdrop-filter</span> lens
          </div>

          <div
            data-testid="toggle-live-status"
            className="rounded-md bg-[#111318]/90 px-2.5 py-1 font-mono text-xs text-white backdrop-blur-md"
          >
            {config.checked ? 'Is On: True' : 'Is On: False'}
            {!config.enabled ? ' · Disabled' : ''}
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
