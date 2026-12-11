import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';

interface CodeBlockProps {
  title: string;
  language: string;
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ title, language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#E4E7EE] bg-white">
      <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-[#111318]">{title}</span>
          <span aria-hidden="true" className="text-[#CBD2DE]">
            ·
          </span>
          <span className="font-mono text-[#5B6170]">{language}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${title}`}
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#E4E7EE] bg-[#F8F9FB] px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:bg-[#EEF0F5]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#5B6170]" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2330]">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const QUICK_START_CODE = `import { useState } from 'react';
import { ToggleSwitch } from 'slightly-ios';

export function NotificationsRow() {
  const [enabled, setEnabled] = useState(true);

  return (
    <label className="flex items-center justify-between gap-4">
      <span>Push Notifications</span>
      <ToggleSwitch
        checked={enabled}
        onChange={setEnabled}
        ariaLabel="Push Notifications"
      />
    </label>
  );
}`;

const AX_LABELS_CODE = `import { useState } from 'react';
import { ToggleSwitch } from 'slightly-ios';

export function AccessibleDarkToggle() {
  const [sync, setSync] = useState(true);

  return (
    <ToggleSwitch
      mode="dark"
      checked={sync}
      onChange={setSync}
      showAxLabel
      ariaLabel="Automatic Cloud Sync"
    />
  );
}`;

const TOGGLE_PROPS = [
  { name: 'checked', type: 'boolean', defaultVal: 'true', description: 'Controlled binary state (Figma Is On variant).' },
  { name: 'onChange', type: '(next: boolean) => void', defaultVal: 'undefined', description: 'Called on click, horizontal swipe across the track, or Space/Enter/Arrow keys.' },
  { name: 'disabled', type: 'boolean', defaultVal: 'false', description: 'Maps Figma Is Enabled = False; dims control to 45% opacity and blocks input.' },
  { name: 'mode', type: "'light' | 'dark'", defaultVal: "'light'", description: 'Adapts Accents/Green, inactive track fill, AX label contrast, and active glass lens.' },
  { name: 'state', type: "'idle' | 'active'", defaultVal: "'idle'", description: 'Idle displays solid white 38×24 capsule; Active lifts into a 46×30 liquidglass.dev lens.' },
  { name: 'showAxLabel', type: 'boolean', defaultVal: 'false', description: 'Renders On (|) and Off (○) accessibility indicators inside the 21px track gutter.' },
  { name: 'accent', type: "'green' | 'blue' | 'indigo' | 'orange' | 'red'", defaultVal: "'green'", description: 'Active track color (defaults to Figma Accents/Green #34C759).' },
  { name: 'glass', type: 'Partial<FigmaGlassTokens>', defaultVal: 'FIGMA_GLASS_DEFAULTS', description: 'Optional liquidglass.dev optical overrides for the pressed glass knob.' },
];

interface ToggleSwitchDocumentationViewProps {
  onOpenPreview: () => void;
}

export const ToggleSwitchDocumentationView: React.FC<ToggleSwitchDocumentationViewProps> = ({
  onOpenPreview,
}) => {
  return (
    <div className="mx-auto max-w-4xl space-y-12 pb-16">
      {/* Section 01: Overview & Anatomy */}
      <section className="space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#5B6170]">
            Component 04 · Figma Node 50:1442 · Powered by liquidglass.dev
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
            Toggle Switch
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
            A wide 64×28 binary capsule switch with Figma&apos;s{' '}
            <code className="text-xs">Accents/Green (#34C759)</code> track, optional On/Off
            accessibility labels, and an elongated 38×24 knob that expands into a translucent{' '}
            <a
              href="https://liquidglass.dev/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#111318] underline decoration-[#CBD2DE] underline-offset-4 transition-colors hover:decoration-[#111318]"
            >
              liquidglass.dev
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>{' '}
            lens when pressed or swiped.
          </p>
        </div>

        {/* Anatomy Blueprint */}
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E4E7EE] bg-white p-6 md:grid-cols-12">
          <div className="flex flex-col items-center justify-center md:col-span-5">
            <div className="w-full max-w-[260px] rounded-xl border border-dashed border-[#8E96A8] bg-[#F8F9FB] p-5">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] text-[#5B6170]">
                <span>64px × 28px</span>
                <span>r: 100px · inset: 2px</span>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="relative flex h-10 w-24 items-center rounded-full bg-[#34C759] px-1">
                  <span className="ml-2 h-3.5 w-[2px] rounded bg-white" />
                  <span className="ml-auto h-8 w-14 rounded-full bg-white shadow-sm" />
                </div>
                <div className="relative flex h-10 w-24 items-center rounded-full bg-[#DCE0E8] px-1">
                  <span className="h-8 w-14 rounded-full bg-white shadow-sm" />
                  <span className="ml-auto mr-2 h-3 w-3 rounded-full border-2 border-[#7D8494]" />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-[#5B6170]">
                <span>Knob 38×24</span>
                <span>AX gutter 21×10</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-4 md:col-span-7">
            <h2 className="text-base font-semibold text-[#111318]">01. Layer Stack &amp; Anatomy</h2>
            <ol className="space-y-3 text-sm text-[#4B5262]">
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">01</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Capsule Track</strong> —{' '}
                  <code className="text-xs">64×28</code> pill (<code className="text-xs">r: 100px</code>)
                  filled with <code className="text-xs">Accents/Green (#34C759)</code> when On and
                  neutral <code className="text-xs">Fills/Primary</code> when Off.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">02</span>
                <span>
                  <strong className="font-semibold text-[#111318]">AX Label Slot</strong> — Optional{' '}
                  <code className="text-xs">21×10</code> gutter rendering a <code className="text-xs">1×10px</code>{' '}
                  white vertical bar when On and a <code className="text-xs">9px</code> ring when Off.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">03</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Elongated Pill Knob</strong> —{' '}
                  <code className="text-xs">38×24</code> pure white capsule inset{' '}
                  <code className="text-xs">2px</code> from track edges (<code className="text-xs">22px</code>{' '}
                  travel distance).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">04</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Active Glass Lens</strong> — On
                  press, drag, or <code className="text-xs">state=&quot;active&quot;</code>, morphs
                  into a <code className="text-xs">46×30</code>{' '}
                  <code className="text-xs">liquidglass.dev</code> refracting lens.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Section 02: Recipes */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
            02. Installation &amp; Usage Recipes
          </h2>
          <button
            type="button"
            onClick={onOpenPreview}
            className="text-xs font-semibold text-[#0A84FF] underline decoration-[#0A84FF]/30 underline-offset-4 hover:decoration-[#0A84FF]"
          >
            Test interactive settings sheet
          </button>
        </div>

        <div className="space-y-4">
          <CodeBlock title="Quick Start" language="tsx" code={QUICK_START_CODE} />
          <CodeBlock
            title="Dark Mode with Accessibility On/Off Labels"
            language="tsx"
            code={AX_LABELS_CODE}
          />
        </div>
      </section>

      {/* Section 03: API Reference */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
          03. ToggleSwitchProps API Reference
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#E4E7EE] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ECEEF2] bg-[#FAFBFD] text-xs font-semibold text-[#5B6170]">
                <th className="px-4 py-3">Prop</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Default</th>
                <th className="px-4 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEF2] text-xs">
              {TOGGLE_PROPS.map((row) => (
                <tr key={row.name} className="hover:bg-[#FAFBFD]">
                  <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-[#111318]">
                    {row.name}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[#0A84FF]">
                    {row.type}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-[#5B6170]">
                    {row.defaultVal}
                  </td>
                  <td className="px-4 py-3 leading-relaxed text-[#4B5262]">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 04: Accessibility */}
      <section className="space-y-3 rounded-2xl border border-[#E4E7EE] bg-white p-6">
        <h2 className="text-base font-semibold text-[#111318]">
          04. Accessibility &amp; Interaction Standards
        </h2>
        <ul className="space-y-2 text-sm leading-relaxed text-[#4B5262]">
          <li>
            Renders as a native <code className="text-xs">&lt;button role=&quot;switch&quot;&gt;</code>{' '}
            exposing <code className="text-xs">aria-checked</code> and{' '}
            <code className="text-xs">aria-disabled</code>.
          </li>
          <li>
            Supports <code className="text-xs">Space</code> / <code className="text-xs">Enter</code>{' '}
            to toggle, <code className="text-xs">ArrowRight</code> /{' '}
            <code className="text-xs">ArrowLeft</code> to explicitly set On or Off, plus natural
            pointer click and horizontal swipe gestures.
          </li>
          <li>
            Enabling <code className="text-xs">showAxLabel</code> conveys binary state through shape
            (<code className="text-xs">|</code> vs <code className="text-xs">○</code>) in addition
            to color for color-vision accessibility.
          </li>
        </ul>
      </section>
    </div>
  );
};
