import type { Dispatch, SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  clampTooltipDelay,
  type TooltipConfig,
  type TooltipPlacement,
} from '../design-system/tooltip';

interface TooltipInspectorProps {
  config: TooltipConfig;
  onChange: Dispatch<SetStateAction<TooltipConfig>>;
  onResetDefaults: () => void;
}

const PLACEMENTS: readonly TooltipPlacement[] = ['top', 'bottom', 'left', 'right'];

export function TooltipInspector({
  config,
  onChange,
  onResetDefaults,
}: TooltipInspectorProps) {
  const patch = (partial: Partial<TooltipConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const resolvedDelay = clampTooltipDelay(config.delayMs);

  return (
    <aside
      aria-label="Tooltip inspector"
      className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      <div className="border-b border-[#EEF0F5] pb-3">
        <h2 className="text-xs font-semibold text-[#111318]">Tooltip Settings</h2>
        <p className="mt-0.5 text-[11px] text-[#667085]">
          Figma 63:3470 · Materials/Ultrathick
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="si-tt-label" className="text-xs font-semibold text-[#111318]">
          Label Text
        </label>
        <input
          id="si-tt-label"
          type="text"
          value={config.label}
          onChange={(e) => patch({ label: e.target.value })}
          className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
        />
      </div>

      <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Show Keyboard Shortcut</span>
          <input
            type="checkbox"
            checked={config.showShortcut}
            onChange={(e) => patch({ showShortcut: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>

        {config.showShortcut && (
          <div className="flex flex-col gap-1">
            <label htmlFor="si-tt-shortcut" className="text-xs font-semibold text-[#111318]">
              Shortcut Hint
            </label>
            <input
              id="si-tt-shortcut"
              type="text"
              value={config.shortcut}
              onChange={(e) => patch({ shortcut: e.target.value })}
              className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 font-mono text-xs text-[#111318] outline-none focus:border-[#111318]"
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5 border-t border-[#EEF0F5] pt-3">
        <span className="text-xs font-semibold text-[#111318]">Anchor Placement</span>
        <div className="grid grid-cols-2 gap-1.5">
          {PLACEMENTS.map((pl) => (
            <button
              key={pl}
              type="button"
              onClick={() => patch({ placement: pl })}
              className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                config.placement === pl
                  ? 'border-[#111318] bg-[#111318] text-white'
                  : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
              }`}
            >
              {pl}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 border-t border-[#EEF0F5] pt-3">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="si-tt-delay" className="font-medium text-[#344054]">
            Hover Open Delay
          </label>
          <span className="font-mono tabular-nums text-[#111318]">{resolvedDelay}ms</span>
        </div>
        <input
          id="si-tt-delay"
          type="range"
          min={0}
          max={1000}
          step={50}
          value={resolvedDelay}
          onChange={(e) => patch({ delayMs: Number(e.target.value) })}
          className="si-slider"
        />
      </div>

      <div className="border-t border-[#EEF0F5] pt-3">
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Pin Target Tooltip Open</span>
          <input
            type="checkbox"
            checked={config.alwaysVisiblePreview}
            onChange={(e) => patch({ alwaysVisiblePreview: e.target.checked })}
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
