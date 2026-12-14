import { useState, type Dispatch, type SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_SEARCH_BAR_ARCHETYPES,
  SEARCH_BAR_VARIANT_METRICS,
  clampSearchBarWidth,
  type SearchBarArchetypePresetId,
  type SearchBarConfig,
} from '../design-system/search-bar';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface SearchBarInspectorProps {
  config: SearchBarConfig;
  onChange: Dispatch<SetStateAction<SearchBarConfig>>;
  onApplyArchetype: (presetId: SearchBarArchetypePresetId) => void;
  onResetDefaults: () => void;
}

const ARCHETYPE_IDS: readonly SearchBarArchetypePresetId[] = [
  'accessory',
  'sidebar',
  'toolbar-glass',
  'compact',
];

export function SearchBarInspector({
  config,
  onChange,
  onApplyArchetype,
  onResetDefaults,
}: SearchBarInspectorProps) {
  const [activeTab, setActiveTab] = useState<'controls' | 'glass'>('controls');
  const metrics = SEARCH_BAR_VARIANT_METRICS[config.variant];
  const resolvedWidth = clampSearchBarWidth(config.width, config.variant);
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    resolvedWidth,
    metrics.height,
    metrics.height / 2
  );

  const patch = (partial: Partial<SearchBarConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const patchGlass = (partial: Partial<SearchBarConfig['glass']>) =>
    onChange((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));

  return (
    <aside
      aria-label="Search bar inspector"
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
          Variant &amp; Field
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
          {/* Archetype Variant */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#111318]">Figma Archetype</span>
            <div className="grid grid-cols-2 gap-1.5">
              {ARCHETYPE_IDS.map((id) => {
                const preset = FIGMA_SEARCH_BAR_ARCHETYPES[id];
                const active = config.variant === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onApplyArchetype(id)}
                    className={`flex flex-col items-start rounded-xl border px-2.5 py-2 text-left transition-colors ${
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
                      {preset.figmaNodeId} · {SEARCH_BAR_VARIANT_METRICS[id].height}px
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Query & Placeholder */}
          <div className="grid grid-cols-2 gap-2 border-t border-[#EEF0F5] pt-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="si-sb-value" className="text-xs font-semibold text-[#111318]">
                Query
              </label>
              <input
                id="si-sb-value"
                type="text"
                value={config.value}
                placeholder="(empty)"
                onChange={(e) => patch({ value: e.target.value })}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="si-sb-placeholder" className="text-xs font-semibold text-[#111318]">
                Placeholder
              </label>
              <input
                id="si-sb-placeholder"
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
              <label htmlFor="si-sb-width" className="text-xs font-medium text-[#344054]">
                Field Width
              </label>
              <span className="font-mono text-xs tabular-nums text-[#111318]">
                {resolvedWidth}px
              </span>
            </div>
            <input
              id="si-sb-width"
              type="range"
              min={metrics.minWidth}
              max={metrics.maxWidth}
              step={4}
              value={resolvedWidth}
              onChange={(e) => patch({ width: Number(e.target.value) })}
              className="si-slider"
            />
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            {metrics.supportsMic && (
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
                <span>Show Dictation Mic (when empty)</span>
                <input
                  type="checkbox"
                  checked={config.showMic}
                  onChange={(e) => patch({ showMic: e.target.checked })}
                  className="h-4 w-4 accent-[#111318]"
                />
              </label>
            )}
            {metrics.supportsDone && (
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
                <span>Show Done Glass Orb (48×48px)</span>
                <input
                  type="checkbox"
                  checked={config.showDoneButton}
                  onChange={(e) => patch({ showDoneButton: e.target.checked })}
                  className="h-4 w-4 accent-[#111318]"
                />
              </label>
            )}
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

          {/* Exact Spec Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#344054]">
              <span>Figma Spec Readout</span>
              <span className="font-mono tabular-nums text-[#667085]">{metrics.figmaNodeId}</span>
            </div>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">Box</dt>
                <dd className="text-[#111318]">
                  {resolvedWidth}×{metrics.height}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Pad L/R</dt>
                <dd className="text-[#111318]">
                  {metrics.paddingLeft}/{metrics.paddingRight}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Text</dt>
                <dd className="text-[#111318]">
                  {metrics.fontSize}/{metrics.lineHeight}px
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">Surface</dt>
                <dd className="text-[#111318]">{metrics.usesGlass ? 'Glass' : 'Solid'}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {!metrics.usesGlass && (
            <div className="rounded-xl border border-[#E5E7EE] bg-[#FAFBFD] p-3 text-xs text-[#4B5565]">
              The <strong className="text-[#111318]">{metrics.label}</strong> node renders a{' '}
              {config.variant === 'sidebar' ? 'Fills/Secondary' : 'solid 1px border'} pill. Switch
              to <strong className="text-[#111318]">Accessory Bar</strong> or{' '}
              <strong className="text-[#111318]">Toolbar Glass</strong> to see live native CSS{' '}
              <code className="font-mono text-[#111318]">backdrop-filter</code> blur.
            </div>
          )}

          {(
            [
              { key: 'frost', label: 'Frost - Regular', min: 0, max: 32, step: 1, unit: 'px' },
              { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'depth', label: 'Depth - Regular', min: 4, max: 60, step: 1, unit: 'px' },
              { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'splay', label: 'Splay - Regular', min: 0, max: 1, step: 0.05, unit: '' },
              {
                key: 'lightIntensity',
                label: 'Light Intensity',
                min: 0,
                max: 1,
                step: 0.05,
                unit: '',
              },
              { key: 'lightAngle', label: 'Light Angle', min: -180, max: 180, step: 5, unit: '°' },
              {
                key: 'surfaceOpacity',
                label: 'Surface Opacity',
                min: 0.2,
                max: 1,
                step: 0.05,
                unit: '',
              },
            ] as const
          ).map((ctrl) => {
            const val = config.glass[ctrl.key];
            return (
              <div key={ctrl.key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={`si-sb-glass-${ctrl.key}`} className="font-medium text-[#344054]">
                    {ctrl.label}
                  </label>
                  <span className="font-mono tabular-nums text-[#111318]">
                    {ctrl.step < 1 ? val.toFixed(2) : val}
                    {ctrl.unit}
                  </span>
                </div>
                <input
                  id={`si-sb-glass-${ctrl.key}`}
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={val}
                  onChange={(e) => patchGlass({ [ctrl.key]: Number(e.target.value) })}
                  className="si-slider"
                />
              </div>
            );
          })}

          {/* Mapped Native Blur Readout */}
          <div className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-3">
            <div className="text-[11px] font-semibold text-[#344054]">
              Native CSS Blur Output
            </div>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#667085]">blur</dt>
                <dd className="text-[#111318]">{mappedGlass.blur}px</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">saturate</dt>
                <dd className="text-[#111318]">{mappedGlass.saturation}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">specular</dt>
                <dd className="text-[#111318]">{mappedGlass.specular}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#667085]">bezel</dt>
                <dd className="text-[#111318]">{mappedGlass.bezel}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Footer Reset */}
      <button
        type="button"
        onClick={onResetDefaults}
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E5EC] bg-white py-2 text-xs font-medium text-[#344054] transition-colors hover:bg-[#F5F7FA] hover:text-[#111318]"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset to Figma Defaults
      </button>
    </aside>
  );
}
