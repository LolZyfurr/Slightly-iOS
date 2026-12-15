import { useMemo, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  Menu,
  clampMenuWidth,
  generateMenuCssTokens,
  generateMenuJsx,
  type MenuConfig,
  type MenuMode,
  type MenuSelectionEvent,
} from '../design-system/menu';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface MenuStageProps {
  config: MenuConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: MenuMode) => void;
  lastSelected: MenuSelectionEvent | null;
  onSelect: (event: MenuSelectionEvent) => void;
  onClearSelected: () => void;
}

export function MenuStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  lastSelected,
  onSelect,
  onClearSelected,
}: MenuStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);

  const isDark = config.mode === 'dark';
  const tsxCode = useMemo(() => generateMenuJsx(config), [config]);
  const cssCode = useMemo(() => generateMenuCssTokens(config), [config]);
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
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5" data-testid="menu-stage">
      {/* Stage Controls */}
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
          aria-label="Menu appearance mode"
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

      {/* Main Stage Surface */}
      <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EE] bg-white shadow-xs">
        <div className="relative flex min-h-[440px] w-full items-center justify-center overflow-visible p-8 sm:p-12">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-3xl">
            <StageBackdropLayer backdrop={backdrop} />
          </div>

          <div className="relative z-20 flex items-center justify-center">
            <Menu
              mode={config.mode}
              width={config.width}
              entries={config.entries}
              onSelect={onSelect}
            />
          </div>

          {lastSelected && (
            <div
              data-testid="menu-selection-feedback"
              className="absolute bottom-3 right-3 z-30 inline-flex items-center gap-2 rounded-lg bg-[#111318]/90 px-3 py-1.5 text-xs text-white backdrop-blur-md"
            >
              <span>
                Selected <strong className="font-semibold">{lastSelected.label}</strong>
              </span>
              <button
                type="button"
                onClick={onClearSelected}
                aria-label="Dismiss selected item"
                className="text-white/70 hover:text-white"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEEF2] bg-white px-4 py-2.5 text-xs text-[#5B6170]">
          <span>Click any row or expand &ldquo;Cities&rdquo; submenu</span>
          <span className="font-mono text-[11px] tabular-nums">
            Figma 65:723 · {clampMenuWidth(config.width)}px wide · r:12px · blur(25px)
          </span>
        </div>
      </div>

      {/* Live Code Export */}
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

        <pre className="max-h-60 overflow-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2430]">
          <code>{activeCode}</code>
        </pre>
      </section>
    </div>
  );
}
