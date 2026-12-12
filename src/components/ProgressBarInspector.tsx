import type { Dispatch, SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_PROGRESS_BAR_DIMENSIONS,
  PROGRESS_BAR_ACCENTS,
  clampProgressValue,
  clampProgressWidth,
  type ProgressBarAccent,
  type ProgressBarConfig,
} from '../design-system/progress-bar';

interface ProgressBarInspectorProps {
  config: ProgressBarConfig;
  onChange: Dispatch<SetStateAction<ProgressBarConfig>>;
  onResetDefaults: () => void;
}

const ACCENT_IDS: readonly ProgressBarAccent[] = ['blue', 'green', 'indigo', 'orange', 'pink'];

export function ProgressBarInspector({
  config,
  onChange,
  onResetDefaults,
}: ProgressBarInspectorProps) {
  const patch = (partial: Partial<ProgressBarConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const resolvedWidth = clampProgressWidth(config.width);
  const clampedValue = clampProgressValue(config.value, config.max);

  return (
    <aside
      aria-label="Progress Bar inspector"
      className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      <div className="border-b border-[#EEF0F5] pb-3">
        <h2 className="text-xs font-semibold text-[#111318]">Progress Track Settings</h2>
        <p className="mt-0.5 text-[11px] text-[#667085]">
          Figma 63:3544 · Determinate &amp; Indeterminate Linear
        </p>
      </div>

      {/* Progress Value */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="si-pb-value" className="font-semibold text-[#111318]">
            Completion Value
          </label>
          <span className="font-mono tabular-nums text-[#111318]">
            {clampedValue} / {config.max}
          </span>
        </div>
        <input
          id="si-pb-value"
          type="range"
          min={0}
          max={config.max}
          step={1}
          disabled={config.indeterminate}
          value={clampedValue}
          onChange={(e) => patch({ value: Number(e.target.value) })}
          className="si-slider disabled:opacity-45"
        />
      </div>

      {/* Width */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="si-pb-width" className="font-medium text-[#344054]">
            Bar Width
          </label>
          <span className="font-mono tabular-nums text-[#111318]">{resolvedWidth}px</span>
        </div>
        <input
          id="si-pb-width"
          type="range"
          min={FIGMA_PROGRESS_BAR_DIMENSIONS.minWidth}
          max={FIGMA_PROGRESS_BAR_DIMENSIONS.maxWidth}
          step={2}
          value={resolvedWidth}
          onChange={(e) => patch({ width: Number(e.target.value) })}
          className="si-slider"
        />
      </div>

      {/* Accent Swatches */}
      <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
        <span className="text-xs font-semibold text-[#111318]">System Accent</span>
        <div className="flex items-center gap-2">
          {ACCENT_IDS.map((acc) => {
            const swatch = PROGRESS_BAR_ACCENTS[acc][config.mode];
            const active = config.accent === acc;
            return (
              <button
                key={acc}
                type="button"
                aria-label={PROGRESS_BAR_ACCENTS[acc].label}
                aria-pressed={active}
                onClick={() => patch({ accent: acc })}
                className={`h-7 w-7 rounded-full border-2 transition-transform ${
                  active ? 'scale-110 border-[#111318]' : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: swatch }}
              />
            );
          })}
        </div>
      </div>

      {/* Label & Mode Toggles */}
      <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Indeterminate Sweep</span>
          <input
            type="checkbox"
            checked={config.indeterminate}
            onChange={(e) => patch({ indeterminate: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Show Label Row</span>
          <input
            type="checkbox"
            checked={config.showLabel}
            onChange={(e) => patch({ showLabel: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>
        {config.showLabel && (
          <div className="flex flex-col gap-1">
            <label htmlFor="si-pb-label" className="text-xs font-semibold text-[#111318]">
              Label Text
            </label>
            <input
              id="si-pb-label"
              type="text"
              value={config.label}
              onChange={(e) => patch({ label: e.target.value })}
              className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
            />
          </div>
        )}
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Show Percentage Readout</span>
          <input
            type="checkbox"
            checked={config.showPercent}
            onChange={(e) => patch({ showPercent: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={onResetDefaults}
        className="mt-auto inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E5EC] bg-white py-2 text-xs font-medium text-[#344054] transition-colors hover:bg-[#F5F7FA] hover:text-[#111318]"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset to Figma Defaults
      </button>
    </aside>
  );
}
