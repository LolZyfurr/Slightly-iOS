import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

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
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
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
import { ActionSheetModal } from 'slightly-ios';

export function DeleteRecordButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Delete Record</button>

      <ActionSheetModal
        open={open}
        onClose={() => setOpen(false)}
        title="A Short Title Is Best"
        message="A message should be a short, complete sentence."
        actions={[
          { id: 'delete', label: 'Destructive', role: 'destructive' },
          { id: 'archive', label: 'Action 2', role: 'none' },
          { id: 'cancel', label: 'Action 3', role: 'none' },
        ]}
        onAction={(action) => {
          if (action.id === 'delete') {
            // Perform destructive mutation
          }
        }}
      />
    </>
  );
}`;

const LIQUID_GLASS_BACKDROP_CODE = `import { ActionSheet } from 'slightly-ios';

export function GlassOverMedia() {
  return (
    <div className="relative h-[520px] overflow-hidden rounded-2xl">
      {/* Native CSS backdrop-filter blurs underlying media automatically */}
      <img src="/hero-wallpaper.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />

      <div className="relative z-10 flex h-full items-center justify-center">
        <ActionSheet
          title="Export Asset"
          message="Choose a target format for this design layer."
          actions={[
            { id: 'svg', label: 'Export SVG', role: 'none' },
            { id: 'png', label: 'Export PNG (2x)', role: 'none' },
            { id: 'discard', label: 'Discard Draft', role: 'destructive' },
          ]}
        />
      </div>
    </div>
  );
}`;

const CDN_SETUP_CODE = `// Option A: Import React components + scoped styles from slightly-ios
import 'slightly-ios/styles.css';
import { ActionSheet, LiquidGlassSurface } from 'slightly-ios';

// Option B: Auto-updating jsDelivr standalone loader
import { loadSlightlyIOS } from 'https://cdn.jsdelivr.net/gh/LolZyfurr/Slightly-iOS@main/lib/autoload.js';`;

const CUSTOM_OPTICS_CODE = `<ActionSheet
  mode="dark"
  width={320}
  cornerRadius={34}
  title="Reset Preferences"
  showMessage={false}
  glass={{
    frost: 18,
    refraction: 0.8,
    depth: 32,
    dispersion: 0.25,
    lightAngle: 35,
    lightIntensity: 0.3,
    splay: 0.2,
    surfaceOpacity: 0.68,
  }}
  actions={[
    { id: 'reset', label: 'Reset All Settings', role: 'destructive' },
    { id: 'cancel', label: 'Cancel', role: 'none' },
  ]}
