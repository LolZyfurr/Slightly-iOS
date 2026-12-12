import { useMemo, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';
import {
  FIGMA_POPOVER_COLORS,
  FIGMA_POPOVER_DIMENSIONS,
  Popover,
  clampPopoverDimension,
  clampPopoverRadius,
  generatePopoverCssTokens,
  generatePopoverJsx,
  type PopoverConfig,
  type PopoverEdge,
  type PopoverMode,
} from '../design-system/popover';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface PopoverStageProps {
  config: PopoverConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: PopoverMode) => void;
  onEdgeChange: (edge: PopoverEdge) => void;
}

const EDGES: readonly PopoverEdge[] = ['leading', 'trailing', 'top', 'bottom'];
const SAMPLE_ROWS = ['Date Modified', 'Name (A–Z)', 'Kind', 'Size'];

export function PopoverStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onEdgeChange,
}: PopoverStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const [selectedRow, setSelectedRow] = useState('Date Modified');

  const isDark = config.mode === 'dark';
  const colors = FIGMA_POPOVER_COLORS[config.mode];
  const resolvedWidth = clampPopoverDimension(
    config.width,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxWidth
  );
  const resolvedHeight = clampPopoverDimension(
    config.height,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxHeight
  );
  const resolvedRadius = clampPopoverRadius(config.cornerRadius);

  const tsxCode = useMemo(() => generatePopoverJsx(config), [config]);
  const cssCode = useMemo(() => generatePopoverCssTokens(config), [config]);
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
          aria-label="Popover appearance mode"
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
        data-testid="popover-stage"
        className="relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-7 px-4 py-12 sm:px-6">
          <Popover
            open
            edge={config.edge}
            arrowPosition={config.arrowPosition}
            showArrow={config.showArrow}
            mode={config.mode}
            width={resolvedWidth}
            height={resolvedHeight}
            cornerRadius={resolvedRadius}
          >
            <div className="flex flex-col p-4">
              <div className="text-[14px] font-semibold tracking-tight">{config.title}</div>
              <div className="text-[11px]" style={{ color: colors.subtitle }}>
                {config.subtitle}
              </div>
              <div
                className="my-2.5 h-[0.5px] w-full"
                style={{ backgroundColor: colors.divider }}
              />
              <div className="flex flex-col gap-1">
                {SAMPLE_ROWS.map((row) => {
                  const active = selectedRow === row;
                  return (
                    <button
                      key={row}
                      type="button"
                      onClick={() => setSelectedRow(row)}
                      className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-[13px] transition-colors ${
                        isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
                      }`}
                    >
                      <span className={active ? 'font-medium' : ''}>{row}</span>
                      {active && (
                        <Check
                          className="h-3.5 w-3.5 text-[#0088FF]"
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </Popover>

          <div
            className={`inline-flex items-center gap-1 rounded-xl border p-1 backdrop-blur-md ${
              isDark ? 'border-white/15 bg-[#12141A]/75' : 'border-black/8 bg-white/88'
            }`}
            role="group"
            aria-label="Popover arrow edge"
          >
            {EDGES.map((edge) => {
              const active = config.edge === edge;
              return (
                <button
                  key={edge}
                  type="button"
                  onClick={() => onEdgeChange(edge)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    active
                      ? isDark
                        ? 'bg-white text-[#111318]'
                        : 'bg-[#111318] text-white'
                      : isDark
                        ? 'text-white/75 hover:bg-white/10'
                        : 'text-[#344054] hover:bg-black/5'
                  }`}
                >
                  {edge}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            Selected: {selectedRow} · Materials/Thick (68px blur)
          </div>
          <div className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums">
            {resolvedWidth}×{resolvedHeight}px · r:{resolvedRadius}px · {config.edge}/{config.arrowPosition}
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
