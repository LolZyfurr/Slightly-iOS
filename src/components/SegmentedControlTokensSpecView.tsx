import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  SEGMENTED_CONTROL_TOKEN_CATALOG,
  generateSegmentedControlCssTokens,
  type SegmentedControlConfig,
  type SegmentedControlTokenSpecItem,
} from '../design-system/segmented-control';

interface SegmentedControlTokensSpecViewProps {
  config: SegmentedControlConfig;
}

type CategoryFilter = 'All' | SegmentedControlTokenSpecItem['category'];

export function SegmentedControlTokensSpecView({
  config,
}: SegmentedControlTokensSpecViewProps) {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [copiedFormat, setCopiedFormat] = useState<'css' | 'json' | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return SEGMENTED_CONTROL_TOKEN_CATALOG;
    return SEGMENTED_CONTROL_TOKEN_CATALOG.filter((t) => t.category === category);
  }, [category]);

  const handleCopy = async (format: 'css' | 'json') => {
    const payload =
      format === 'css'
        ? generateSegmentedControlCssTokens(config)
        : JSON.stringify(
            {
              figmaNodeId: '56:2483',
              component: 'Segmented Control',
              tokens: SEGMENTED_CONTROL_TOKEN_CATALOG,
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
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EE] pb-5">
        <div>
          <div className="font-mono text-xs text-[#667085]">
            Slightly iOS Figma 56:2483 · 370 × 50px · 5 Equal FILL Options
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111318]">
            Segmented Control Tokens &amp; Specification
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopy('css')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D9DDE6] bg-white px-3 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA]"
          >
            {copiedFormat === 'css' ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
            )}
            Copy CSS Tokens
          </button>
          <button
            type="button"
            onClick={() => handleCopy('json')}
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

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(['All', 'Geometry', 'Colors', 'Typography', 'Elevation'] as CategoryFilter[]).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                category === cat
                  ? 'border-[#111318] bg-[#111318] text-white'
                  : 'border-[#E2E5EC] bg-white text-[#4B5565] hover:bg-[#F5F7FA]'
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead>
            <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Figma Variable / Prop</th>
              <th className="px-4 py-3">CSS Token</th>
              <th className="px-4 py-3">Light</th>
              <th className="px-4 py-3">Dark</th>
              <th className="px-4 py-3">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF0F5]">
            {filtered.map((item) => (
              <tr key={item.id} className="align-top hover:bg-[#FAFBFD]">
                <td className="px-4 py-3 font-medium text-[#667085]">{item.category}</td>
                <td className="px-4 py-3 font-mono text-[11px] text-[#111318]">
                  {item.figmaProperty}
                </td>
                <td className="px-4 py-3 font-mono text-[11px] text-[#0066CC]">{item.cssVar}</td>
                <td className="px-4 py-3 font-mono tabular-nums text-[#111318]">
                  {item.lightValue}
                </td>
                <td className="px-4 py-3 font-mono tabular-nums text-[#344054]">
                  {item.darkValue}
                </td>
                <td className="px-4 py-3 text-[#4B5565]">{item.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
