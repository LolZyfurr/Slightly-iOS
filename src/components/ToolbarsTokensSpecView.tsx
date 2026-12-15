import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  TOOLBARS_TOKEN_CATALOG,
  generateToolbarsCssTokens,
  type ToolbarsConfig,
  type ToolbarsTokenSpecItem,
} from '../design-system/toolbars';

type TokenCategoryFilter = 'All' | ToolbarsTokenSpecItem['category'];

const CATEGORIES: readonly TokenCategoryFilter[] = [
  'All',
  'Geometry',
  'Liquid Glass',
  'Typography',
  'Color',
];

interface ToolbarsTokensSpecViewProps {
  config: ToolbarsConfig;
}

export const ToolbarsTokensSpecView: React.FC<ToolbarsTokensSpecViewProps> = ({ config }) => {
  const [filter, setFilter] = useState<TokenCategoryFilter>('All');
  const [copied, setCopied] = useState(false);

  const visibleTokens =
    filter === 'All'
      ? TOOLBARS_TOKEN_CATALOG
      : TOOLBARS_TOKEN_CATALOG.filter((t) => t.category === filter);
  const cssTokens = generateToolbarsCssTokens(config);

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(cssTokens);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-16">
      <div className="space-y-2">
        <div className="text-xs font-medium text-[#5B6170]">
          Figma Variable Map · Nodes 65:1206–65:1554 · Slightly iOS Design System
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
          Toolbars Tokens &amp; Specification
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
          Exact Figma dimensions, Liquid Glass fill compositing, drop/inner shadow stacks, and SF
          Pro 13/22px metrics for all five XL toolbar elements.
        </p>
      </div>

      <div className="space-y-4">
        <div
          role="group"
          aria-label="Filter Toolbars tokens by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E4E7EE] bg-white p-1"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === category
                  ? 'bg-[#111318] text-white'
                  : 'text-[#5B6170] hover:bg-[#F3F5F9] hover:text-[#111318]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E4E7EE] bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#ECEEF2] bg-[#FAFBFD] font-semibold text-[#5B6170]">
                <th className="px-4 py-3">Figma Element</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Exact Value</th>
                <th className="px-4 py-3">CSS Token</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEF2]">
              {visibleTokens.map((token) => (
                <tr key={token.id} className="hover:bg-[#FAFBFD]">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-[#111318]">
                    {token.figmaProperty}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#5B6170]">{token.category}</td>
                  <td className="px-4 py-3 font-mono tabular-nums text-[#111318]">
                    {config.mode === 'dark' ? token.darkValue : token.lightValue}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[#0A84FF]">
                    {token.cssVar}
                  </td>
                  <td className="px-4 py-3 leading-relaxed text-[#4B5262]">{token.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <section className="overflow-hidden rounded-xl border border-[#E4E7EE] bg-white">
        <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 py-3">
          <h2 className="text-xs font-semibold text-[#111318]">Current CSS Variables</h2>
          <button
            type="button"
            onClick={copyCss}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E4E7EE] bg-[#F8F9FB] px-2.5 py-1 text-xs font-medium text-[#111318] hover:bg-[#EEF0F5]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#5B6170]" aria-hidden="true" />
                Copy CSS
              </>
            )}
          </button>
        </div>
        <pre className="max-h-72 overflow-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2330]">
          <code>{cssTokens}</code>
        </pre>
      </section>
    </div>
  );
};
