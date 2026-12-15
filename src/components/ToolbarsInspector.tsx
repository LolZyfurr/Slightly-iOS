import { RotateCcw } from 'lucide-react';
import {
  TOOLBAR_SYMBOLS,
  type ToolbarElementKind,
  type ToolbarSymbolName,
  type ToolbarsConfig,
} from '../design-system/toolbars';

interface ToolbarsInspectorProps {
  config: ToolbarsConfig;
  onChange: (updater: (prev: ToolbarsConfig) => ToolbarsConfig) => void;
  onResetDefaults: () => void;
}

const ELEMENT_TABS: readonly { id: ToolbarElementKind; label: string }[] = [
  { id: 'all', label: 'All (5)' },
  { id: 'button', label: 'Button' },
  { id: 'button-group', label: 'Group' },
  { id: 'pop-up-button', label: 'Pop-Up' },
  { id: 'pull-down-button', label: 'Pull Down' },
  { id: 'segmented-control', label: 'Segmented' },
];

export function ToolbarsInspector({
  config,
  onChange,
  onResetDefaults,
}: ToolbarsInspectorProps) {
  return (
    <aside
      aria-label="Toolbars inspector"
      className="flex w-full shrink-0 flex-col rounded-2xl border border-[#E4E7EE] bg-white lg:sticky lg:top-20 lg:max-h-[calc(100vh-104px)] lg:w-[348px]"
    >
      <div className="border-b border-[#ECEEF2] px-4 py-3">
        <div className="text-xs font-semibold text-[#111318]">Toolbars Configuration</div>
        <div className="mt-0.5 text-[11px] text-[#5B6170]">
          Exact Size: XL · 36px Liquid Glass Capsules
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#5B6170]">Focused Element</div>
          <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-1">
            {ELEMENT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChange((prev) => ({ ...prev, activeElement: tab.id }))}
                className={`rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors ${
                  config.activeElement === tab.id
                    ? 'bg-[#111318] text-white'
                    : 'text-[#5B6170] hover:text-[#111318]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <hr className="border-[#ECEEF2]" />

        <div className="space-y-3">
          <div className="text-xs font-semibold text-[#5B6170]">Button &amp; Pull Down Symbols</div>
          <div className="grid grid-cols-2 gap-2.5">
            <label className="space-y-1 text-xs">
              <span className="font-medium text-[#2A2F3A]">Button</span>
              <select
                aria-label="Toolbar button symbol"
                value={config.buttonSymbol}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    buttonSymbol: e.target.value as ToolbarSymbolName,
                  }))
                }
                className="w-full rounded-lg border border-[#DCE0E8] bg-white px-2.5 py-1.5 text-xs text-[#111318] focus:border-[#111318] focus:outline-none"
              >
                {TOOLBAR_SYMBOLS.map((sym) => (
                  <option key={sym.id} value={sym.id}>
                    {sym.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-medium text-[#2A2F3A]">Pull Down</span>
              <select
                aria-label="Toolbar pull down symbol"
                value={config.pullDownSymbol}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    pullDownSymbol: e.target.value as ToolbarSymbolName,
                  }))
                }
                className="w-full rounded-lg border border-[#DCE0E8] bg-white px-2.5 py-1.5 text-xs text-[#111318] focus:border-[#111318] focus:outline-none"
              >
                {TOOLBAR_SYMBOLS.map((sym) => (
                  <option key={sym.id} value={sym.id}>
                    {sym.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <hr className="border-[#ECEEF2]" />

        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-[#5B6170]">
            Pop-Up Value ({config.popupOptions.length} options)
          </div>
          <select
            aria-label="Toolbar pop-up value"
            value={config.popupValue}
            onChange={(e) => onChange((prev) => ({ ...prev, popupValue: e.target.value }))}
            className="w-full rounded-lg border border-[#DCE0E8] bg-white px-2.5 py-1.5 text-xs text-[#111318] focus:border-[#111318] focus:outline-none"
          >
            {config.popupOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <hr className="border-[#ECEEF2]" />

        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-[#5B6170]">
            Segmented Selection ({config.segmentedItems.length} segments)
          </div>
          <div className="grid grid-cols-4 gap-1 rounded-lg border border-[#E4E7EE] bg-[#FAFBFD] p-1">
            {config.segmentedItems.map((seg, idx) => (
              <button
                key={seg.id}
                type="button"
                onClick={() => onChange((prev) => ({ ...prev, segmentedValue: seg.id }))}
                className={`rounded-md py-1 text-[11px] font-medium transition-colors ${
                  config.segmentedValue === seg.id
                    ? 'bg-[#111318] text-white'
                    : 'text-[#5B6170] hover:text-[#111318]'
                }`}
              >
                #{idx + 1}
              </button>
            ))}
          </div>
          <p className="text-[11px] leading-relaxed text-[#5B6170]">
            Dividers immediately adjacent to the active segment hide automatically per Figma
            &ldquo;Next to Selected = True&rdquo;.
          </p>
        </div>

        <hr className="border-[#ECEEF2]" />

        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-[#5B6170]">Button Group Symbols</div>
          <div className="space-y-2">
            {config.buttonGroupItems.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#ECEEF2] bg-[#FAFBFD] px-2.5 py-1.5"
              >
                <span className="text-xs font-medium text-[#111318]">
                  Slot {idx + 1}: {item.label}
                </span>
                <select
                  aria-label={`Button group slot ${idx + 1} symbol`}
                  value={item.symbol}
                  onChange={(e) => {
                    const nextSymbol = e.target.value as ToolbarSymbolName;
                    onChange((prev) => ({
                      ...prev,
                      buttonGroupItems: prev.buttonGroupItems.map((b) =>
                        b.id === item.id ? { ...b, symbol: nextSymbol } : b
                      ),
                    }));
                  }}
                  className="rounded-md border border-[#DCE0E8] bg-white px-2 py-1 text-xs text-[#111318] focus:border-[#111318] focus:outline-none"
                >
                  {TOOLBAR_SYMBOLS.map((sym) => (
                    <option key={sym.id} value={sym.id}>
                      {sym.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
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
