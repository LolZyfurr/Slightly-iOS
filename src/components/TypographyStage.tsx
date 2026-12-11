import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sparkles, Sun } from 'lucide-react';
import { LiquidGlassSurface, FIGMA_GLASS_DEFAULTS } from '../design-system/action-sheet';
import {
  FIGMA_TYPOGRAPHY_SCALES,
  FIGMA_TYPOGRAPHY_STYLES,
  Typography,
  formatLetterSpacing,
  generateTypographyCssTokens,
  generateTypographyJsx,
  getAvailableVariantsForScale,
  getTypographyStyle,
  type TypographyConfig,
  type TypographyScale,
  type TypographySurface,
  type TypographyVariant,
} from '../design-system/typography';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface TypographyStageProps {
  config: TypographyConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onSelectStyle: (scale: TypographyScale, variant: TypographyVariant) => void;
  onChange: (patch: Partial<TypographyConfig>) => void;
}

export function TypographyStage({
  config,
  backdrop,
  onBackdropChange,
  onSelectStyle,
  onChange,
}: TypographyStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const activeStyle = useMemo(
    () => getTypographyStyle(config.scale, config.variant),
    [config.scale, config.variant]
  );

  const effectiveMode: 'light' | 'dark' = config.surface === 'dark' ? 'dark' : 'light';
  const tsxCode = useMemo(() => generateTypographyJsx(config), [config]);
  const cssCode = useMemo(
    () => generateTypographyCssTokens({ scaleFactor: config.scaleFactor }),
    [config.scaleFactor]
  );
  const activeCode = codeTab === 'tsx' ? tsxCode : cssCode;

  const groupedScales = useMemo(() => {
    return FIGMA_TYPOGRAPHY_SCALES.map((scaleSpec) => {
      const styles = FIGMA_TYPOGRAPHY_STYLES.filter(
        (s) =>
          s.scale === scaleSpec.scale &&
          (config.variantFilter === 'all' || s.variant === config.variantFilter)
      );
      return { scaleSpec, styles };
    }).filter((group) => group.styles.length > 0);
  }, [config.variantFilter]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const renderSpecimenText = (figmaName: string) =>
    config.sampleMode === 'figma-labels' ? figmaName : config.customText || figmaName;

  const isDarkCanvas = config.surface === 'dark';
  const isGlassCanvas = config.surface === 'glass';

  const specimenContent =
    config.stageView === 'scale' ? (
      <div className="flex flex-col gap-5" data-testid="typography-scale-list">
        {groupedScales.map(({ scaleSpec, styles }) => (
          <div key={scaleSpec.scale} className="flex flex-col">
            {styles.map((styleSpec) => {
              const isSelected =
                styleSpec.scale === activeStyle.scale && styleSpec.variant === activeStyle.variant;
              const scaledSize = Math.round(styleSpec.fontSize * config.scaleFactor * 100) / 100;
              const scaledLeading =
                Math.round(styleSpec.lineHeight * config.scaleFactor * 100) / 100;

              return (
                <button
                  key={styleSpec.id}
                  type="button"
                  onClick={() => onSelectStyle(styleSpec.scale, styleSpec.variant)}
                  data-testid={`type-row-${styleSpec.scale}-${styleSpec.variant}`}
                  data-selected={isSelected ? 'true' : 'false'}
                  className={`group flex w-full items-baseline justify-between gap-4 rounded-xl px-3 py-1.5 text-left transition-colors ${
                    isSelected
                      ? isDarkCanvas
                        ? 'bg-white/10 ring-1 ring-[#0A84FF]/70'
                        : 'bg-[#0088FF]/8 ring-1 ring-[#0088FF]/50'
                      : isDarkCanvas
                        ? 'hover:bg-white/6'
                        : 'hover:bg-black/4'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <Typography
                      scale={styleSpec.scale}
                      variant={styleSpec.variant}
                      as="span"
                      color={config.color}
                      mode={effectiveMode}
                      align={config.align}
                      tabularNums={config.tabularNums}
                      truncate={config.truncate}
                      scaleFactor={config.scaleFactor}
                      className={`block ${config.truncate ? '' : '[overflow-wrap:anywhere]'}`}
                      data-testid="slightly-ios-typography-row"
                    >
                      {renderSpecimenText(styleSpec.figmaName)}
                    </Typography>
                  </div>
                  <span
                    className={`hidden shrink-0 font-mono text-[11px] tabular-nums sm:inline ${
                      isSelected
                        ? isDarkCanvas
                          ? 'text-[#66B2FF]'
                          : 'text-[#0066CC]'
                        : isDarkCanvas
                          ? 'text-white/45 group-hover:text-white/70'
                          : 'text-[#667085] group-hover:text-[#111318]'
                    }`}
                  >
                    {scaledSize}/{scaledLeading} · {formatLetterSpacing(styleSpec.letterSpacing)} ·{' '}
                    {styleSpec.fontWeight}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    ) : (
      <div className="flex flex-col gap-6 py-4" data-testid="typography-focused-specimen">
        {/* Main Loupe Specimen with Optional Metric Guides */}
        <div
          className={`relative rounded-2xl px-5 py-8 ${
            isDarkCanvas
              ? 'border border-white/10 bg-white/[0.03]'
              : 'border border-black/8 bg-white/60'
          }`}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] uppercase tracking-wider ${
                isDarkCanvas ? 'text-white/55' : 'text-[#667085]'
              }`}
            >
              {activeStyle.figmaName} · Node {activeStyle.figmaNodeId}
            </span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                isDarkCanvas ? 'text-[#66B2FF]' : 'text-[#0070E0]'
              }`}
            >
              {Math.round(activeStyle.fontSize * config.scaleFactor * 100) / 100}px /{' '}
              {Math.round(activeStyle.lineHeight * config.scaleFactor * 100) / 100}px ·{' '}
              {formatLetterSpacing(activeStyle.letterSpacing)} · w{activeStyle.fontWeight}
            </span>
          </div>

          <div className="relative">
            {config.showMetricGuides && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-sm border-y border-dashed border-[#0088FF]/55 bg-[#0088FF]/[0.05]"
              />
            )}
            <Typography
              scale={activeStyle.scale}
              variant={activeStyle.variant}
              as={config.as === 'auto' ? undefined : config.as}
              color={config.color}
              mode={effectiveMode}
              align={config.align}
              tabularNums={config.tabularNums}
              truncate={config.truncate}
              scaleFactor={config.scaleFactor}
              data-testid="slightly-ios-typography"
            >
              {renderSpecimenText(activeStyle.figmaName)}
            </Typography>
          </div>

          {config.showMetricGuides && (
            <div
              className={`mt-5 grid grid-cols-2 gap-3 border-t pt-4 font-mono text-[11px] tabular-nums sm:grid-cols-4 ${
                isDarkCanvas ? 'border-white/10 text-white/65' : 'border-black/8 text-[#475467]'
              }`}
            >
              <div>
                <div className="text-[10px] uppercase opacity-65">Font Size</div>
                <div className="mt-0.5 font-medium">
                  {Math.round(activeStyle.fontSize * config.scaleFactor * 100) / 100}px
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase opacity-65">Line Height</div>
                <div className="mt-0.5 font-medium">
                  {Math.round(activeStyle.lineHeight * config.scaleFactor * 100) / 100}px
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase opacity-65">Letter Spacing</div>
                <div className="mt-0.5 font-medium">
                  {formatLetterSpacing(activeStyle.letterSpacing)}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase opacity-65">Weight / Style</div>
                <div className="mt-0.5 font-medium">
                  {activeStyle.fontWeight} {activeStyle.fontStyle}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Variant Comparison Matrix for Active Scale */}
        <div>
          <div
            className={`mb-2.5 text-[11px] font-semibold uppercase tracking-wider ${
              isDarkCanvas ? 'text-white/50' : 'text-[#667085]'
            }`}
          >
            {activeStyle.scaleLabel} Variants ({getAvailableVariantsForScale(activeStyle.scale).length})
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {getAvailableVariantsForScale(activeStyle.scale).map((variantKey) => {
              const variantSpec = getTypographyStyle(activeStyle.scale, variantKey);
              const selected = variantKey === activeStyle.variant;
              return (
                <button
                  key={variantKey}
                  type="button"
                  onClick={() => onSelectStyle(activeStyle.scale, variantKey)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? isDarkCanvas
                        ? 'border-[#0A84FF] bg-[#0A84FF]/15'
                        : 'border-[#0088FF] bg-[#0088FF]/8'
                      : isDarkCanvas
                        ? 'border-white/10 bg-white/[0.02] hover:bg-white/[0.06]'
                        : 'border-black/8 bg-white/70 hover:bg-white'
                  }`}
                >
                  <div
                    className={`mb-1.5 flex items-center justify-between font-mono text-[10px] ${
                      isDarkCanvas ? 'text-white/55' : 'text-[#667085]'
                    }`}
                  >
                    <span>{variantSpec.variantLabel}</span>
                    <span>
                      w{variantSpec.fontWeight} · {variantSpec.fontStyle}
                    </span>
                  </div>
                  <Typography
                    scale={variantSpec.scale}
                    variant={variantSpec.variant}
                    as="span"
                    color={config.color}
                    mode={effectiveMode}
                    scaleFactor={config.scaleFactor}
                    className="block truncate"
                    data-testid={`specimen-compare-${variantKey}`}
                  >
                    {renderSpecimenText(variantSpec.figmaName)}
                  </Typography>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5">
      {/* Stage Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
          role="group"
          aria-label="Typography stage view"
        >
          <button
            type="button"
            onClick={() => onChange({ stageView: 'scale' })}
            aria-pressed={config.stageView === 'scale'}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              config.stageView === 'scale'
                ? 'bg-[#111318] text-white'
                : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
            }`}
          >
            Font List (32)
          </button>
          <button
            type="button"
            onClick={() => onChange({ stageView: 'specimen' })}
            aria-pressed={config.stageView === 'specimen'}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              config.stageView === 'specimen'
                ? 'bg-[#111318] text-white'
                : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
            }`}
          >
            Focused Loupe
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isGlassCanvas && (
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
              role="group"
              aria-label="Glass backdrop scene"
            >
              {STAGE_BACKDROPS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onBackdropChange(item.id)}
                  aria-pressed={backdrop === item.id}
                  className={`rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
                    backdrop === item.id
                      ? 'bg-[#111318] text-white'
                      : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <div
            className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
            role="group"
            aria-label="Typography surface mode"
          >
            {(
              [
                { id: 'dark', label: 'Dark', icon: Moon },
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'glass', label: 'Liquid Glass', icon: Sparkles },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onChange({ surface: id as TypographySurface })}
                aria-pressed={config.surface === id}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  config.surface === id
                    ? 'bg-[#111318] text-white'
                    : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Typography Canvas */}
      <div
        data-testid="typography-stage"
        data-surface={config.surface}
        data-view={config.stageView}
        className={`relative overflow-hidden rounded-2xl border transition-colors ${
          isDarkCanvas
            ? 'border-[#252A36] bg-[#111318]'
            : isGlassCanvas
              ? 'border-[#DFE3EC] bg-[#EEF1F7]'
              : 'border-[#E5E7EE] bg-white'
        }`}
      >
        {isGlassCanvas && (
          <div ref={backdropRef} className="pointer-events-none absolute inset-0">
            <StageBackdropLayer backdrop={backdrop} />
          </div>
        )}

        <div className="relative z-10 p-5 sm:p-6">
          {isGlassCanvas ? (
            <LiquidGlassSurface
              cornerRadius={28}
              mode="light"
              glass={FIGMA_GLASS_DEFAULTS}
              backdropRef={backdropRef}
              backdropRevision={backdrop}
              className="w-full"
            >
              <div className="p-5 sm:p-6">{specimenContent}</div>
            </LiquidGlassSurface>
          ) : (
            specimenContent
          )}
        </div>

        {/* Bottom Status Bar */}
        <div
          className={`relative z-10 flex flex-wrap items-center justify-between gap-2 border-t px-5 py-2.5 text-[11px] ${
            isDarkCanvas
              ? 'border-white/10 bg-[#0C0E13] text-white/60'
              : isGlassCanvas
                ? 'border-white/40 bg-white/80 text-[#344054] backdrop-blur-md'
                : 'border-[#EEF0F5] bg-[#FAFBFD] text-[#667085]'
          }`}
        >
          <span>
            Click any style row to inspect &amp; generate JSX · Figma Node{' '}
            <strong className={isDarkCanvas ? 'text-white' : 'text-[#111318]'}>
              {activeStyle.figmaNodeId}
            </strong>
          </span>
          <span
            data-testid="typography-live-status"
            className={`font-mono tabular-nums ${isDarkCanvas ? 'text-white' : 'text-[#111318]'}`}
          >
            {activeStyle.figmaName} · {activeStyle.fontSize}/{activeStyle.lineHeight}px · w
            {activeStyle.fontWeight}
          </span>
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
              CSS Tokens (All 10 Scales)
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
