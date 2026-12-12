import type { Dispatch, SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_SCROLLBAR_ARCHETYPES,
  FIGMA_SCROLLBAR_DIMENSIONS,
  computeScrollbarGeometry,
  formatScrollbarPageLabel,
  formatScrollbarPositionLabel,
  type ScrollbarAppearance,
  type ScrollbarArchetypePresetId,
  type ScrollbarConfig,
  type ScrollbarOrientation,
} from '../design-system/scrollbar';

interface ScrollbarInspectorProps {
  config: ScrollbarConfig;
  onChange: Dispatch<SetStateAction<ScrollbarConfig>>;
  onApplyArchetype: (presetId: ScrollbarArchetypePresetId) => void;
  onResetDefaults: () => void;
}

const ORIENTATION_OPTIONS: { id: ScrollbarOrientation; label: string }[] = [
  { id: 'vertical', label: 'Vertical (63:476)' },
  { id: 'horizontal', label: 'Horizontal (63:472)' },
];

const APPEARANCE_OPTIONS: { id: ScrollbarAppearance; label: string }[] = [
  { id: 'overlay', label: 'Overlay (Figma)' },
  { id: 'track', label: 'Subtle Track' },
];

const PAGE_SCALE_PRESETS = [1.5, 2, 3, 4] as const;

