import { ArrowDown, ArrowUp, Minus, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  clampMenuWidth,
  type MenuConfig,
  type MenuRowState,
} from '../design-system/menu';

interface MenuInspectorProps {
  config: MenuConfig;
  onChange: (updater: (prev: MenuConfig) => MenuConfig) => void;
  onAddItem: () => void;
  onAddSeparator: () => void;
  onUpdateRow: (id: string, patch: Record<string, unknown>) => void;
  onRemoveRow: (id: string) => void;
  onMoveRow: (id: string, direction: 'up' | 'down') => void;
  onResetDefaults: () => void;
}

export function MenuInspector({
  config,
  onChange,
  onAddItem,
  onAddSeparator,
  onUpdateRow,
  onRemoveRow,
  onMoveRow,
  onResetDefaults,
}: MenuInspectorProps) {
  return (
    <aside
      aria-label="Menu inspector"
      className="flex w-full shrink-0 flex-col rounded-2xl border border-[#E4E7EE] bg-white lg:sticky lg:top-20 lg:max-h-[calc(100vh-104px)] lg:w-[348px]"
    >
      <div className="border-b border-[#ECEEF2] px-4 py-3">
        <div className="text-xs font-semibold text-[#111318]">Menu Structure &amp; Glass</div>
        <div className="mt-0.5 text-[11px] text-[#5B6170]">
          Figma 65:723 · 244×284px · r:12px · blur(25px)
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="menu-width-range" className="font-medium text-[#2A2F3A]">
              Menu Width
            </label>
            <span className="font-mono tabular-nums text-[#5B6170]">
              {clampMenuWidth(config.width)}px
            </span>
          </div>
          <input
            id="menu-width-range"
            type="range"
            min={196}
            max={340}
            step={2}
            value={clampMenuWidth(config.width)}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, width: parseInt(e.target.value, 10) }))
            }
            className="si-slider"
          />
        </div>

        <hr className="border-[#ECEEF2]" />

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-semibold text-[#5B6170]">
              Items Slot ({config.entries.length})
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onAddItem}
                className="inline-flex items-center gap-1 rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-[11px] font-medium text-[#111318] hover:bg-[#F3F5F9]"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                Item
              </button>
              <button
                type="button"
                onClick={onAddSeparator}
                className="inline-flex items-center gap-1 rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-[11px] font-medium text-[#111318] hover:bg-[#F3F5F9]"
              >
                <Minus className="h-3 w-3" aria-hidden="true" />
                Divider
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {config.entries.map((entry, idx) => {
              if (entry.type === 'separator') {
                return (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between rounded-lg border border-dashed border-[#DCE0E8] bg-[#FAFBFD] px-2.5 py-1.5 text-[11px] text-[#5B6170]"
                  >
                    <span className="font-mono">Separator (11px)</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onMoveRow(entry.id, 'up')}
                        disabled={idx === 0}
                        aria-label="Move separator up"
                        className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                      >
                        <ArrowUp className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveRow(entry.id, 'down')}
                        disabled={idx === config.entries.length - 1}
                        aria-label="Move separator down"
                        className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                      >
                        <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveRow(entry.id)}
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
                      aria-label={`Menu row ${idx + 1} label`}
                      value={entry.label}
                      onChange={(e) => onUpdateRow(entry.id, { label: e.target.value })}
                      className="min-w-0 flex-1 rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-xs font-medium text-[#111318] focus:border-[#111318] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => onMoveRow(entry.id, 'up')}
                      disabled={idx === 0}
                      aria-label={`Move ${entry.label} up`}
                      className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                    >
                      <ArrowUp className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onMoveRow(entry.id, 'down')}
                      disabled={idx === config.entries.length - 1}
                      aria-label={`Move ${entry.label} down`}
                      className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-white disabled:opacity-30"
                    >
                      <ArrowDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveRow(entry.id)}
                      aria-label={`Remove ${entry.label}`}
                      className="flex h-6 w-6 items-center justify-center rounded text-[#5B6170] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>

                  {entry.type !== 'header' && (
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <div className="inline-flex rounded-md border border-[#E4E7EE] bg-white p-0.5">
                        {(['idle', 'hover', 'disabled'] as MenuRowState[]).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => onUpdateRow(entry.id, { state: st })}
                            className={`rounded px-1.5 py-0.5 text-[10px] font-medium capitalize ${
                              (entry.state ?? 'idle') === st
                                ? 'bg-[#111318] text-white'
                                : 'text-[#5B6170] hover:text-[#111318]'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>

                      {entry.type === 'item' && (
                        <input
                          type="text"
                          aria-label={`${entry.label} shortcut`}
                          value={entry.shortcut ?? ''}
                          placeholder="⌘K"
                          onChange={(e) =>
                            onUpdateRow(entry.id, {
                              shortcut: e.target.value,
                              showShortcut: e.target.value.trim().length > 0,
                            })
                          }
                          className="w-16 rounded-md border border-[#DCE0E8] bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#111318] focus:border-[#111318] focus:outline-none"
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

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
}
