import { useMemo, useState } from 'react';
import { Check, Copy, Maximize2, Moon, Sun } from 'lucide-react';
import {
  FIGMA_SHEET_DIMENSIONS,
  Sheet,
  clampSheetHeight,
  clampSheetRadius,
  clampSheetWidth,
  generateSheetCssTokens,
  generateSheetJsx,
  type SheetConfig,
  type SheetMode,
} from '../design-system/sheet';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface SheetStageProps {
  config: SheetConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: SheetMode) => void;
  onSearchQueryChange: (query: string) => void;
  onOpenModal: () => void;
}

const SHEET_SAMPLE_ITEMS = [
  { id: '1', name: 'SVG Vector Assets', meta: 'Scalable artwork' },
  { id: '2', name: 'PNG 2x Export', meta: 'Lossless raster' },
  { id: '3', name: 'Design Tokens JSON', meta: 'W3C format' },
  { id: '4', name: 'SwiftUI Variables', meta: 'Color & Typography' },
];

export function SheetStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onSearchQueryChange,
  onOpenModal,
}: SheetStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const [selectedId, setSelectedId] = useState('1');
  const [lastAction, setLastAction] = useState('Sheet ready · 60×4px grabber + 54px toolbar');

  const isDark = config.mode === 'dark';
  const resolvedWidth = clampSheetWidth(config.width);
  const resolvedHeight = clampSheetHeight(config.height);
  const resolvedRadius = clampSheetRadius(config.cornerRadius);

  const stagePreviewWidth = Math.min(resolvedWidth, 560);
  const stagePreviewHeight = Math.min(resolvedHeight, 370);
  const isScaledPreview = resolvedWidth > 560 || resolvedHeight > 370;

  const filteredItems = SHEET_SAMPLE_ITEMS.filter((item) =>
    item.name.toLowerCase().includes(config.searchQuery.trim().toLowerCase())
  );

  const tsxCode = useMemo(() => generateSheetJsx(config), [config]);
  const cssCode = useMemo(() => generateSheetCssTokens(config), [config]);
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
          aria-label="Sheet appearance mode"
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
        data-testid="sheet-stage"
        className="relative flex min-h-[470px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div
          className={`relative z-10 flex flex-1 flex-col items-center ${
            config.dockedBottom ? 'justify-end pt-8' : 'justify-center py-8'
          } px-4 sm:px-6`}
        >
          <Sheet
            title={config.title}
            subtitle={config.subtitle}
            showSubtitle={config.showSubtitle}
            showGrabber={config.showGrabber}
            showSearch={config.showSearch}
            searchQuery={config.searchQuery}
            onSearchChange={onSearchQueryChange}
            dockedBottom={config.dockedBottom}
            mode={config.mode}
            width={stagePreviewWidth}
            height={stagePreviewHeight}
            cornerRadius={resolvedRadius}
            onClose={() => setLastAction('Close button clicked')}
            onConfirm={() => setLastAction('Confirm orb clicked')}
          >
            <div className="flex flex-col gap-1.5 p-4">
              {filteredItems.map((item) => {
                const active = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      setLastAction(`Selected "${item.name}"`);
                    }}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? isDark
                          ? 'border-[#0A84FF]/60 bg-[#0A84FF]/15 text-white'
                          : 'border-[#0088FF]/45 bg-[#0088FF]/10 text-[#111318]'
                        : isDark
                          ? 'border-white/10 bg-white/[0.04] text-white/90 hover:bg-white/[0.08]'
                          : 'border-black/6 bg-[#FAFBFD] text-[#111318] hover:bg-[#F2F4F7]'
                    }`}
                  >
                    <div>
                      <div className="text-[13px] font-semibold">{item.name}</div>
                      <div
                        className={`text-[11px] ${
                          isDark ? 'text-white/55' : 'text-[#667085]'
                        }`}
                      >
                        {item.meta}
                      </div>
                    </div>
                    {active && (
                      <Check
                        className="h-4 w-4 shrink-0 text-[#0088FF]"
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
              {filteredItems.length === 0 && (
                <div
                  className={`py-6 text-center text-xs ${
                    isDark ? 'text-white/55' : 'text-[#667085]'
                  }`}
                >
                  No options matching &ldquo;{config.searchQuery}&rdquo;
                </div>
              )}
            </div>
          </Sheet>

          {!config.dockedBottom && (
            <button
              type="button"
              onClick={onOpenModal}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#111318] shadow-sm backdrop-blur-md transition-colors hover:bg-white"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Open Full SheetModal ({resolvedWidth}×{resolvedHeight}px)
            </button>
          )}
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 bg-black/10 px-4 py-3 backdrop-blur-xs">
          <div className="rounded-lg bg-white/90 px-3 py-1.5 text-xs text-[#344054] shadow-xs">
            {lastAction}
          </div>
          <div className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums">
            {resolvedWidth}×{resolvedHeight}px{isScaledPreview ? ' (stage-fit)' : ''} · r:{resolvedRadius}px ·
            toolbar {FIGMA_SHEET_DIMENSIONS.toolbarHeight}px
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
