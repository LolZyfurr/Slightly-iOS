import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface TooltipDocumentationViewProps {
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

const TRIGGER_USAGE = `import { Button, Tooltip } from 'slightly-ios';

export function InspectorHint() {
  return (
    <Tooltip label="Quick Command" shortcut="⌘K" placement="top" delayMs={200}>
      <Button label="Actions" symbol="sparkles" labelStyle="title-and-icon" />
    </Tooltip>
  );
}`;

const STANDALONE_USAGE = `import { Tooltip } from 'slightly-ios';

// Omit children to render the standalone capsule
<Tooltip label="Tooltip" mode="dark" />`;

export function TooltipDocumentationView({ onOpenPreview }: TooltipDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 19
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">Tooltip</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Ultrathick floating caption capsule mapped from Figma node{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:3470</code>.
            Supports wrapping interactive targets with hover/focus delay or standalone specimen
            rendering.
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
        <h2 className="text-lg font-semibold text-[#111318]">1. Trigger Wrapper with Shortcut</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Wrap any focusable or hoverable element as <code className="font-mono text-xs">children</code>{' '}
          to attach <code className="font-mono text-xs">aria-describedby</code>, configurable{' '}
          <code className="font-mono text-xs">delayMs</code>, and <kbd>Escape</kbd> dismissal.
        </p>
        <DocCodeBlock label="InspectorHint.tsx" code={TRIGGER_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">2. Standalone Capsule</h2>
        <DocCodeBlock label="StandaloneTooltip.tsx" code={STANDALONE_USAGE} />
      </section>
    </article>
  );
}
