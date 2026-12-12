import type { Dispatch, SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_POPOVER_DIMENSIONS,
  clampPopoverDimension,
  clampPopoverRadius,
  type PopoverArrowPosition,
  type PopoverConfig,
  type PopoverEdge,
} from '../design-system/popover';

interface PopoverInspectorProps {
  config: PopoverConfig;
  onChange: Dispatch<SetStateAction<PopoverConfig>>;
  onResetDefaults: () => void;
}

const EDGES: readonly PopoverEdge[] = ['leading', 'trailing', 'top', 'bottom'];
const ARROW_POSITIONS: readonly PopoverArrowPosition[] = ['start', 'center', 'end'];

export function PopoverInspector({
  config,
  onChange,
  onResetDefaults,
}: PopoverInspectorProps) {
  const patch = (partial: Partial<PopoverConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const resolvedWidth = clampPopoverDimension(
    config.width,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxWidth
  );
  const resolvedHeight = clampPopoverDimension(
    config.height,
    FIGMA_POPOVER_DIMENSIONS.minSize,
    FIGMA_POPOVER_DIMENSIONS.maxHeight
  );
  const resolvedRadius = clampPopoverRadius(config.cornerRadius);

  return (
    <aside
      aria-label="Popover inspector"
      className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      <div className="border-b border-[#EEF0F5] pb-3">
        <h2 className="text-xs font-semibold text-[#111318]">Popover (iPad) Settings</h2>
        <p className="mt-0.5 text-[11px] text-[#667085]">
          Figma 63:3429 · Curved 13×56px Arrow
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="si-pv-title" className="text-xs font-semibold text-[#111318]">
            Header Title
          </label>
          <input
            id="si-pv-title"
            type="text"
            value={config.title}
            onChange={(e) => patch({ title: e.target.value })}
            className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="si-pv-sub" className="text-xs font-semibold text-[#111318]">
            Subtitle
          </label>
          <input
            id="si-pv-sub"
            type="text"
            value={config.subtitle}
            onChange={(e) => patch({ subtitle: e.target.value })}
            className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
          />
        </div>
      </div>

      {/* Edge & Arrow Position */}
      <div className="flex flex-col gap-2.5 border-t border-[#EEF0F5] pt-3">
        <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
          <span>Show Directional Arrow</span>
          <input
            type="checkbox"
            checked={config.showArrow}
            onChange={(e) => patch({ showArrow: e.target.checked })}
            className="h-4 w-4 accent-[#111318]"
          />
        </label>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#111318]">Arrow Edge</span>
          <div className="grid grid-cols-2 gap-1.5">
            {EDGES.map((edge) => (
              <button
                key={edge}
                type="button"
                onClick={() => patch({ edge })}
                className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  config.edge === edge
                    ? 'border-[#111318] bg-[#111318] text-white'
                    : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
                }`}
              >
                {edge}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#111318]">Arrow Offset</span>
          <div className="grid grid-cols-3 gap-1.5">
            {ARROW_POSITIONS.map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => patch({ arrowPosition: pos })}
                className={`rounded-xl border px-2 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  config.arrowPosition === pos
                    ? 'border-[#111318] bg-[#111318] text-white'
                    : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dimensions & Radius */}
      <div className="flex flex-col gap-3 border-t border-[#EEF0F5] pt-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="si-pv-width" className="font-medium text-[#344054]">
              Width
            </label>
            <span className="font-mono tabular-nums text-[#111318]">{resolvedWidth}px</span>
          </div>
          <input
            id="si-pv-width"
            type="range"
            min={FIGMA_POPOVER_DIMENSIONS.minSize}
            max={FIGMA_POPOVER_DIMENSIONS.maxWidth}
            step={4}
            value={resolvedWidth}
            onChange={(e) => patch({ width: Number(e.target.value) })}
            className="si-slider"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="si-pv-height" className="font-medium text-[#344054]">
              Min Height
            </label>
            <span className="font-mono tabular-nums text-[#111318]">{resolvedHeight}px</span>
          </div>
          <input
            id="si-pv-height"
            type="range"
            min={FIGMA_POPOVER_DIMENSIONS.minSize}
            max={FIGMA_POPOVER_DIMENSIONS.maxHeight}
            step={4}
            value={resolvedHeight}
            onChange={(e) => patch({ height: Number(e.target.value) })}
            className="si-slider"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="si-pv-radius" className="font-medium text-[#344054]">
              Corner Radius
            </label>
            <span className="font-mono tabular-nums text-[#111318]">{resolvedRadius}px</span>
          </div>
          <input
            id="si-pv-radius"
            type="range"
            min={16}
            max={44}
            step={1}
            value={resolvedRadius}
            onChange={(e) => patch({ cornerRadius: Number(e.target.value) })}
            className="si-slider"
          />
        </div>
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
