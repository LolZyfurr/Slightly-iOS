import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface ScrollbarDocumentationViewProps {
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
              <Copy className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1F2937]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const CONTROLLED_RECIPE = `import { useState } from 'react';
import { Scrollbar } from 'slightly-ios';

export function SpecimenScrollbar() {
  const [progress, setProgress] = useState(0);

  return (
    <div className="flex items-center gap-6">
      {/* Figma 63:476 — Scrollbar - Vertical (12×64px, Page Height x 2) */}
      <Scrollbar
        orientation="vertical"
        length={64}
        pageScale={2}
        progress={progress}
        onProgressChange={setProgress}
      />

      {/* Figma 63:472 — Scrollbar - Horizontal (64×12px, Page 200%) */}
      <Scrollbar
        orientation="horizontal"
        length={64}
        pageScale={2}
        progress={progress}
        onProgressChange={setProgress}
      />
    </div>
  );
}`;

const TARGET_REF_RECIPE = `import { useRef } from 'react';
import { Scrollbar } from 'slightly-ios';

export function SyncedScrollPane() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="flex h-64 overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* Scrollable content */}
      </div>
      <Scrollbar
        orientation="vertical"
        targetRef={containerRef}
        expandOnHover
      />
    </div>
  );
}`;

const PROPS_TABLE = [
  {
    prop: 'orientation',
    type: "'vertical' | 'horizontal'",
    defaultVal: "'vertical'",
    desc: 'Maps Figma nodes 63:476 (12×64 vertical lane) and 63:472 (64×12 horizontal lane).',
  },
  {
    prop: 'mode',
    type: "'light' | 'dark'",
    defaultVal: "'light'",
    desc: 'Adapts Miscellaneous/Scrollbar capsule thumb fill between rgba(0,0,0,0.5) and rgba(255,255,255,0.5).',
  },
  {
    prop: 'length',
    type: 'number',
    defaultVal: '64',
    desc: 'Outer track length in pixels (40–480). Automatically measured from targetRef when omitted.',
  },
  {
    prop: 'pageScale',
    type: 'number',
    defaultVal: '2',
    desc: 'Content-to-viewport multiplier (2 = Figma "x 2" / "200%", making thumb 50% of inner frame).',
  },
  {
    prop: 'progress / onProgressChange',
    type: 'number / (next: number) => void',
    defaultVal: '0',
    desc: 'Normalized scroll position from 0 (Top / Leading) to 1 (Bottom / Trailing).',
  },
  {
    prop: 'targetRef',
    type: 'RefObject<HTMLElement | null>',
    defaultVal: 'undefined',
    desc: 'Attaches bi-directional scroll and ResizeObserver syncing to any scrollable DOM container.',
  },
  {
    prop: 'appearance',
    type: "'overlay' | 'track'",
    defaultVal: "'overlay'",
    desc: 'Overlay preserves Figma transparent outer lane; track adds a subtle hairline background rail.',
  },
  {
    prop: 'expandOnHover / interactive',
    type: 'boolean',
    defaultVal: 'false / true',
    desc: 'Optionally thickens the 6px capsule thumb to 8px on hover/drag; supports pointer drag and keyboard keys.',
  },
];

export function ScrollbarDocumentationView({ onOpenPreview }: ScrollbarDocumentationViewProps) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div className="space-y-1.5">
          <div className="font-mono text-xs text-[#667085]">
            Component 10 · Figma Nodes 63:476 &amp; 63:472
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111318]">Scrollbar</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Vertical and horizontal overlay scroll indicators built to exact Figma{' '}
            <strong>12px lane</strong>, <strong>3px perimeter inset</strong>, and{' '}
            <strong>6px capsule thumb</strong> geometry with pointer dragging, keyboard scrub, and
            live <code>targetRef</code> container syncing.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPreview}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#262B36]"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Preview Live
        </button>
      </div>

      {/* Archetype Overview */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#111318]">01. Exported Figma Variants</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">63:476 · Vertical</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">12×64px Vertical Lane</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              Contains a centered <code>6×58px</code> inner frame (3px inset) and a{' '}
              <code>6×29px</code> full-radius pill thumb for <code>Page Height: x 2</code> at{' '}
              <code>Position: Top</code>.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">63:472 · Horizontal</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">64×12px Horizontal Lane</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              Mirrors vertical proportions with a <code>58×6px</code> inner frame and{' '}
              <code>29×6px</code> pill thumb for <code>Page: 200%</code> at{' '}
              <code>Position: Leading</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Code Recipes */}
      <section className="space-y-4">
        <h2 className="text-base font-bold text-[#111318]">02. Usage Recipes</h2>
        <DocCodeBlock label="Controlled Vertical & Horizontal Specimens" code={CONTROLLED_RECIPE} />
        <DocCodeBlock label="Bi-Directional Scroll Container Sync (targetRef)" code={TARGET_REF_RECIPE} />
      </section>

      {/* Props Reference */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#111318]">03. Props Reference</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                <th className="px-4 py-3">Prop</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Default</th>
                <th className="px-4 py-3">Behavior</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F5]">
              {PROPS_TABLE.map((row) => (
                <tr key={row.prop} className="align-top">
                  <td className="px-4 py-3 font-mono font-semibold text-[#111318]">{row.prop}</td>
                  <td className="px-4 py-3 font-mono text-[#0066CC]">{row.type}</td>
                  <td className="px-4 py-3 font-mono text-[#4B5565]">{row.defaultVal}</td>
                  <td className="px-4 py-3 leading-relaxed text-[#4B5565]">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
