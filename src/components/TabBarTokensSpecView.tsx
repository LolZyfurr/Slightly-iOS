import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  TAB_BAR_TOKEN_CATALOG,
  generateTabBarCssTokens,
  type TabBarConfig,
  type TabBarTokenReference,
} from '../design-system/tab-bar';

type TokenCategoryFilter = 'All' | TabBarTokenReference['category'];

const CATEGORIES: readonly TokenCategoryFilter[] = [
  'All',
  'Liquid Glass',
  'Horizontal (50:1447)',
  'Vertical (50:1672)',
  'Color',
];

interface TabBarTokensSpecViewProps {
  config: TabBarConfig;
}

export const TabBarTokensSpecView: React.FC<TabBarTokensSpecViewProps> = ({ config }) => {
  const [filter, setFilter] = useState<TokenCategoryFilter>('All');
  const [copiedFormat, setCopiedFormat] = useState<'css' | 'json' | null>(null);

  const visibleTokens =
    filter === 'All'
      ? TAB_BAR_TOKEN_CATALOG
      : TAB_BAR_TOKEN_CATALOG.filter((token) => token.category === filter);

  const cssTokens = generateTabBarCssTokens(config);
  const jsonTokens = JSON.stringify(
    {
      component: 'TabBar',
      figmaSources: {
        horizontal: 'Slightly iOS / Node 50:1447 (Tab Bar - iPhone)',
        vertical: 'Slightly iOS / Node 50:1672 (Tab Bar - iPhone Duo)',
      },
      mode: config.mode,
      variant: {
        orientation: config.orientation,
        type: config.type,
        minimized: config.minimized,
        tabCount: config.items.length,
      },
      geometry: {
        capsuleRadius: 1000,
        horizontal: { height: 62, innerHeight: 54, tabWidth: 90, labelSize: 10, labelLineHeight: 12 },
        vertical: { width: 48, paddingY: 6, tabSize: 48, gap: 2, selectionSize: '44×52' },
      },
      colors: {
        selected: config.mode === 'dark' ? '#0A84FF' : '#0088FF',
        idle: config.mode === 'dark' ? '#FFFFFF' : '#1A1A1A',
        selectionFill: config.mode === 'dark' ? 'rgba(255,255,255,0.16)' : '#EDEDED',
      },
      liquidGlassRegular: config.glass,
    },
    null,
    2
  );

  const copyPayload = async (format: 'css' | 'json', payload: string) => {
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = payload;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedFormat(format);
    setTimeout(() => setCopiedFormat(null), 1800);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-16">
      <div className="space-y-2">
        <div className="text-xs font-medium text-[#5B6170]">
          Figma Variable Map · Nodes 50:1447 &amp; 50:1672 · Slightly iOS Design System
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
          Tab Bar Tokens &amp; Specification
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
          Every Figma variable bound to both the Horizontal and Vertical Duo Tab Bars — including{' '}
          <code className="text-xs">Liquid Glass/Frost - Regular (6px)</code>,{' '}
          <code className="text-xs">Accents/Blue (#0088FF)</code>, and capsule geometry.
        </p>
      </div>

      <div className="space-y-4">
        <div
          role="group"
          aria-label="Filter Tab Bar tokens by category"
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
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ECEEF2] bg-[#FAFBFD] text-xs font-semibold text-[#5B6170]">
                <th className="px-4 py-3">Figma Variable</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Resolved Value</th>
                <th className="px-4 py-3">Code Mapping</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEF2] text-xs">
              {visibleTokens.map((token) => (
                <tr key={token.figmaVariable} className="hover:bg-[#FAFBFD]">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-[#111318]">
                    {token.figmaVariable}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#5B6170]">{token.category}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-[#111318]">
                    {token.figmaValue}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[#0A84FF]">
                    {token.propOrCss}
                  </td>
                  <td className="px-4 py-3 leading-relaxed text-[#4B5262]">{token.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="overflow-hidden rounded-xl border border-[#E4E7EE] bg-white">
          <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 py-3">
            <h2 className="text-xs font-semibold text-[#111318]">Current CSS Variables</h2>
            <button
              type="button"
              onClick={() => copyPayload('css', cssTokens)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E4E7EE] bg-[#F8F9FB] px-2.5 py-1 text-xs font-medium text-[#111318] hover:bg-[#EEF0F5]"
            >
              {copiedFormat === 'css' ? (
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

        <section className="overflow-hidden rounded-xl border border-[#E4E7EE] bg-white">
          <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 py-3">
            <h2 className="text-xs font-semibold text-[#111318]">Design Token JSON</h2>
            <button
              type="button"
              onClick={() => copyPayload('json', jsonTokens)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E4E7EE] bg-[#F8F9FB] px-2.5 py-1 text-xs font-medium text-[#111318] hover:bg-[#EEF0F5]"
            >
              {copiedFormat === 'json' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#5B6170]" aria-hidden="true" />
                  Copy JSON
                </>
              )}
            </button>
          </div>
          <pre className="max-h-72 overflow-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2330]">
            <code>{jsonTokens}</code>
          </pre>
        </section>
      </div>
    </div>
  );
};
