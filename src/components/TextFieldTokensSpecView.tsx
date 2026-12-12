import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  TEXT_FIELD_TOKEN_CATALOG,
  TEXT_FIELD_VARIANT_METRICS,
  clampTextFieldWidth,
  generateTextFieldCssTokens,
  type TextFieldConfig,
  type TextFieldTokenSpecItem,
} from '../design-system/text-field';

interface TextFieldTokensSpecViewProps {
  config: TextFieldConfig;
}

type CategoryFilter = 'All' | TextFieldTokenSpecItem['category'];

export function TextFieldTokensSpecView({ config }: TextFieldTokensSpecViewProps) {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [copiedFormat, setCopiedFormat] = useState<'css' | 'json' | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return TEXT_FIELD_TOKEN_CATALOG;
    return TEXT_FIELD_TOKEN_CATALOG.filter((item) => item.category === category);
  }, [category]);

  const handleCopy = async (format: 'css' | 'json') => {
    const metrics = TEXT_FIELD_VARIANT_METRICS[config.variant];
    const payload =
      format === 'css'
        ? generateTextFieldCssTokens(config)
        : JSON.stringify(
            {
              figmaNodes: ['63:3997', '63:4009', '63:4014'],
              activeVariant: config.variant,
              width: clampTextFieldWidth(config.width, config.variant),
              metrics,
              tokens: TEXT_FIELD_TOKEN_CATALOG,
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
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Figma Nodes 63:3997 · 63:4009 · 63:4014
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">
            Text Field Tokens &amp; Specification
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4B5565]">
            Variable bindings for Fills/Secondary, Separators/Vibrant, Labels/Primary &amp;
            Tertiary, Global/Height, Global/Radius, and Fields/Inset across all three text input
            forms.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopy('css')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E5EC] bg-white px-3 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA]"
          >
            {copiedFormat === 'css' ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            Copy CSS Vars
          </button>
          <button
            type="button"
            onClick={() => handleCopy('json')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#272B36]"
          >
            {copiedFormat === 'json' ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            Copy JSON Spec
          </button>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-1.5">
        {(['All', 'Geometry', 'Colors', 'Typography', 'Insets & Variants'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              category === cat
                ? 'border-[#111318] bg-[#111318] text-white'
                : 'border-[#E5E7EE] bg-white text-[#4B5565] hover:border-[#C7CDD9] hover:text-[#111318]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold text-[#5B6170] uppercase">
              <th className="px-4 py-3">Figma Variable</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Light</th>
              <th className="px-4 py-3">Dark</th>
              <th className="px-4 py-3">Node ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF0F5]">
            {filtered.map((row) => (
              <tr key={`${row.figmaNodeId}-${row.figmaVariable}`}>
                <td className="px-4 py-3">
                  <div className="font-semibold text-[#111318]">{row.figmaVariable}</div>
                  <div className="mt-0.5 text-[11px] text-[#5B6170]">{row.note}</div>
                </td>
                <td className="px-4 py-3 text-[#4B5565]">{row.category}</td>
                <td className="px-4 py-3 font-mono text-[11px] text-[#111318]">
                  {row.lightValue}
                </td>
                <td className="px-4 py-3 font-mono text-[11px] text-[#111318]">
                  {row.darkValue}
                </td>
                <td className="px-4 py-3 font-mono text-[11px] text-[#667085]">
                  {row.figmaNodeId}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
