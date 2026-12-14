import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface SearchBarDocumentationViewProps {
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

const ACCESSORY_USAGE = `import { useState } from 'react';
import { SearchBar } from 'slightly-ios';

export function CommandSearchAccessory() {
  const [query, setQuery] = useState('');

  return (
    <SearchBar
      variant="accessory"
      value={query}
      onChange={setQuery}
      onDoneClick={() => console.log('Confirmed search:', query)}
      onMicClick={() => console.log('Start dictation')}
      placeholder="Search"
    />
  );
}`;

const TOOLBAR_USAGE = `import { SearchBar } from 'slightly-ios';

// Recessed sidebar field (200×44px)
<SearchBar variant="sidebar" value={sidebarQuery} onChange={setSidebarQuery} />

// Toolbar Liquid Glass pill (130×36px)
<SearchBar variant="toolbar-glass" value={toolbarQuery} onChange={setToolbarQuery} />

// Compact desktop inspector filter (120×24px)
<SearchBar variant="compact" value={filter} onChange={setFilter} placeholder="Filter" />`;

export function SearchBarDocumentationView({ onOpenPreview }: SearchBarDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 12
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">Search Bar</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Four iOS &amp; macOS search field archetypes extracted directly from Figma nodes{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2162</code>,{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2122</code>,{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2184</code>,
            and{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2191</code>,
            pairing native CSS <code className="font-mono text-xs">backdrop-filter</code> glass
            capsules with recessed sidebar and compact desktop fields.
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
        <h2 className="text-lg font-semibold text-[#111318]">
          1. Accessory Bar &amp; Dictation Flow
        </h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          The <code className="font-mono text-xs">accessory</code> variant pairs a{' '}
          <code className="font-mono text-xs">48px</code> Liquid Glass pill with a matching{' '}
          <code className="font-mono text-xs">48×48px</code> checkmark Done orb. Typing replaces
          the trailing microphone button with a clear button (<code className="font-mono text-xs">×</code>),
          and pressing <kbd className="rounded border px-1 py-0.5 text-[11px]">Escape</kbd> clears
          an active query before dismissing parent overlays.
        </p>
        <DocCodeBlock label="AccessorySearchBar.tsx" code={ACCESSORY_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">
          2. Sidebar, Toolbar Glass &amp; Compact Variants
        </h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Switch <code className="font-mono text-xs">variant</code> between{' '}
          <code className="font-mono text-xs">sidebar</code> (`200×44px`),{' '}
          <code className="font-mono text-xs">toolbar-glass</code> (`130×36px`), and{' '}
          <code className="font-mono text-xs">compact</code> (`120×24px`) for responsive desktop
          headers, inspector filters, and Electron sidebars.
        </p>
        <DocCodeBlock label="VariantsExample.tsx" code={TOOLBAR_USAGE} />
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
                  &apos;accessory&apos; | &apos;sidebar&apos; | &apos;toolbar-glass&apos; | &apos;compact&apos;
                </td>
                <td className="px-4 py-2.5 font-mono">&apos;accessory&apos;</td>
                <td className="px-4 py-2.5">Selects geometry, typography, and surface treatment.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">value / onChange</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">
                  string / (next: string) =&gt; void
                </td>
                <td className="px-4 py-2.5 font-mono">&apos;&apos;</td>
                <td className="px-4 py-2.5">Controlled or uncontrolled search query string.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">mode</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">
                  &apos;light&apos; | &apos;dark&apos;
                </td>
                <td className="px-4 py-2.5 font-mono">&apos;light&apos;</td>
                <td className="px-4 py-2.5">Switches vibrant glass labels and solid/recessed fills.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">width</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">number | string</td>
                <td className="px-4 py-2.5 font-mono">Variant default</td>
                <td className="px-4 py-2.5">Clamped per variant (or CSS percentage width).</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">showMic / showDoneButton</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">boolean</td>
                <td className="px-4 py-2.5 font-mono">true</td>
                <td className="px-4 py-2.5">Controls trailing dictation mic &amp; accessory Done orb.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