export function ScrollbarInspector({
  config,
  onChange,
  onApplyArchetype,
  onResetDefaults,
}: ScrollbarInspectorProps) {
  const geometry = computeScrollbarGeometry(config.length, config.pageScale, config.progress);
  const isVertical = config.orientation === 'vertical';

  const patch = (partial: Partial<ScrollbarConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const positionPresets = isVertical
    ? [
        { label: 'Top', value: 0 },
        { label: 'Middle', value: 0.5 },
        { label: 'Bottom', value: 1 },
      ]
    : [
        { label: 'Leading', value: 0 },
        { label: 'Center', value: 0.5 },
        { label: 'Trailing', value: 1 },
      ];

  return (
    <aside
      aria-label="Scrollbar inspector"
      className="flex w-full shrink-0 flex-col rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
      <div className="mb-4 border-b border-[#EEF0F5] pb-3">
        <h2 className="text-xs font-semibold text-[#111318]">Scrollbar Properties</h2>
        <p className="mt-0.5 text-[11px] text-[#667085]">
          Figma Nodes 63:476 (Vertical) &amp; 63:472 (Horizontal)
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {/* Figma Presets */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#111318]">Figma Presets</span>
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
            {(['vertical-63-476', 'horizontal-63-472'] as ScrollbarArchetypePresetId[]).map(
              (id) => {
                const preset = FIGMA_SCROLLBAR_ARCHETYPES[id];
                const matches =
                  config.orientation === preset.patch.orientation &&
                  config.length === preset.patch.length &&
                  config.pageScale === preset.patch.pageScale;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onApplyArchetype(id)}
                    className={`rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors ${
                      matches
                        ? 'bg-[#111318] text-white'
                        : 'text-[#667085] hover:text-[#111318]'
                    }`}
                  >
                    {preset.name.replace(' Scrollbar', '')}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Orientation */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#111318]">Orientation</span>
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
            {ORIENTATION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => patch({ orientation: opt.id })}
                className={`rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors ${
                  config.orientation === opt.id
                    ? 'bg-[#111318] text-white'
                    : 'text-[#667085] hover:text-[#111318]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Appearance */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#111318]">Track Appearance</span>
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
            {APPEARANCE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => patch({ appearance: opt.id })}
                className={`rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors ${
                  config.appearance === opt.id
                    ? 'bg-[#111318] text-white'
                    : 'text-[#667085] hover:text-[#111318]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Position Presets */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#111318]">
            Position ({formatScrollbarPositionLabel(config.orientation, config.progress)})
          </span>
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
            {positionPresets.map((pos) => {
              const isActive = Math.abs(config.progress - pos.value) < 0.04;
              return (
                <button
                  key={pos.label}
                  type="button"
                  onClick={() => patch({ progress: pos.value })}
                  className={`rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {pos.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sliders */}
        <div className="flex flex-col gap-3 border-t border-[#EEF0F5] pt-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="si-sb-length" className="text-xs font-medium text-[#344054]">
                Track Length
              </label>
              <span className="font-mono text-xs tabular-nums text-[#111318]">
                {geometry.outerLength}px
              </span>
            </div>
            <input
              id="si-sb-length"
              type="range"
              min={48}
              max={240}
              step={2}
              value={config.length}
              onChange={(e) => patch({ length: Number(e.target.value) })}
              className="si-slider"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="si-sb-pagescale" className="text-xs font-medium text-[#344054]">
                {isVertical ? 'Page Height' : 'Page Width'}
              </label>
              <span className="font-mono text-xs tabular-nums text-[#111318]">
                {formatScrollbarPageLabel(config.orientation, config.pageScale)}
              </span>
            </div>
            <input
              id="si-sb-pagescale"
              type="range"
              min={1.25}
              max={5}
              step={0.25}
              value={config.pageScale}
              onChange={(e) => patch({ pageScale: Number(e.target.value) })}
              className="si-slider"
            />
            <div className="grid grid-cols-4 gap-1 pt-0.5">
              {PAGE_SCALE_PRESETS.map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => patch({ pageScale: scale })}
                  className={`rounded-md border py-1 font-mono text-[10px] tabular-nums transition-colors ${
                    Math.abs(config.pageScale - scale) < 0.01
                      ? 'border-[#111318] bg-[#111318] text-white'
                      : 'border-[#E5E7EE] bg-white text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {isVertical ? `x ${scale}` : `${Math.round(scale * 100)}%`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="si-sb-progress" className="text-xs font-medium text-[#344054]">
                Scroll Progress
              </label>
              <span className="font-mono text-xs tabular-nums text-[#111318]">
                {Math.round(geometry.progress * 100)}%
              </span>
            </div>
            <input
              id="si-sb-progress"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={config.progress}
              onChange={(e) => patch({ progress: Number(e.target.value) })}
              className="si-slider"
            />
          </div>
        </div>

        {/* Behavior Toggles */}
        <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
          <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
            <span>Expand on Hover (8px)</span>
            <input
              type="checkbox"
              checked={config.expandOnHover}
              onChange={(e) => patch({ expandOnHover: e.target.checked })}
              className="h-4 w-4 accent-[#111318]"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
            <span>Interactive Drag &amp; Keys</span>
            <input
              type="checkbox"
              checked={config.interactive}
              onChange={(e) => patch({ interactive: e.target.checked })}
              className="h-4 w-4 accent-[#111318]"
            />
          </label>
        </div>

        {/* Exact Geometry Readout */}
        <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#111318]">
            <span>Figma Spec Readout</span>
            <span className="font-mono text-[10px] font-normal text-[#667085]">
              {isVertical ? '63:476' : '63:472'}
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
            <div className="flex justify-between">
              <dt className="text-[#667085]">Outer</dt>
              <dd className="text-[#111318]">
                {isVertical
                  ? `${FIGMA_SCROLLBAR_DIMENSIONS.laneThickness}×${geometry.outerLength}`
                  : `${geometry.outerLength}×${FIGMA_SCROLLBAR_DIMENSIONS.laneThickness}`}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#667085]">Frame</dt>
              <dd className="text-[#111318]">
                {isVertical
                  ? `6×${geometry.innerTrackLength}`
                  : `${geometry.innerTrackLength}×6`}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#667085]">Thumb</dt>
              <dd className="text-[#111318]">
                {isVertical ? `6×${geometry.thumbLength}` : `${geometry.thumbLength}×6`}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#667085]">Offset</dt>
              <dd className="text-[#111318]">{geometry.thumbOffset}px</dd>
            </div>
          </dl>
        </div>
      </div>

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
