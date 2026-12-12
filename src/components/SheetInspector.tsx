import type { Dispatch, SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_SHEET_DIMENSIONS,
  clampSheetHeight,
  clampSheetRadius,
  clampSheetWidth,
  type SheetConfig,
  type SheetSizePreset,
} from '../design-system/sheet';

interface SheetInspectorProps {
  config: SheetConfig;
  onChange: Dispatch<SetStateAction<SheetConfig>>;
  onResetDefaults: () => void;
}

export function SheetInspector({
  config,
  onChange,
  onResetDefaults,
}: SheetInspectorProps) {
  const patch = (partial: Partial<SheetConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const applyPreset = (preset: SheetSizePreset) => {
    if (preset === 'ipad') {
      patch({
        sizePreset: 'ipad',
        width: FIGMA_SHEET_DIMENSIONS.ipadWidth,
        height: FIGMA_SHEET_DIMENSIONS.ipadHeight,
      });
    } else {
      patch({
        sizePreset: 'compact',
        width: FIGMA_SHEET_DIMENSIONS.compactWidth,
        height: FIGMA_SHEET_DIMENSIONS.compactHeight,
      });
    }
  };

  const resolvedWidth = clampSheetWidth(config.width);
  const resolvedHeight = clampSheetHeight(config.height);
  const resolvedRadius = clampSheetRadius(config.cornerRadius);

  return (
    <aside
      aria-label="Sheet inspector"
      className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      <div className="border-b border-[#EEF0F5] pb-3">
        <h2 className="text-xs font-semibold text-[#111318]">Sheet (iPad) Settings</h2>
        <p className="mt-0.5 text-[11px] text-[#667085]">
          Figma 63:3266 · Grabber + 54px Toolbar
        </p>
      </div>

      {/* Size Presets */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-[#111318]">Size Preset</span>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset('compact')}
            className={`rounded-xl border px-2.5 py-2 text-left transition-colors ${
              config.sizePreset === 'compact'
                ? 'border-[#111318] bg-[#111318] text-white'
                : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
            }`}
          >
            <div className="text-xs font-semibold">Compact Stage</div>
            <div className="font-mono text-[10px] opacity-75 tabular-nums">460×350px</div>
          </button>
          <button
            type="button"
            onClick={() => applyPreset('ipad')}
            className={`rounded-xl border px-2.5 py-2 text-left transition-colors ${
              config.sizePreset === 'ipad'
                ? 'border-[#111318] bg-[#111318] text-white'
                : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
            }`}
          >
            <div className="text-xs font-semibold">Full iPad Spec</div>
            <div className="font-mono text-[10px] opacity-75 tabular-nums">936×852px</div>
          </button>
        </div>
      </div>

      {/* Title & Subtitle */}
      <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="si-sh-title" className="text-xs font-semibold text-[#111318]">
            Title
          </label>
          <input
            id="si-sh-title"
            type="text"
            value={config.title}
            onChange={(e) => patch({ title: e.target.value })}
            className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
          />
        </div>
        {config.showSubtitle && (
          <div className="flex flex-col gap-1">
            <label htmlFor="si-sh-subtitle" className="text-xs font-semibold text-[#111318]">
              Subtitle
            </label>
            <input
              id="si-sh-subtitle"
              type="text"
              value={config.subtitle}
              onChange={(e) => patch({ subtitle: e.target.value })}
              className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
            />
          </div>
        )}
      </div>

      {/* Sliders */}
      <div className="flex flex-col gap-3 border-t border-[#EEF0F5] pt-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="si-sh-width" className="font-medium text-[#344054]">
              Sheet Width
            </label>
            <span className="font-mono tabular-nums text-[#111318]">{resolvedWidth}px</span>
          </div>
          <input
            id="si-sh-width"
            type="range"
            min={FIGMA_SHEET_DIMENSIONS.minWidth}
            max={FIGMA_SHEET_DIMENSIONS.maxWidth}
            step={8}
            value={resolvedWidth}
            onChange={(e) => patch({ width: Number(e.target.value) })}
            className="si-slider"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="si-sh-height" className="font-medium text-[#344054]">
              Sheet Height
            </label>
            <span className="font-mono tabular-nums text-[#111318]">{resolvedHeight}px</span>
          </div>
          <input
            id="si-sh-height"
            type="range"
            min={FIGMA_SHEET_DIMENSIONS.minHeight}
            max={FIGMA_SHEET_DIMENSIONS.maxHeight}
            step={8}
            value={resolvedHeight}
            onChange={(e) => patch({ height: Number(e.target.value) })}
            className="si-slider"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="si-sh-radius" className="font-medium text-[#344054]">
              Corner Radius
            </label>
            <span className="font-mono tabular-nums text-[#111318]">{resolvedRadius}px</span>
          </div>
          <input
            id="si-sh-radius"
            type="range"
            min={12}
            max={40}
            step={1}
            value={resolvedRadius}
            onChange={(e) => patch({ cornerRadius: Number(e.target.value) })}
            className="si-slider"
          />
        </div>
      </div>

      {/* Toggles */}
      <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Show Subtitle</span>
          <input
            type="checkbox"
            checked={config.showSubtitle}
            onChange={(e) => patch({ showSubtitle: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Show 60×4px Grabber</span>
          <input
            type="checkbox"
            checked={config.showGrabber}
            onChange={(e) => patch({ showGrabber: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Include Toolbar Search</span>
          <input
            type="checkbox"
            checked={config.showSearch}
            onChange={(e) => patch({ showSearch: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Docked Bottom (0px Bottom Radius)</span>
          <input
            type="checkbox"
            checked={config.dockedBottom}
            onChange={(e) => patch({ dockedBottom: e.target.checked })}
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
