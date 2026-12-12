import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  FIGMA_SCROLLBAR_ARCHETYPES,
  FIGMA_SCROLLBAR_DIMENSIONS,
  Scrollbar,
  computeScrollbarGeometry,
  formatScrollbarPageLabel,
  formatScrollbarPositionLabel,
  generateScrollbarCssTokens,
  generateScrollbarJsx,
  type ScrollbarArchetypePresetId,
  type ScrollbarConfig,
  type ScrollbarMode,
} from '../design-system/scrollbar';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface ScrollbarStageProps {
  config: ScrollbarConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: ScrollbarMode) => void;
  onProgressChange: (nextProgress: number) => void;
  onApplyArchetype: (presetId: ScrollbarArchetypePresetId) => void;
}

const DEMO_VERTICAL_ROWS = [
  { title: 'Display Typography', detail: 'SF Pro 34/41 · Regular & Emphasized' },
  { title: 'Liquid Glass Surfaces', detail: 'Frost 6px · Depth 30px · Dispersion 0.2' },
  { title: 'Segmented Control', detail: '2–6 pills with gliding capsule thumb' },
  { title: 'Action Sheet & Menus', detail: '34px continuous corner curvature' },
  { title: 'Window Shell & IPC', detail: 'Electron frameless drag & traffic lights' },
  { title: 'Content Area Pills', detail: '28px height · 4×10px padding · 3px gap' },
  { title: 'Scroll Edge Effect', detail: 'Hard 6px backdrop blur & 0.67px line' },
  { title: 'Scrollbar Specimen', detail: '12px lane · 3px inset · 6px capsule' },
];

const DEMO_HORIZONTAL_CARDS = [
  { title: '01 · Action Sheet', spec: '300px · r:34' },
  { title: '02 · Context Menu', spec: '250px · r:34' },
  { title: '03 · Slider', spec: '400px · Glass' },
  { title: '04 · Toggle Switch', spec: '64×28px' },
  { title: '05 · Tab Bar', spec: 'H / V · Frost 6' },
  { title: '06 · Button', spec: '50px · 28px' },
];

