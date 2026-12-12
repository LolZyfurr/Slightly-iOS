import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, Sparkles, Sun } from 'lucide-react';
import {
  ColorScheme,
  FIGMA_COLOR_SCHEME_PALETTE,
  FIGMA_COLOR_SCHEME_TOKENS,
  formatColorTokenValue,
  generateColorSchemeCssVariables,
  generateColorSchemeJsx,
  getColorSchemeToken,
  type ColorSchemeConfig,
  type ColorSchemeMode,
  type ColorSchemeSurface,
} from '../design-system/color-scheme';
import { LiquidGlassSurface, FIGMA_GLASS_DEFAULTS } from '../design-system/action-sheet';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface ColorSchemeStageProps {
  config: ColorSchemeConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onSelectToken: (tokenId: string) => void;
  onChange: (patch: Partial<ColorSchemeConfig>) => void;
}

export function ColorSchemeStage({
  config,
  backdrop,
  onBackdropChange,
  onSelectToken,
  onChange,
}: ColorSchemeStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const selectedToken = useMemo(
    () => getColorSchemeToken(config.selectedTokenId),
    [config.selectedTokenId]
  );

  const effectiveMode: ColorSchemeMode = config.surface === 'dark' ? 'dark' : 'light';
  const isDarkCanvas = config.surface === 'dark';
  const isGlassCanvas = config.surface === 'glass';

  const tsxCode = useMemo(() => generateColorSchemeJsx(config), [config]);
  const cssCode = useMemo(() => generateColorSchemeCssVariables({ includeDarkBlock: true }), []);
  const activeCode = codeTab === 'tsx' ? tsxCode : cssCode;

  const palette = FIGMA_COLOR_SCHEME_PALETTE[effectiveMode];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const semanticPairingView = (
    <div className="flex flex-col gap-5" data-testid="color-scheme-semantic-view">
      {/* Layered Background Elevation Stack */}
      <div
        className="rounded-2xl border p-4"
        style={{
          backgroundColor: palette.backgrounds.primary,
          borderColor: palette.separators.nonOpaque,
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className="text-xs font-semibold"
            style={{ color: palette.labels.primary }}
          >
            Backgrounds &amp; Grouped Surface Hierarchy
          </span>
          <span
            className="font-mono text-[11px]"
            style={{ color: palette.labels.secondary }}
          >
            Primary → Secondary → Tertiary
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onSelectToken('backgrounds-secondary')}
            className="rounded-2xl border p-4 text-left transition-transform hover:scale-[1.01]"
            style={{
              backgroundColor: palette.backgrounds.secondary,
              borderColor: palette.separators.nonOpaque,
            }}
          >
            <div className="text-xs font-semibold" style={{ color: palette.labels.primary }}>
              Backgrounds / Secondary
            </div>
            <div className="mt-1 text-xs" style={{ color: palette.labels.secondary }}>
              Nested Secondary &amp; Elevated containers
            </div>
            <div
              className="mt-3 rounded-xl border p-3"
              style={{
                backgroundColor: palette.backgrounds.tertiary,
                borderColor: palette.separators.nonOpaque,
              }}
            >
              <div className="text-xs font-semibold" style={{ color: palette.labels.primary }}>
                Backgrounds / Tertiary
              </div>
              <div className="mt-0.5 text-[11px]" style={{ color: palette.labels.tertiary }}>
                Labels/Tertiary placeholder preview
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectToken('backgrounds-grouped-primary')}
            className="rounded-2xl border p-4 text-left transition-transform hover:scale-[1.01]"
            style={{
              backgroundColor: palette.backgroundsGrouped.primary,
              borderColor: palette.separators.nonOpaque,
            }}
          >
            <div className="text-xs font-semibold" style={{ color: palette.labels.primary }}>
              Grouped / Primary Backdrop
            </div>
            <div className="mt-1 text-xs" style={{ color: palette.labels.secondary }}>
              Inset grouped list cells below
            </div>
            <div
              className="mt-3 divide-y rounded-xl border"
              style={{
                backgroundColor: palette.backgroundsGrouped.secondary,
                borderColor: palette.separators.nonOpaque,
              }}
            >
              <div
                className="flex items-center justify-between px-3 py-2 text-xs"
                style={{
                  color: palette.labels.primary,
                  borderColor: palette.separators.nonOpaque,
                }}
              >
                <span>Grouped Secondary Row</span>
                <span style={{ color: palette.accents.blue }}>Active</span>
              </div>
              <div
                className="flex items-center justify-between px-3 py-2 text-xs"
                style={{
                  color: palette.labels.secondary,
                  borderColor: palette.separators.nonOpaque,
                }}
              >
                <span>Destructive Action Fill</span>
                <span
                  className="rounded-full px-2 py-0.5 font-medium"
                  style={{
                    backgroundColor: palette.miscellaneous.destructiveButtonBg,
                    color: palette.accents.red,
                  }}
                >
                  Delete
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Labels + Fills + Interactive Controls Pairing */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div
          className="rounded-2xl border p-4"
          style={{
            backgroundColor: palette.backgrounds.primary,
            borderColor: palette.separators.nonOpaque,
          }}
        >
          <div className="mb-3 text-xs font-semibold" style={{ color: palette.labels.primary }}>
            Labels &amp; Separators Ladder
          </div>
          <div className="flex flex-col gap-2">
            {(
              [
                ['labels-primary', 'Labels / Primary', palette.labels.primary],
                ['labels-secondary', 'Labels / Secondary', palette.labels.secondary],
                ['labels-tertiary', 'Labels / Tertiary', palette.labels.tertiary],
                ['labels-quaternary', 'Labels / Quaternary', palette.labels.quaternary],
              ] as const
            ).map(([id, text, color]) => (
              <button
                key={id}
                type="button"
                onClick={() => onSelectToken(id)}
                className="flex items-center justify-between border-b pb-1.5 text-left text-xs font-medium"
                style={{
                  color,
                  borderColor: palette.separators.nonOpaque,
                }}
              >
                <span>{text}</span>
                <span className="font-mono text-[10px]">{id.replace('labels-', '')}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          className="rounded-2xl border p-4"
          style={{
            backgroundColor: palette.backgrounds.primary,
            borderColor: palette.separators.nonOpaque,
          }}
        >
          <div className="mb-3 text-xs font-semibold" style={{ color: palette.labels.primary }}>
            Fills &amp; Sidebar Surfaces
          </div>
          <div className="flex flex-col gap-2">
            {(
              [
                ['fills-primary', 'Fills / Primary (0.20)', palette.fills.primary],
                ['fills-secondary', 'Fills / Secondary (0.16)', palette.fills.secondary],
                ['fills-tertiary', 'Fills / Tertiary (0.12)', palette.fills.tertiary],
                ['fills-quaternary', 'Fills / Quaternary (0.08)', palette.fills.quaternary],
              ] as const
            ).map(([id, text, bg]) => (
              <button
                key={id}
                type="button"
                onClick={() => onSelectToken(id)}
                className="rounded-lg px-3 py-1.5 text-left text-xs font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: bg,
                  color: palette.labels.primary,
                }}
              >
                {text}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 12 Accents Ribbon */}
      <div
        className="rounded-2xl border p-4"
        style={{
          backgroundColor: palette.backgrounds.primary,
          borderColor: palette.separators.nonOpaque,
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold" style={{ color: palette.labels.primary }}>
            12 System Accents
          </span>
          <span className="font-mono text-[11px]" style={{ color: palette.labels.secondary }}>
            Accents/*
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
          {FIGMA_COLOR_SCHEME_TOKENS.filter((t) => t.group === 'accents').map((token) => (
            <button
              key={token.id}
              type="button"
              onClick={() => onSelectToken(token.id)}
              className="flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-transform hover:scale-[1.02]"
              style={{
                borderColor:
                  selectedToken.id === token.id
                    ? palette.accents.blue
                    : palette.separators.nonOpaque,
                backgroundColor: palette.backgrounds.secondary,
              }}
            >
              <span
                className="h-4 w-4 shrink-0 rounded-full ring-1 ring-black/10"
                style={{
                  backgroundColor: effectiveMode === 'dark' ? token.darkCss : token.lightCss,
                }}
              />
              <span
                className="truncate text-[11px] font-medium"
                style={{ color: palette.labels.primary }}
              >
                {token.name}
              </span>
            </button>
          ))}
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
          aria-label="Color scheme stage view"
        >
          <button
            type="button"
            onClick={() => onChange({ stageView: 'palette' })}
            aria-pressed={config.stageView === 'palette'}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              config.stageView === 'palette'
                ? 'bg-[#111318] text-white'
                : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
            }`}
          >
            All 59 Swatches
          </button>
          <button
            type="button"
            onClick={() => onChange({ stageView: 'semantic' })}
            aria-pressed={config.stageView === 'semantic'}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              config.stageView === 'semantic'
                ? 'bg-[#111318] text-white'
                : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
            }`}
          >
            Semantic Pairing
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
            aria-label="Color scheme surface mode"
          >
            {(
              [
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
                { id: 'glass', label: 'Liquid Glass', icon: Sparkles },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onChange({ surface: id as ColorSchemeSurface })}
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

      {/* Main Color Scheme Canvas */}
      <div
        data-testid="color-scheme-stage"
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
          {config.stageView === 'palette' ? (
            <ColorScheme
              mode={effectiveMode}
              surface={isGlassCanvas ? 'glass' : 'standard'}
              group={config.groupFilter}
              query={config.searchQuery}
              format={config.format}
              swatchSize={config.swatchSize}
              showLabels={config.showVariableNames}
              showValues={config.showVariableNames}
              showAlphaCheckerboard={config.showAlphaCheckerboard}
              showContrastBadges={config.showContrastBadges}
              selectedTokenId={config.selectedTokenId}
              onSelectToken={(token) => onSelectToken(token.id)}
              backdropRef={backdropRef}
              backdropRevision={backdrop}
            />
          ) : isGlassCanvas ? (
            <LiquidGlassSurface
              cornerRadius={28}
              mode="light"
              glass={FIGMA_GLASS_DEFAULTS}
              backdropRef={backdropRef}
              backdropRevision={backdrop}
              className="w-full"
            >
              <div className="p-5 sm:p-6">{semanticPairingView}</div>
            </LiquidGlassSurface>
          ) : (
            semanticPairingView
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
            Click any swatch to inspect · Figma Node{' '}
            <strong className={isDarkCanvas ? 'text-white' : 'text-[#111318]'}>
              {selectedToken.figmaNodeId}
            </strong>{' '}
            · Var {selectedToken.figmaVariableId}
          </span>
          <span
            data-testid="color-scheme-live-status"
            className={`font-mono tabular-nums ${isDarkCanvas ? 'text-white' : 'text-[#111318]'}`}
          >
            {selectedToken.figmaVariable} ·{' '}
            {formatColorTokenValue(selectedToken, effectiveMode, config.format)}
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
              CSS Variables (All 59)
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
