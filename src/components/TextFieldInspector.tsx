import { type Dispatch, type SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_TEXT_FIELD_ARCHETYPES,
  TEXT_FIELD_VARIANT_METRICS,
  clampTextFieldWidth,
  type TextFieldConfig,
  type TextFieldVariant,
} from '../design-system/text-field';

interface TextFieldInspectorProps {
  config: TextFieldConfig;
  onChange: Dispatch<SetStateAction<TextFieldConfig>>;
  onApplyArchetype: (variant: TextFieldVariant) => void;
  onResetDefaults: () => void;
}

const ARCHETYPE_IDS: readonly TextFieldVariant[] = ['grouped', 'list-row', 'compact'];

export function TextFieldInspector({
  config,
  onChange,
  onApplyArchetype,
  onResetDefaults,
}: TextFieldInspectorProps) {
  const metrics = TEXT_FIELD_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampTextFieldWidth(config.width, config.variant);

  const patch = (partial: Partial<TextFieldConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  return (
    <aside
      aria-label="Text field inspector"
      className="flex w-full shrink-0 flex-col rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[#EEF0F5] pb-2.5">
        <span className="text-xs font-semibold text-[#111318]">Variant &amp; Properties</span>
        <span className="font-mono text-[11px] text-[#667085]">{metrics.figmaNodeId}</span>
      </div>

      <div className="flex flex-col gap-4">
        {/* Figma Archetype */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#111318]">Figma Archetype</span>
          <div className="grid grid-cols-1 gap-1.5">
            {ARCHETYPE_IDS.map((id) => {
              const preset = FIGMA_TEXT_FIELD_ARCHETYPES[id];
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
                    {preset.figmaNodeId} · {TEXT_FIELD_VARIANT_METRICS[id].defaultWidth}×
                    {id === 'grouped' ? 104 : TEXT_FIELD_VARIANT_METRICS[id].rowHeight}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Value & Placeholder */}
        <div className="flex flex-col gap-2.5 border-t border-[#EEF0F5] pt-3.5">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[#344054]">Primary Value</span>
            <input
              type="text"
              value={config.value}
              onChange={(e) => patch({ value: e.target.value })}
              placeholder="Empty (shows placeholder)"
              className="rounded-xl border border-[#E2E5EC] bg-[#FAFBFD] px-3 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[#344054]">Primary Placeholder</span>
            <input
              type="text"
              value={config.placeholder}
              onChange={(e) => patch({ placeholder: e.target.value })}
              className="rounded-xl border border-[#E2E5EC] bg-[#FAFBFD] px-3 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
            />
          </label>
        </div>

        {/* Grouped Second Field Controls */}
        {metrics.supportsSecondField && (
          <div className="flex flex-col gap-2.5 border-t border-[#EEF0F5] pt-3.5">
            <label className="flex cursor-pointer items-center justify-between text-xs font-medium text-[#111318]">
              <span>Second Field#12616:0</span>
              <input
                type="checkbox"
                checked={config.secondField}
                onChange={(e) => patch({ secondField: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>

            {config.secondField && (
              <>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#344054]">Secondary Value</span>
                  <input
                    type="text"
                    value={config.secondaryValue}
                    onChange={(e) => patch({ secondaryValue: e.target.value })}
                    placeholder="Empty (shows placeholder)"
                    className="rounded-xl border border-[#E2E5EC] bg-[#FAFBFD] px-3 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#344054]">Secondary Placeholder</span>
                  <input
                    type="text"
                    value={config.secondaryPlaceholder}
                    onChange={(e) => patch({ secondaryPlaceholder: e.target.value })}
                    className="rounded-xl border border-[#E2E5EC] bg-[#FAFBFD] px-3 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
                  />
                </label>
              </>
            )}
          </div>
        )}

        {/* Width Slider */}
        <div className="flex flex-col gap-1.5 border-t border-[#EEF0F5] pt-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#344054]">Width</span>
            <span className="font-mono text-[#111318] tabular-nums">{resolvedWidth}px</span>
          </div>
          <input
            type="range"
            min={metrics.minWidth}
            max={metrics.maxWidth}
            step={2}
            value={resolvedWidth}
            onChange={(e) => patch({ width: Number(e.target.value) })}
            aria-label="Text field width"
            className="si-slider"
          />
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-2.5 border-t border-[#EEF0F5] pt-3.5">
          {metrics.supportsTopSeparator && (
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Top Hairline Separator</span>
              <input
                type="checkbox"
                checked={config.showTopSeparator}
                onChange={(e) => patch({ showTopSeparator: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          )}

          {metrics.supportsShowText && (
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show Text (Idle State)</span>
              <input
                type="checkbox"
                checked={config.showText}
                onChange={(e) => patch({ showText: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          )}

          <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
            <span>Show Clear Button</span>
            <input
              type="checkbox"
              checked={config.showClearButton}
              onChange={(e) => patch({ showClearButton: e.target.checked })}
              className="h-4 w-4 accent-[#111318]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
            <span>Secure Entry (Password)</span>
            <input
              type="checkbox"
              checked={config.secure}
              onChange={(e) => patch({ secure: e.target.checked })}
              className="h-4 w-4 accent-[#111318]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
            <span>Disabled State</span>
            <input
              type="checkbox"
              checked={config.disabled}
              onChange={(e) => patch({ disabled: e.target.checked })}
              className="h-4 w-4 accent-[#111318]"
            />
          </label>
        </div>
      </div>

      {/* Reset */}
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
