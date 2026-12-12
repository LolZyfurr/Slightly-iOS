import React, { useState, type ChangeEvent } from 'react';
import { ArrowDown, ArrowUp, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { DEFAULT_CUSTOM_ICON_SVG } from '../design-system/shared/customIconSpec';
import {
  mapFigmaGlassToLiquidGlass,
  type FigmaGlassTokens,
} from '../design-system/shared/glassTokens';
import {
  TAB_BAR_ICONS,
  type TabBarConfig,
  type TabBarIconName,
  type TabBarItem,
  type TabBarOrientation,
  type TabBarType,
} from '../design-system/tab-bar';

interface TabBarInspectorProps {
  config: TabBarConfig;
  onChange: (updater: (prev: TabBarConfig) => TabBarConfig) => void;
  onSetCount: (count: number) => void;
  onAddTab: () => void;
  onUpdateTab: (id: string, patch: Partial<Omit<TabBarItem, 'id'>>) => void;
  onRemoveTab: (id: string) => void;
  onMoveTab: (id: string, direction: 'up' | 'down') => void;
  onResetDefaults: () => void;
}

interface RangeFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (value: number) => void;
}

const RangeField: React.FC<RangeFieldProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  unit = '',
  onChange,
}) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <label htmlFor={id} className="font-medium text-[#2A2F3A]">
        {label}
      </label>
      <span className="font-mono tabular-nums text-[#5B6170]">
        {value}
        {unit}
      </span>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="si-slider"
    />
  </div>
);

