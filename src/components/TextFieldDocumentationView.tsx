import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import { TEXT_FIELD_VARIANT_METRICS } from '../design-system/text-field';

interface TextFieldDocumentationViewProps {
  onOpenPreview: () => void;
}

function DocCodeBlock({ label, code }: { label: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EE] bg-white">
      <div className="flex items-center justify-between border-b border-[#EEF0F5] px-4 py-2">
        <span className="text-xs font-semibold text-[#344054]">{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E5EC] px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2430]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const GROUPED_SNIPPET = `import { useState } from 'react';
import { TextField } from 'slightly-ios';

export function CredentialsForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <TextField
      variant="grouped"
      secondField
      value={email}
      onChange={setEmail}
      placeholder="Apple ID"
      secondaryValue={password}
      onSecondaryChange={setPassword}
      secondaryPlaceholder="Password"
    />
  );
}`;

const VARIANTS_SNIPPET = `import { TextField } from 'slightly-ios';

// Full-width list row (402×52px, top 1px Separators/Vibrant)
<TextField variant="list-row" placeholder="First Name" value={first} onChange={setFirst} />

// Compact desktop inspector bezel (120×24px, r:6px, 8px inset)
<TextField variant="compact" value={label} onChange={setLabel} placeholder="Value" />`;

export function TextFieldDocumentationView({ onOpenPreview }: TextFieldDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 24
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">Text Field</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Three iOS &amp; macOS text input archetypes extracted from Figma nodes{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:3997</code>,{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:4009</code>,
            and{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:4014</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenPreview}
          className="inline-flex items-center gap-2 rounded-xl bg-[#111318] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#272B36]"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Preview All Archetypes
        </button>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#111318]">1. Archetype Matrix</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold text-[#5B6170] uppercase">
                <th className="px-4 py-3">Variant</th>
                <th className="px-4 py-3">Figma Node</th>
                <th className="px-4 py-3">Geometry</th>
                <th className="px-4 py-3">Typography &amp; Surface</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F5] text-[#344054]">
              {Object.values(TEXT_FIELD_VARIANT_METRICS).map((m) => (
                <tr key={m.id}>
                  <td className="px-4 py-3 font-semibold text-[#111318]">{m.label}</td>
                  <td className="px-4 py-3 font-mono">{m.figmaNodeId}</td>
                  <td className="px-4 py-3 font-mono tabular-nums">
                    {m.defaultWidth}×{m.id === 'grouped' ? 104 : m.rowHeight}px · r:{m.cornerRadius}
                    px · {m.paddingLeft}px inset
                  </td>
                  <td className="px-4 py-3">
                    SF Pro {m.fontSize}/{m.lineHeight}px (w{m.fontWeight}) · {m.subtitle}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#111318]">2. Usage Recipes</h2>
        <DocCodeBlock label="Grouped Dual-Row Form Input (63:3997)" code={GROUPED_SNIPPET} />
        <DocCodeBlock label="List-Row & Compact Desktop Inputs (63:4009 & 63:4014)" code={VARIANTS_SNIPPET} />
      </section>
    </article>
  );
}
