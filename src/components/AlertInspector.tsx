import { useState, type Dispatch, type SetStateAction } from 'react';
import { ArrowDown, ArrowUp, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  FIGMA_ALERT_DIMENSIONS,
  clampAlertRadius,
  clampAlertWidth,
  type AlertAction,
  type AlertActionRole,
  type AlertConfig,
} from '../design-system/alert';
import { mapFigmaGlassToLiquidGlass } from '../design-system/shared/glassTokens';

interface AlertInspectorProps {
  config: AlertConfig;
  onChange: Dispatch<SetStateAction<AlertConfig>>;
  onAddAction: () => void;
  onUpdateAction: (id: string, patch: Partial<Omit<AlertAction, 'id'>>) => void;
  onRemoveAction: (id: string) => void;
  onMoveAction: (id: string, direction: 'up' | 'down') => void;
  onResetDefaults: () => void;
}

export function AlertInspector({
  config,
  onChange,
  onAddAction,
  onUpdateAction,
  onRemoveAction,
  onMoveAction,
  onResetDefaults,
}: AlertInspectorProps) {
  const [activeTab, setActiveTab] = useState<'controls' | 'glass'>('controls');
  const resolvedWidth = clampAlertWidth(config.width);
  const resolvedRadius = clampAlertRadius(config.cornerRadius);
  const mappedGlass = mapFigmaGlassToLiquidGlass(
    config.glass,
    resolvedWidth,
    290,
    resolvedRadius
  );

  const patch = (partial: Partial<AlertConfig>) =>
    onChange((prev) => ({ ...prev, ...partial }));

  const patchGlass = (partial: Partial<AlertConfig['glass']>) =>
    onChange((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));

  return (
    <aside
      aria-label="Alert inspector"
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
          Content &amp; Actions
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
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="si-al-title" className="text-xs font-semibold text-[#111318]">
                Alert Title
              </label>
              <input
                id="si-al-title"
                type="text"
                value={config.title}
                onChange={(e) => patch({ title: e.target.value })}
                className="w-full rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show Message</span>
              <input
                type="checkbox"
                checked={config.showMessage}
                onChange={(e) => patch({ showMessage: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>

            {config.showMessage && (
              <textarea
                rows={2}
                aria-label="Alert message"
                value={config.message}
                onChange={(e) => patch({ message: e.target.value })}
                className="w-full resize-none rounded-lg border border-[#D9DDE6] bg-white px-2.5 py-1.5 text-xs text-[#111318] outline-none focus:border-[#111318]"
              />
            )}
          </div>

          {/* Text Fields */}
          <div className="flex flex-col gap-2 border-t border-[#EEF0F5] pt-3">
            <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
              <span>Show Grouped Text Field</span>
              <input
                type="checkbox"
                checked={config.showTextField}
                onChange={(e) => patch({ showTextField: e.target.checked })}
                className="h-4 w-4 accent-[#111318]"
              />
            </label>
            {config.showTextField && (
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#344054]">
                <span>Second Grouped Field</span>
                <input
                  type="checkbox"
                  checked={config.secondField}
                  onChange={(e) => patch({ secondField: e.target.checked })}
                  className="h-4 w-4 accent-[#111318]"
                />
              </label>
            )}
          </div>

          {/* Button Layout & Actions */}
          <div className="flex flex-col gap-2.5 border-t border-[#EEF0F5] pt-3">
            <span className="text-xs font-semibold text-[#111318]">Button Layout</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(['stacked', 'side-by-side'] as const).map((layout) => (
                <button
                  key={layout}
                  type="button"
                  onClick={() => patch({ buttonLayout: layout })}
                  className={`rounded-xl border px-2 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    config.buttonLayout === layout
                      ? 'border-[#111318] bg-[#111318] text-white'
                      : 'border-[#E5E7EE] bg-[#FAFBFD] text-[#344054] hover:border-[#C7CDD9]'
                  }`}
                >
                  {layout}
                </button>
              ))}
            </div>

            <div className="mt-1 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111318]">Actions</span>
              <button
                type="button"
                onClick={onAddAction}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E5EC] px-2 py-1 text-[11px] font-medium text-[#111318] hover:bg-[#F5F7FA]"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                Add
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {config.actions.map((action, index) => (
                <div
                  key={action.id}
                  className="flex flex-col gap-1.5 rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-2"
                >
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      aria-label={`Action ${index + 1} label`}
                      value={action.label}
                      onChange={(e) => onUpdateAction(action.id, { label: e.target.value })}
                      className="min-w-0 flex-1 rounded-md border border-[#D9DDE6] bg-white px-2 py-1 text-xs text-[#111318] outline-none focus:border-[#111318]"
                    />
                    <select
                      aria-label={`Action ${index + 1} role`}
                      value={action.role}
                      onChange={(e) =>
                        onUpdateAction(action.id, { role: e.target.value as AlertActionRole })
                      }
                      className="rounded-md border border-[#D9DDE6] bg-white px-1.5 py-1 text-[11px] text-[#344054] outline-none"
                    >
                      <option value="default">Default</option>
                      <option value="destructive">Destructive</option>
                      <option value="cancel">Cancel</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      aria-label={`Move ${action.label} up`}
                      disabled={index === 0}
                      onClick={() => onMoveAction(action.id, 'up')}
                      className="rounded p-1 text-[#4B5565] hover:bg-white disabled:opacity-30"
                    >
                      <ArrowUp className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${action.label} down`}
                      disabled={index === config.actions.length - 1}
                      onClick={() => onMoveAction(action.id, 'down')}
                      className="rounded p-1 text-[#4B5565] hover:bg-white disabled:opacity-30"
                    >
                      <ArrowDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${action.label}`}
                      disabled={config.actions.length <= 1}
                      onClick={() => onRemoveAction(action.id)}
                      className="rounded p-1 text-rose-600 hover:bg-white disabled:opacity-30"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Width */}
          <div className="flex flex-col gap-1 border-t border-[#EEF0F5] pt-3">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="si-al-width" className="font-medium text-[#344054]">
                Dialog Width
              </label>
              <span className="font-mono tabular-nums text-[#111318]">{resolvedWidth}px</span>
            </div>
            <input
              id="si-al-width"
              type="range"
              min={FIGMA_ALERT_DIMENSIONS.minWidth}
              max={FIGMA_ALERT_DIMENSIONS.maxWidth}
              step={4}
              value={resolvedWidth}
              onChange={(e) => patch({ width: Number(e.target.value) })}
              className="si-slider"
            />
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {(
            [
              { key: 'frost', label: 'Frost - Medium', min: 0, max: 32, step: 1, unit: 'px' },
              { key: 'refraction', label: 'Refraction', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'depth', label: 'Depth', min: 4, max: 60, step: 1, unit: 'px' },
              { key: 'dispersion', label: 'Dispersion', min: 0, max: 1, step: 0.05, unit: '' },
              { key: 'surfaceOpacity', label: 'Surface Opacity', min: 0.2, max: 1, step: 0.05, unit: '' },
            ] as const
          ).map((ctrl) => {
            const val = config.glass[ctrl.key];
            return (
              <div key={ctrl.key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={`si-al-glass-${ctrl.key}`} className="font-medium text-[#344054]">
                    {ctrl.label}
                  </label>
                  <span className="font-mono tabular-nums text-[#111318]">
                    {ctrl.step < 1 ? val.toFixed(2) : val}
                    {ctrl.unit}
                  </span>
                </div>
                <input
                  id={`si-al-glass-${ctrl.key}`}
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
