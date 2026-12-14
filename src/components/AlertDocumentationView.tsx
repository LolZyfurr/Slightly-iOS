import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface AlertDocumentationViewProps {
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

const CONFIRMATION_USAGE = `import { useState } from 'react';
import { AlertModal, Button } from 'slightly-ios';

export function ConfirmQueueAlertExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button label="Start Queue" onClick={() => setOpen(true)} />
      <AlertModal
        open={open}
        onClose={() => setOpen(false)}
        title="Start Queue with Auto-Upload?"
        message="Render pending items and upload them when finished."
        actions={[
          { id: 'confirm', label: 'Start Queue', role: 'default' },
          { id: 'cancel', label: 'Cancel', role: 'cancel' },
        ]}
        onAction={(action) => console.log(action.label)}
      />
    </>
  );
}`;

const MODAL_USAGE = `import { useState } from 'react';
import { AlertModal, Button } from 'slightly-ios';

export function SignInAlertExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button label="Open Alert" onClick={() => setOpen(true)} />
      <AlertModal
        open={open}
        onClose={() => setOpen(false)}
        title="Verify Credentials"
        message="Enter your studio username and passcode."
        showTextField
        secondField
        fields={[
          { id: 'username', placeholder: 'Username', value: '' },
          { id: 'passcode', placeholder: 'Passcode', value: '', type: 'password' },
        ]}
        actions={[
          { id: 'confirm', label: 'Continue', role: 'default' },
          { id: 'cancel', label: 'Cancel', role: 'cancel' },
        ]}
        onAction={(action, fieldValues) => {
          console.log(action.label, fieldValues);
        }}
      />
    </>
  );
}`;

export function AlertDocumentationView({ onOpenPreview }: AlertDocumentationViewProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#5B6170] uppercase">
            Slightly iOS · Component 22
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#111318]">
            Alert &amp; AlertModal
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Liquid Glass confirmation and prompt dialog mapped from Figma node{' '}
            <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 font-mono text-xs">63:2771</code>,
            with left-aligned SF Pro header copy, optional 1–2 grouped{' '}
            <code className="font-mono text-xs">52px</code> text fields (disabled by default), and{' '}
            <code className="font-mono text-xs">48px</code> stacked or side-by-side action pills.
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
        <h2 className="text-lg font-semibold text-[#111318]">Confirmation Alert (Default)</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          By default, <code className="font-mono text-xs">showTextField</code> is{' '}
          <code className="font-mono text-xs">false</code> so confirmation dialogs render only the
          title, message, and action pills.
        </p>
        <DocCodeBlock label="ConfirmQueueAlertExample.tsx" code={CONFIRMATION_USAGE} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#111318]">Prompt Dialog &amp; Field Capture</h2>
        <p className="text-sm leading-relaxed text-[#4B5565]">
          Pass <code className="font-mono text-xs">fields</code> or{' '}
          <code className="font-mono text-xs">showTextField</code> when an alert needs text inputs.
          The <code className="font-mono text-xs">onAction(action, fieldValues)</code> callback
          returns a live map of all visible text field values alongside the selected{' '}
          <code className="font-mono text-xs">default</code>,{' '}
          <code className="font-mono text-xs">destructive</code>, or{' '}
          <code className="font-mono text-xs">cancel</code> pill button.
        </p>
        <DocCodeBlock label="SignInAlertExample.tsx" code={MODAL_USAGE} />
      </section>
    </article>
  );
}
