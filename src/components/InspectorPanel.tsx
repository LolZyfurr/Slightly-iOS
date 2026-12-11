import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  mapFigmaGlassToLiquidGlass,
  type ActionSheetAction,
  type ActionSheetActionRole,
  type ActionSheetConfig,
  type FigmaGlassTokens,
} from '../design-system/action-sheet';

interface InspectorPanelProps {
  config: ActionSheetConfig;
  onChange: (updater: (prev: ActionSheetConfig) => ActionSheetConfig) => void;
  onAddAction: () => void;
  onUpdateAction: (id: string, patch: Partial<Omit<ActionSheetAction, 'id'>>) => void;
  onRemoveAction: (id: string) => void;
  onMoveAction: (id: string, direction: 'up' | 'down') => void;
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

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  config,
  onChange,
  onAddAction,
  onUpdateAction,
  onRemoveAction,
  onMoveAction,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<'content' | 'optics'>('content');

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
    config.width,
    296,
    config.cornerRadius
  );

  return (
    <aside
      aria-label="Action Sheet inspector"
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
            aria-selected={activeTab === 'content'}
            onClick={() => setActiveTab('content')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'content'
                ? 'bg-white text-[#111318] shadow-xs'
                : 'text-[#5B6170] hover:text-[#111318]'
            }`}
          >
            Content &amp; Actions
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

      {/* Inspector Controls Body */}
      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        {activeTab === 'content' ? (
          <>
            {/* Header Copy Section */}
            <div className="space-y-3.5">
              <div className="text-xs font-semibold text-[#5B6170]">Header</div>

              <div className="space-y-1.5">
                <label htmlFor="sheet-title-input" className="block text-xs font-medium text-[#2A2F3A]">
                  Title
                </label>
                <input
                  id="sheet-title-input"
                  type="text"
                  value={config.title}
                  onChange={(e) => onChange((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter sheet title"
                  className="w-full rounded-lg border border-[#DCE0E8] bg-[#FAFBFD] px-3 py-2 text-sm text-[#111318] transition-colors focus:border-[#111318] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label htmlFor="sheet-show-message" className="text-xs font-medium text-[#2A2F3A]">
                  Show message
                </label>
                <input
                  id="sheet-show-message"
                  type="checkbox"
                  checked={config.showMessage}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, showMessage: e.target.checked }))
                  }
                  className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                />
              </div>

              {config.showMessage && (
                <div className="space-y-1.5">
                  <label htmlFor="sheet-message-input" className="block text-xs font-medium text-[#2A2F3A]">
                    Message
                  </label>
                  <textarea
                    id="sheet-message-input"
                    rows={2}
                    value={config.message}
                    onChange={(e) => onChange((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Enter supporting description"
                    className="w-full resize-none rounded-lg border border-[#DCE0E8] bg-[#FAFBFD] px-3 py-2 text-sm text-[#111318] transition-colors focus:border-[#111318] focus:bg-white focus:outline-none"
                  />
                </div>
              )}
            </div>

            <hr className="border-[#ECEEF2]" />

            {/* Frame Dimensions Section */}
            <div className="space-y-3.5">
              <div className="text-xs font-semibold text-[#5B6170]">Geometry</div>
              <RangeField
                id="sheet-width"
                label="Width"
                value={config.width}
                min={260}
                max={400}
                step={2}
                unit="px"
                onChange={(val) => onChange((prev) => ({ ...prev, width: val }))}
              />
              <RangeField
                id="sheet-radius"
                label="Corner radius"
                value={config.cornerRadius}
                min={16}
                max={48}
                step={1}
                unit="px"
                onChange={(val) => onChange((prev) => ({ ...prev, cornerRadius: val }))}
              />
            </div>

            <hr className="border-[#ECEEF2]" />

            {/* Actions Builder Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold text-[#5B6170]">
                  Actions ({config.actions.length})
                </div>
                <button
                  type="button"
                  onClick={onAddAction}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-[#DCE0E8] bg-white px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F3F5F9]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add action
                </button>
              </div>

              <div className="space-y-2.5">
                {config.actions.map((action, index) => (
                  <div
                    key={action.id}
                    className="space-y-2 rounded-lg border border-[#ECEEF2] bg-[#FAFBFD] p-2.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        aria-label={`Action ${index + 1} label`}
                        value={action.label}
                        onChange={(e) => onUpdateAction(action.id, { label: e.target.value })}
                        className="min-w-0 flex-1 rounded-md border border-[#DCE0E8] bg-white px-2.5 py-1.5 text-xs font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
                      />

                      <button
                        type="button"
                        onClick={() => onMoveAction(action.id, 'up')}
                        disabled={index === 0}
                        aria-label={`Move ${action.label} up`}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-transparent text-[#5B6170] hover:border-[#DCE0E8] hover:bg-white hover:text-[#111318] disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveAction(action.id, 'down')}
                        disabled={index === config.actions.length - 1}
                        aria-label={`Move ${action.label} down`}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-transparent text-[#5B6170] hover:border-[#DCE0E8] hover:bg-white hover:text-[#111318] disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveAction(action.id)}
                        disabled={config.actions.length <= 1}
                        aria-label={`Remove ${action.label}`}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-transparent text-[#5B6170] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-30"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <label className="text-[11px] font-medium text-[#5B6170]">Role</label>
                      <div className="inline-flex rounded-md border border-[#E4E7EE] bg-white p-0.5">
                        {(['none', 'destructive'] as ActionSheetActionRole[]).map((roleOption) => (
                          <button
                            key={roleOption}
                            type="button"
                            onClick={() => onUpdateAction(action.id, { role: roleOption })}
                            className={`rounded px-2 py-0.5 text-[11px] font-medium capitalize transition-colors ${
                              action.role === roleOption
                                ? roleOption === 'destructive'
                                  ? 'bg-[#FF383C] text-white'
                                  : 'bg-[#111318] text-white'
                                : 'text-[#5B6170] hover:text-[#111318]'
                            }`}
                          >
                            {roleOption === 'none' ? 'Default' : 'Destructive'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Figma Liquid Glass Optics Sliders */}
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#5B6170]">
                Figma Liquid Glass Variables
              </div>

              <RangeField
                id="glass-frost"
                label="Frost (Radius)"
                value={config.glass.frost}
                min={0}
                max={32}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('frost', v)}
              />

              <RangeField
                id="glass-refraction"
                label="Refraction"
                value={config.glass.refraction}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('refraction', v)}
              />

              <RangeField
                id="glass-depth"
                label="Depth"
                value={config.glass.depth}
                min={4}
                max={60}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('depth', v)}
              />

              <RangeField
                id="glass-dispersion"
                label="Dispersion (Chroma)"
                value={config.glass.dispersion}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('dispersion', v)}
              />

              <RangeField
                id="glass-splay"
                label="Splay"
                value={config.glass.splay}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('splay', v)}
              />

              <RangeField
                id="glass-light-angle"
                label="Light angle"
                value={config.glass.lightAngle}
                min={0}
                max={360}
                step={5}
                unit="°"
                onChange={(v) => updateGlass('lightAngle', v)}
              />

              <RangeField
                id="glass-light-intensity"
                label="Light intensity"
                value={config.glass.lightIntensity}
                min={0}
                max={0.6}
                step={0.05}
                onChange={(v) => updateGlass('lightIntensity', v)}
              />

              <RangeField
                id="glass-surface-opacity"
                label="Surface fill opacity"
                value={config.glass.surfaceOpacity}
                min={0.1}
                max={0.95}
                step={0.05}
                onChange={(v) => updateGlass('surfaceOpacity', v)}
              />
            </div>

            <hr className="border-[#ECEEF2]" />

            {/* Live liquidglass.dev Engine Output Readout */}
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
