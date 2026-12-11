import { useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import {
  FIGMA_TYPOGRAPHY_STYLES,
  TYPOGRAPHY_TOKEN_CATALOG,
  filterTypographyStyles,
  formatLetterSpacing,
  generateTypographyCssTokens,
  type TypographyTokenSpecItem,
} from '../design-system/typography';

type SpecTab = 'styles' | 'variables';
type TokenCategoryFilter = 'All' | TypographyTokenSpecItem['category'];

export function TypographyTokensSpecView() {
  const [specTab, setSpecTab] = useState<SpecTab>('styles');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<TokenCategoryFilter>('All');
  const [copiedFormat, setCopiedFormat] = useState<'css' | 'json' | null>(null);

  const filteredStyles = useMemo(() => filterTypographyStyles(search), [search]);

  const filteredTokens = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TYPOGRAPHY_TOKEN_CATALOG.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.figmaVariable.toLowerCase().includes(q) ||
        item.cssVar.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, search]);

  const handleCopyExport = async (format: 'css' | 'json') => {
    const payload =
      format === 'css'
        ? generateTypographyCssTokens({ scaleFactor: 1 })
        : JSON.stringify(
            {
              figmaNodeId: '56:1822',
              fontFamily: 'SF Pro',
              totalStyles: FIGMA_TYPOGRAPHY_STYLES.length,
              styles: FIGMA_TYPOGRAPHY_STYLES,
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
            Slightly iOS Figma 56:1822 · 10 Scales · 32 Text Styles
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111318]">
            Typography Tokens &amp; Specification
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

      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex rounded-xl border border-[#E5E7EE] bg-white p-1"
          role="tablist"
          aria-label="Typography spec tables"
        >
          <button
            type="button"
            role="tab"
            aria-selected={specTab === 'styles'}
            onClick={() => setSpecTab('styles')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              specTab === 'styles'
                ? 'bg-[#111318] text-white'
                : 'text-[#667085] hover:text-[#111318]'
            }`}
          >
            All 32 Figma Styles
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={specTab === 'variables'}
            onClick={() => setSpecTab('variables')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              specTab === 'variables'
                ? 'bg-[#111318] text-white'
                : 'text-[#667085] hover:text-[#111318]'
            }`}
          >
            Figma Variables ({TYPOGRAPHY_TOKEN_CATALOG.length})
          </button>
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
            placeholder="Filter by name, size, weight..."
            aria-label="Filter typography tokens"
            className="w-full rounded-xl border border-[#D9DDE6] bg-white py-2 pr-3 pl-8 text-xs text-[#111318] outline-none focus:border-[#111318]"
          />
        </div>
      </div>

      {specTab === 'variables' && (
        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', 'Scale', 'Weight', 'Family', 'Rhythm'] as TokenCategoryFilter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                categoryFilter === cat
                  ? 'border-[#111318] bg-[#111318] text-white'
                  : 'border-[#E2E5EC] bg-white text-[#4B5565] hover:bg-[#F5F7FA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Table */}
      {specTab === 'styles' ? (
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                <th className="px-4 py-3">Figma Text Style</th>
                <th className="px-4 py-3">Node ID</th>
                <th className="px-4 py-3">Size / Leading</th>
                <th className="px-4 py-3">Tracking</th>
                <th className="px-4 py-3">Weight</th>
                <th className="px-4 py-3">Style</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F5] font-mono tabular-nums">
              {filteredStyles.map((s) => (
                <tr key={s.id} className="hover:bg-[#FAFBFD]">
                  <td className="px-4 py-2.5 font-sans font-semibold text-[#111318]">
                    {s.figmaName}
                  </td>
                  <td className="px-4 py-2.5 text-[#667085]">{s.figmaNodeId}</td>
                  <td className="px-4 py-2.5 text-[#111318]">
                    {s.fontSize}px / {s.lineHeight}px
                  </td>
                  <td className="px-4 py-2.5 text-[#344054]">
                    {formatLetterSpacing(s.letterSpacing)}
                  </td>
                  <td className="px-4 py-2.5 text-[#111318]">{s.fontWeight}</td>
                  <td className="px-4 py-2.5 text-[#4B5565]">{s.fontStyle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Figma Variable</th>
                <th className="px-4 py-3">CSS Token</th>
                <th className="px-4 py-3">Value</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F5]">
              {filteredTokens.map((item) => (
                <tr key={item.id} className="align-top hover:bg-[#FAFBFD]">
                  <td className="px-4 py-3 font-medium text-[#667085]">{item.category}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-[#111318]">
                    {item.figmaVariable}
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-[#0066CC]">{item.cssVar}</td>
                  <td className="px-4 py-3 font-mono tabular-nums text-[#111318]">{item.value}</td>
                  <td className="px-4 py-3 text-[#4B5565]">{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
