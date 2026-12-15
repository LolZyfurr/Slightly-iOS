import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  MENU_TOKEN_CATALOG,
  generateMenuCssTokens,
  type MenuConfig,
  type MenuTokenSpecItem,
} from '../design-system/menu';

type Filter = 'All' | MenuTokenSpecItem['category'];
const FILTERS: readonly Filter[] = ['All', 'Glass', 'Layout', 'Typography', 'Color', 'Items'];

export function MenuTokensSpecView({ config }: { config: MenuConfig }) {
  const [filter, setFilter] = useState<Filter>('All');
  const [copied, setCopied] = useState(false);

  const visible =
    filter === 'All'
      ? MENU_TOKEN_CATALOG
      : MENU_TOKEN_CATALOG.filter((item) => item.category === filter);
  const css = generateMenuCssTokens(config);

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(css);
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
          Figma Variable Map · Node 65:723 · Slightly iOS Design System
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#111318]">
          Menu Tokens &amp; Specification
        </h1>
      </div>

      <div className="space-y-4">
        <div
          role="group"
          aria-label="Filter Menu tokens"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E4E7EE] bg-white p-1"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === f
                  ? 'bg-[#111318] text-white'
                  : 'text-[#5B6170] hover:bg-[#F3F5F9] hover:text-[#111318]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E4E7EE] bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#ECEEF2] bg-[#FAFBFD] font-semibold text-[#5B6170]">
                <th className="px-4 py-3">Figma Variable</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Exact Value</th>
                <th className="px-4 py-3">Mapping</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEF2]">
              {visible.map((row) => (
                <tr key={row.figmaVariable} className="hover:bg-[#FAFBFD]">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-[#111318]">
                    {row.figmaVariable}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#5B6170]">{row.category}</td>
                  <td className="px-4 py-3 font-mono tabular-nums text-[#111318]">
                    {row.figmaValue}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[#0A84FF]">
                    {row.propOrCss}
                  </td>
                  <td className="px-4 py-3 leading-relaxed text-[#4B5262]">{row.notes}</td>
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
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E7EE] bg-[#F8F9FB] px-2.5 py-1 text-xs font-medium text-[#111318] hover:bg-[#EEF0F5]"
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
        <pre className="overflow-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2330]">
          <code>{css}</code>
        </pre>
      </section>
    </div>
  );
}
