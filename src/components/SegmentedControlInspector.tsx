import { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  SEGMENTED_CONTROL_SIZE_METRICS,
  type SegmentedControlConfig,
  type SegmentedControlOption,
  type SegmentedControlSize,
} from '../design-system/segmented-control';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface SegmentedControlInspectorProps {
  config: SegmentedControlConfig;
  onChange: (next: SegmentedControlConfig) => void;
  onSetCount: (count: number) => void;
  onAddOption: () => void;
  onUpdateOption: (id: string, patch: Partial<Omit<SegmentedControlOption, 'id'>>) => void;
  onRemoveOption: (id: string) => void;
  onMoveOption: (id: string, direction: 'up' | 'down') => void;
  onResetDefaults: () => void;
}

export function SegmentedControlInspector({
  config,
  onChange,
  onSetCount,
  onAddOption,
  onUpdateOption,
  onRemoveOption,
  onMoveOption,
  onResetDefaults,
}: SegmentedControlInspectorProps) {
  const [activeTab, setActiveTab] = useState<'segments' | 'glass'>('segments');
  const metrics = SEGMENTED_CONTROL_SIZE_METRICS[config.size];
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    config.width,
    metrics.height,
    100
  );

  const patch = (partial: Partial<SegmentedControlConfig>) =>
    onChange({ ...config, ...partial });

  const patchGlass = (partial: Partial<SegmentedControlConfig['glass']>) =>
    onChange({ ...config, glass: { ...config.glass, ...partial } });

  return (
    <aside
      aria-label="Segmented Control inspector"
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
          aria-selected={activeTab === 'segments'}
          onClick={() => setActiveTab('segments')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'segments'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Segments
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

      {activeTab === 'segments' ? (
        <div className="flex flex-col gap-4">
          {/* Size Variant */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Size Variant</span>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {(
                [
                  { id: 'large', label: 'Large (50)' },
                  { id: 'medium', label: 'Med (36)' },
                  { id: 'small', label: 'Small (28)' },
                ] as { id: SegmentedControlSize; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => patch({ size: item.id })}
                  className={`rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                    config.size === item.id
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Segment Count */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Segment Count</span>
            <div className="grid grid-cols-5 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {[2, 3, 4, 5, 6].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => onSetCount(count)}
                  className={`rounded-lg py-1 font-mono text-xs font-medium tabular-nums transition-colors ${
                    config.options.length === count
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {/* Width Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="nb-seg-width"
                className="text-xs font-semibold text-[#111318]"
              >
                Control Width
              </label>
              <span className="font-mono text-xs tabular-nums text-[#344054]">
                {config.fullWidth ? '100%' : `${config.width}px`}
              </span>
            </div>
            <input
              id="nb-seg-width"
              type="range"
              min={220}
              max={500}
              step={10}
              disabled={config.fullWidth}
              value={config.width}
              onChange={(e) => patch({ width: Number(e.target.value) })}
              className="si-slider disabled:opacity-40"
            />
          </div>

          {/* State Toggles */}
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
              <span>Full Width Container</span>
              <input
                type="checkbox"
                checked={config.fullWidth}
                onChange={(e) => patch({ fullWidth: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          </div>

          {/* Options CRUD Editor */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111318]">
                Options ({config.options.length}/6)
              </span>
              <button
                type="button"
                onClick={onAddOption}
                disabled={config.options.length >= 6}
                className="inline-flex items-center gap-1 rounded-lg border border-[#D9DDE6] bg-white px-2 py-1 text-[11px] font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                Add
              </button>
            </div>

            <div className="flex max-h-60 flex-col gap-1.5 overflow-y-auto pr-0.5">
              {config.options.map((opt, idx) => {
                const isSelected = opt.id === config.value;
                return (
                  <div
                    key={opt.id}
                    className={`flex items-center gap-1.5 rounded-xl border p-2 transition-colors ${
                      isSelected
                        ? 'border-[#0088FF]/60 bg-[#0088FF]/[0.04]'
                        : 'border-[#E5E7EE] bg-[#FAFBFD]'
                    }`}
                  >
                    <input
                      type="text"
                      value={opt.label}
                      aria-label={`Option ${idx + 1} label`}
                      onChange={(e) => onUpdateOption(opt.id, { label: e.target.value })}
                      className="min-w-0 flex-1 rounded-lg border border-[#D9DDE6] bg-white px-2 py-1 text-xs text-[#111318] outline-none focus:border-[#111318]"
                    />
                    <button
                      type="button"
                      onClick={() => patch({ value: opt.id })}
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                        isSelected
                          ? 'bg-[#0088FF] text-white'
                          : 'border border-[#D9DDE6] bg-white text-[#4B5565] hover:text-[#111318]'
                      }`}
                    >
                      {isSelected ? 'Active' : 'Select'}
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${opt.label} up`}
                      disabled={idx === 0}
                      onClick={() => onMoveOption(opt.id, 'up')}
                      className="rounded-md p-1 text-[#667085] hover:bg-white hover:text-[#111318] disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${opt.label} down`}
                      disabled={idx === config.options.length - 1}
                      onClick={() => onMoveOption(opt.id, 'down')}
                      className="rounded-md p-1 text-[#667085] hover:bg-white hover:text-[#111318] disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${opt.label}`}
                      disabled={config.options.length <= 2}
                      onClick={() => onRemoveOption(opt.id)}
                      className="rounded-md p-1 text-[#667085] hover:bg-white hover:text-red-600 disabled:opacity-30"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Exact Geometry Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#111318]">
              <span>Figma Spec Readout</span>
              <span className="font-mono text-[10px] font-normal text-[#667085]">56:2483</span>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">Height</dt>
                <dd className="text-[#111318]">{metrics.height}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Pill</dt>
                <dd className="text-[#111318]">{metrics.pillHeight}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Inset</dt>
                <dd className="text-[#111318]">{metrics.padding}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Gap</dt>
                <dd className="text-[#111318]">{metrics.gap}px</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3 text-xs leading-relaxed text-[#4B5565]">
            Switch surface to <strong>Glass</strong> on the stage to apply real-time{' '}
            <code>liquidglass.dev</code> refraction to the Segmented Control track.
          </div>

          {(
            [
              { key: 'frost', label: 'Frost Blur', min: 0, max: 32, step: 1, unit: 'px' },
              { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'depth', label: 'Bezel Depth', min: 4, max: 50, step: 1, unit: 'px' },
              { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'surfaceOpacity', label: 'Surface Tint', min: 0.1, max: 0.9, step: 0.02, unit: '' },
            ] as const
          ).map((slider) => (
            <div key={slider.key} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor={`nb-seg-glass-${slider.key}`}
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
                id={`nb-seg-glass-${slider.key}`}
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={config.glass[slider.key]}
                onChange={(e) =>
                  patchGlass({ [slider.key]: Number(e.target.value) })
                }
                className="si-slider"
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
