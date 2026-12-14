import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  mapFigmaGlassToLiquidGlass,
  type FigmaGlassTokens,
} from '../design-system/shared/glassTokens';
import {
  SLIDER_ACCENT_COLORS,
  SLIDER_SYMBOL_PRESETS,
  type SliderAccentPreset,
  type SliderConfig,
  type SliderSymbolPreset,
  type SliderVisualState,
} from '../design-system/slider';

interface SliderInspectorProps {
  config: SliderConfig;
  onChange: (updater: (prev: SliderConfig) => SliderConfig) => void;
  onResetDefaults: () => void;
}

interface RangeFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (value: number) => void;
}

const RangeField: React.FC<RangeFieldProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  unit = '',
  onChange,
}) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <label htmlFor={id} className="font-medium text-[#2A2F3A]">
        {label}
      </label>
      <span className="font-mono tabular-nums text-[#5B6170]">
        {value}
        {unit}
      </span>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="si-slider"
    />
  </div>
);

export const SliderInspector: React.FC<SliderInspectorProps> = ({
  config,
  onChange,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<'properties' | 'optics'>('properties');

  const updateGlass = <K extends keyof FigmaGlassTokens>(key: K, value: FigmaGlassTokens[K]) => {
    onChange((prev) => ({
      ...prev,
      glass: {
        ...prev.glass,
        [key]: value,
      },
    }));
  };

  const mappedOptics = mapFigmaGlassToLiquidGlass(config.glass, 50, 32, 100);

  return (
    <aside
      aria-label="Slider inspector"
      className="flex w-full shrink-0 flex-col rounded-2xl border border-[#E4E7EE] bg-white lg:sticky lg:top-20 lg:max-h-[calc(100vh-104px)] lg:w-[348px]"
    >
      {/* Inspector Tab Header */}
      <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 py-3">
        <div
          role="tablist"
          aria-label="Inspector sections"
          className="grid w-full grid-cols-2 gap-1 rounded-lg bg-[#F2F4F8] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'properties'}
            onClick={() => setActiveTab('properties')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'properties'
                ? 'bg-white text-[#111318] shadow-xs'
                : 'text-[#5B6170] hover:text-[#111318]'
            }`}
          >
            Properties
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'optics'}
            onClick={() => setActiveTab('optics')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'optics'
                ? 'bg-white text-[#111318] shadow-xs'
                : 'text-[#5B6170] hover:text-[#111318]'
            }`}
          >
            Active Glass
          </button>
        </div>
      </div>

      {/* Inspector Body */}
      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        {activeTab === 'properties' ? (
          <>
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#5B6170]">Figma Variants</div>

              <RangeField
                id="sl-value"
                label="Value"
                value={config.value}
                min={config.min}
                max={config.max}
                step={config.step}
                unit="%"
                onChange={(val) => onChange((prev) => ({ ...prev, value: val }))}
              />

              <div className="space-y-1.5">
                <div className="text-xs font-medium text-[#2A2F3A]">Knob State</div>
                <div className="grid grid-cols-2 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-0.5">
                  {(['idle', 'active'] as SliderVisualState[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onChange((prev) => ({ ...prev, state: st }))}
                      className={`rounded-md py-1.5 text-xs font-medium capitalize transition-colors ${
                        config.state === st
                          ? 'bg-[#111318] text-white'
                          : 'text-[#5B6170] hover:text-[#111318]'
                      }`}
                    >
                      {st === 'active' ? 'Active (Glass)' : 'Idle'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-medium text-[#2A2F3A]">Track Accent</div>
                <div className="flex items-center gap-2">
                  {(Object.keys(SLIDER_ACCENT_COLORS) as SliderAccentPreset[]).map((key) => {
                    const color =
                      config.mode === 'dark'
                        ? SLIDER_ACCENT_COLORS[key].dark
                        : SLIDER_ACCENT_COLORS[key].light;
                    const active = config.accent === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-label={`Accent ${SLIDER_ACCENT_COLORS[key].label}`}
                        onClick={() => onChange((prev) => ({ ...prev, accent: key }))}
                        className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform ${
                          active
                            ? 'scale-105 border-[#111318] ring-2 ring-[#111318]/20'
                            : 'border-black/10 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    );
                  })}
                </div>
              </div>

              <RangeField
                id="sl-width"
                label="Width"
                value={config.width}
                min={260}
                max={460}
                step={4}
                unit="px"
                onChange={(val) => onChange((prev) => ({ ...prev, width: val }))}
              />
            </div>

            <hr className="border-[#ECEEF2]" />

            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#5B6170]">Ticks &amp; Symbols</div>

              <div className="flex items-center justify-between">
                <label htmlFor="sl-show-ticks" className="text-xs font-medium text-[#2A2F3A]">
                  Show Ticks
                </label>
                <input
                  id="sl-show-ticks"
                  type="checkbox"
                  checked={config.showTicks}
                  onChange={(e) => onChange((prev) => ({ ...prev, showTicks: e.target.checked }))}
                  className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                />
              </div>

              {config.showTicks && (
                <>
                  <RangeField
                    id="sl-tick-count"
                    label="Tick count"
                    value={config.tickCount}
                    min={3}
                    max={9}
                    step={1}
                    onChange={(val) => onChange((prev) => ({ ...prev, tickCount: val }))}
                  />
                  <div className="flex items-center justify-between">
                    <label htmlFor="sl-snap-ticks" className="text-xs font-medium text-[#2A2F3A]">
                      Snap to Ticks
                    </label>
                    <input
                      id="sl-snap-ticks"
                      type="checkbox"
                      checked={config.snapToTicks}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, snapToTicks: e.target.checked }))
                      }
                      className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-between pt-1">
                <label htmlFor="sl-show-symbols" className="text-xs font-medium text-[#2A2F3A]">
                  Show Symbols
                </label>
                <input
                  id="sl-show-symbols"
                  type="checkbox"
                  checked={config.showSymbols}
                  onChange={(e) => onChange((prev) => ({ ...prev, showSymbols: e.target.checked }))}
                  className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                />
              </div>

              {config.showSymbols && (
                <div className="space-y-1.5">
                  <label htmlFor="sl-symbol-preset" className="text-xs font-medium text-[#2A2F3A]">
                    Symbol Pair
                  </label>
                  <select
                    id="sl-symbol-preset"
                    value={config.symbolPreset}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        symbolPreset: e.target.value as SliderSymbolPreset,
                      }))
                    }
                    className="w-full rounded-lg border border-[#DCE0E8] bg-white px-2.5 py-1.5 text-xs font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
                  >
                    {SLIDER_SYMBOL_PRESETS.map((preset) => (
                      <option key={preset.id} value={preset.id}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <label htmlFor="sl-show-sep" className="text-xs font-medium text-[#2A2F3A]">
                  Top Vibrant Separator
                </label>
                <input
                  id="sl-show-sep"
                  type="checkbox"
                  checked={config.showSeparator}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, showSeparator: e.target.checked }))
                  }
                  className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                />
              </div>

              <div className="flex items-center justify-between">
                <label htmlFor="sl-disabled" className="text-xs font-medium text-[#2A2F3A]">
                  Disabled
                </label>
                <input
                  id="sl-disabled"
                  type="checkbox"
                  checked={config.disabled}
                  onChange={(e) => onChange((prev) => ({ ...prev, disabled: e.target.checked }))}
                  className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#5B6170]">
                Active Knob Liquid Glass Optics
              </div>
              <p className="text-xs leading-relaxed text-[#5B6170]">
                Switch Knob State to <strong>Active (Glass)</strong> or drag the thumb on stage to
                inspect live native CSS <code className="text-[11px]">backdrop-filter</code> glass lens blur.
              </p>

              <RangeField
                id="sl-glass-frost"
                label="Frost (Radius)"
                value={config.glass.frost}
                min={0}
                max={24}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('frost', v)}
              />
              <RangeField
                id="sl-glass-refraction"
                label="Refraction"
                value={config.glass.refraction}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('refraction', v)}
              />
              <RangeField
                id="sl-glass-depth"
                label="Depth"
                value={config.glass.depth}
                min={4}
                max={40}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('depth', v)}
              />
              <RangeField
                id="sl-glass-dispersion"
                label="Dispersion (Chroma)"
                value={config.glass.dispersion}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('dispersion', v)}
              />
              <RangeField
                id="sl-glass-surface-opacity"
                label="Surface fill opacity"
                value={config.glass.surfaceOpacity}
                min={0.08}
                max={0.85}
                step={0.05}
                onChange={(v) => updateGlass('surfaceOpacity', v)}
              />
            </div>

            <hr className="border-[#ECEEF2]" />

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-[#5B6170]">
                Computed Native Blur Parameters
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-[#ECEEF2] bg-[#FAFBFD] p-3 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">refraction</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">
                    {mappedOptics.refraction}px
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">bezel</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.bezel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">chroma</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.chroma}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">blur</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.blur}px</dd>
                </div>
              </dl>
            </div>
          </>
        )}
      </div>

      {/* Persistent Reset Footer */}
      <div className="border-t border-[#ECEEF2] p-3">
        <button
          type="button"
          onClick={onResetDefaults}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCE0E8] bg-[#FAFBFD] px-3 py-2 text-xs font-semibold text-[#111318] transition-colors hover:bg-[#F0F2F7]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#5B6170]" aria-hidden="true" />
          Reset to Figma Defaults
        </button>
      </div>
    </aside>
  );
};