/>`;

const ACTION_SHEET_PROPS = [
  {
    name: 'title',
    type: 'string',
    defaultVal: '"A Short Title Is Best"',
    description: 'Primary left-aligned heading rendered in SF Pro 590 (17px / 22px, -0.43px tracking).',
  },
  {
    name: 'message',
    type: 'string',
    defaultVal: '"A message should be..."',
    description: 'Supporting sentence below the title in SF Pro 400 (17px / 22px).',
  },
  {
    name: 'showMessage',
    type: 'boolean',
    defaultVal: 'true',
    description: 'Controls visibility of the message block (mirrors Figma Show message boolean).',
  },
  {
    name: 'actions',
    type: 'ActionSheetAction[]',
    defaultVal: '3 Figma defaults',
    description: 'Vertical stack of 48px-tall capsule buttons separated by 8px spacing.',
  },
  {
    name: 'onAction',
    type: '(action: ActionSheetAction) => void',
    defaultVal: 'undefined',
    description: 'Fires with the selected action object whenever an enabled row is clicked.',
  },
  {
    name: 'mode',
    type: "'light' | 'dark'",
    defaultVal: "'light'",
    description: 'Switches surface fills, specular inner glow, and semantic text contrast.',
  },
  {
    name: 'width',
    type: 'number',
    defaultVal: '300',
    description: 'Fixed width in CSS pixels (clamped safely to 100% on narrow mobile screens).',
  },
  {
    name: 'cornerRadius',
    type: 'number',
    defaultVal: '34',
    description: 'Outer continuous glass corner radius in CSS pixels.',
  },
  {
    name: 'glass',
    type: 'Partial<FigmaGlassTokens>',
    defaultVal: 'FIGMA_GLASS_DEFAULTS',
    description: 'Overrides for Figma glass blur, saturation vibrancy, surface opacity, and specular rim lighting.',
  },
  {
    name: 'backdropRef',
    type: 'RefObject<HTMLElement | null>',
    defaultVal: 'undefined',
    description: 'Deprecated optional prop kept for backward compatibility; native CSS backdrop-filter blurs live layers automatically.',
  },
];

const GLASS_TOKEN_PROPS = [
  { name: 'frost', type: 'number', defaultVal: '16', description: 'Native CSS backdrop-filter blur radius (px).' },
  { name: 'refraction', type: 'number', defaultVal: '0.7', description: 'Scales CSS backdrop saturation vibrancy (0 to 1).' },
  { name: 'depth', type: 'number', defaultVal: '30', description: 'Inner specular rim depth spread (px).' },
  { name: 'dispersion', type: 'number', defaultVal: '0.2', description: 'Subtle edge highlight intensity token (0 to 1).' },
  { name: 'lightAngle', type: 'number', defaultVal: '0', description: 'Directional specular highlight angle in degrees (0° to 360°).' },
  { name: 'lightIntensity', type: 'number', defaultVal: '0.25', description: 'Intensity of the specular rim highlight (0 to 1).' },
  { name: 'splay', type: 'number', defaultVal: '0.2', description: 'Softens inner edge glow spread (0 to 1).' },
  { name: 'surfaceOpacity', type: 'number', defaultVal: '0.7', description: 'Opacity of the Figma Fill + Shadow translucent surface tint.' },
];

interface DocumentationViewProps {
  onOpenModalPreview: () => void;
}

export const DocumentationView: React.FC<DocumentationViewProps> = ({ onOpenModalPreview }) => {
  return (
    <div className="mx-auto max-w-4xl space-y-12 pb-16">
      {/* Section 01: Overview & Anatomy */}
      <section className="space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#5B6170]">
            Component 01 · Figma Node 47:461 · Native CSS Blur
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
            Action Sheet
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
            A translucent floating sheet presenting a clear title, optional context sentence, and a
            vertical stack of full-width capsule actions. Built directly from the Slightly iOS Figma
            specification with hardware-accelerated native CSS{' '}
            <code className="text-xs">backdrop-filter</code> blur, saturation vibrancy, and
            specular rim highlights.
          </p>
        </div>

        {/* Layer Anatomy Blueprint */}
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E4E7EE] bg-white p-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="relative mx-auto flex w-full max-w-[260px] flex-col rounded-[28px] border border-dashed border-[#8E96A8] bg-[#F8F9FB] p-3.5">
              <div className="mb-1 flex items-center justify-between text-[11px] font-mono text-[#5B6170]">
                <span>300px × hug</span>
                <span>r: 34px · pad: 14px</span>
              </div>

              <div className="mb-2.5 rounded-xl border border-[#DCE0E8] bg-white px-2.5 pb-4 pt-2">
                <div className="text-[11px] font-mono text-[#0A84FF]">Title &amp; Description</div>
                <div className="mt-1 text-xs font-semibold text-[#111318]">
                  SF Pro 590 · 17/22 · -0.43
                </div>
                <div className="mt-0.5 text-xs text-[#5B6170]">
                  SF Pro 400 · pad 8/8/24/8 · gap 10px
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex h-9 items-center justify-between rounded-full bg-[#ECEEF2] px-3.5 text-xs">
                  <span className="font-semibold text-[#FF383C]">Destructive</span>
                  <span className="font-mono text-[10px] text-[#5B6170]">48px · r:100</span>
                </div>
                <div className="flex h-9 items-center justify-between rounded-full bg-[#ECEEF2] px-3.5 text-xs">
                  <span className="font-semibold text-[#111318]">Action 2</span>
                  <span className="font-mono text-[10px] text-[#5B6170]">gap 8px</span>
                </div>
                <div className="flex h-9 items-center justify-between rounded-full bg-[#ECEEF2] px-3.5 text-xs">
                  <span className="font-semibold text-[#111318]">Action 3</span>
                  <span className="font-mono text-[10px] text-[#5B6170]">Fills/Secondary</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-4 md:col-span-7">
            <h2 className="text-base font-semibold text-[#111318]">01. Layer Stack &amp; Anatomy</h2>
            <ol className="space-y-3 text-sm text-[#4B5262]">
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">
                  01
                </span>
                <span>
                  <strong className="font-semibold text-[#111318]">BG / Fill + Shadow</strong> —
                  Ambient drop shadow (<code className="text-xs">0 8px 48px rgba(0,0,0,0.25)</code>)
                  and 0.5px edge definition beneath a translucent surface fill.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">
                  02
                </span>
                <span>
                  <strong className="font-semibold text-[#111318]">BG / Glass Effect</strong> —
                  Hardware-accelerated native CSS <code className="text-xs">backdrop-filter</code>{' '}
                  blur &amp; saturation paired with Figma&apos;s Frost, Saturation, Depth, Light
                  Angle, and Splay variables.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">
                  03
                </span>
                <span>
                  <strong className="font-semibold text-[#111318]">Title and Description</strong> —
                  Left-aligned SF Pro 17px/22px copy with <code className="text-xs">8px 8px 24px 8px</code>{' '}
                  internal padding and <code className="text-xs">10px</code> vertical spacing.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">
                  04
                </span>
                <span>
                  <strong className="font-semibold text-[#111318]">Actions Slot</strong> —
                  Full-width <code className="text-xs">48px</code> tall capsule buttons (
                  <code className="text-xs">100px</code> radius, <code className="text-xs">8px</code>{' '}
                  gap) supporting Default and Destructive (<code className="text-xs">#FF383C</code>) roles.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Section 02: Installation & Native CSS Blur Setup */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
            02. Installation &amp; Native Blur Integration
          </h2>
          <button
            type="button"
            onClick={onOpenModalPreview}
            className="text-xs font-semibold text-[#0A84FF] underline decoration-[#0A84FF]/30 underline-offset-4 hover:decoration-[#0A84FF]"
          >
            Test interactive modal overlay
          </button>
        </div>

        <p className="text-sm leading-relaxed text-[#4B5262]">
          Copy <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 text-xs text-[#111318]">src/design-system/action-sheet/</code>{' '}
          and <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 text-xs text-[#111318]">src/design-system/shared/</code>{' '}
          into any React application, or install <code className="text-xs">slightly-ios</code> directly.{' '}
          <code className="text-xs">LiquidGlassSurface</code> uses native CSS{' '}
          <code className="text-xs">backdrop-filter: blur(...) saturate(...)</code> paired with
          translucent Figma fills and specular edge highlights — working reliably across Chrome,
          Safari, Firefox, and Electron with zero DOM cloning or SVG filter overhead.
        </p>

        <div className="space-y-4">
          <CodeBlock title="Package & Loader Setup" language="ts" code={CDN_SETUP_CODE} />
          <CodeBlock title="Quick Start (Modal Presentation)" language="tsx" code={QUICK_START_CODE} />
          <CodeBlock
            title="Glass Surface Over Media"
            language="tsx"
            code={LIQUID_GLASS_BACKDROP_CODE}
          />
          <CodeBlock title="Custom Dark Blur Override" language="tsx" code={CUSTOM_OPTICS_CODE} />
        </div>
      </section>

      {/* Section 03: API Reference Tables */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
          03. Props &amp; Glass Token API Reference
        </h2>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[#111318]">ActionSheetProps</h3>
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
                {ACTION_SHEET_PROPS.map((row) => (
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
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[#111318]">FigmaGlassTokens (glass prop)</h3>
          <div className="overflow-x-auto rounded-xl border border-[#E4E7EE] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#ECEEF2] bg-[#FAFBFD] text-xs font-semibold text-[#5B6170]">
                  <th className="px-4 py-3">Token</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Figma Default</th>
                  <th className="px-4 py-3">Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEEF2] text-xs">
                {GLASS_TOKEN_PROPS.map((row) => (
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
        </div>
      </section>

      {/* Section 04: Accessibility & Interaction Notes */}
      <section className="space-y-3 rounded-2xl border border-[#E4E7EE] bg-white p-6">
        <h2 className="text-base font-semibold text-[#111318]">
          04. Accessibility &amp; Interaction Standards
        </h2>
        <ul className="space-y-2 text-sm leading-relaxed text-[#4B5262]">
          <li>
            Uses semantic <code className="text-xs">role=&quot;dialog&quot;</code> linked via{' '}
            <code className="text-xs">aria-labelledby</code> and{' '}
            <code className="text-xs">aria-describedby</code> to the rendered title and message.
          </li>
          <li>
            Every action renders as a native <code className="text-xs">&lt;button type=&quot;button&quot;&gt;</code>{' '}
            with a <code className="text-xs">48px</code> touch target height and high-contrast{' '}
            <code className="text-xs">focus-visible</code> outline.
          </li>
          <li>
            <code className="text-xs">ActionSheetModal</code> supports keyboard{' '}
            <code className="text-xs">Escape</code> dismissal, backdrop click dismissal, and honors{' '}
            <code className="text-xs">prefers-reduced-motion</code>.
          </li>
        </ul>
      </section>
    </div>
  );
};
