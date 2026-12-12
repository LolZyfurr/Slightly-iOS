import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  STEPPER_TOKEN_CATALOG,
  STEPPER_VARIANT_METRICS,
  clampStepperWidth,
  generateStepperCssTokens,
  type StepperConfig,
  type StepperTokenSpecItem,
} from '../design-system/stepper';

interface StepperTokensSpecViewProps {
  config: StepperConfig;
}

type CategoryFilter = 'All' | StepperTokenSpecItem['category'];

export function StepperTokensSpecView({ config }: StepperTokensSpecViewProps) {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [copiedFormat, setCopiedFormat] = useState<'css' | 'json' | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return STEPPER_TOKEN_CATALOG;
    return STEPPER_TOKEN_CATALOG.filter((item) => item.category === category);
  }, [category]);

  const handleCopy = async (format: 'css' | 'json') => {
    const metrics = STEPPER_VARIANT_METRICS[config.variant];
    const payload =
      format === 'css'
        ? generateStepperCssTokens(config)
        : JSON.stringify(
            {
              figmaNodes: ['63:2365', '63:2374', '63:2486', '63:2431'],
              activeVariant: config.variant,
              width: clampStepperWidth(config.width, config.variant),
              metrics,
              tokens: STEPPER_TOKEN_CATALOG,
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
            Figma Nodes 63:2365 · 63:2374 · 63:2486 · 63:2431
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">
            Stepper Tokens &amp; Specification
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4B5565]">
            Exact capsule dimensions, docked chevron geometries, separator hairlines, and light/dark
            surface colors across all four Slightly iOS Stepper archetypes.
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
            Copy Spec JSON
          </button>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Token categories">
        {(['All', 'Pill', 'Inside Field', 'Outside Field', 'No Field', 'Colors'] as const).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? 'bg-[#111318] text-white'
                  : 'border border-[#E5E7EE] bg-white text-[#4B5565] hover:text-[#111318]'
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[#5B6170]">
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Figma Variable / Node</th>
              <th className="px-4 py-3 font-semibold">CSS Variable</th>
              <th className="px-4 py-3 font-semibold">Light</th>
              <th className="px-4 py-3 font-semibold">Dark</th>
              <th className="px-4 py-3 font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF0F5] text-[#111318]">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#FAFBFD]">
                <td className="px-4 py-3 font-semibold text-[#344054]">{item.category}</td>
                <td className="px-4 py-3 font-medium">{item.figmaProperty}</td>
                <td className="px-4 py-3 font-mono text-[11px] text-[#4B5565]">{item.cssVar}</td>
                <td className="px-4 py-3 font-mono text-[11px] tabular-nums">{item.lightValue}</td>
                <td className="px-4 py-3 font-mono text-[11px] tabular-nums">{item.darkValue}</td>
                <td className="px-4 py-3 text-[#4B5565]">{item.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
