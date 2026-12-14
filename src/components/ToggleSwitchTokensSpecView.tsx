import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  TOGGLE_SWITCH_TOKEN_CATALOG,
  generateToggleSwitchCssTokens,
  type ToggleSwitchConfig,
  type ToggleSwitchTokenReference,
} from '../design-system/toggle-switch';

type TokenCategoryFilter = 'All' | ToggleSwitchTokenReference['category'];

const CATEGORIES: readonly TokenCategoryFilter[] = [
  'All',
  'Geometry',
  'Knob & Glass',
  'Accessibility',
  'Color',
];

interface ToggleSwitchTokensSpecViewProps {
  config: ToggleSwitchConfig;
}

export const ToggleSwitchTokensSpecView: React.FC<ToggleSwitchTokensSpecViewProps> = ({
  config,
}) => {
  const [filter, setFilter] = useState<TokenCategoryFilter>('All');
  const [copiedFormat, setCopiedFormat] = useState<'css' | 'json' | null>(null);

  const visibleTokens =
    filter === 'All'
      ? TOGGLE_SWITCH_TOKEN_CATALOG
      : TOGGLE_SWITCH_TOKEN_CATALOG.filter((token) => token.category === filter);

  const cssTokens = generateToggleSwitchCssTokens(config);
  const jsonTokens = JSON.stringify(
    {
      component: 'ToggleSwitch',
      figmaSource: 'Slightly iOS / Node 50:1442',
      mode: config.mode,
      geometry: {
        trackWidth: 64,
        trackHeight: 28,
        cornerRadius: 100,
        inset: 2,
        knobIdle: { width: 38, height: 24, radius: 100 },
        knobActiveGlass: { width: 46, height: 30, radius: 100 },
        axGutter: { width: 21, height: 10 },
      },
      state: {
        isOn: config.checked,
        isEnabled: config.enabled,
        visualState: config.state,
        showAxLabel: config.showAxLabel,
        accent: config.accent,
      },
      activeGlass: config.glass,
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
          Figma Variable Map · Node 50:1442 · Slightly iOS Design System
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
          Toggle Switch Tokens &amp; Specification
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
          Every Figma token bound to the Slightly iOS Toggle Switch component, from{' '}
          <code className="text-xs">Accents/Green</code> and capsule geometry to Accessibility AX
          indicators and active <code className="text-xs">backdrop-filter</code> glass lens tokens.
        </p>
      </div>

      <div className="space-y-4">
        <div
          role="group"
          aria-label="Filter Toggle Switch tokens by category"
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
