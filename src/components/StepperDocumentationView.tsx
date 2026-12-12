import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface StepperDocumentationViewProps {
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

const PILL_USAGE = `import { useState } from 'react';
import { Stepper } from 'slightly-ios';

export function CopyCountRow() {
  const [copies, setCopies] = useState(2);

  return (
    <Stepper
      variant="pill"
      value={copies}
      onChange={setCopies}
      min={1}
      max={20}
      ariaLabel="Copies"
    />
  );
}`;

const FIELD_USAGE = `import { Stepper } from 'slightly-ios';

// Text field with right-docked 20×24px chevrons (62×24px)
<Stepper variant="inside-field" value={radius} onChange={setRadius} min={0} max={64} />

// Text field + 4px gap + 20×24px chevron stack (66×24px)
<Stepper variant="outside-field" value={spacing} onChange={setSpacing} step={2} />

// Standalone 20×24px chevron stepper
<Stepper variant="no-field" value={zIndex} onChange={setZIndex} wraps />`;

export function StepperDocumentationView({ onOpenPreview }: StepperDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 13
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">Stepper</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Four numeric increment controls mapped directly from Figma nodes{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2365</code>,{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2374</code>,{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2486</code>,
            and{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2431</code>,
            supporting hold-to-repeat acceleration, floating-point step precision, and keyboard
            spinbutton controls.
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
        <h2 className="text-lg font-semibold text-[#111318]">1. Horizontal iOS Pill Stepper</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          The <code className="font-mono text-xs">pill</code> variant matches Figma&rsquo;s{' '}
          <code className="font-mono text-xs">92×32px</code> capsule (<code className="font-mono text-xs">r:100px</code>)
          with a centered <code className="font-mono text-xs">1×24px</code> divider and optional
          Liquid Glass surface (<code className="font-mono text-xs">surface=&quot;glass&quot;</code>).
        </p>
        <DocCodeBlock label="PillStepper.tsx" code={PILL_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">
          2. Inside Field, Outside Field &amp; Standalone Variants
        </h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Desktop inspector rows pair <code className="font-mono text-xs">24px</code> tall numeric
          fields with <code className="font-mono text-xs">20×24px</code> vertical chevron stacks,
          supporting direct typing plus <kbd className="rounded border px-1 py-0.5 text-[11px]">ArrowUp</kbd> /{' '}
          <kbd className="rounded border px-1 py-0.5 text-[11px]">ArrowDown</kbd> /{' '}
          <kbd className="rounded border px-1 py-0.5 text-[11px]">Home</kbd> /{' '}
          <kbd className="rounded border px-1 py-0.5 text-[11px]">End</kbd> shortcuts.
        </p>
        <DocCodeBlock label="InspectorSteppers.tsx" code={FIELD_USAGE} />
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
                <td className="px-4 py-2.5 font-mono">variant</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">
                  &apos;pill&apos; | &apos;inside-field&apos; | &apos;outside-field&apos; | &apos;no-field&apos;
                </td>
                <td className="px-4 py-2.5 font-mono">&apos;inside-field&apos;</td>
                <td className="px-4 py-2.5">Selects Figma geometry and layout mode.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">value / onChange</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">
                  number / (next: number) =&gt; void
                </td>
                <td className="px-4 py-2.5 font-mono">67</td>
                <td className="px-4 py-2.5">Controlled or uncontrolled numeric value.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">min / max / step</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">number</td>
                <td className="px-4 py-2.5 font-mono">0 / 100 / 1</td>
                <td className="px-4 py-2.5">Clamping bounds and step increment (decimal safe).</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">wraps / editable</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">boolean</td>
                <td className="px-4 py-2.5 font-mono">false / true</td>
                <td className="px-4 py-2.5">Wraps bounds or locks direct field editing.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">surface</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">&apos;standard&apos; | &apos;glass&apos;</td>
                <td className="px-4 py-2.5 font-mono">&apos;standard&apos;</td>
                <td className="px-4 py-2.5">Enables Liquid Glass surface on the pill variant.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
