import { useState, type Dispatch, type SetStateAction } from 'react';
import { ArrowDown, ArrowUp, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  FIGMA_POPUP_BUTTON_ARCHETYPES,
  POPUP_BUTTON_VARIANT_METRICS,
  clampPopupButtonWidth,
  type PopupButtonArchetypePresetId,
  type PopupButtonConfig,
  type PopupButtonOption,
} from '../design-system/popup-button';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface PopupButtonInspectorProps {
  config: PopupButtonConfig;
  onChange: Dispatch<SetStateAction<PopupButtonConfig>>;
  onApplyArchetype: (presetId: PopupButtonArchetypePresetId) => void;
  onAddOption: () => void;
  onUpdateOption: (id: string, patch: Partial<Omit<PopupButtonOption, 'id'>>) => void;
  onRemoveOption: (id: string) => void;
  onMoveOption: (id: string, direction: 'up' | 'down') => void;
  onResetDefaults: () => void;
}

const ARCHETYPE_IDS: readonly PopupButtonArchetypePresetId[] = [
  'glass',
  'content-area',
  'inline',
];

export function PopupButtonInspector({
  config,
  onChange,
  onApplyArchetype,
  onAddOption,
  onUpdateOption,
  onRemoveOption,
  onMoveOption,
  onResetDefaults,
}: PopupButtonInspectorProps) {
  const [activeTab, setActiveTab] = useState<'controls' | 'glass'>('controls');
  const metrics = POPUP_BUTTON_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampPopupButtonWidth(config.width, config.variant);
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    resolvedWidth,
    metrics.height,
    metrics.height / 2
  );

  const patch = (partial: Partial<PopupButtonConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const patchGlass = (partial: Partial<PopupButtonConfig['glass']>) =>
    onChange((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));

  return (
    <aside
      aria-label="Pop-up button inspector"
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
          Variant &amp; Menu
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
            <div className="grid grid-cols-1 gap-1.5">
              {ARCHETYPE_IDS.map((id) => {
                const preset = FIGMA_POPUP_BUTTON_ARCHETYPES[id];
                const active = config.variant === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onApplyArchetype(id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors ${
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
                      {preset.figmaNodeId} · {POPUP_BUTTON_VARIANT_METRICS[id].height}px
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu Surface & Width */}
          <div className="flex flex-col gap-3 border-t border-[#EEF0F5] pt-3">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#111318]">Popover Menu Surface</span>
              <div className="grid grid-cols-2 gap-1.5">
                {(['glass', 'solid'] as const).map((surface) => (
                  <button
                    key={surface}
                    type="button"
                    onClick={() => patch({ menuSurface: surface })}
                    className={`rounded-lg border py-1.5 text-xs font-medium capitalize transition-colors ${
                      config.menuSurface === surface
                        ? 'border-[#111318] bg-[#111318] text-white'
                        : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
                    }`}
                  >
                    {surface}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Auto Width (HUG)</span>
              <input
                type="checkbox"
                checked={config.autoWidth}
                onChange={(e) => patch({ autoWidth: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>

            {!config.autoWidth && (
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <label htmlFor="si-pb-width" className="text-xs font-medium text-[#344054]">
                    Trigger Width
                  </label>
                  <span className="font-mono text-xs tabular-nums text-[#111318]">
                    {resolvedWidth}px
                  </span>
                </div>
                <input
                  id="si-pb-width"
                  type="range"
                  min={metrics.minWidth}
                  max={metrics.maxWidth}
                  step={4}
                  value={resolvedWidth}
                  onChange={(e) => patch({ width: Number(e.target.value) })}
                  className="si-slider"
                />
              </div>
            )}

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

          {/* Menu Options Editor */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111318]">
                Menu Options ({config.options.length})
              </span>
              <button
                type="button"
                onClick={onAddOption}
                disabled={config.options.length >= 10}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E5EC] px-2 py-1 text-[11px] font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA] disabled:opacity-40"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                Add
              </button>
            </div>

            <div className="flex max-h-48 flex-col gap-1.5 overflow-y-auto pr-0.5">
              {config.options.map((opt, idx) => (
                <div
                  key={opt.id}
                  className="flex items-center gap-1.5 rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-1.5"
                >
                  <input
                    type="radio"
                    name="si-pb-active-option"
                    checked={config.value === opt.id}
                    onChange={() => patch({ value: opt.id })}
                    aria-label={`Select ${opt.label}`}
                    className="h-3.5 w-3.5 shrink-0 accent-[#111318]"
                  />
                  <input
                    type="text"
                    value={opt.label}
                    aria-label={`Option ${idx + 1} label`}
                    onChange={(e) => onUpdateOption(opt.id, { label: e.target.value })}
                    className="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1.5 py-1 text-xs text-[#111318] outline-none focus:border-[#CBD2DE] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => onMoveOption(opt.id, 'up')}
                    disabled={idx === 0}
                    aria-label={`Move ${opt.label} up`}
                    className="rounded p-1 text-[#667085] hover:bg-white hover:text-[#111318] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveOption(opt.id, 'down')}
                    disabled={idx === config.options.length - 1}
                    aria-label={`Move ${opt.label} down`}
                    className="rounded p-1 text-[#667085] hover:bg-white hover:text-[#111318] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveOption(opt.id)}
                    disabled={config.options.length <= 2}
                    aria-label={`Delete ${opt.label}`}
                    className="rounded p-1 text-[#667085] hover:bg-white hover:text-red-600 disabled:opacity-30"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Exact Spec Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#344054]">
              <span>Figma Spec Readout</span>
              <span className="font-mono tabular-nums text-[#667085]">{metrics.figmaNodeId}</span>
            </div>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">Height</dt>
                <dd className="text-[#111318]">{metrics.height}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Radius</dt>
                <dd className="text-[#111318]">{metrics.cornerRadius}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Text</dt>
                <dd className="text-[#111318]">
                  {metrics.fontSize}/{metrics.lineHeight}px
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Weight</dt>
                <dd className="text-[#111318]">{metrics.fontWeight}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {!metrics.usesGlass && config.menuSurface !== 'glass' && (
            <div className="rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-3 text-xs text-[#4B5565]">
              Switch to <strong className="text-[#111318]">Liquid Glass XL</strong> or set the
              menu surface to <strong className="text-[#111318]">Glass</strong> to see live native
              CSS <code className="font-mono text-[#111318]">backdrop-filter</code> blur.
            </div>
          )}

          {(
            [
              { key: 'frost', label: 'Frost - Regular', min: 0, max: 32, step: 1, unit: 'px' },
              { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'depth', label: 'Depth - Regular', min: 4, max: 60, step: 1, unit: 'px' },
              { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'splay', label: 'Splay - Regular', min: 0, max: 1, step: 0.05, unit: '' },
              {
                key: 'lightIntensity',
                label: 'Light Intensity',
                min: 0,
                max: 1,
                step: 0.05,
                unit: '',
              },
              { key: 'surfaceOpacity', label: 'Surface Opacity', min: 0.2, max: 1, step: 0.05, unit: '' },
            ] as const
          ).map((ctrl) => {
            const val = config.glass[ctrl.key];
            return (
              <div key={ctrl.key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={`si-pb-glass-${ctrl.key}`} className="font-medium text-[#344054]">
                    {ctrl.label}
                  </label>
                  <span className="font-mono tabular-nums text-[#111318]">
                    {ctrl.step < 1 ? val.toFixed(2) : val}
                    {ctrl.unit}
                  </span>
                </div>
                <input
                  id={`si-pb-glass-${ctrl.key}`}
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
