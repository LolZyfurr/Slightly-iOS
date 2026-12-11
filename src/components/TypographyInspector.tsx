import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_TYPOGRAPHY_SCALES,
  formatLetterSpacing,
  getAvailableVariantsForScale,
  getTypographyStyle,
  type TypographyAlign,
  type TypographyColor,
  type TypographyConfig,
  type TypographyElement,
  type TypographyScale,
  type TypographyVariant,
} from '../design-system/typography';

interface TypographyInspectorProps {
  config: TypographyConfig;
  onChange: (patch: Partial<TypographyConfig>) => void;
  onSelectStyle: (scale: TypographyScale, variant: TypographyVariant) => void;
  onReset: () => void;
}

const VARIANT_OPTIONS: { id: TypographyVariant; label: string }[] = [
  { id: 'regular', label: 'Regular' },
  { id: 'emphasized', label: 'Emphasized' },
  { id: 'italic', label: 'Italic' },
  { id: 'emphasized-italic', label: 'Emph. Italic' },
];

const COLOR_OPTIONS: { id: TypographyColor; label: string }[] = [
  { id: 'primary', label: 'Primary' },
  { id: 'secondary', label: 'Secondary' },
  { id: 'tertiary', label: 'Tertiary' },
  { id: 'accent', label: 'Accent Blue' },
  { id: 'destructive', label: 'Destructive' },
];

const ELEMENT_OPTIONS: ('auto' | TypographyElement)[] = [
  'auto',
  'h1',
  'h2',
  'h3',
  'h4',
  'p',
  'span',
  'label',
];

