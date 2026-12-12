import { useState } from 'react';
import { Check, Copy, RotateCcw, Search } from 'lucide-react';
import {
  FIGMA_COLOR_SCHEME_GROUPS,
  computeContrastRatio,
  formatColorTokenValue,
  getColorSchemeToken,
  getWcagGrade,
  type ColorSchemeConfig,
  type ColorSchemeFormat,
  type ColorSchemeGroupId,
  type ColorSchemeMode,
} from '../design-system/color-scheme';

interface ColorSchemeInspectorProps {
  config: ColorSchemeConfig;
  onChange: (patch: Partial<ColorSchemeConfig>) => void;
  onReset: () => void;
}

const FORMAT_OPTIONS: { id: ColorSchemeFormat; label: string }[] = [
  { id: 'hex', label: 'HEX' },
  { id: 'rgba', label: 'RGBA' },
  { id: 'css-var', label: 'CSS Var' },
];

export function ColorSchemeInspector({
  config,
  onChange,
  onReset,
}: ColorSchemeInspectorProps) {
  const [activeTab, setActiveTab] = useState<'token' | 'display'>('token');
  const [copiedValue, setCopiedValue] = useState(false);

  const selectedToken = getColorSchemeToken(config.selectedTokenId);
  const effectiveMode: ColorSchemeMode = config.surface === 'dark' ? 'dark' : 'light';

  const lightContrast = computeContrastRatio(selectedToken.light, {
    r: 255,
    g: 255,
    b: 255,
    a: 1,
  });
  const darkContrast = computeContrastRatio(selectedToken.dark, {
    r: 0,
    g: 0,
    b: 0,
    a: 1,
  });

  const handleCopyTokenValue = async () => {
    const val = formatColorTokenValue(selectedToken, effectiveMode, config.format);
    try {
      await navigator.clipboard.writeText(val);
      setCopiedValue(true);
      window.setTimeout(() => setCopiedValue(false), 1500);
    } catch {
      setCopiedValue(false);
    }
  };

  return (
    <aside
      aria-label="Color scheme inspector"
      className="flex w-full shrink-0 flex-col rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      {/* Inspector Tabs */}
      <div
        role="tablist"
        aria-label="Inspector sections"
        className="mb-4 grid grid-cols-2 rounded-xl bg-[#F2F4F7] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'token'}
          onClick={() => setActiveTab('token')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'token'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Token Readout
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'display'}
          onClick={() => setActiveTab('display')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'display'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Filter &amp; Swatches
        </button>
      </div>

      {activeTab === 'token' ? (
        <div className="flex flex-col gap-4">
          {/* Selected Swatch Preview Card */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="flex items-center gap-3">
              <div
                className="h-12 w-12 shrink-0 rounded-xl border border-black/10 shadow-xs"
                style={{
                  backgroundColor:
                    effectiveMode === 'dark' ? selectedToken.darkCss : selectedToken.lightCss,
                }}
              />
              <div className="min-w-0 flex-1">
                <div
                  className="truncate text-sm font-semibold text-[#111318]"
                  data-testid="inspector-selected-token-name"
                >
                  {selectedToken.figmaVariable}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#667085]">
                  Node {selectedToken.figmaNodeId} · Var {selectedToken.figmaVariableId}
                </div>
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[#4B5565]">{selectedToken.usage}</p>

            <button
              type="button"
              onClick={handleCopyTokenValue}
              className="mt-3 inline-flex w-full items-center justify-between rounded-lg border border-[#E2E5EC] bg-white px-2.5 py-1.5 font-mono text-[11px] text-[#111318] transition-colors hover:bg-[#F5F7FA]"
            >
              <span className="truncate">
                {formatColorTokenValue(selectedToken, effectiveMode, config.format)}
              </span>
              {copiedValue ? (
                <Check className="ml-2 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="ml-2 h-3.5 w-3.5 shrink-0 text-[#667085]" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Value Format Switcher */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Readout Format</span>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ format: opt.id })}
                  className={`rounded-lg py-1 text-xs font-medium transition-colors ${
                    config.format === opt.id
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Light vs Dark Polarity Comparison */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="mb-2 text-[11px] font-semibold text-[#111318]">
              Light &amp; Dark Polarity Values
            </div>
            <dl className="flex flex-col gap-2 font-mono text-[11px] tabular-nums">
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-1.5 text-[#5B6170]">
                  <span
                    className="h-3 w-3 rounded-full border border-black/15"
                    style={{ backgroundColor: selectedToken.lightCss }}
                  />
                  Light
                </dt>
                <dd className="truncate font-medium text-[#111318]">{selectedToken.lightHex}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-1.5 text-[#5B6170]">
                  <span
                    className="h-3 w-3 rounded-full border border-black/15"
                    style={{ backgroundColor: selectedToken.darkCss }}
                  />
                  Dark
                </dt>
                <dd className="truncate font-medium text-[#111318]">{selectedToken.darkHex}</dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-[#E8ECF2] pt-2">
                <dt className="text-[#5B6170]">CSS Var</dt>
                <dd className="truncate text-[#0066CC]">{selectedToken.cssVar}</dd>
              </div>
            </dl>
          </div>

          {/* WCAG Contrast Diagnostics */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="mb-2 text-[11px] font-semibold text-[#111318]">
              Contrast vs Backgrounds/Primary
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px] tabular-nums">
              <div className="rounded-lg border border-[#E5E7EE] bg-white px-2.5 py-2">
                <div className="text-[10px] text-[#667085]">On #FFFFFF</div>
                <div className="mt-0.5 font-semibold text-[#111318]">
                  {lightContrast}:1 ({getWcagGrade(lightContrast)})
                </div>
              </div>
              <div className="rounded-lg border border-[#2A2F3D] bg-[#111318] px-2.5 py-2 text-white">
                <div className="text-[10px] text-white/60">On #000000</div>
                <div className="mt-0.5 font-semibold">
                  {darkContrast}:1 ({getWcagGrade(darkContrast)})
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Search Input */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="si-color-scheme-search"
              className="text-xs font-semibold text-[#111318]"
            >
              Filter Variables
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#667085]"
                aria-hidden="true"
              />
              <input
                id="si-color-scheme-search"
                type="search"
                value={config.searchQuery}
                onChange={(e) => onChange({ searchQuery: e.target.value })}
                placeholder="Search name, hex, CSS var..."
                className="w-full rounded-xl border border-[#D9DDE6] bg-white py-2 pr-3 pl-8 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
          </div>

          {/* Group Filter */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="si-color-scheme-group"
              className="text-xs font-semibold text-[#111318]"
            >
              Figma Variable Group (15)
            </label>
            <select
              id="si-color-scheme-group"
              value={config.groupFilter}
              onChange={(e) =>
                onChange({ groupFilter: e.target.value as 'all' | ColorSchemeGroupId })
              }
              className="w-full rounded-xl border border-[#D9DDE6] bg-white px-3 py-2 text-xs font-medium text-[#111318] outline-none focus:border-[#111318]"
            >
              <option value="all">All 15 Groups (59 Tokens)</option>
              {FIGMA_COLOR_SCHEME_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label} ({g.figmaFrameId})
                </option>
              ))}
            </select>
          </div>

          {/* Swatch Tile Size */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="si-color-swatch-size"
                className="text-xs font-semibold text-[#111318]"
              >
                Swatch Height
              </label>
              <span className="font-mono text-xs tabular-nums text-[#344054]">
                {config.swatchSize}px
              </span>
            </div>
            <input
              id="si-color-swatch-size"
              type="range"
              min={48}
              max={112}
              step={4}
              value={config.swatchSize}
              onChange={(e) => onChange({ swatchSize: Number(e.target.value) })}
              className="si-slider"
            />
          </div>

          {/* Display Toggles */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show Labels &amp; Values</span>
              <input
                type="checkbox"
                checked={config.showVariableNames}
                onChange={(e) => onChange({ showVariableNames: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Alpha Checkerboard</span>
              <input
                type="checkbox"
                checked={config.showAlphaCheckerboard}
                onChange={(e) => onChange({ showAlphaCheckerboard: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>WCAG Contrast Badges</span>
              <input
                type="checkbox"
                checked={config.showContrastBadges}
                onChange={(e) => onChange({ showContrastBadges: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          </div>
        </div>
      )}

      {/* Reset Button */}
      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E5EC] bg-white py-2 text-xs font-medium text-[#344054] transition-colors hover:bg-[#F5F7FA] hover:text-[#111318]"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset to Figma Defaults
      </button>
    </aside>
  );
}
