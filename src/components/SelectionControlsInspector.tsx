import type { Dispatch, SetStateAction } from 'react';
import { Minus, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  FIGMA_SELECTION_CONTROLS_DIMENSIONS,
  SELECTION_ACCENT_COLORS,
  clampSelectionSpacing,
  type SelectionControlAccent,
  type SelectionControlsConfig,
  type SelectionOption,
} from '../design-system/selection-controls';

interface SelectionControlsInspectorProps {
  config: SelectionControlsConfig;
  onChange: Dispatch<SetStateAction<SelectionControlsConfig>>;
  onAddCheckbox: () => void;
  onUpdateCheckbox: (id: string, patch: Partial<Omit<SelectionOption, 'id'>>) => void;
  onRemoveCheckbox: (id: string) => void;
  onAddRadio: () => void;
  onUpdateRadio: (id: string, patch: Partial<Omit<SelectionOption, 'id'>>) => void;
  onRemoveRadio: (id: string) => void;
  onResetDefaults: () => void;
}

const ACCENTS: readonly SelectionControlAccent[] = ['blue', 'green', 'indigo', 'orange', 'pink'];

export function SelectionControlsInspector({
  config,
  onChange,
  onAddCheckbox,
  onUpdateCheckbox,
  onRemoveCheckbox,
  onAddRadio,
  onUpdateRadio,
  onRemoveRadio,
  onResetDefaults,
}: SelectionControlsInspectorProps) {
  const spacing = clampSelectionSpacing(config.spacing);
  const patch = (partial: Partial<SelectionControlsConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  return (
    <aside
      aria-label="Checkboxes and radio buttons inspector"
      className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      {/* Display Mode */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-[#111318]">Specimen Layout</span>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#F2F4F7] p-1">
          {(
            [
              { id: 'both', label: 'Both' },
              { id: 'checkbox', label: 'Checkbox' },
              { id: 'radio', label: 'Radio' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => patch({ kind: item.id })}
              className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                config.kind === item.id
                  ? 'bg-white text-[#111318] shadow-xs'
                  : 'text-[#667085] hover:text-[#111318]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accent Palette */}
      <div className="flex flex-col gap-1.5 border-t border-[#EEF0F5] pt-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#111318]">Accent Tint</span>
          <span className="font-mono text-[11px] text-[#667085]">
            {SELECTION_ACCENT_COLORS[config.accent][config.mode]}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {ACCENTS.map((accentId) => {
            const hex = SELECTION_ACCENT_COLORS[accentId][config.mode];
            const active = config.accent === accentId;
            return (
              <button
                key={accentId}
                type="button"
                aria-label={`Accent ${accentId}`}
                aria-pressed={active}
                onClick={() => patch({ accent: accentId })}
                className={`h-7 w-7 rounded-full border-2 transition-transform ${
                  active ? 'scale-110 border-[#111318]' : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Spacing & Orientation */}
      <div className="flex flex-col gap-3 border-t border-[#EEF0F5] pt-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label htmlFor="si-sc-spacing" className="text-xs font-medium text-[#344054]">
              Label Spacing
            </label>
            <span className="font-mono text-xs tabular-nums text-[#111318]">{spacing}px</span>
          </div>
          <input
            id="si-sc-spacing"
            type="range"
            min={FIGMA_SELECTION_CONTROLS_DIMENSIONS.minSpacing}
            max={FIGMA_SELECTION_CONTROLS_DIMENSIONS.maxSpacing}
            step={1}
            value={spacing}
            onChange={(e) => patch({ spacing: Number(e.target.value) })}
            className="si-slider"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#344054]">Radio Group Orientation</span>
          <div className="grid grid-cols-2 gap-1.5">
            {(['vertical', 'horizontal'] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => patch({ radioOrientation: dir })}
                className={`rounded-lg border py-1.5 text-xs font-medium capitalize transition-colors ${
                  config.radioOrientation === dir
                    ? 'border-[#111318] bg-[#111318] text-white'
                    : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
                }`}
              >
                {dir}
              </button>
            ))}
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Active Window Focus Tint</span>
          <input
            type="checkbox"
            checked={config.active}
            onChange={(e) => patch({ active: e.target.checked })}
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

      {/* Checkbox Items */}
      <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#111318]">
            Checkbox Items ({config.checkboxItems.length})
          </span>
          <button
            type="button"
            onClick={onAddCheckbox}
            disabled={config.checkboxItems.length >= 8}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E2E5EC] px-2 py-1 text-[11px] font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA] disabled:opacity-40"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            Add
          </button>
        </div>

        <div className="flex max-h-60 flex-col gap-1.5 overflow-y-auto pr-0.5">
          {config.checkboxItems.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center gap-1.5 rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-1.5"
            >
              <input
                type="checkbox"
                checked={Boolean(item.checked)}
                onChange={(e) =>
                  onUpdateCheckbox(item.id, {
                    checked: e.target.checked,
                    indeterminate: false,
                  })
                }
                aria-label={`Toggle ${item.label}`}
                className="h-3.5 w-3.5 shrink-0 accent-[#111318]"
              />
              <input
                type="text"
                value={item.label}
                aria-label={`Checkbox ${idx + 1} label`}
                onChange={(e) => onUpdateCheckbox(item.id, { label: e.target.value })}
                className="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1.5 py-1 text-xs text-[#111318] outline-none focus:border-[#CBD2DE] focus:bg-white"
              />
              <button
                type="button"
                title="Toggle mixed / indeterminate state"
                aria-label={`Toggle mixed state for ${item.label}`}
                onClick={() =>
                  onUpdateCheckbox(item.id, {
                    indeterminate: !item.indeterminate,
                    checked: false,
                  })
                }
                className={`rounded px-1.5 py-1 text-[10px] font-semibold transition-colors ${
                  item.indeterminate
                    ? 'bg-[#111318] text-white'
                    : 'bg-white text-[#667085] hover:text-[#111318]'
                }`}
              >
                <Minus className="h-3 w-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onRemoveCheckbox(item.id)}
                disabled={config.checkboxItems.length <= 1}
                aria-label={`Delete ${item.label}`}
                className="rounded p-1 text-[#667085] hover:bg-white hover:text-red-600 disabled:opacity-30"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Radio Options */}
      <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#111318]">
            Radio Options ({config.radioOptions.length})
          </span>
          <button
            type="button"
            onClick={onAddRadio}
            disabled={config.radioOptions.length >= 8}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E2E5EC] px-2 py-1 text-[11px] font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA] disabled:opacity-40"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            Add
          </button>
        </div>

        <div className="flex max-h-60 flex-col gap-1.5 overflow-y-auto pr-0.5">
          {config.radioOptions.map((opt, idx) => (
            <div
              key={opt.id}
              className="flex items-center gap-1.5 rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-1.5"
            >
              <input
                type="radio"
                name="si-sc-active-radio"
                checked={config.radioValue === opt.id}
                onChange={() => patch({ radioValue: opt.id })}
                aria-label={`Select ${opt.label}`}
                className="h-3.5 w-3.5 shrink-0 accent-[#111318]"
              />
              <input
                type="text"
                value={opt.label}
                aria-label={`Radio ${idx + 1} label`}
                onChange={(e) => onUpdateRadio(opt.id, { label: e.target.value })}
                className="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1.5 py-1 text-xs text-[#111318] outline-none focus:border-[#CBD2DE] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => onRemoveRadio(opt.id)}
                disabled={config.radioOptions.length <= 2}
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
          <span className="font-mono tabular-nums text-[#667085]">63:2207 · 63:2217</span>
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
          <div className="flex justify-between">
            <dt className="text-[#667085]">Box</dt>
            <dd className="text-[#111318]">16×16px</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#667085]">Check r</dt>
            <dd className="text-[#111318]">5.5px</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#667085]">Checkmark</dt>
            <dd className="text-[#111318]">9.31×8.93</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#667085]">Radio dot</dt>
            <dd className="text-[#111318]">4.8×4.8px</dd>
          </div>
        </dl>
      </div>

      {/* Footer Reset */}
      <button
        type="button"
        onClick={onResetDefaults}
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E5EC] bg-white py-2 text-xs font-medium text-[#344054] transition-colors hover:bg-[#F5F7FA] hover:text-[#111318]"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset to Figma Defaults
      </button>
    </aside>
  );
}