export const TabBarInspector: React.FC<TabBarInspectorProps> = ({
  config,
  onChange,
  onSetCount,
  onAddTab,
  onUpdateTab,
  onRemoveTab,
  onMoveTab,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<'structure' | 'optics'>('structure');

  const updateGlass = <K extends keyof FigmaGlassTokens>(key: K, value: FigmaGlassTokens[K]) => {
    onChange((prev) => ({
      ...prev,
      glass: {
        ...prev.glass,
        [key]: value,
      },
    }));
  };

  const handleTabCustomIconUpload = (tabId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateTab(tabId, { iconSource: 'custom', customIcon: reader.result });
      }
    };
    if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  const pillW = config.orientation === 'vertical' ? 48 : Math.max(188, config.items.length * 82);
  const pillH =
    config.orientation === 'vertical' ? 12 + config.items.length * 50 - 2 : config.minimized ? 50 : 62;
  const mappedOptics = mapFigmaGlassToLiquidGlass(config.glass, pillW, pillH, 1000);

  return (
    <aside
      aria-label="Tab Bar inspector"
      className="flex w-full shrink-0 flex-col rounded-2xl border border-[#E4E7EE] bg-white lg:sticky lg:top-20 lg:max-h-[calc(100vh-104px)] lg:w-[348px]"
    >
      {/* Inspector Tab Header */}
      <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 py-3">
        <div
          role="tablist"
          aria-label="Inspector sections"
          className="grid w-full grid-cols-2 gap-1 rounded-lg bg-[#F2F4F8] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'structure'}
            onClick={() => setActiveTab('structure')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'structure'
                ? 'bg-white text-[#111318] shadow-xs'
                : 'text-[#5B6170] hover:text-[#111318]'
            }`}
          >
            Layout &amp; Tabs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'optics'}
            onClick={() => setActiveTab('optics')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'optics'
                ? 'bg-white text-[#111318] shadow-xs'
                : 'text-[#5B6170] hover:text-[#111318]'
            }`}
          >
            Liquid Glass
          </button>
        </div>
      </div>

      {/* Inspector Body */}
      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        {activeTab === 'structure' ? (
          <>
            {/* Figma Variants */}
            <div className="space-y-3.5">
              <div className="text-xs font-semibold text-[#5B6170]">Figma Variants</div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-[#2A2F3A]">Orientation</div>
                  <div className="grid grid-cols-2 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-0.5">
                    {(['horizontal', 'vertical'] as TabBarOrientation[]).map((orient) => (
                      <button
                        key={orient}
                        type="button"
                        onClick={() => onChange((prev) => ({ ...prev, orientation: orient }))}
                        className={`rounded-md py-1 text-[11px] font-medium capitalize transition-colors ${
                          config.orientation === orient
                            ? 'bg-[#111318] text-white'
                            : 'text-[#5B6170] hover:text-[#111318]'
                        }`}
                      >
                        {orient === 'horizontal' ? 'Horiz.' : 'Vert.'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-[#2A2F3A]">Type</div>
                  <div className="grid grid-cols-2 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-0.5">
                    {(['default', 'search'] as TabBarType[]).map((kind) => (
                      <button
                        key={kind}
                        type="button"
                        onClick={() => onChange((prev) => ({ ...prev, type: kind }))}
                        className={`rounded-md py-1 text-[11px] font-medium capitalize transition-colors ${
                          config.type === kind
                            ? 'bg-[#111318] text-white'
                            : 'text-[#5B6170] hover:text-[#111318]'
                        }`}
                      >
                        {kind}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-medium text-[#2A2F3A]">Tabs Count</div>
                <div className="grid grid-cols-4 gap-1 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-0.5">
                  {[2, 3, 4, 5].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => onSetCount(count)}
                      className={`rounded-md py-1 font-mono text-xs tabular-nums transition-colors ${
                        config.items.length === count
                          ? 'bg-[#111318] font-semibold text-white'
                          : 'text-[#5B6170] hover:text-[#111318]'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label htmlFor="tb-minimized" className="text-xs font-medium text-[#2A2F3A]">
                  Minimized (Scroll Compact)
                </label>
                <input
                  id="tb-minimized"
                  type="checkbox"
                  checked={config.minimized}
                  onChange={(e) => onChange((prev) => ({ ...prev, minimized: e.target.checked }))}
                  className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                />
              </div>
            </div>

            <hr className="border-[#ECEEF2]" />

            {/* Tabs List Builder */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold text-[#5B6170]">
                  Tab Items ({config.items.length}/5)
                </div>
                <button
                  type="button"
                  disabled={config.items.length >= 5}
                  onClick={onAddTab}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-[11px] font-medium text-[#111318] hover:bg-[#F3F5F9] disabled:opacity-40"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  Add Tab
                </button>
              </div>

              <div className="space-y-2">
                {config.items.map((item, idx) => {
                  const isActive = item.id === config.activeId;
                  return (
                    <div
                      key={item.id}
                      className={`space-y-2 rounded-lg border p-2.5 ${
                        isActive
                          ? 'border-[#0088FF]/40 bg-[#F4F9FF]'
                          : 'border-[#ECEEF2] bg-[#FAFBFD]'
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          aria-label={`Tab ${idx + 1} label`}
                          value={item.label}
                          onChange={(e) => onUpdateTab(item.id, { label: e.target.value })}
                          className="min-w-0 flex-1 rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-xs font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => onMoveTab(item.id, 'up')}
                          disabled={idx === 0}
                          aria-label={`Move ${item.label} up`}
                          className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                        >
                          <ArrowUp className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onMoveTab(item.id, 'down')}
                          disabled={idx === config.items.length - 1}
                          aria-label={`Move ${item.label} down`}
                          className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                        >
                          <ArrowDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveTab(item.id)}
                          disabled={config.items.length <= 2}
                          aria-label={`Remove ${item.label}`}
                          className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-30"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div
                          role="group"
                          aria-label={`Tab ${idx + 1} icon source`}
                          className="grid grid-cols-2 rounded-md border border-[#DCE0E8] bg-white p-0.5"
                        >
                          <button
                            type="button"
                            aria-pressed={item.iconSource !== 'custom'}
                            onClick={() => onUpdateTab(item.id, { iconSource: 'preset' })}
                            className={`rounded px-2 py-0.5 text-[10px] font-medium transition-colors ${
                              item.iconSource !== 'custom'
                                ? 'bg-[#111318] text-white'
                                : 'text-[#5B6170] hover:text-[#111318]'
                            }`}
                          >
                            Preset
                          </button>
                          <button
                            type="button"
                            aria-pressed={item.iconSource === 'custom'}
                            onClick={() =>
                              onUpdateTab(item.id, {
                                iconSource: 'custom',
                                customIcon:
                                  item.customIcon && item.customIcon.trim().length > 0
                                    ? item.customIcon
                                    : '★',
                              })
                            }
                            className={`rounded px-2 py-0.5 text-[10px] font-medium transition-colors ${
                              item.iconSource === 'custom'
                                ? 'bg-[#111318] text-white'
                                : 'text-[#5B6170] hover:text-[#111318]'
                            }`}
                          >
                            Custom
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            aria-label={`Tab ${idx + 1} badge`}
                            placeholder="Badge"
                            maxLength={3}
                            value={item.badge ?? ''}
                            onChange={(e) =>
                              onUpdateTab(item.id, {
                                badge: e.target.value.trim() || undefined,
                              })
                            }
                            className="w-14 rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-xs text-[#111318] focus:border-[#111318] focus:outline-none"
                          />

                          <button
                            type="button"
                            onClick={() => onChange((prev) => ({ ...prev, activeId: item.id }))}
                            className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                              isActive
                                ? 'bg-[#0088FF] text-white'
                                : 'border border-[#DCE0E8] bg-white text-[#5B6170] hover:text-[#111318]'
                            }`}
                          >
                            {isActive ? 'Active' : 'Select'}
                          </button>
                        </div>
                      </div>

                      {item.iconSource === 'custom' ? (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            aria-label={`Tab ${idx + 1} custom icon`}
                            placeholder="<svg ...>, path, URL, or ★"
                            value={item.customIcon ?? ''}
                            onChange={(e) =>
                              onUpdateTab(item.id, {
                                iconSource: 'custom',
                                customIcon: e.target.value,
                              })
                            }
                            className="w-full rounded-md border border-[#DCE0E8] bg-white px-2 py-1 font-mono text-[11px] text-[#111318] focus:border-[#111318] focus:outline-none"
                          />
                          <div className="flex flex-wrap items-center justify-between gap-1">
                            <div className="flex items-center gap-1">
                              {[
                                { label: '⚡ SVG', value: DEFAULT_CUSTOM_ICON_SVG },
                                { label: '★', value: '★' },
                                { label: '⌘', value: '⌘' },
                              ].map((sample) => (
                                <button
                                  key={sample.label}
                                  type="button"
                                  onClick={() =>
                                    onUpdateTab(item.id, {
                                      iconSource: 'custom',
                                      customIcon: sample.value,
                                    })
                                  }
                                  className="rounded border border-[#DCE0E8] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#344054] transition-colors hover:border-[#111318] hover:text-[#111318]"
                                >
                                  {sample.label}
                                </button>
                              ))}
                            </div>
                            <label className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#DCE0E8] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#344054] transition-colors hover:border-[#111318] hover:text-[#111318]">
                              <Upload className="h-2.5 w-2.5" aria-hidden="true" />
                              Upload
                              <input
                                type="file"
                                accept=".svg,image/*"
                                onChange={(e) => handleTabCustomIconUpload(item.id, e)}
                                className="sr-only"
                              />
                            </label>
                          </div>
                        </div>
                      ) : (
                        <select
                          aria-label={`Tab ${idx + 1} icon`}
                          value={item.icon ?? 'sparkles'}
                          onChange={(e) =>
                            onUpdateTab(item.id, {
                              iconSource: 'preset',
                              icon: e.target.value as TabBarIconName,
                            })
                          }
                          className="w-full rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-xs text-[#111318] focus:border-[#111318] focus:outline-none"
                        >
                          {TAB_BAR_ICONS.map((ic) => (
                            <option key={ic.id} value={ic.id}>
                              {ic.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#5B6170]">
                Figma Liquid Glass — Regular
              </div>
              <p className="text-xs leading-relaxed text-[#5B6170]">
                Tab Bars use <code className="text-[11px]">Frost - Regular (6px)</code> for clearer
                optical lensing than Medium sheets (<code className="text-[11px]">16px</code>).
              </p>

              <RangeField
                id="tb-glass-frost"
                label="Frost - Regular"
                value={config.glass.frost}
                min={0}
                max={24}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('frost', v)}
              />
              <RangeField
                id="tb-glass-refraction"
                label="Refraction"
                value={config.glass.refraction}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('refraction', v)}
              />
              <RangeField
                id="tb-glass-depth"
                label="Depth - Regular"
                value={config.glass.depth}
                min={4}
                max={60}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('depth', v)}
              />
              <RangeField
                id="tb-glass-dispersion"
                label="Dispersion (Chroma)"
                value={config.glass.dispersion}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('dispersion', v)}
              />
              <RangeField
                id="tb-glass-splay"
                label="Splay - Regular"
                value={config.glass.splay}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('splay', v)}
              />
              <RangeField
                id="tb-glass-light-angle"
                label="Light angle"
                value={config.glass.lightAngle}
                min={0}
                max={360}
                step={5}
                unit="°"
                onChange={(v) => updateGlass('lightAngle', v)}
              />
              <RangeField
                id="tb-glass-surface-opacity"
                label="Surface fill opacity"
                value={config.glass.surfaceOpacity}
                min={0.1}
                max={0.9}
                step={0.02}
                onChange={(v) => updateGlass('surfaceOpacity', v)}
              />
            </div>

            <hr className="border-[#ECEEF2]" />

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-[#5B6170]">
                Computed liquidglass.dev Parameters
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-[#ECEEF2] bg-[#FAFBFD] p-3 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">refraction</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">
                    {mappedOptics.refraction}px
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">bezel</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.bezel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">chroma</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.chroma}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">blur</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.blur}px</dd>
                </div>
              </dl>
            </div>
          </>
        )}
      </div>

      {/* Persistent Reset Footer */}
      <div className="border-t border-[#ECEEF2] p-3">
        <button
          type="button"
          onClick={onResetDefaults}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCE0E8] bg-[#FAFBFD] px-3 py-2 text-xs font-semibold text-[#111318] transition-colors hover:bg-[#F0F2F7]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#5B6170]" aria-hidden="true" />
          Reset to Figma Defaults
        </button>
      </div>
    </aside>
  );
};
