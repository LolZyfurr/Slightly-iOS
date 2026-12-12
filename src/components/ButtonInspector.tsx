import { useState, type ChangeEvent, type Dispatch, type SetStateAction } from 'react';
import { RotateCcw, Upload } from 'lucide-react';
import {
  BUTTON_ACCENT_COLORS,
  BUTTON_SIZE_METRICS,
  FIGMA_BUTTON_ARCHETYPES,
  type ButtonAccentPreset,
  type ButtonArchetypePresetId,
  type ButtonConfig,
  type ButtonLabelStyle,
  type ButtonSize,
  type ButtonStyle,
  type ButtonSymbolName,
} from '../design-system/button';
import { DEFAULT_CUSTOM_ICON_SVG } from '../design-system/shared/customIconSpec';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface ButtonInspectorProps {
  config: ButtonConfig;
  onChange: Dispatch<SetStateAction<ButtonConfig>>;
  onApplyArchetype: (presetId: ButtonArchetypePresetId) => void;
  onResetDefaults: () => void;
}

const STYLE_OPTIONS: { id: ButtonStyle; label: string }[] = [
  { id: 'glass-prominent', label: 'Glass Prominent' },
  { id: 'glass', label: 'Glass Regular' },
  { id: 'bordered-prominent', label: 'Bordered Prominent' },
  { id: 'bordered', label: 'Bordered Tinted' },
  { id: 'plain', label: 'Plain' },
];

const SIZE_OPTIONS: { id: ButtonSize; label: string }[] = [
  { id: 'large', label: 'Large (50)' },
  { id: 'medium', label: 'Med (36)' },
  { id: 'small', label: 'Small (28)' },
];

const LABEL_STYLE_OPTIONS: { id: ButtonLabelStyle; label: string }[] = [
  { id: 'title-only', label: 'Title Only' },
  { id: 'icon-only', label: 'Icon Only' },
  { id: 'title-and-icon', label: 'Title + Icon' },
];

const SYMBOL_OPTIONS: { id: ButtonSymbolName; label: string }[] = [
  { id: 'check', label: 'Check' },
  { id: 'play', label: 'Play' },
  { id: 'plus', label: 'Plus' },
  { id: 'sparkles', label: 'Sparkles' },
  { id: 'share', label: 'Share' },
  { id: 'heart', label: 'Heart' },
  { id: 'download', label: 'Download' },
  { id: 'trash', label: 'Trash' },
  { id: 'arrow-right', label: 'Arrow' },
];

const ACCENT_KEYS: ButtonAccentPreset[] = ['blue', 'green', 'indigo', 'orange', 'pink'];

