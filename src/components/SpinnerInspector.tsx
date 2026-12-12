import type { Dispatch, SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  SPINNER_SIZE_METRICS,
  type SpinnerConfig,
  type SpinnerSize,
} from '../design-system/spinner';

interface SpinnerInspectorProps {
  config: SpinnerConfig;
  onChange: Dispatch<SetStateAction<SpinnerConfig>>;
  onResetDefaults: () => void;
}

const SIZES: readonly SpinnerSize[] = ['small', 'medium', 'large'];

export function SpinnerInspector({
  config,
  onChange,
  onResetDefaults,
}: SpinnerInspectorProps) {
  const patch = (partial: Partial<SpinnerConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const metrics = SPINNER_SIZE_METRICS[config.size];

  return (
    <aside
      aria-label="Spinner inspector"
      className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      <div className="border-b border-[#EEF0F5] pb-3">
        <h2 className="text-xs font-semibold text-[#111318]">Activity Indicator Settings</h2>
        <p className="mt-0.5 text-[11px] text-[#667085]">
          Figma 63:3583 · 8-blade stepped rotor
        </p>
      </div>

      {/* Size Selector */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-[#111318]">Size Scale</span>
        <div className="grid grid-cols-3 gap-1.5">
          {SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => patch({ size: sz })}
              className={`rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-colors ${
                config.size === sz
                  ? 'border-[#111318] bg-[#111318] text-white'
                  : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
              }`}
            >
              <div>{sz[0].toUpperCase() + sz.slice(1)}</div>
              <div className="font-mono text-[10px] opacity-75 tabular-nums">
                {SPINNER_SIZE_METRICS[sz].boxSize}px
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Label Controls */}
      <div className="flex flex-col gap-2.5 border-t border-[#EEF0F5] pt-3">
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Show Status Label</span>
          <input
            type="checkbox"
            checked={config.showLabel}
            onChange={(e) => patch({ showLabel: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>

        {config.showLabel && (
          <div className="flex flex-col gap-1">
            <label htmlFor="si-sp-label" className="text-xs font-semibold text-[#111318]">
              Status Label
            </label>
            <input
              id="si-sp-label"
              type="text"
              value={config.label}
              onChange={(e) => patch({ label: e.target.value })}
              className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
            />
          </div>
        )}

        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Pause Rotation</span>
          <input
            type="checkbox"
            checked={config.paused}
            onChange={(e) => patch({ paused: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Custom Tint Override</span>
          <input
            type="checkbox"
            checked={config.useCustomColor}
            onChange={(e) => patch({ useCustomColor: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>

        {config.useCustomColor && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#344054]">Blade Color</span>
            <div className="flex items-center gap-2">
              {(['#0088FF', '#34C759', '#FF9500', '#FF3B30'] as const).map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Color ${hex}`}
                  onClick={() => patch({ customColor: hex })}
                  className={`h-5 w-5 rounded-full border transition-transform ${
                    config.customColor === hex ? 'scale-110 border-[#111318]' : 'border-black/15'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Spec Readout */}
      <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#344054]">
          <span>Blade Geometry</span>
          <span className="font-mono tabular-nums text-[#667085]">8×45°</span>
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
          <div className="flex justify-between">
            <dt className="text-[#667085]">Box</dt>
            <dd className="text-[#111318]">{metrics.boxSize}×{metrics.boxSize}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#667085]">Blade</dt>
            <dd className="text-[#111318]">{metrics.bladeWidth}×{metrics.bladeLength}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#667085]">Radius</dt>
            <dd className="text-[#111318]">{metrics.bladeRadius}px</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#667085]">Gap</dt>
            <dd className="text-[#111318]">{metrics.gap}px</dd>
          </div>
        </dl>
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
