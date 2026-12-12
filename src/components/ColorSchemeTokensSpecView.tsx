import { useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import {
  COLOR_SCHEME_TOKEN_CATALOG,
  FIGMA_COLOR_SCHEME_FRAME_ID,
  FIGMA_COLOR_SCHEME_GROUPS,
  FIGMA_COLOR_SCHEME_TOKENS,
  generateColorSchemeCssVariables,
  type ColorSchemeGroupId,
} from '../design-system/color-scheme';

type GroupFilter = 'All' | ColorSchemeGroupId;

export function ColorSchemeTokensSpecView() {
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('All');
  const [copiedFormat, setCopiedFormat] = useState<'css' | 'json' | null>(null);

  const filteredTokens = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COLOR_SCHEME_TOKEN_CATALOG.filter((item) => {
      if (groupFilter !== 'All' && item.category !== groupFilter) return false;
      if (!q) return true;
      return (
        item.figmaVariable.toLowerCase().includes(q) ||
        item.cssVar.toLowerCase().includes(q) ||
        item.lightValue.toLowerCase().includes(q) ||
        item.darkValue.toLowerCase().includes(q) ||
        item.figmaNodeId.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
      );
    });
  }, [groupFilter, search]);

  const handleCopyExport = async (format: 'css' | 'json') => {
    const payload =
      format === 'css'
        ? generateColorSchemeCssVariables({ includeDarkBlock: true })
        : JSON.stringify(
            {
              figmaNodeId: FIGMA_COLOR_SCHEME_FRAME_ID,
              totalGroups: FIGMA_COLOR_SCHEME_GROUPS.length,
              totalVariables: FIGMA_COLOR_SCHEME_TOKENS.length,
              tokens: FIGMA_COLOR_SCHEME_TOKENS,
            },
            null,
            2
          );
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedFormat(format);
      window.setTimeout(() => setCopiedFormat(null), 1600);
    } catch {
      setCopiedFormat(null);
    }
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EE] pb-5">
        <div>
          <div className="font-mono text-xs text-[#667085]">
            Slightly iOS Figma {FIGMA_COLOR_SCHEME_FRAME_ID} · 15 Groups · 59 Color Variables
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111318]">
            Color Scheme Tokens &amp; Specification
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopyExport('css')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D9DDE6] bg-white px-3 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA]"
          >
            {copiedFormat === 'css' ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
            )}
            Copy CSS Variables
          </button>
          <button
            type="button"
            onClick={() => handleCopyExport('json')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#242934]"
          >
            {copiedFormat === 'json' ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
            )}
            Copy JSON Spec
          </button>
        </div>
      </div>

      {/* Filter & Search Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setGroupFilter('All')}
            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
              groupFilter === 'All'
                ? 'border-[#111318] bg-[#111318] text-white'
                : 'border-[#E2E5EC] bg-white text-[#4B5565] hover:bg-[#F5F7FA]'
            }`}
          >
            All ({COLOR_SCHEME_TOKEN_CATALOG.length})
          </button>
          {FIGMA_COLOR_SCHEME_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupFilter(g.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                groupFilter === g.id
                  ? 'border-[#111318] bg-[#111318] text-white'
                  : 'border-[#E2E5EC] bg-white text-[#4B5565] hover:bg-[#F5F7FA]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#667085]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter variable, hex, node..."
            aria-label="Filter color scheme tokens"
            className="w-full rounded-xl border border-[#D9DDE6] bg-white py-2 pr-3 pl-8 text-xs text-[#111318] outline-none focus:border-[#111318]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead>
            <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
              <th className="px-4 py-3">Figma Variable</th>
              <th className="px-4 py-3">CSS Token</th>
              <th className="px-4 py-3">Light</th>
              <th className="px-4 py-3">Dark</th>
              <th className="px-4 py-3">Node ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF0F5]">
            {filteredTokens.map((item) => {
              const token = FIGMA_COLOR_SCHEME_TOKENS.find((t) => t.id === item.id);
              return (
                <tr key={item.id} className="align-middle hover:bg-[#FAFBFD]">
                  <td className="px-4 py-2.5">
                    <div className="font-semibold text-[#111318]">{item.figmaVariable}</div>
                    <div className="text-[11px] text-[#667085]">{item.note}</div>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[11px] text-[#0066CC]">
                    {item.cssVar}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[11px] tabular-nums text-[#111318]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-sm border border-black/15"
                        style={{ backgroundColor: token?.lightCss }}
                      />
                      {token?.lightHex}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[11px] tabular-nums text-[#111318]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-sm border border-black/15"
                        style={{ backgroundColor: token?.darkCss }}
                      />
                      {token?.darkHex}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[11px] text-[#667085]">
                    {item.figmaNodeId}
                  </td>
                </tr>
              );
            })}
            {filteredTokens.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-xs text-[#667085]">
                  No color scheme variables match &ldquo;{search}&rdquo;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
