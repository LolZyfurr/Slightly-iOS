import { useState, type Dispatch, type SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_STEPPER_ARCHETYPES,
  STEPPER_VARIANT_METRICS,
  clampStepperValue,
  clampStepperWidth,
  type StepperArchetypePresetId,
  type StepperConfig,
} from '../design-system/stepper';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface StepperInspectorProps {
  config: StepperConfig;
  onChange: Dispatch<SetStateAction<StepperConfig>>;
  onApplyArchetype: (presetId: StepperArchetypePresetId) => void;
  onResetDefaults: () => void;
}

const ARCHETYPE_IDS: readonly StepperArchetypePresetId[] = [
  'pill',
  'inside-field',
  'outside-field',
  'no-field',
];

export function StepperInspector({
  config,
  onChange,
  onApplyArchetype,
  onResetDefaults,
}: StepperInspectorProps) {
  const [activeTab, setActiveTab] = useState<'controls' | 'glass'>('controls');
  const metrics = STEPPER_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampStepperWidth(config.width, config.variant);
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    resolvedWidth,
    metrics.height,
    metrics.height / 2
  );

  const patch = (partial: Partial<StepperConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const patchGlass = (partial: Partial<StepperConfig['glass']>) =>
    onChange((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));

  return (
    <aside
      aria-label="Stepper inspector"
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
          Variant &amp; Range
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
          {/* Archetype Variant */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Figma Archetype</span>
            <div className="grid grid-cols-2 gap-1.5">
              {ARCHETYPE_IDS.map((id) => {
                const preset = FIGMA_STEPPER_ARCHETYPES[id];
                const active = config.variant === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onApplyArchetype(id)}
                    className={`flex flex-col items-start rounded-xl border px-2.5 py-2 text-left transition-colors ${
                      active
                        ? 'border-[#111318] bg-[#111318] text-white'
                        : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
                    }`}
                  >
                    <span className="text-xs font-semibold">{preset.label}</span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        active ? 'text-white/75' : 'text-[#667085]'
                      }`}
                    >
                      {preset.figmaNodeId} · {STEPPER_VARIANT_METRICS[id].height}px
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Value, Min, Max, Step */}
          <div className="grid grid-cols-2 gap-2 border-t border-[#EEF0F5] pt-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="si-st-val" className="text-xs font-semibold text-[#111318]">
                Value
              </label>
              <input
                id="si-st-val"
                type="number"
                value={config.value}
                onChange={(e) =>
                  patch({
                    value: clampStepperValue(Number(e.target.value), config.min, config.max),
                  })
                }
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="si-st-step" className="text-xs font-semibold text-[#111318]">
                Step
              </label>
              <input
                id="si-st-step"
                type="number"
                min={0.1}
                step={0.5}
                value={config.step}
                onChange={(e) => {
                  const nextStep = Number(e.target.value);
                  if (Number.isFinite(nextStep) && nextStep > 0) patch({ step: nextStep });
                }}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="si-st-min" className="text-xs font-semibold text-[#111318]">
                Min
              </label>
              <input
                id="si-st-min"
                type="number"
                value={config.min}
                onChange={(e) => {
                  const nextMin = Number(e.target.value);
                  if (Number.isFinite(nextMin)) {
                    patch({
                      min: nextMin,
                      value: clampStepperValue(config.value, nextMin, config.max),
                    });
                  }
                }}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="si-st-max" className="text-xs font-semibold text-[#111318]">
                Max
              </label>
              <input
                id="si-st-max"
                type="number"
                value={config.max}
                onChange={(e) => {
                  const nextMax = Number(e.target.value);
                  if (Number.isFinite(nextMax)) {
                    patch({
                      max: nextMax,
                      value: clampStepperValue(config.value, config.min, nextMax),
                    });
                  }
                }}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
          </div>

          {/* Width Slider */}
          {metrics.maxWidth > metrics.minWidth && (
            <div className="flex flex-col gap-1.5 border-t border-[#EEF0F5] pt-3">
              <div className="flex items-center justify-between">
                <label htmlFor="si-st-width" className="text-xs font-medium text-[#344054]">
                  Control Width
                </label>
                <span className="font-mono text-xs tabular-nums text-[#111318]">
                  {resolvedWidth}px
                </span>
              </div>
              <input
                id="si-st-width"
                type="range"
                min={metrics.minWidth}
                max={metrics.maxWidth}
                step={2}
                value={resolvedWidth}
                onChange={(e) => patch({ width: Number(e.target.value) })}
                className="si-slider"
              />
            </div>
          )}

          {/* Toggles */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            {config.variant === 'pill' && (
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
                <span>Liquid Glass Pill Surface</span>
                <input
                  type="checkbox"
                  checked={config.surface === 'glass'}
                  onChange={(e) =>
                    patch({ surface: e.target.checked ? 'glass' : 'standard' })
                  }
                  className="h-4 w-4 accent-[#111318]"
                />
              </label>
            )}
            {metrics.hasField && (
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
                <span>Editable Numeric Input</span>
                <input
                  type="checkbox"
                  checked={config.editable}
                  onChange={(e) => patch({ editable: e.target.checked })}
                  className="h-4 w-4 accent-[#111318]"
                />
              </label>
            )}
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Wrap Around Min / Max</span>
              <input
                type="checkbox"
                checked={config.wraps}
                onChange={(e) => patch({ wraps: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show External Value Readout</span>
              <input
                type="checkbox"
                checked={config.showExternalValue}
                onChange={(e) => patch({ showExternalValue: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Disabled</span>
              <input
                type="checkbox"
                checked={config.disabled}
                onChange={(e) => patch({ disabled: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          </div>

          {/* Exact Spec Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#344054]">
              <span>Figma Spec Readout</span>
              <span className="font-mono tabular-nums text-[#667085]">{metrics.figmaNodeId}</span>
            </div>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">Box</dt>
                <dd className="text-[#111318]">
                  {resolvedWidth}×{metrics.height}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Radius</dt>
                <dd className="text-[#111318]">{metrics.cornerRadius}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Divider</dt>
                <dd className="text-[#111318]">{metrics.separatorSize}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Field</dt>
                <dd className="text-[#111318]">{metrics.hasField ? 'Yes' : 'None'}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {!(config.variant === 'pill' && config.surface === 'glass') && (
            <div className="rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-3 text-xs text-[#4B5565]">
              Switch to the <strong className="text-[#111318]">iOS Pill</strong> archetype and enable{' '}
              <strong className="text-[#111318]">Liquid Glass Pill Surface</strong> to tune live
              native CSS <code className="font-mono text-[#111318]">backdrop-filter</code> blur.
            </div>
          )}

          {(
            [
              { key: 'frost', label: 'Frost - Regular', min: 0, max: 32, step: 1, unit: 'px' },
              { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'depth', label: 'Depth - Regular', min: 4, max: 60, step: 1, unit: 'px' },
              { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'splay', label: 'Splay - Regular', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'surfaceOpacity', label: 'Surface Opacity', min: 0.2, max: 1, step: 0.05, unit: '' },
            ] as const
          ).map((ctrl) => {
            const val = config.glass[ctrl.key];
            return (
              <div key={ctrl.key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={`si-st-glass-${ctrl.key}`} className="font-medium text-[#344054]">
                    {ctrl.label}
                  </label>
                  <span className="font-mono tabular-nums text-[#111318]">
                    {ctrl.step < 1 ? val.toFixed(2) : val}
                    {ctrl.unit}
                  </span>
                </div>
                <input
                  id={`si-st-glass-${ctrl.key}`}
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={val}
                  onChange={(e) => patchGlass({ [ctrl.key]: Number(e.target.value) })}
                  className="si-slider"
                />
              </div>
            );
          })}

          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="text-[11px] font-semibold text-[#344054]">
              Native CSS Blur Output
            </div>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">blur</dt>
                <dd className="text-[#111318]">{mappedGlass.blur}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">saturate</dt>
                <dd className="text-[#111318]">{mappedGlass.saturation}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">specular</dt>
                <dd className="text-[#111318]">{mappedGlass.specular}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">bezel</dt>
                <dd className="text-[#111318]">{mappedGlass.bezel}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Footer Reset */}
      <button
        type="button"
        onClick={onResetDefaults}
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E5EC] bg-white py-2 text-xs font-medium text-[#344054] transition-colors hover:bg-[#F5F7FA] hover:text-[#111318]"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset to Figma Defaults
      </button>
    </aside>
  );
}