export function ScrollbarStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onProgressChange,
  onApplyArchetype,
}: ScrollbarStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const isDark = config.mode === 'dark';
  const isVertical = config.orientation === 'vertical';
  const geometry = computeScrollbarGeometry(config.length, config.pageScale, config.progress);
  const pageLabel = formatScrollbarPageLabel(config.orientation, config.pageScale);
  const posLabel = formatScrollbarPositionLabel(config.orientation, config.progress);

  const tsxCode = useMemo(() => generateScrollbarJsx(config), [config]);
  const cssCode = useMemo(() => generateScrollbarCssTokens(config), [config]);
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
          aria-label="Scrollbar appearance mode"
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
        data-testid="scrollbar-stage"
        className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 p-6 sm:p-8">
          <div className="grid w-full max-w-[660px] gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
            {/* Left Card: Exact Controlled Specimen */}
            <div
              className={`flex min-w-0 flex-col items-center justify-between gap-4 rounded-2xl border p-5 shadow-md transition-colors ${
                isDark
                  ? 'border-white/12 bg-[#16181E]/95 text-white'
                  : 'border-black/6 bg-white/95 text-[#111318]'
              }`}
            >
              <div className="w-full text-center">
                <div className="text-xs font-semibold">Figma Specimen</div>
                <div
                  className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                    isDark ? 'text-white/55' : 'text-[#667085]'
                  }`}
                >
                  {isVertical
                    ? `${FIGMA_SCROLLBAR_DIMENSIONS.laneThickness}×${geometry.outerLength}px`
                    : `${geometry.outerLength}×${FIGMA_SCROLLBAR_DIMENSIONS.laneThickness}px`}{' '}
                  · Thumb {geometry.thumbLength}px
                </div>
              </div>

              <div className="flex min-h-[112px] w-full items-center justify-center overflow-x-auto py-2">
                <div
                  className={`flex items-center justify-center rounded-xl border p-3 ${
                    isDark
                      ? 'border-white/10 bg-white/[0.04]'
                      : 'border-black/6 bg-[#F6F7FA]'
                  }`}
                >
                  <Scrollbar
                    orientation={config.orientation}
                    mode={config.mode}
                    length={config.length}
                    pageScale={config.pageScale}
                    progress={config.progress}
                    onProgressChange={onProgressChange}
                    appearance={config.appearance}
                    expandOnHover={config.expandOnHover}
                    interactive={config.interactive}
                  />
                </div>
              </div>

              <div
                className={`text-center text-[11px] ${
                  isDark ? 'text-white/55' : 'text-[#667085]'
                }`}
              >
                Drag capsule thumb or click track to scrub
              </div>
            </div>

            {/* Right Card: Real Container Sync (`targetRef`) */}
            <div
              className={`flex min-w-0 flex-col justify-between gap-3 rounded-2xl border p-4 shadow-md transition-colors ${
                isDark
                  ? 'border-white/12 bg-[#16181E]/95 text-white'
                  : 'border-black/6 bg-white/95 text-[#111318]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold">Synced Scroll Container</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isDark ? 'text-white/55' : 'text-[#667085]'
                  }`}
                >
                  targetRef
                </span>
              </div>

              {isVertical ? (
                <div
                  className={`relative flex h-[176px] overflow-hidden rounded-xl border ${
                    isDark
                      ? 'border-white/10 bg-white/[0.03]'
                      : 'border-black/6 bg-[#F8F9FB]'
                  }`}
                >
                  <div
                    ref={scrollContainerRef}
                    data-testid="scrollbar-demo-viewport"
                    className="flex-1 overflow-y-auto p-2.5 pr-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    <div className="flex flex-col gap-2">
                      {DEMO_VERTICAL_ROWS.map((row) => (
                        <div
                          key={row.title}
                          className={`rounded-lg border px-3 py-2 ${
                            isDark
                              ? 'border-white/8 bg-white/[0.04]'
                              : 'border-black/6 bg-white'
                          }`}
                        >
                          <div className="text-xs font-medium">{row.title}</div>
                          <div
                            className={`text-[11px] ${
                              isDark ? 'text-white/55' : 'text-[#667085]'
                            }`}
                          >
                            {row.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center pr-0.5">
                    <Scrollbar
                      orientation="vertical"
                      mode={config.mode}
                      appearance={config.appearance}
                      expandOnHover={config.expandOnHover}
                      targetRef={scrollContainerRef}
                      ariaLabel="Synced vertical viewport scrollbar"
                    />
                  </div>
                </div>
              ) : (
                <div
                  className={`relative flex min-w-0 flex-col overflow-hidden rounded-xl border ${
                    isDark
                      ? 'border-white/10 bg-white/[0.03]'
                      : 'border-black/6 bg-[#F8F9FB]'
                  }`}
                >
                  <div
                    ref={scrollContainerRef}
                    data-testid="scrollbar-demo-viewport"
                    className="flex min-w-0 gap-2.5 overflow-x-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {DEMO_HORIZONTAL_CARDS.map((card) => (
                      <div
                        key={card.title}
                        className={`flex h-[116px] w-[140px] shrink-0 flex-col justify-between rounded-xl border p-3 ${
                          isDark
                            ? 'border-white/8 bg-white/[0.04]'
                            : 'border-black/6 bg-white'
                        }`}
                      >
                        <div className="text-xs font-semibold">{card.title}</div>
                        <div
                          className={`font-mono text-[11px] tabular-nums ${
                            isDark ? 'text-white/55' : 'text-[#667085]'
                          }`}
                        >
                          {card.spec}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center pb-0.5">
                    <Scrollbar
                      orientation="horizontal"
                      mode={config.mode}
                      appearance={config.appearance}
                      expandOnHover={config.expandOnHover}
                      targetRef={scrollContainerRef}
                      ariaLabel="Synced horizontal viewport scrollbar"
                    />
                  </div>
                </div>
              )}

              <div
                className={`text-[11px] ${
                  isDark ? 'text-white/55' : 'text-[#667085]'
                }`}
              >
                Scroll list or drag synced thumb — native bars stay hidden
              </div>
            </div>
          </div>

          {/* Exported Figma Archetypes Quick Switch */}
          <div
            className={`grid w-full max-w-[660px] gap-2.5 rounded-2xl border p-3.5 backdrop-blur-md sm:grid-cols-2 ${
              isDark
                ? 'border-white/15 bg-[#12141A]/75 text-white'
                : 'border-black/8 bg-white/85 text-[#111318]'
            }`}
          >
            {(['vertical-63-476', 'horizontal-63-472'] as ScrollbarArchetypePresetId[]).map(
              (id) => {
                const preset = FIGMA_SCROLLBAR_ARCHETYPES[id];
                const isSelected = config.orientation === preset.patch.orientation;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={`Apply ${preset.name} preset`}
                    onClick={() => onApplyArchetype(id)}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? isDark
                          ? 'border-white/30 bg-white/12'
                          : 'border-[#111318]/25 bg-white shadow-xs'
                        : isDark
                          ? 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08]'
                          : 'border-black/6 bg-white/70 hover:bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold">{preset.name}</div>
                      <div
                        className={`font-mono text-[10px] tabular-nums ${
                          isDark ? 'text-white/55' : 'text-[#667085]'
                        }`}
                      >
                        {preset.figmaNodeId} ·{' '}
                        {id === 'vertical-63-476'
                          ? '12×64px · x 2 · Top'
                          : '64×12px · 200% · Leading'}
                      </div>
                    </div>
                    <div className="pointer-events-none shrink-0">
                      <Scrollbar
                        orientation={preset.patch.orientation}
                        mode={config.mode}
                        length={preset.patch.orientation === 'vertical' ? 40 : 48}
                        pageScale={2}
                        progress={0}
                        interactive={false}
                      />
                    </div>
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Bottom Interactive Status Readout */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Click a Figma preset card or drag either scrollbar thumb
          </div>
          <div
            data-testid="scrollbar-live-status"
            className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums"
          >
            {config.orientation} · {geometry.outerLength}px · {pageLabel} · {posLabel} (
            {Math.round(geometry.progress * 100)}%)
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
