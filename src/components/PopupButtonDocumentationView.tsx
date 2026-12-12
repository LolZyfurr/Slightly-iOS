import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface PopupButtonDocumentationViewProps {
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

const GLASS_USAGE = `import { useState } from 'react';
import { PopupButton } from 'slightly-ios';

export function FilterToolbarPopup() {
  const [sortBy, setSortBy] = useState('recent');

  return (
    <PopupButton
      variant="glass"
      value={sortBy}
      onChange={setSortBy}
      options={[
        { id: 'recent', label: 'Most Recent' },
        { id: 'name', label: 'Alphabetical' },
        { id: 'size', label: 'File Size' },
      ]}
    />
  );
}`;

const VARIANTS_USAGE = `import { PopupButton } from 'slightly-ios';

// Recessed inspector selector (100×24px, 12px left inset)
<PopupButton variant="content-area" width={120} value={density} onChange={setDensity} options={opts} />

// 44px touch-target inline blue link selector (18px SF Pro 590)
<PopupButton variant="inline" value={calendar} onChange={setCalendar} options={opts} />`;

export function PopupButtonDocumentationView({
  onOpenPreview,
}: PopupButtonDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 14
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">
            Pop-Up Button
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Three iOS &amp; macOS pull-down selection buttons from Figma nodes{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2297</code>,{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2306</code>,
            and{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2321</code>,
            featuring accessible ARIA listboxes, Liquid Glass popovers, and keyboard navigation.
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
        <h2 className="text-lg font-semibold text-[#111318]">1. Liquid Glass XL Capsule</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          The default <code className="font-mono text-xs">glass</code> variant renders a{' '}
          <code className="font-mono text-xs">36px</code> hug-width Liquid Glass capsule with{' '}
          <code className="font-mono text-xs">13/22px</code> label typography and trailing double
          chevrons. Clicking opens an animated selection menu (<code className="font-mono text-xs">Escape</code>{' '}
          closes the menu cleanly without dismissing parent sheets).
        </p>
        <DocCodeBlock label="ToolbarPopup.tsx" code={GLASS_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">
          2. Content Area &amp; Inline Tinted Variants
        </h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Use <code className="font-mono text-xs">content-area</code> (<code className="font-mono text-xs">24px</code>{' '}
          recessed bar) inside compact inspector forms, and <code className="font-mono text-xs">inline</code>{' '}
          (<code className="font-mono text-xs">44px</code> touch target in <code className="font-mono text-xs">Accents/Blue</code>)
          alongside navigation headers or list detail rows.
        </p>
        <DocCodeBlock label="FormPopups.tsx" code={VARIANTS_USAGE} />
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
                  &apos;glass&apos; | &apos;content-area&apos; | &apos;inline&apos;
                </td>
                <td className="px-4 py-2.5 font-mono">&apos;glass&apos;</td>
                <td className="px-4 py-2.5">Selects glass capsule, recessed bar, or inline link.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">options</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">PopupButtonOption[]</td>
                <td className="px-4 py-2.5 font-mono">4 presets</td>
                <td className="px-4 py-2.5">Selectable listbox options with optional disabled flags.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">menuSurface</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">&apos;glass&apos; | &apos;solid&apos;</td>
                <td className="px-4 py-2.5 font-mono">&apos;glass&apos;</td>
                <td className="px-4 py-2.5">Switches popover menu between Liquid Glass and opaque card.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">width</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">number | string</td>
                <td className="px-4 py-2.5 font-mono">Variant HUG / 100</td>
                <td className="px-4 py-2.5">Optional fixed trigger width (auto-hug by default on glass/inline).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
