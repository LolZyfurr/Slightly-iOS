import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  mapFigmaGlassToLiquidGlass,
  type FigmaGlassTokens,
} from '../design-system/shared/glassTokens';
import {
  TOGGLE_ACCENT_COLORS,
  type ToggleAccentPreset,
  type ToggleSwitchConfig,
  type ToggleSwitchVisualState,
} from '../design-system/toggle-switch';

interface ToggleSwitchInspectorProps {
  config: ToggleSwitchConfig;
  onChange: (updater: (prev: ToggleSwitchConfig) => ToggleSwitchConfig) => void;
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

export const ToggleSwitchInspector: React.FC<ToggleSwitchInspectorProps> = ({
  config,
  onChange,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<'properties' | 'optics'>('properties');

  const updateGlass = <K extends keyof FigmaGlassTokens>(key: K, value: FigmaGlassTokens[K]) => {
    onChange((prev) => ({
      ...prev,
      glass: {
        ...prev.glass,
        [key]: value,
      },
    }));
  };

  const mappedOptics = mapFigmaGlassToLiquidGlass(config.glass, 46, 30, 100);

  return (
    <aside
      aria-label="Toggle Switch inspector"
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
            aria-selected={activeTab === 'properties'}
            onClick={() => setActiveTab('properties')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'properties'
                ? 'bg-white text-[#111318] shadow-xs'
                : 'text-[#5B6170] hover:text-[#111318]'
            }`}
          >
            Properties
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
            Active Glass
          </button>
        </div>
      </div>

      {/* Inspector Body */}
      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        {activeTab === 'properties' ? (
          <>
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#5B6170]">Figma Component Properties</div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="tg-is-on" className="text-xs font-medium text-[#2A2F3A]">
                    Is On
                  </label>
                  <input
                    id="tg-is-on"
                    type="checkbox"
                    checked={config.checked}
                    onChange={(e) => onChange((prev) => ({ ...prev, checked: e.target.checked }))}
                    className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label htmlFor="tg-is-enabled" className="text-xs font-medium text-[#2A2F3A]">
                    Is Enabled
                  </label>
                  <input
                    id="tg-is-enabled"
                    type="checkbox"
                    checked={config.enabled}
                    onChange={(e) => onChange((prev) => ({ ...prev, enabled: e.target.checked }))}
                    className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label htmlFor="tg-show-ax" className="text-xs font-medium text-[#2A2F3A]">
                    Show AX Label (On/Off Glyphs)
                  </label>
                  <input
                    id="tg-show-ax"
                    type="checkbox"
                    checked={config.showAxLabel}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, showAxLabel: e.target.checked }))
                    }
                    className="h-4 w-4 cursor-pointer rounded border-[#CBD2DE] accent-[#111318]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-medium text-[#2A2F3A]">State</div>
                <div className="grid grid-cols-2 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-0.5">
                  {(['idle', 'active'] as ToggleSwitchVisualState[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onChange((prev) => ({ ...prev, state: st }))}
                      className={`rounded-md py-1.5 text-xs font-medium capitalize transition-colors ${
                        config.state === st
                          ? 'bg-[#111318] text-white'
                          : 'text-[#5B6170] hover:text-[#111318]'
                      }`}
                    >
                      {st === 'active' ? 'Active (Glass)' : 'Idle'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-medium text-[#2A2F3A]">On Track Accent</div>
                <div className="flex items-center gap-2">
                  {(Object.keys(TOGGLE_ACCENT_COLORS) as ToggleAccentPreset[]).map((key) => {
                    const color =
                      config.mode === 'dark'
                        ? TOGGLE_ACCENT_COLORS[key].dark
                        : TOGGLE_ACCENT_COLORS[key].light;
                    const active = config.accent === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-label={`Toggle accent ${TOGGLE_ACCENT_COLORS[key].label}`}
                        onClick={() => onChange((prev) => ({ ...prev, accent: key }))}
                        className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform ${
                          active
                            ? 'scale-105 border-[#111318] ring-2 ring-[#111318]/20'
                            : 'border-black/10 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <hr className="border-[#ECEEF2]" />

            <div className="space-y-2 rounded-xl border border-[#ECEEF2] bg-[#FAFBFD] p-3 text-xs">
              <div className="font-semibold text-[#111318]">Figma Measurements (50:1442)</div>
              <dl className="grid grid-cols-2 gap-y-1.5 text-[11px]">
                <dt className="text-[#5B6170]">Track</dt>
                <dd className="text-right font-mono tabular-nums text-[#111318]">64 × 28 px</dd>
                <dt className="text-[#5B6170]">Idle Knob</dt>
                <dd className="text-right font-mono tabular-nums text-[#111318]">38 × 24 px</dd>
                <dt className="text-[#5B6170]">Active Glass</dt>
                <dd className="text-right font-mono tabular-nums text-[#111318]">46 × 30 px</dd>
                <dt className="text-[#5B6170]">Corner Radius</dt>
                <dd className="text-right font-mono tabular-nums text-[#111318]">100 px</dd>
              </dl>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#5B6170]">
                Active Knob Liquid Glass Optics
              </div>
              <p className="text-xs leading-relaxed text-[#5B6170]">
                Pin State to <strong>Active (Glass)</strong> or press and hold the switch to inspect{' '}
                native CSS <code className="text-[11px]">backdrop-filter</code> blur over the green track.
              </p>

              <RangeField
                id="tg-glass-frost"
                label="Frost (Radius)"
                value={config.glass.frost}
                min={0}
                max={24}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('frost', v)}
              />
              <RangeField
                id="tg-glass-refraction"
                label="Refraction"
                value={config.glass.refraction}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('refraction', v)}
              />
              <RangeField
                id="tg-glass-depth"
                label="Depth"
                value={config.glass.depth}
                min={4}
                max={40}
                step={1}
                unit="px"
                onChange={(v) => updateGlass('depth', v)}
              />
              <RangeField
                id="tg-glass-dispersion"
                label="Dispersion (Chroma)"
                value={config.glass.dispersion}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => updateGlass('dispersion', v)}
              />
              <RangeField
                id="tg-glass-surface-opacity"
                label="Surface fill opacity"
                value={config.glass.surfaceOpacity}
                min={0.08}
                max={0.85}
                step={0.05}
                onChange={(v) => updateGlass('surfaceOpacity', v)}
              />
            </div>

            <hr className="border-[#ECEEF2]" />

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-[#5B6170]">
                Computed Native Blur Parameters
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
