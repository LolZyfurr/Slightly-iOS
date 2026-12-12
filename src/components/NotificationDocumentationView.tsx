import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface NotificationDocumentationViewProps {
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

const BASIC_USAGE = `import { Notification } from 'slightly-ios';

export function MessageBanner() {
  return (
    <Notification
      title="Messages"
      message="Design review starts in 10 minutes."
      time="9:41 AM"
      iconPreset="message"
      stack={2}
      onDismiss={() => console.log('Dismissed')}
    />
  );
}`;

const ATTACHMENT_USAGE = `import { Notification } from 'slightly-ios';

<Notification
  title="Photos"
  message="Shared album updated with 4 new shots"
  time="Now"
  iconPreset="sparkles"
  showImage
  mode="dark"
/>`;

export function NotificationDocumentationView({
  onOpenPreview,
}: NotificationDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 16
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">Notification</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Clear Liquid Glass notification banner mapped from Figma node{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:3645</code>,
            with <code className="font-mono text-xs">1–3</code> stacked backing cards,{' '}
            <code className="font-mono text-xs">38.33px</code> app icon slot, and optional{' '}
            <code className="font-mono text-xs">32×32px</code> thumbnail attachment.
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
        <h2 className="text-lg font-semibold text-[#111318]">1. Clear Glass &amp; Stack Layers</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Uses Clear Glass defaults (<code className="font-mono text-xs">frost: 6</code>,{' '}
          <code className="font-mono text-xs">lightIntensity: 0.4</code>) over live backdrops. Set{' '}
          <code className="font-mono text-xs">stack={'{2}'}</code> or{' '}
          <code className="font-mono text-xs">stack={'{3}'}</code> to display grouped notifications
          peeking behind the lead card.
        </p>
        <DocCodeBlock label="MessageBanner.tsx" code={BASIC_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">2. Rich Attachment &amp; Dismiss</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Enable <code className="font-mono text-xs">showImage</code> for a{' '}
          <code className="font-mono text-xs">32×32px</code> media thumbnail below the timestamp
          and pass <code className="font-mono text-xs">onDismiss</code> to render the dismiss
          control.
        </p>
        <DocCodeBlock label="AttachmentNotification.tsx" code={ATTACHMENT_USAGE} />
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
                <td className="px-4 py-2.5 font-mono">title / message / time</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">string</td>
                <td className="px-4 py-2.5 font-mono">&apos;Messages&apos; / ...</td>
                <td className="px-4 py-2.5">Banner headline, body snippet, and timestamp.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">iconPreset / customIcon</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">
                  &apos;bell&apos; | &apos;message&apos; | &apos;calendar&apos; | &apos;mail&apos; | &apos;sparkles&apos;
                </td>
                <td className="px-4 py-2.5 font-mono">&apos;message&apos;</td>
                <td className="px-4 py-2.5">Preset app badge or custom React node icon.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">stack</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">1 | 2 | 3</td>
                <td className="px-4 py-2.5 font-mono">1</td>
                <td className="px-4 py-2.5">Number of stacked notification cards shown.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">showImage / imageSrc</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">boolean / string</td>
                <td className="px-4 py-2.5 font-mono">false</td>
                <td className="px-4 py-2.5">Renders a trailing 32×32px media preview.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">dismissible / onDismiss</td>
                <td className="px-4 py-2.5 font-mono text-[#5B6170]">boolean / () =&gt; void</td>
                <td className="px-4 py-2.5 font-mono">true</td>
                <td className="px-4 py-2.5">Shows dismiss button when callback provided.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
