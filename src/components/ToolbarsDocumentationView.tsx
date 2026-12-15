import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  title: string;
  language: string;
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ title, language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#E4E7EE] bg-white">
      <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-[#111318]">{title}</span>
          <span aria-hidden="true" className="text-[#CBD2DE]">
            ·
          </span>
          <span className="font-mono text-[#5B6170]">{language}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${title}`}
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#E4E7EE] bg-[#F8F9FB] px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:bg-[#EEF0F5]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#5B6170]" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2330]">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const QUICK_START_CODE = `import { useState } from 'react';
import {
  ToolbarButton,
  ToolbarButtonGroup,
  ToolbarPopupButton,
  ToolbarPullDownButton,
  ToolbarSegmentedControl,
} from 'slightly-ios';

export function DocumentToolbar() {
  const [viewMode, setViewMode] = useState('label');
  const [activeTab, setActiveTab] = useState('seg-3');

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToolbarButton symbol="command" onClick={() => {}} />
      <ToolbarButtonGroup
        items={[
          { id: 'back', label: 'Back', symbol: 'command' },
          { id: 'edit', label: 'Edit', symbol: 'sparkles' },
          { id: 'share', label: 'Share', symbol: 'share' },
        ]}
      />
      <ToolbarPopupButton value={viewMode} onChange={setViewMode} />
      <ToolbarPullDownButton symbol="command" />
      <ToolbarSegmentedControl value={activeTab} onChange={setActiveTab} />
    </div>
  );
}`;

const TOOLBAR_COMPONENTS_REF = [
  {
    name: 'ToolbarButton',
    node: '65:1206',
    size: '36×36px',
    notes: 'Single 28×28px inner button (4px padding, r:100) with 20×22px SF Pro 510 symbol.',
  },
  {
    name: 'ToolbarButtonGroup',
    node: '65:1290',
    size: '100×36px (3 items)',
    notes: 'Cluster of 28×28px icon buttons separated by a 4px gap inside a 36px capsule.',
  },
  {
    name: 'ToolbarPopupButton',
    node: '65:1372',
    size: '63×36px (HUG)',
    notes: 'SF Pro 510 13/22px label + 10×22px chevron pair indicator with 2px gap.',
  },
  {
    name: 'ToolbarPullDownButton',
    node: '65:1446',
    size: '50×36px',
    notes: '20×22px symbol + 12×22px down chevron indicator with 8px horizontal padding.',
  },
  {
    name: 'ToolbarSegmentedControl',
    node: '65:1554',
    size: '145×36px (4 items)',
    notes: '32×28px items with #E6E6E6 active pill and 1×20px separators hidden beside selection.',
  },
];

interface ToolbarsDocumentationViewProps {
  onOpenPreview: () => void;
}

export function ToolbarsDocumentationView({ onOpenPreview }: ToolbarsDocumentationViewProps) {
  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-16">
      <section className="space-y-4">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#5B6170]">
            Component 25 · Figma Nodes 65:1206 · 65:1290 · 65:1372 · 65:1446 · 65:1554
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
            Toolbars
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
            Five XL (36px) Liquid Glass capsule toolbar primitives extracted directly from Slightly
            iOS with exact fill blending, four-vector drop shadows, three inner highlights, and{' '}
            <code className="text-xs">blur(6px)</code> glass optics.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
            01. Quick Start &amp; Exports
          </h2>
          <button
            type="button"
            onClick={onOpenPreview}
            className="text-xs font-semibold text-[#0A84FF] underline decoration-[#0A84FF]/30 underline-offset-4 hover:decoration-[#0A84FF]"
          >
            Open interactive toolbar preview
          </button>
        </div>

        <CodeBlock title="Full XL Toolbar Cluster" language="tsx" code={QUICK_START_CODE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
          02. Figma Primitives Reference
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#E4E7EE] bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#ECEEF2] bg-[#FAFBFD] font-semibold text-[#5B6170]">
                <th className="px-4 py-3">Component</th>
                <th className="px-4 py-3">Figma Node</th>
                <th className="px-4 py-3">Exact Size</th>
                <th className="px-4 py-3">Specification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEF2]">
              {TOOLBAR_COMPONENTS_REF.map((row) => (
                <tr key={row.name} className="hover:bg-[#FAFBFD]">
                  <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-[#111318]">
                    {row.name}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[#0A84FF]">
                    {row.node}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-[#111318]">
                    {row.size}
                  </td>
                  <td className="px-4 py-3 leading-relaxed text-[#4B5262]">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
