import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface SpinnerDocumentationViewProps {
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

const BASIC_USAGE = `import { Spinner } from 'slightly-ios';

export function SyncIndicator() {
  return <Spinner size="large" showLabel label="Syncing iCloud..." />;
}`;

const COMPACT_USAGE = `import { Spinner } from 'slightly-ios';

<Spinner size="small" color="#0088FF" ariaLabel="Saving draft" />`;

export function SpinnerDocumentationView({ onOpenPreview }: SpinnerDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 17
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">
            Spinner (Activity Indicator)
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Eight-blade indeterminate circular rotor mapped from Figma node{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:3583</code>,
            stepping discretely via <code className="font-mono text-xs">steps(8, end)</code> with
            three canonical sizes (<code className="font-mono text-xs">16px</code>,{' '}
            <code className="font-mono text-xs">24px</code>, <code className="font-mono text-xs">35px</code>).
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPreview}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#272B36]"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Preview Live
        </button>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">1. Activity Indicator with Label</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Pass <code className="font-mono text-xs">showLabel</code> and{' '}
          <code className="font-mono text-xs">label</code> to pair the 8-blade SVG with SF Pro
          secondary status text separated by an <code className="font-mono text-xs">8px</code> gap.
        </p>
        <DocCodeBlock label="SyncIndicator.tsx" code={BASIC_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">2. Inline Toolbar Size &amp; Tint</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Use <code className="font-mono text-xs">size=&quot;small&quot;</code> inside buttons or
          compact rows, or override <code className="font-mono text-xs">color</code> for tinted
          surfaces.
        </p>
        <DocCodeBlock label="InlineSpinner.tsx" code={COMPACT_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">Props Reference</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[#5B6170]">
                <th className="px-4 py-2.5 font-semibold">Prop</th>
                <th className="px-4 py-2.5 font-semibold">Type</th>
                <th className="px-4 py-2.5 font-semibold">Default</th>
                <th className="px-4 py-2.5 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F5] text-[#111318]">
              <tr>
                <td className="px-4 py-2.5 font-mono">size</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">&apos;small&apos; | &apos;medium&apos; | &apos;large&apos;</td>
                <td className="px-4 py-2.5 font-mono">&apos;large&apos;</td>
                <td className="px-4 py-2.5">16px, 24px, or 35px radial blade box.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">showLabel / label</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">boolean / string</td>
                <td className="px-4 py-2.5 font-mono">false / &apos;Status...&apos;</td>
                <td className="px-4 py-2.5">Optional inline status text.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">paused</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">boolean</td>
                <td className="px-4 py-2.5 font-mono">false</td>
                <td className="px-4 py-2.5">Freezes the CSS stepped rotation.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">color</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">string</td>
                <td className="px-4 py-2.5 font-mono">Mode label secondary</td>
                <td className="px-4 py-2.5">Overrides blade fill color.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
