import { useState, type Dispatch, type SetStateAction } from 'react';
import { ArrowDown, ArrowUp, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  FIGMA_COMBO_BOX_DIMENSIONS,
  clampComboBoxWidth,
  type ComboBoxConfig,
  type ComboBoxMenuSurface,
  type ComboBoxOption,
} from '../design-system/combo-box';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface ComboBoxInspectorProps {
  config: ComboBoxConfig;
  onChange: Dispatch<SetStateAction<ComboBoxConfig>>;
  onAddOption: () => void;
  onUpdateOption: (id: string, patch: Partial<Omit<ComboBoxOption, 'id'>>) => void;
  onRemoveOption: (id: string) => void;
  onMoveOption: (id: string, direction: 'up' | 'down') => void;
  onResetDefaults: () => void;
}

const SURFACE_OPTIONS: { id: ComboBoxMenuSurface; label: string }[] = [
  { id: 'glass', label: 'Liquid Glass' },
  { id: 'solid', label: 'Solid Card' },
];

export function ComboBoxInspector({
  config,
  onChange,
  onAddOption,
  onUpdateOption,
  onRemoveOption,
  onMoveOption,
  onResetDefaults,
}: ComboBoxInspectorProps) {
  const [activeTab, setActiveTab] = useState<'controls' | 'glass'>('controls');
  const resolvedWidth = clampComboBoxWidth(config.width);
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    Math.max(148, resolvedWidth),
    160,
    14
  );

  const patch = (partial: Partial<ComboBoxConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const patchGlass = (partial: Partial<ComboBoxConfig['glass']>) =>
    onChange((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));

  return (
    <aside
      aria-label="Combo box inspector"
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
          Field &amp; Options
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
          {/* Menu Surface */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Dropdown Surface</span>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {SURFACE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => patch({ menuSurface: opt.id })}
                  className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                    config.menuSurface === opt.id
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Value & Placeholder */}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="si-cb-value" className="text-xs font-semibold text-[#111318]">
                Value
              </label>
              <input
                id="si-cb-value"
                type="text"
                value={config.value}
                onChange={(e) => patch({ value: e.target.value })}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="si-cb-placeholder" className="text-xs font-semibold text-[#111318]">
                Placeholder
              </label>
              <input
                id="si-cb-placeholder"
                type="text"
                value={config.placeholder}
                onChange={(e) => patch({ placeholder: e.target.value })}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
          </div>

          {/* Width Slider */}
          <div className="flex flex-col gap-1.5 border-t border-[#EEF0F5] pt-3">
            <div className="flex items-center justify-between">
              <label htmlFor="si-cb-width" className="text-xs font-medium text-[#344054]">
                Width
              </label>
              <span className="font-mono text-xs tabular-nums text-[#111318]">
                {resolvedWidth}px
              </span>
            </div>
            <input
              id="si-cb-width"
              type="range"
              min={FIGMA_COMBO_BOX_DIMENSIONS.minWidth}
              max={320}
              step={4}
              value={config.width}
              onChange={(e) => patch({ width: Number(e.target.value) })}
              className="si-slider"
            />
          </div>

          {/* Behavior Toggles */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show Text (Figma Var)</span>
              <input
                type="checkbox"
                checked={config.showText}
                onChange={(e) => patch({ showText: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Filter Options on Type</span>
              <input
                type="checkbox"
                checked={config.filterable}
                onChange={(e) => patch({ filterable: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Allow Custom Entry</span>
              <input
                type="checkbox"
                checked={config.allowCustomValue}
                onChange={(e) => patch({ allowCustomValue: e.target.checked })}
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

          {/* Editable Options List */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111318]">
                Options ({config.options.length})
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
                  className="flex items-center gap-1 rounded-lg border border-[#EEF0F5] bg-[#FAFBFD] p-1"
                >
                  <input
                    type="text"
                    value={opt.label}
                    aria-label={`Option ${idx + 1} label`}
                    onChange={(e) => onUpdateOption(opt.id, { label: e.target.value })}
                    className="min-w-0 flex-1 rounded bg-white px-2 py-1 text-xs text-[#111318] outline-none focus:ring-1 focus:ring-[#111318]"
                  />
                  <button
                    type="button"
                    aria-label={`Move ${opt.label} up`}
                    disabled={idx === 0}
                    onClick={() => onMoveOption(opt.id, 'up')}
                    className="rounded p-1 text-[#667085] hover:bg-white hover:text-[#111318] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${opt.label} down`}
                    disabled={idx === config.options.length - 1}
                    onClick={() => onMoveOption(opt.id, 'down')}
                    className="rounded p-1 text-[#667085] hover:bg-white hover:text-[#111318] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${opt.label}`}
                    disabled={config.options.length <= 2}
                    onClick={() => onRemoveOption(opt.id)}
                    className="rounded p-1 text-[#667085] hover:bg-white hover:text-red-600 disabled:opacity-30"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Exact Geometry Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#111318]">
              <span>Figma Spec Readout</span>
              <span className="font-mono text-[10px] font-normal text-[#667085]">63:1669</span>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">Field</dt>
                <dd className="text-[#111318]">
                  {resolvedWidth}×{FIGMA_COMBO_BOX_DIMENSIONS.height}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Radius</dt>
                <dd className="text-[#111318]">{FIGMA_COMBO_BOX_DIMENSIONS.borderRadius}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Button</dt>
                <dd className="text-[#111318]">
                  {FIGMA_COMBO_BOX_DIMENSIONS.buttonWidth}×{FIGMA_COMBO_BOX_DIMENSIONS.buttonHeight}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Pad L/R</dt>
                <dd className="text-[#111318]">
                  {FIGMA_COMBO_BOX_DIMENSIONS.textInsetLeft}/
                  {FIGMA_COMBO_BOX_DIMENSIONS.textInsetRight}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3 text-xs leading-relaxed text-[#4B5565]">
            Tunes the <code>LiquidGlassSurface</code> dropdown popover when{' '}
            <strong>Menu Surface</strong> is set to <strong>Liquid Glass</strong>.
          </div>

          {(
            [
              { key: 'frost', label: 'Frost Blur', min: 0, max: 32, step: 1, unit: 'px' },
              { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'depth', label: 'Bezel Depth', min: 4, max: 50, step: 1, unit: 'px' },
              { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
              {
                key: 'surfaceOpacity',
                label: 'Backing Opacity',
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
                  htmlFor={`si-cb-glass-${slider.key}`}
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
                id={`si-cb-glass-${slider.key}`}
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={config.glass[slider.key]}
                onChange={(e) => patchGlass({ [slider.key]: Number(e.target.value) })}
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
