import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Sun, SunDim } from 'lucide-react';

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
import { Slider } from 'slightly-ios';

export function DisplayBrightnessControl() {
  const [brightness, setBrightness] = useState(50);

  return (
    <Slider
      value={brightness}
      onChange={setBrightness}
      symbolPreset="brightness"
      showTicks
      ariaLabel="Display brightness"
    />
  );
}`;

const SNAPPING_VOLUME_CODE = `import { useState } from 'react';
import { Slider } from 'slightly-ios';

export function SteppedVolumeControl() {
  const [volume, setVolume] = useState(75);

  return (
    <Slider
      mode="dark"
      value={volume}
      onChange={setVolume}
      symbolPreset="volume"
      accent="green"
      tickCount={5}
      snapToTicks
      ariaLabel="Volume level"
    />
  );
}`;

const SLIDER_PROPS = [
  { name: 'value', type: 'number', defaultVal: '0', description: 'Controlled value clamped between min and max.' },
  { name: 'onChange', type: '(next: number) => void', defaultVal: 'undefined', description: 'Called on pointer drag, track click, min/max symbol tap, or keyboard arrows.' },
  { name: 'min / max / step', type: 'number', defaultVal: '0 / 100 / 1', description: 'Numeric domain and increment step for continuous adjustment.' },
  { name: 'mode', type: "'light' | 'dark'", defaultVal: "'light'", description: 'Switches separator, symbol, track, tick, and active glass palette.' },
  { name: 'width', type: 'number', defaultVal: '400', description: 'Outer component width in CSS px (safely clamped to 100% on mobile).' },
  { name: 'state', type: "'idle' | 'active'", defaultVal: "'idle'", description: 'Idle displays solid #FFFFFF 38×24 pill; Active lifts into a liquidglass.dev lens.' },
  { name: 'showTicks', type: 'boolean', defaultVal: 'true', description: 'Shows 4px circular ticks below the 6px rail (Figma Show Ticks).' },
  { name: 'tickCount / snapToTicks', type: 'number / boolean', defaultVal: '5 / false', description: 'Number of evenly spaced dots and optional tick quantization.' },
  { name: 'showSymbols / symbolPreset', type: 'boolean / preset', defaultVal: "true / 'brightness'", description: 'Flanking 32×50 min/max icon buttons (brightness, volume, zoom, contrast).' },
  { name: 'showSeparator', type: 'boolean', defaultVal: 'true', description: 'Renders the 1px vibrant top separator across the 368px inner frame.' },
  { name: 'accent', type: "'blue' | 'green' | 'indigo' | 'orange' | 'red'", defaultVal: "'blue'", description: 'Filled track accent color.' },
  { name: 'disabled', type: 'boolean', defaultVal: 'false', description: 'Dims component to 45% opacity and blocks pointer/keyboard input.' },
];

interface SliderDocumentationViewProps {
  onOpenPreview: () => void;
}

export const SliderDocumentationView: React.FC<SliderDocumentationViewProps> = ({
  onOpenPreview,
}) => {
  return (
    <div className="mx-auto max-w-4xl space-y-12 pb-16">
      {/* Section 01: Overview & Anatomy */}
      <section className="space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#5B6170]">
            Component 03 · Figma Node 50:1372 · Powered by liquidglass.dev
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
            Slider
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
            A 400×52 continuous or stepped control featuring a 6px rounded rail, quaternary tick
            markers, flanking min/max symbols, and an elongated 38×24 capsule knob that lifts into
            an optical{' '}
            <a
              href="https://liquidglass.dev/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#111318] underline decoration-[#CBD2DE] underline-offset-4 transition-colors hover:decoration-[#111318]"
            >
              liquidglass.dev
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>{' '}
            lens during interaction.
          </p>
        </div>

        {/* Anatomy Blueprint */}
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E4E7EE] bg-white p-6 md:grid-cols-12">
          <div className="flex flex-col justify-center md:col-span-5">
            <div className="rounded-xl border border-dashed border-[#8E96A8] bg-[#F8F9FB] p-4">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[#5B6170]">
                <span>400px × 52px</span>
                <span>px: 16px · gap: 12px</span>
              </div>
              <div className="mb-3 h-px w-full bg-[#DCE0E8]" />
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-7 items-center justify-center rounded border border-[#DCE0E8] bg-white text-[#5B6170]">
                  <SunDim className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="relative flex-1 py-3">
                  <div className="h-1.5 w-full rounded-full bg-[#DCE0E8]">
                    <div className="h-full w-2/5 rounded-full bg-[#007AFF]" />
                  </div>
                  <div className="absolute left-[40%] top-1/2 h-5 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DCE0E8] bg-white shadow-sm" />
                  <div className="mt-2 flex justify-between px-2">
                    {[0, 1, 2, 3, 4].map((d) => (
                      <span key={d} className="h-1 w-1 rounded-full bg-[#B0B7C5]" />
                    ))}
                  </div>
                </div>
                <div className="flex h-9 w-7 items-center justify-center rounded border border-[#DCE0E8] bg-white text-[#5B6170]">
                  <Sun className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#5B6170]">
                <span>Track 6px · r:3</span>
                <span>Knob 38×24 · Ticks 4px</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-4 md:col-span-7">
            <h2 className="text-base font-semibold text-[#111318]">01. Layer Stack &amp; Anatomy</h2>
            <ol className="space-y-3 text-sm text-[#4B5262]">
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">01</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Vibrant Separator</strong> — Optional{' '}
                  <code className="text-xs">1px</code> top divider (<code className="text-xs">#E6E6E6</code>{' '}
                  linear-burn) inset <code className="text-xs">16px</code> on left and right.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">02</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Min / Max Symbols</strong> — Two{' '}
                  <code className="text-xs">32×50</code> icon slots colored with{' '}
                  <code className="text-xs">Labels/Secondary</code> that jump to min or max when tapped.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">03</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Track &amp; Ticks</strong> —{' '}
                  <code className="text-xs">6px</code> rail (<code className="text-xs">r: 3px</code>) using{' '}
                  <code className="text-xs">Fills/Primary</code> with 5 evenly spaced{' '}
                  <code className="text-xs">4×4px</code> dots inset <code className="text-xs">16px</code>.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">04</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Capsule Knob</strong> —{' '}
                  <code className="text-xs">38×24</code> white pill with dual drop shadows in Idle
                  state; morphs into a <code className="text-xs">50×32</code>{' '}
                  <code className="text-xs">liquidglass.dev</code> optical lens while dragged.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Section 02: Usage Recipes */}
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
            Test interactive control sheet
          </button>
        </div>

        <div className="space-y-4">
          <CodeBlock title="Quick Start" language="tsx" code={QUICK_START_CODE} />
          <CodeBlock
            title="Dark Mode Stepped Slider with Tick Snapping"
            language="tsx"
            code={SNAPPING_VOLUME_CODE}
          />
        </div>
      </section>

      {/* Section 03: API Reference */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
          03. SliderProps API Reference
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
              {SLIDER_PROPS.map((row) => (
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
          04. Accessibility &amp; Keyboard Standards
        </h2>
        <ul className="space-y-2 text-sm leading-relaxed text-[#4B5262]">
          <li>
            Exposes <code className="text-xs">role=&quot;slider&quot;</code>,{' '}
            <code className="text-xs">aria-valuemin</code>,{' '}
            <code className="text-xs">aria-valuemax</code>, and{' '}
            <code className="text-xs">aria-valuenow</code>.
          </li>
          <li>
            Supports <code className="text-xs">ArrowLeft</code> /{' '}
            <code className="text-xs">ArrowRight</code> / <code className="text-xs">ArrowUp</code> /{' '}
            <code className="text-xs">ArrowDown</code>, <code className="text-xs">PageUp</code> /{' '}
            <code className="text-xs">PageDown</code>, and <code className="text-xs">Home</code> /{' '}
            <code className="text-xs">End</code> keys.
          </li>
          <li>
            Uses pointer capture (<code className="text-xs">setPointerCapture</code>) for smooth
            touch and mouse dragging with <code className="text-xs">touch-action: none</code>.
          </li>
        </ul>
      </section>
    </div>
  );
};
