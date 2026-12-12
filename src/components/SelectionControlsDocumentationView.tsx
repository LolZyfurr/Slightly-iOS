import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface SelectionControlsDocumentationViewProps {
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

const CHECKBOX_USAGE = `import { useState } from 'react';
import { Checkbox } from 'slightly-ios';

export function CheckboxPreferences() {
  const [glassEnabled, setGlassEnabled] = useState(true);
  const [syncTokens, setSyncTokens] = useState(false);

  return (
    <div className="flex flex-col gap-2.5">
      <Checkbox label="Liquid Glass Effects" checked={glassEnabled} onChange={setGlassEnabled} />
      <Checkbox label="Auto-Sync Tokens" checked={syncTokens} indeterminate onChange={setSyncTokens} />
    </div>
  );
}`;

const RADIO_USAGE = `import { useState } from 'react';
import { RadioGroup } from 'slightly-ios';

export function MaterialSelector() {
  const [material, setMaterial] = useState('regular');

  return (
    <RadioGroup
      value={material}
      onChange={setMaterial}
      options={[
        { id: 'regular', label: 'Regular Glass' },
        { id: 'clear', label: 'Clear Tinted' },
        { id: 'solid', label: 'Opaque Surface' },
      ]}
    />
  );
}`;

export function SelectionControlsDocumentationView({
  onOpenPreview,
}: SelectionControlsDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 15
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">
            Checkboxes &amp; Radio Buttons
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Precision <code className="font-mono text-xs">16×16px</code> selection controls mapped
            from Figma nodes{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2207</code>{' '}
            and{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2217</code>,
            with full <code className="font-mono text-xs">mixed</code> indeterminate state,
            accent presets, inactive window dimming, and arrow-key <code className="font-mono text-xs">RadioGroup</code> roving.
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
        <h2 className="text-lg font-semibold text-[#111318]">1. Checkbox (Off, On &amp; Mixed)</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          <code className="font-mono text-xs">Checkbox</code> renders a{' '}
          <code className="font-mono text-xs">16×16px</code> square with{' '}
          <code className="font-mono text-xs">5.5px</code> corner radius,{' '}
          <code className="font-mono text-xs">9.31×8.93px</code> white checkmark, and{' '}
          <code className="font-mono text-xs">3px</code> label gap. Passing{' '}
          <code className="font-mono text-xs">indeterminate</code> sets{' '}
          <code className="font-mono text-xs">aria-checked=&quot;mixed&quot;</code> and renders a
          crisp horizontal dash.
        </p>
        <DocCodeBlock label="CheckboxExample.tsx" code={CHECKBOX_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">2. RadioButton &amp; RadioGroup</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          <code className="font-mono text-xs">RadioGroup</code> wraps{' '}
          <code className="font-mono text-xs">RadioButton</code> items (<code className="font-mono text-xs">16×16px</code>{' '}
          circle with a <code className="font-mono text-xs">4.8×4.8px</code> centered dot) in an
          accessible <code className="font-mono text-xs">role=&quot;radiogroup&quot;</code> container
          with vertical or horizontal layout and automatic arrow-key roving.
        </p>
        <DocCodeBlock label="RadioGroupExample.tsx" code={RADIO_USAGE} />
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
                <td className="px-4 py-2.5 font-mono">checked / indeterminate</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">boolean</td>
                <td className="px-4 py-2.5 font-mono">false</td>
                <td className="px-4 py-2.5">Checkbox checked state or mixed dash indicator.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">accent</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">
                  &apos;blue&apos; | &apos;green&apos; | &apos;indigo&apos; | &apos;orange&apos; | &apos;pink&apos;
                </td>
                <td className="px-4 py-2.5 font-mono">&apos;blue&apos;</td>
                <td className="px-4 py-2.5">Controls filled indicator tint (#0088FF light / #0A84FF dark).</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">active</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">boolean</td>
                <td className="px-4 py-2.5 font-mono">true</td>
                <td className="px-4 py-2.5">Dims selected fill to neutral gray for unfocused windows.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">spacing</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">number</td>
                <td className="px-4 py-2.5 font-mono">3</td>
                <td className="px-4 py-2.5">Pixel gap between the 16px indicator and label text.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">orientation (RadioGroup)</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">
                  &apos;vertical&apos; | &apos;horizontal&apos;
                </td>
                <td className="px-4 py-2.5 font-mono">&apos;vertical&apos;</td>
                <td className="px-4 py-2.5">Arranges radio items in a column or wrapping row.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