export function TypographyInspector({
  config,
  onChange,
  onSelectStyle,
  onReset,
}: TypographyInspectorProps) {
  const [activeTab, setActiveTab] = useState<'style' | 'preview'>('style');
  const activeStyle = getTypographyStyle(config.scale, config.variant);
  const availableVariants = getAvailableVariantsForScale(config.scale);

  return (
    <aside
      aria-label="Typography inspector"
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
          aria-selected={activeTab === 'style'}
          onClick={() => setActiveTab('style')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'style'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Type Style
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'preview'}
          onClick={() => setActiveTab('preview')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'preview'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Scale &amp; Preview
        </button>
      </div>

      {activeTab === 'style' ? (
        <div className="flex flex-col gap-4">
          {/* Scale Select */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="nb-type-scale-select"
              className="text-xs font-semibold text-[#111318]"
            >
              Scale (10 Figma Levels)
            </label>
            <select
              id="nb-type-scale-select"
              value={config.scale}
              onChange={(e) => onSelectStyle(e.target.value as TypographyScale, config.variant)}
              className="w-full rounded-xl border border-[#D9DDE6] bg-white px-3 py-2 text-xs font-medium text-[#111318] outline-none focus:border-[#111318]"
            >
              {FIGMA_TYPOGRAPHY_SCALES.map((s) => (
                <option key={s.scale} value={s.scale}>
                  {s.label} — {s.fontSize}/{s.lineHeight}px ({formatLetterSpacing(s.letterSpacing)})
                </option>
              ))}
            </select>
          </div>

          {/* Variant Selector */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Weight &amp; Style Variant</span>
            <div className="grid grid-cols-2 gap-1.5">
              {VARIANT_OPTIONS.map((opt) => {
                const supported = availableVariants.includes(opt.id);
                const selected = activeStyle.variant === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={!supported}
                    onClick={() => onSelectStyle(config.scale, opt.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[#111318] bg-[#111318] text-white'
                        : supported
                          ? 'border-[#E2E5EC] bg-white text-[#344054] hover:bg-[#F5F7FA]'
                          : 'cursor-not-allowed border-[#EEF0F5] bg-[#F8F9FB] text-[#B0B7C3]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {!availableVariants.includes('italic') && (
              <p className="text-[11px] leading-snug text-[#667085]">
                Figma defines Regular and Emphasized only for display headings (Large Title through
                Title 3).
              </p>
            )}
          </div>

          {/* Color & Semantic Tag */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nb-type-color-select"
                className="text-xs font-semibold text-[#111318]"
              >
                Ink Token
              </label>
              <select
                id="nb-type-color-select"
                value={config.color}
                onChange={(e) => onChange({ color: e.target.value as TypographyColor })}
                className="w-full rounded-xl border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              >
                {COLOR_OPTIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nb-type-element-select"
                className="text-xs font-semibold text-[#111318]"
              >
                HTML Tag
              </label>
              <select
                id="nb-type-element-select"
                value={config.as}
                onChange={(e) =>
                  onChange({ as: e.target.value as 'auto' | TypographyElement })
                }
                className="w-full rounded-xl border border-[#D9DDE6] bg-white px-2.5 py-1.5 font-mono text-xs text-[#111318] outline-none focus:border-[#111318]"
              >
                {ELEMENT_OPTIONS.map((el) => (
                  <option key={el} value={el}>
                    {el === 'auto' ? `auto (<${activeStyle.defaultElement}>)` : `<${el}>`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Alignment */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Alignment</span>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {(['left', 'center', 'right'] as TypographyAlign[]).map((align) => (
                <button
                  key={align}
                  type="button"
                  onClick={() => onChange({ align })}
                  className={`rounded-lg py-1 text-xs font-medium capitalize transition-colors ${
                    config.align === align
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {align}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Tabular Numerals</span>
              <input
                type="checkbox"
                checked={config.tabularNums}
                onChange={(e) => onChange({ tabularNums: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Single-Line Truncate</span>
              <input
                type="checkbox"
                checked={config.truncate}
                onChange={(e) => onChange({ truncate: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          </div>

          {/* Exact Figma Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-[#111318]">
              <span>Figma Style Readout</span>
              <span className="font-mono text-[10px] font-normal text-[#667085]">
                {activeStyle.figmaNodeId}
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">Size</dt>
                <dd className="font-medium text-[#111318]">{activeStyle.fontSize}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Leading</dt>
                <dd className="font-medium text-[#111318]">{activeStyle.lineHeight}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Track</dt>
                <dd className="font-medium text-[#111318]">
                  {formatLetterSpacing(activeStyle.letterSpacing)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Weight</dt>
                <dd className="font-medium text-[#111318]">{activeStyle.fontWeight}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Sample Text Mode */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Specimen Text Mode</span>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              <button
                type="button"
                onClick={() => onChange({ sampleMode: 'figma-labels' })}
                className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  config.sampleMode === 'figma-labels'
                    ? 'bg-[#111318] text-white'
                    : 'text-[#667085] hover:text-[#111318]'
                }`}
              >
                Figma Labels
              </button>
              <button
                type="button"
                onClick={() => onChange({ sampleMode: 'custom' })}
                className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  config.sampleMode === 'custom'
                    ? 'bg-[#111318] text-white'
                    : 'text-[#667085] hover:text-[#111318]'
                }`}
              >
                Custom Copy
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="nb-type-custom-copy"
              className="text-xs font-semibold text-[#111318]"
            >
              Live Specimen Copy
            </label>
            <textarea
              id="nb-type-custom-copy"
              rows={3}
              value={config.customText}
              onChange={(e) =>
                onChange({
                  customText: e.target.value,
                  sampleMode: 'custom',
                })
              }
              placeholder="Type custom copy to test across all 32 styles..."
              className="w-full resize-none rounded-xl border border-[#D9DDE6] bg-white px-3 py-2 text-xs text-[#111318] outline-none focus:border-[#111318]"
            />
          </div>

          {/* Font List Variant Filter */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Filter Font List Rows</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'all', label: 'All 32 Styles' },
                  { id: 'regular', label: 'Regular (10)' },
                  { id: 'emphasized', label: 'Emphasized (10)' },
                  { id: 'italic', label: 'Italic (6)' },
                ] as const
              ).map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onChange({ variantFilter: filter.id })}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                    config.variantFilter === filter.id
                      ? 'border-[#111318] bg-[#111318] text-white'
                      : 'border-[#E2E5EC] bg-white text-[#344054] hover:bg-[#F5F7FA]'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Type Scale Multiplier */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="nb-type-scale-factor"
                className="text-xs font-semibold text-[#111318]"
              >
                Dynamic Type Scale
              </label>
              <span className="font-mono text-xs tabular-nums text-[#344054]">
                {config.scaleFactor.toFixed(2)}×
              </span>
            </div>
            <input
              id="nb-type-scale-factor"
              type="range"
              min={0.8}
              max={1.35}
              step={0.05}
              value={config.scaleFactor}
              onChange={(e) => onChange({ scaleFactor: Number(e.target.value) })}
              className="si-slider"
            />
            <div className="flex justify-between font-mono text-[10px] text-[#667085]">
              <span>0.80× Compact</span>
              <span>1.00× Default</span>
              <span>1.35× AX</span>
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between border-t border-[#EEF0F5] pt-3 text-xs text-[#344054]">
            <span>Show Metric Guides (Loupe)</span>
            <input
              type="checkbox"
              checked={config.showMetricGuides}
              onChange={(e) => onChange({ showMetricGuides: e.target.checked })}
              className="h-4 w-4 accent-[#111318]"
            />
          </label>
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