export function ButtonInspector({
  config,
  onChange,
  onApplyArchetype,
  onResetDefaults,
}: ButtonInspectorProps) {
  const [activeTab, setActiveTab] = useState<'controls' | 'glass'>('controls');
  const metrics = BUTTON_SIZE_METRICS[config.size];
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    config.labelStyle === 'icon-only' ? metrics.height : 120,
    metrics.height,
    metrics.borderRadius
  );

  const patch = (partial: Partial<ButtonConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const patchGlass = (partial: Partial<ButtonConfig['glass']>) =>
    onChange((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));

  const handleCustomIconUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        patch({ iconSource: 'custom', customIcon: reader.result });
      }
    };
    if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  return (
    <aside
      aria-label="Button inspector"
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
          aria-selected={activeTab === 'controls'}
          onClick={() => setActiveTab('controls')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'controls'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Style &amp; Content
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'glass'}
          onClick={() => setActiveTab('glass')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'glass'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Liquid Glass
        </button>
      </div>

      {activeTab === 'controls' ? (
        <div className="flex flex-col gap-4">
          {/* Quick Figma Presets */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Figma Presets</span>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {(Object.keys(FIGMA_BUTTON_ARCHETYPES) as ButtonArchetypePresetId[]).map((id) => {
                const preset = FIGMA_BUTTON_ARCHETYPES[id];
                const matches =
                  config.buttonStyle === preset.patch.buttonStyle &&
                  config.size === preset.patch.size &&
                  config.labelStyle === preset.patch.labelStyle;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onApplyArchetype(id)}
                    className={`rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors ${
                      matches
                        ? 'bg-[#111318] text-white'
                        : 'text-[#667085] hover:text-[#111318]'
                    }`}
                  >
                    {preset.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual Style */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Button Style</span>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {STYLE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => patch({ buttonStyle: opt.id })}
                  className={`rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors ${
                    opt.id === 'plain' ? 'col-span-2' : ''
                  } ${
                    config.buttonStyle === opt.id
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Size Variant */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Size</span>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => patch({ size: opt.id })}
                  className={`rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                    config.size === opt.id
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Label Style */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Label Style</span>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {LABEL_STYLE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => patch({ labelStyle: opt.id })}
                  className={`rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                    config.labelStyle === opt.id
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Label & Symbol Inputs */}
          <div className="flex flex-col gap-2.5 border-t border-[#EEF0F5] pt-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="si-button-label" className="text-xs font-semibold text-[#111318]">
                {config.labelStyle === 'icon-only' ? 'Accessible Label' : 'Button Label'}
              </label>
              <input
                id="si-button-label"
                type="text"
                value={config.label}
                onChange={(e) => patch({ label: e.target.value })}
                className="rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>

            {config.labelStyle !== 'title-only' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#111318]">Icon</span>
                  <div
                    role="group"
                    aria-label="Button icon source"
                    className="grid grid-cols-2 rounded-lg border border-[#E5E7EE] bg-[#FAFBFD] p-0.5"
                  >
                    <button
                      type="button"
                      aria-pressed={config.iconSource !== 'custom'}
                      onClick={() => patch({ iconSource: 'preset' })}
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                        config.iconSource !== 'custom'
                          ? 'bg-[#111318] text-white'
                          : 'text-[#667085] hover:text-[#111318]'
                      }`}
                    >
                      Preset
                    </button>
                    <button
                      type="button"
                      aria-pressed={config.iconSource === 'custom'}
                      onClick={() =>
                        patch({
                          iconSource: 'custom',
                          customIcon:
                            config.customIcon && config.customIcon.trim().length > 0
                              ? config.customIcon
                              : DEFAULT_CUSTOM_ICON_SVG,
                        })
                      }
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                        config.iconSource === 'custom'
                          ? 'bg-[#111318] text-white'
                          : 'text-[#667085] hover:text-[#111318]'
                      }`}
                    >
                      Custom
                    </button>
                  </div>
                </div>

                {config.iconSource === 'custom' ? (
                  <div className="flex flex-col gap-1.5 rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-2.5">
                    <label
                      htmlFor="si-button-custom-icon"
                      className="text-[11px] font-medium text-[#4B5565]"
                    >
                      SVG markup, path data, URL, or emoji
                    </label>
                    <input
                      id="si-button-custom-icon"
                      type="text"
                      value={config.customIcon ?? ''}
                      placeholder="<svg ...> or 🚀 or https://..."
                      onChange={(e) =>
                        patch({ iconSource: 'custom', customIcon: e.target.value })
                      }
                      className="rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 font-mono text-[11px] text-[#111318] outline-none focus:border-[#111318]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1">
                        {[
                          { label: 'Bolt SVG', value: DEFAULT_CUSTOM_ICON_SVG },
                          { label: '★', value: '★' },
                          { label: '🚀', value: '🚀' },
                        ].map((sample) => (
                          <button
                            key={sample.label}
                            type="button"
                            onClick={() =>
                              patch({ iconSource: 'custom', customIcon: sample.value })
                            }
                            className="rounded-md border border-[#D9DDE6] bg-white px-2 py-0.5 text-[11px] font-medium text-[#344054] transition-colors hover:border-[#111318] hover:text-[#111318]"
                          >
                            {sample.label}
                          </button>
                        ))}
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#D9DDE6] bg-white px-2 py-0.5 text-[11px] font-medium text-[#344054] transition-colors hover:border-[#111318] hover:text-[#111318]">
                        <Upload className="h-3 w-3" aria-hidden="true" />
                        Upload
                        <input
                          type="file"
                          accept=".svg,image/*"
                          onChange={handleCustomIconUpload}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="si-button-symbol"
                      className="text-[11px] font-medium text-[#4B5565]"
                    >
                      SF Symbol Preset
                    </label>
                    <select
                      id="si-button-symbol"
                      value={config.symbol}
                      onChange={(e) => patch({ symbol: e.target.value as ButtonSymbolName })}
                      className="rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
                    >
                      {SYMBOL_OPTIONS.map((sym) => (
                        <option key={sym.id} value={sym.id}>
                          {sym.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Accent Color */}
          <div className="flex items-center justify-between border-t border-[#EEF0F5] pt-3">
            <span className="text-xs font-semibold text-[#111318]">Accent Tint</span>
            <div className="flex items-center gap-1.5" role="group" aria-label="Accent tint">
              {ACCENT_KEYS.map((key) => {
                const token = BUTTON_ACCENT_COLORS[key];
                const isSelected = config.accent === key && !config.destructive;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-label={token.label}
                    aria-pressed={isSelected}
                    onClick={() => patch({ accent: key, destructive: false })}
                    className={`h-6 w-6 rounded-full border-2 transition-transform ${
                      isSelected ? 'scale-110 border-[#111318]' : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: token[config.mode] }}
                  />
                );
              })}
            </div>
          </div>

          {/* State Checkboxes */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Is Enabled</span>
              <input
                type="checkbox"
                checked={config.enabled}
                onChange={(e) => patch({ enabled: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Destructive (Red)</span>
              <input
                type="checkbox"
                checked={config.destructive}
                onChange={(e) => patch({ destructive: e.target.checked })}
                className="h-4 w-4 accent-[#FF383C]"
              />
            </label>
            {config.labelStyle !== 'icon-only' && (
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
                <span>Full Width Container</span>
                <input
                  type="checkbox"
                  checked={config.fullWidth}
                  onChange={(e) => patch({ fullWidth: e.target.checked })}
                  className="h-4 w-4 accent-[#111318]"
                />
              </label>
            )}
          </div>

          {/* Exact Geometry Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#111318]">
              <span>Figma Spec Readout</span>
              <span className="font-mono text-[10px] font-normal text-[#667085]">
                61:964 · 61:955 · 61:951
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">Height</dt>
                <dd className="text-[#111318]">{metrics.height}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Radius</dt>
                <dd className="text-[#111318]">{metrics.borderRadius}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Pad X/Y</dt>
                <dd className="text-[#111318]">
                  {config.labelStyle === 'icon-only'
                    ? '0×0'
                    : `${metrics.paddingX}×${metrics.paddingY}`}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Type</dt>
                <dd className="text-[#111318]">
                  {metrics.fontSize}/{metrics.lineHeight}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3 text-xs leading-relaxed text-[#4B5565]">
            Applies to <strong>Glass Prominent</strong> &amp; <strong>Glass Regular</strong> button
            styles using Figma&rsquo;s <code>Liquid Glass/Frost - Regular (6px)</code> optics.
          </div>

          {(
            [
              { key: 'frost', label: 'Frost Blur', min: 0, max: 32, step: 1, unit: 'px' },
              { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'depth', label: 'Bezel Depth', min: 4, max: 50, step: 1, unit: 'px' },
              { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
              {
                key: 'surfaceOpacity',
                label: 'White Backing',
                min: 0.1,
                max: 0.98,
                step: 0.02,
                unit: '',
              },
            ] as const
          ).map((slider) => (
            <div key={slider.key} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor={`si-btn-glass-${slider.key}`}
                  className="text-xs font-medium text-[#344054]"
                >
                  {slider.label}
                </label>
                <span className="font-mono text-xs tabular-nums text-[#111318]">
                  {config.glass[slider.key]}
                  {slider.unit}
                </span>
              </div>
              <input
                id={`si-btn-glass-${slider.key}`}
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={config.glass[slider.key]}
                onChange={(e) => patchGlass({ [slider.key]: Number(e.target.value) })}
                className="nb-slider"
              />
            </div>
          ))}

          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3 font-mono text-[11px] tabular-nums text-[#4B5565]">
            <div className="mb-1 font-sans text-[11px] font-semibold text-[#111318]">
              liquidglass.dev Parameters
            </div>
            <div>
              ior: {mappedGlass.ior.toFixed(2)} · bezel: {mappedGlass.bezel.toFixed(2)} · blur:{' '}
              {mappedGlass.blur}px
            </div>
          </div>
        </div>
      )}

      {/* Reset Button */}
      <button
        type="button"
        onClick={onResetDefaults}
        className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E5EC] bg-white py-2 text-xs font-medium text-[#344054] transition-colors hover:bg-[#F5F7FA] hover:text-[#111318]"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset to Figma Defaults
      </button>
    </aside>
  );
}
