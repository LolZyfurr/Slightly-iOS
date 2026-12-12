import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface ProgressBarDocumentationViewProps {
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

const DETERMINATE_USAGE = `import { ProgressBar } from 'slightly-ios';

export function ExportProgress({ percent }: { percent: number }) {
  return (
    <ProgressBar
      value={percent}
      showLabel
      label="Exporting Package..."
      showPercent
      accent="blue"
    />
  );
}`;

const INDETERMINATE_USAGE = `import { ProgressBar } from 'slightly-ios';

<ProgressBar indeterminate showLabel label="Preparing assets..." />`;

export function ProgressBarDocumentationView({
  onOpenPreview,
}: ProgressBarDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 18
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">Progress Bar</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Linear determinate and indeterminate progress indicator mapped from Figma node{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:3544</code>,
            combining a <code className="font-mono text-xs">4px</code> full-pill track,{' '}
            <code className="font-mono text-xs">6px</code> minimum visible fill cap, and tabular
            percent display.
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
        <h2 className="text-lg font-semibold text-[#111318]">1. Determinate Progress</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Supply <code className="font-mono text-xs">value</code> and optional{' '}
          <code className="font-mono text-xs">max</code> for accessible{' '}
          <code className="font-mono text-xs">role=&quot;progressbar&quot;</code> reporting with
          smooth CSS width transitions.
        </p>
        <DocCodeBlock label="ExportProgress.tsx" code={DETERMINATE_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">2. Indeterminate Linear Sweep</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Enable <code className="font-mono text-xs">indeterminate</code> while duration is unknown;
          the <code className="font-mono text-xs">34%</code> pill sweeps smoothly across the track.
        </p>
        <DocCodeBlock label="IndeterminateProgress.tsx" code={INDETERMINATE_USAGE} />
      </section>
    </article>
  );
}
