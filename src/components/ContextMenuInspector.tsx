import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Minus, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { mapFigmaGlassToLiquidGlass, type FigmaGlassTokens } from '../design-system/shared/glassTokens';
import {
  CONTEXT_MENU_ICONS,
  type ContextMenuAlignment,
  type ContextMenuConfig,
  type ContextMenuControlAction,
  type ContextMenuIconName,
  type ContextMenuItemState,
  type ContextMenuSide,
} from '../design-system/context-menu';

interface ContextMenuInspectorProps {
  config: ContextMenuConfig;
  onChange: (updater: (prev: ContextMenuConfig) => ContextMenuConfig) => void;
  onAddEntry: (kind: 'item' | 'separator' | 'submenu') => void;
  onUpdateEntry: (id: string, patch: Record<string, unknown>) => void;
  onRemoveEntry: (id: string) => void;
  onMoveEntry: (id: string, direction: 'up' | 'down') => void;
  onUpdateControl: (id: string, patch: Partial<Omit<ContextMenuControlAction, 'id'>>) => void;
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

export const ContextMenuInspector: React.FC<ContextMenuInspectorProps> = ({
  config,
  onChange,
  onAddEntry,
  onUpdateEntry,
  onRemoveEntry,
  onMoveEntry,
  onUpdateControl,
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

  const mappedOptics = mapFigmaGlassToLiquidGlass(
    config.glass,
    config.menuWidth,
    278,
    config.cornerRadius
  );

  return (
    <aside
      aria-label="Context Menu inspector"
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
            Layout &amp; Items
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
            {/* Placement & Variants */}
            <div className="space-y-3.5">
              <div className="text-xs font-semibold text-[#5B6170]">Variants &amp; Placement</div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-[#2A2F3A]">Alignment</div>
                  <div className="grid grid-cols-2 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-0.5">
                    {(['vertical', 'horizontal'] as ContextMenuAlignment[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onChange((prev) => ({ ...prev, alignment: opt }))}
                        className={`rounded-md py-1 text-[11px] font-medium capitalize transition-colors ${
                          config.alignment === opt
                            ? 'bg-[#111318] text-white'
                            : 'text-[#5B6170] hover:text-[#111318]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-[#2A2F3A]">Side</div>
                  <div className="grid grid-cols-2 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-0.5">
                    {(['leading', 'trailing'] as ContextMenuSide[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onChange((prev) => ({ ...prev, side: opt }))}
                        className={`rounded-md py-1 text-[11px] font-medium capitalize transition-colors ${
                          config.side === opt
                            ? 'bg-[#111318] text-white'
                            : 'text-[#5B6170] hover:text-[#111318]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between">
                  <label htmlFor="cm-show-content" className="text-xs font-medium text-[#2A2F3A]">
                    Show Content Area
                  </label>
                  <input
                    id="cm-show-content"
                    type="checkbox"
                    checked={config.showContentArea}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, showContentArea: e.target.checked }))
                    }
                    className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label htmlFor="cm-show-controls" className="text-xs font-medium text-[#2A2F3A]">
                    Show Control Group
                  </label>
                  <input
                    id="cm-show-controls"
                    type="checkbox"
                    checked={config.showControlGroup}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, showControlGroup: e.target.checked }))
                    }
                    className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label htmlFor="cm-has-selection" className="text-xs font-medium text-[#2A2F3A]">
                    Menu has Selection (Checkmarks)
                  </label>
                  <input
                    id="cm-has-selection"
                    type="checkbox"
                    checked={config.menuHasSelection}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, menuHasSelection: e.target.checked }))
                    }
                    className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                  />
                </div>
              </div>

              <RangeField
                id="cm-width"
                label="Menu width"
                value={config.menuWidth}
                min={220}
                max={320}
                step={2}
                unit="px"
                onChange={(val) => onChange((prev) => ({ ...prev, menuWidth: val }))}
              />
              <RangeField
                id="cm-radius"
                label="Corner radius"
                value={config.cornerRadius}
                min={18}
                max={44}
                step={1}
                unit="px"
                onChange={(val) => onChange((prev) => ({ ...prev, cornerRadius: val }))}
              />
            </div>

            {config.showControlGroup && (
              <>
                <hr className="border-[#ECEEF2]" />
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#5B6170]">
                    Control Group ({config.controlActions.length})
                  </div>
                  <div className="space-y-2">
                    {config.controlActions.map((ctrl, idx) => (
                      <div
                        key={ctrl.id}
                        className="space-y-2 rounded-lg border border-[#ECEEF2] bg-[#FAFBFD] p-2.5"
                      >
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            aria-label={`Control ${idx + 1} label`}
                            value={ctrl.label}
                            onChange={(e) => onUpdateControl(ctrl.id, { label: e.target.value })}
                            className="min-w-0 flex-1 rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-xs font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
                          />
                          <select
                            aria-label={`Control ${idx + 1} icon`}
                            value={ctrl.icon}
                            onChange={(e) =>
                              onUpdateControl(ctrl.id, {
                                icon: e.target.value as ContextMenuIconName,
                              })
                            }
                            className="rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-xs text-[#111318] focus:border-[#111318] focus:outline-none"
                          >
                            {CONTEXT_MENU_ICONS.map((ic) => (
                              <option key={ic.id} value={ic.id}>
                                {ic.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center gap-3 text-[11px] text-[#5B6170]">
                          <label className="inline-flex cursor-pointer items-center gap-1.5">
                            <input
                              type="checkbox"
                              checked={Boolean(ctrl.selected)}
                              onChange={(e) =>
                                onUpdateControl(ctrl.id, { selected: e.target.checked })
                              }
                              className="h-3.5 w-3.5 accent-[#111318]"
                            />
                            Selected
                          </label>
                          <label className="inline-flex cursor-pointer items-center gap-1.5">
                            <input
                              type="checkbox"
                              checked={Boolean(ctrl.destructive)}
                              onChange={(e) =>
                                onUpdateControl(ctrl.id, { destructive: e.target.checked })
                              }
                              className="h-3.5 w-3.5 accent-[#FF383C]"
                            />
                            Destructive
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <hr className="border-[#ECEEF2]" />

            {/* Menu Items Slot Builder */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="text-xs font-semibold text-[#5B6170]">
                  Menu Items ({config.entries.length})
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onAddEntry('item')}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-[11px] font-medium text-[#111318] hover:bg-[#F3F5F9]"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Item
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddEntry('separator')}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-[11px] font-medium text-[#111318] hover:bg-[#F3F5F9]"
                  >
                    <Minus className="h-3 w-3" aria-hidden="true" />
                    Divider
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {config.entries.map((entry, index) => {
                  if (entry.type === 'separator') {
                    return (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between rounded-lg border border-dashed border-[#DCE0E8] bg-[#FAFBFD] px-2.5 py-1.5 text-[11px] text-[#5B6170]"
                      >
                        <span className="font-mono">Separator</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onMoveEntry(entry.id, 'up')}
                            disabled={index === 0}
                            aria-label="Move separator up"
                            className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                          >
                            <ArrowUp className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onMoveEntry(entry.id, 'down')}
                            disabled={index === config.entries.length - 1}
                            aria-label="Move separator down"
                            className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                          >
                            <ArrowDown className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveEntry(entry.id)}
                            aria-label="Remove separator"
                            className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                          >
                            <Trash2 className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={entry.id}
                      className="space-y-2 rounded-lg border border-[#ECEEF2] bg-[#FAFBFD] p-2.5"
                    >
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          aria-label={`Menu entry ${index + 1} label`}
                          value={entry.label}
                          onChange={(e) => onUpdateEntry(entry.id, { label: e.target.value })}
                          className="min-w-0 flex-1 rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-xs font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => onMoveEntry(entry.id, 'up')}
                          disabled={index === 0}
                          aria-label={`Move ${entry.label} up`}
                          className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                        >
                          <ArrowUp className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onMoveEntry(entry.id, 'down')}
                          disabled={index === config.entries.length - 1}
                          aria-label={`Move ${entry.label} down`}
                          className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                        >
                          <ArrowDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveEntry(entry.id)}
                          aria-label={`Remove ${entry.label}`}
                          className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      {entry.type === 'item' && (
                        <>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] text-[#5B6170]">State</span>
                            <div className="inline-flex rounded-md border border-[#E4E7EE] bg-white p-0.5">
                              {(['default', 'disabled', 'destructive'] as ContextMenuItemState[]).map(
                                (st) => (
                                  <button
                                    key={st}
                                    type="button"
                                    onClick={() => onUpdateEntry(entry.id, { state: st })}
                                    className={`rounded px-1.5 py-0.5 text-[10px] font-medium capitalize transition-colors ${
                                      entry.state === st
                                        ? st === 'destructive'
                                          ? 'bg-[#FF383C] text-white'
                                          : 'bg-[#111318] text-white'
                                        : 'text-[#5B6170] hover:text-[#111318]'
                                    }`}
                                  >
                                    {st}
                                  </button>
                                )
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#5B6170]">
                            <label className="inline-flex cursor-pointer items-center gap-1">
                              <input
                                type="checkbox"
                                checked={Boolean(entry.showSymbol)}
                                onChange={(e) =>
                                  onUpdateEntry(entry.id, { showSymbol: e.target.checked })
                                }
                                className="h-3.5 w-3.5 accent-[#111318]"
                              />
                              Symbol
                            </label>
                            <label className="inline-flex cursor-pointer items-center gap-1">
                              <input
                                type="checkbox"
                                checked={Boolean(entry.showSubtitle)}
                                onChange={(e) =>
                                  onUpdateEntry(entry.id, { showSubtitle: e.target.checked })
                                }
                                className="h-3.5 w-3.5 accent-[#111318]"
                              />
                              Subtitle
                            </label>
                            <label className="inline-flex cursor-pointer items-center gap-1">
                              <input
                                type="checkbox"
                                checked={Boolean(entry.showShortcut)}
                                onChange={(e) =>
                                  onUpdateEntry(entry.id, { showShortcut: e.target.checked })
                                }
                                className="h-3.5 w-3.5 accent-[#111318]"
                              />
                              Shortcut
                            </label>
                          </div>
                        </>
                      )}

                      {entry.type === 'submenu' && (
                        <div className="flex items-center justify-between text-[11px] text-[#5B6170]">
                          <span>Submenu ({entry.items.length} nested items)</span>
                          <label className="inline-flex cursor-pointer items-center gap-1">
                            <input
                              type="checkbox"
                              checked={Boolean(entry.showSymbol)}
                              onChange={(e) =>
                                onUpdateEntry(entry.id, { showSymbol: e.target.checked })
                              }
                              className="h-3.5 w-3.5 accent-[#111318]"
                            />
                            Symbol
                          </label>
                        </div>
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
                Figma Liquid Glass Variables
              </div>

              <RangeField
                id="cm-glass-frost"
                label="Frost (Radius)"
                value={config.glass.frost}
                min={0}
                max={32}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('frost', v)}
              />
              <RangeField
                id="cm-glass-refraction"
                label="Refraction"
                value={config.glass.refraction}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('refraction', v)}
              />
              <RangeField
                id="cm-glass-depth"
                label="Depth"
                value={config.glass.depth}
                min={4}
                max={60}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('depth', v)}
              />
              <RangeField
                id="cm-glass-dispersion"
                label="Dispersion (Chroma)"
                value={config.glass.dispersion}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('dispersion', v)}
              />
              <RangeField
                id="cm-glass-splay"
                label="Splay"
                value={config.glass.splay}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('splay', v)}
              />
              <RangeField
                id="cm-glass-light-angle"
                label="Light angle"
                value={config.glass.lightAngle}
                min={0}
                max={360}
                step={5}
                unit="°"
                onChange={(v) => updateGlass('lightAngle', v)}
              />
              <RangeField
                id="cm-glass-light-intensity"
                label="Light intensity"
                value={config.glass.lightIntensity}
                min={0}
                max={0.6}
                step={0.05}
                onChange={(v) => updateGlass('lightIntensity', v)}
              />
              <RangeField
                id="cm-glass-surface-opacity"
                label="Surface fill opacity"
                value={config.glass.surfaceOpacity}
                min={0.1}
                max={0.95}
                step={0.05}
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
                  <dt className="text-[#5B6170]">curvature</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">
                    {mappedOptics.curvature}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">chroma</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.chroma}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">blur</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.blur}px</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5B6170]">ior</dt>
                  <dd className="font-mono tabular-nums text-[#111318]">{mappedOptics.ior}</dd>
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
