import { useState, type Dispatch, type SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  DEFAULT_CUSTOM_WINDOW_BOUNDS,
  FIGMA_WINDOW_DIMENSIONS,
  resolveWindowSize,
  type WindowConfig,
  type WindowSizeBounds,
  type WindowSymbolName,
  type WindowType,
} from '../design-system/window';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface WindowInspectorProps {
  config: WindowConfig;
  onChange: Dispatch<SetStateAction<WindowConfig>>;
  onResetDefaults: () => void;
}

const WINDOW_TYPES: { id: WindowType; label: string }[] = [
  { id: 'default-title', label: 'Default' },
  { id: 'sidebar', label: 'Sidebar' },
  { id: 'toolbar', label: 'Toolbar' },
  { id: 'frameless', label: 'Frameless' },
];

const WINDOW_SYMBOLS: { id: WindowSymbolName; label: string }[] = [
  { id: 'document', label: 'Doc' },
  { id: 'folder', label: 'Folder' },
  { id: 'terminal', label: 'Term' },
  { id: 'layers', label: 'Layers' },
  { id: 'sparkles', label: 'Glass' },
];

export function WindowInspector({
  config,
  onChange,
  onResetDefaults,
}: WindowInspectorProps) {
  const [activeTab, setActiveTab] = useState<'title' | 'shell'>('title');
  const activeBounds = config.clampEnabled ? config.sizeBounds : undefined;
  const resolvedSize = resolveWindowSize(config.width, config.height, activeBounds);
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    resolvedSize.width,
    resolvedSize.height,
    config.cornerRadius
  );

  const patch = (partial: Partial<WindowConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));
  const patchBounds = (partial: Partial<WindowSizeBounds>) =>
    onChange((prev) => ({
      ...prev,
      sizeBounds: {
        ...(prev.sizeBounds ?? DEFAULT_CUSTOM_WINDOW_BOUNDS),
        ...partial,
      },
    }));
  const patchGlass = (partial: Partial<WindowConfig['glass']>) =>
    onChange((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));

  return (
    <aside
      aria-label="Window inspector"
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
          aria-selected={activeTab === 'title'}
          onClick={() => setActiveTab('title')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'title'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Window &amp; Title
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'shell'}
          onClick={() => setActiveTab('shell')}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'shell'
              ? 'bg-white text-[#111318] shadow-xs'
              : 'text-[#667085] hover:text-[#111318]'
          }`}
        >
          Shell &amp; Glass
        </button>
      </div>

      {activeTab === 'title' ? (
        <div className="flex flex-col gap-4">
          {/* Window Layout Type */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Window Type</span>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              {WINDOW_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => patch({ windowType: item.id })}
                  className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                    config.windowType === item.id
                      ? 'bg-[#111318] text-white'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Window Focus State */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Focus State</span>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
              <button
                type="button"
                onClick={() => patch({ active: true })}
                className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  config.active
                    ? 'bg-[#111318] text-white'
                    : 'text-[#667085] hover:text-[#111318]'
                }`}
              >
                Active
              </button>
              <button
                type="button"
                onClick={() => patch({ active: false })}
                className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  !config.active
                    ? 'bg-[#111318] text-white'
                    : 'text-[#667085] hover:text-[#111318]'
                }`}
              >
                Inactive
              </button>
            </div>
          </div>

          {/* Title & Subtitle Inputs */}
          <div className="flex flex-col gap-2.5 border-t border-[#EEF0F5] pt-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="nb-win-title" className="text-xs font-semibold text-[#111318]">
                Window Title
              </label>
              <input
                id="nb-win-title"
                type="text"
                value={config.title}
                onChange={(e) => patch({ title: e.target.value })}
                className="rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show Subtitle</span>
              <input
                type="checkbox"
                checked={config.showSubtitle}
                onChange={(e) => patch({ showSubtitle: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>

            {config.showSubtitle && (
              <input
                type="text"
                aria-label="Window subtitle"
                value={config.subtitle}
                onChange={(e) => patch({ subtitle: e.target.value })}
                className="rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            )}

            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Document Edited (&mdash; Edited)</span>
              <input
                type="checkbox"
                checked={config.edited}
                onChange={(e) => patch({ edited: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          </div>

          {/* Leading Title Symbol */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show Leading Symbol</span>
              <input
                type="checkbox"
                checked={config.showSymbol}
                onChange={(e) => patch({ showSymbol: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>

            {config.showSymbol && (
              <div className="grid grid-cols-5 gap-1 rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-1">
                {WINDOW_SYMBOLS.map((sym) => (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => patch({ symbol: sym.id })}
                    className={`rounded-lg py-1 text-[11px] font-medium transition-colors ${
                      config.symbol === sym.id
                        ? 'bg-[#111318] text-white'
                        : 'text-[#667085] hover:text-[#111318]'
                    }`}
                  >
                    {sym.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Exact Figma Spec Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#111318]">
              <span>Figma Spec Readout</span>
              <span className="font-mono text-[10px] font-normal text-[#667085]">56:5129</span>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">Frame</dt>
                <dd className="text-[#111318]">
                  {FIGMA_WINDOW_DIMENSIONS.width}×{FIGMA_WINDOW_DIMENSIONS.height}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Radius</dt>
                <dd className="text-[#111318]">{FIGMA_WINDOW_DIMENSIONS.cornerRadius}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Title Bar</dt>
                <dd className="text-[#111318]">{FIGMA_WINDOW_DIMENSIONS.titleBarHeight}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Edge Blur</dt>
                <dd className="text-[#111318]">{FIGMA_WINDOW_DIMENSIONS.scrollEdgeBlurPx}px</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Dimensions */}
          {(
            [
              { key: 'width', label: 'Window Width', min: 120, max: 1600, step: 10, unit: 'px' },
              { key: 'height', label: 'Window Height', min: 100, max: 1000, step: 10, unit: 'px' },
            ] as const
          ).map((slider) => {
            const sliderValue = Math.min(slider.max, Math.max(slider.min, config[slider.key]));
            return (
              <div key={slider.key} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`nb-win-${slider.key}`}
                    className="text-xs font-medium text-[#344054]"
                  >
                    {slider.label}
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      id={`nb-win-${slider.key}-input`}
                      aria-label={`${slider.label} pixels`}
                      type="number"
                      min={1}
                      step={10}
                      value={config[slider.key]}
                      onChange={(e) => {
                        const parsed = Number(e.target.value);
                        if (Number.isFinite(parsed) && parsed > 0) {
                          patch({ [slider.key]: Math.round(parsed) });
                        }
                      }}
                      className="w-20 rounded-md border border-[#D9DDE6] bg-white px-2 py-0.5 text-right font-mono text-xs tabular-nums text-[#111318] outline-none focus:border-[#111318]"
                    />
                    <span className="font-mono text-[11px] text-[#667085]">{slider.unit}</span>
                  </div>
                </div>
                <input
                  id={`nb-win-${slider.key}`}
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={sliderValue}
                  onChange={(e) => patch({ [slider.key]: Number(e.target.value) })}
                  className="si-slider"
                />
              </div>
            );
          })}

          {/* Optional Custom Size Clamp Bounds */}
          <div className="flex flex-col gap-2.5 rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <label className="flex cursor-pointer items-center justify-between text-xs font-medium text-[#111318]">
              <span>Custom Size Clamp Bounds</span>
              <input
                type="checkbox"
                checked={Boolean(config.clampEnabled)}
                onChange={(e) =>
                  patch({
                    clampEnabled: e.target.checked,
                    sizeBounds: config.sizeBounds ?? { ...DEFAULT_CUSTOM_WINDOW_BOUNDS },
                  })
                }
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <p className="text-[11px] leading-relaxed text-[#5B6170]">
              {config.clampEnabled
                ? `Clamped output: ${resolvedSize.width} × ${resolvedSize.height}px`
                : 'Unclamped by default — type or slide any custom window size.'}
            </p>
            {config.clampEnabled && (
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                {(
                  [
                    { key: 'minWidth', label: 'Min W' },
                    { key: 'maxWidth', label: 'Max W' },
                    { key: 'minHeight', label: 'Min H' },
                    { key: 'maxHeight', label: 'Max H' },
                  ] as const
                ).map((field) => {
                  const rawVal = config.sizeBounds?.[field.key];
                  return (
                    <label key={field.key} className="flex flex-col gap-1">
                      <span className="text-[11px] font-medium text-[#4B5565]">{field.label}</span>
                      <input
                        aria-label={field.label}
                        type="number"
                        min={1}
                        step={10}
                        placeholder="None"
                        value={rawVal ?? ''}
                        onChange={(e) => {
                          const text = e.target.value.trim();
                          if (text === '') {
                            patchBounds({ [field.key]: undefined });
                            return;
                          }
                          const parsed = Number(text);
                          if (Number.isFinite(parsed) && parsed > 0) {
                            patchBounds({ [field.key]: Math.round(parsed) });
                          }
                        }}
                        className="rounded-lg border border-[#D9DDE6] bg-white px-2 py-1 font-mono text-xs tabular-nums text-[#111318] outline-none focus:border-[#111318]"
                      />
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          {/* Corner Radius */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="nb-win-cornerRadius"
                className="text-xs font-medium text-[#344054]"
              >
                Corner Radius
              </label>
              <span className="font-mono text-xs tabular-nums text-[#111318]">
                {config.cornerRadius}px
              </span>
            </div>
            <input
              id="nb-win-cornerRadius"
              type="range"
              min={0}
              max={28}
              step={1}
              value={config.cornerRadius}
              onChange={(e) => patch({ cornerRadius: Number(e.target.value) })}
              className="si-slider"
            />
          </div>

          {/* Behavior Toggles */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show Vertical Scrollbar</span>
              <input
                type="checkbox"
                checked={config.showScrollbar}
                onChange={(e) => patch({ showScrollbar: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Electron Drag Region</span>
              <input
                type="checkbox"
                checked={config.electronDragRegion}
                onChange={(e) => patch({ electronDragRegion: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          </div>

          {/* Liquid Glass Controls */}
          <div className="flex flex-col gap-3 border-t border-[#EEF0F5] pt-3">
            <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-2.5 text-[11px] leading-relaxed text-[#4B5565]">
              Switch surface to <strong>Glass</strong> on the stage for real-time{' '}
              <code>liquidglass.dev</code> optical vibrancy on the window shell.
            </div>

            {(
              [
                { key: 'frost', label: 'Frost Blur', min: 0, max: 32, step: 1, unit: 'px' },
                { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
                { key: 'depth', label: 'Bezel Depth', min: 4, max: 50, step: 1, unit: 'px' },
                { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
                {
                  key: 'surfaceOpacity',
                  label: 'Surface Tint',
                  min: 0.1,
                  max: 0.9,
                  step: 0.02,
                  unit: '',
                },
              ] as const
            ).map((slider) => (
              <div key={slider.key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor={`nb-win-glass-${slider.key}`}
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
                  id={`nb-win-glass-${slider.key}`}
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
