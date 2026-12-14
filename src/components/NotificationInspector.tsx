import { useState, type Dispatch, type SetStateAction } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FIGMA_NOTIFICATION_DIMENSIONS,
  clampNotificationRadius,
  clampNotificationWidth,
  type NotificationConfig,
  type NotificationIconPreset,
} from '../design-system/notification';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface NotificationInspectorProps {
  config: NotificationConfig;
  onChange: Dispatch<SetStateAction<NotificationConfig>>;
  onResetDefaults: () => void;
}

const ICON_PRESETS: readonly { id: NotificationIconPreset; label: string }[] = [
  { id: 'message', label: 'Message' },
  { id: 'bell', label: 'Bell' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'mail', label: 'Mail' },
  { id: 'sparkles', label: 'Sparkles' },
];

export function NotificationInspector({
  config,
  onChange,
  onResetDefaults,
}: NotificationInspectorProps) {
  const [activeTab, setActiveTab] = useState<'controls' | 'glass'>('controls');
  const resolvedWidth = clampNotificationWidth(config.width);
  const resolvedRadius = clampNotificationRadius(config.cornerRadius);
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    resolvedWidth,
    FIGMA_NOTIFICATION_DIMENSIONS.minHeight,
    resolvedRadius
  );

  const patch = (partial: Partial<NotificationConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const patchGlass = (partial: Partial<NotificationConfig['glass']>) =>
    onChange((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));

  return (
    <aside
      aria-label="Notification inspector"
      className="flex w-full shrink-0 flex-col rounded-2xl border border-[#E5E7EE] bg-white p-4 lg:w-[328px]"
    >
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
          Content &amp; Stack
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
          Clear Glass
        </button>
      </div>

      {activeTab === 'controls' ? (
        <div className="flex flex-col gap-4">
          {/* Title & Time */}
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 flex flex-col gap-1">
              <label htmlFor="si-nt-title" className="text-xs font-semibold text-[#111318]">
                Title
              </label>
              <input
                id="si-nt-title"
                type="text"
                value={config.title}
                onChange={(e) => patch({ title: e.target.value })}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="si-nt-time" className="text-xs font-semibold text-[#111318]">
                Time
              </label>
              <input
                id="si-nt-time"
                type="text"
                value={config.time}
                onChange={(e) => patch({ time: e.target.value })}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 font-mono text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="si-nt-msg" className="text-xs font-semibold text-[#111318]">
              Message
            </label>
            <textarea
              id="si-nt-msg"
              rows={2}
              value={config.message}
              onChange={(e) => patch({ message: e.target.value })}
              className="w-full resize-none rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
            />
          </div>

          {/* Icon Preset */}
          <div className="flex flex-col gap-1.5 border-t border-[#EEF0F5] pt-3">
            <span className="text-xs font-semibold text-[#111318]">App Icon Preset</span>
            <div className="grid grid-cols-3 gap-1.5">
              {ICON_PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => patch({ iconPreset: item.id })}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                    config.iconPreset === item.id
                      ? 'border-[#111318] bg-[#111318] text-white'
                      : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Width & Radius */}
          <div className="flex flex-col gap-3 border-t border-[#EEF0F5] pt-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="si-nt-width" className="font-medium text-[#344054]">
                  Banner Width
                </label>
                <span className="font-mono tabular-nums text-[#111318]">{resolvedWidth}px</span>
              </div>
              <input
                id="si-nt-width"
                type="range"
                min={FIGMA_NOTIFICATION_DIMENSIONS.minWidth}
                max={FIGMA_NOTIFICATION_DIMENSIONS.maxWidth}
                step={2}
                value={resolvedWidth}
                onChange={(e) => patch({ width: Number(e.target.value) })}
                className="si-slider"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="si-nt-radius" className="font-medium text-[#344054]">
                  Corner Radius
                </label>
                <span className="font-mono tabular-nums text-[#111318]">{resolvedRadius}px</span>
              </div>
              <input
                id="si-nt-radius"
                type="range"
                min={12}
                max={34}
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
              <span>Show 32×32 Image Attachment</span>
              <input
                type="checkbox"
                checked={config.showImage}
                onChange={(e) => patch({ showImage: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Dismissible Action</span>
              <input
                type="checkbox"
                checked={config.dismissible}
                onChange={(e) => patch({ dismissible: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {(
            [
              { key: 'frost', label: 'Frost - Clear', min: 0, max: 32, step: 1, unit: 'px' },
              { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'depth', label: 'Depth', min: 4, max: 60, step: 1, unit: 'px' },
              { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'lightIntensity', label: 'Light Intensity', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'surfaceOpacity', label: 'Surface Opacity', min: 0.2, max: 1, step: 0.04, unit: '' },
            ] as const
          ).map((ctrl) => {
            const val = config.glass[ctrl.key];
            return (
              <div key={ctrl.key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={`si-nt-glass-${ctrl.key}`} className="font-medium text-[#344054]">
                    {ctrl.label}
                  </label>
                  <span className="font-mono tabular-nums text-[#111318]">
                    {ctrl.step < 1 ? val.toFixed(2) : val}
                    {ctrl.unit}
                  </span>
                </div>
                <input
                  id={`si-nt-glass-${ctrl.key}`}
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
