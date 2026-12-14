import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface SegmentedControlDocumentationViewProps {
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

const STANDARD_RECIPE = `import { useState } from 'react';
import { SegmentedControl } from 'slightly-ios';

export function TimeRangeSwitch() {
  const [range, setRange] = useState('week');

  return (
    <SegmentedControl
      value={range}
      onChange={setRange}
      size="large"
      options={[
        { id: 'day', label: 'Day' },
        { id: 'week', label: 'Week' },
        { id: 'month', label: 'Month' },
        { id: 'year', label: 'Year' },
      ]}
    />
  );
}`;

const GLASS_RECIPE = `import { useState } from 'react';
import { SegmentedControl } from 'slightly-ios';

export function GlassViewSwitch() {
  const [view, setView] = useState('map');

  return (
    <SegmentedControl
      value={view}
      onChange={setView}
      surface="glass"
      mode="dark"
      size="medium"
      width={300}
      options={[
        { id: 'map', label: 'Map' },
        { id: 'transit', label: 'Transit' },
        { id: 'satellite', label: 'Satellite' },
      ]}
    />
  );
}`;

const PROPS_TABLE = [
  {
    prop: 'options',
    type: 'SegmentedControlOption[]',
    defaultVal: 'required',
    desc: 'Array of 2–6 equal-width segment items ({ id, label, disabled? }).',
  },
  {
    prop: 'value',
    type: 'string',
    defaultVal: 'required',
    desc: 'ID of the currently active segment.',
  },
  {
    prop: 'onChange',
    type: '(nextValue: string) => void',
    defaultVal: 'required',
    desc: 'Fires on click, pointer scrub across segments, or Arrow/Home/End keyboard navigation.',
  },
  {
    prop: 'size',
    type: "'large' | 'medium' | 'small'",
    defaultVal: "'large'",
    desc: 'Height tier: Large (50px exact Figma default), Medium (36px), or Small (28px).',
  },
  {
    prop: 'surface',
    type: "'standard' | 'glass'",
    defaultVal: "'standard'",
    desc: 'Standard uses Figma Fills/Tertiary + #FFFFFF pill; Glass renders native CSS backdrop-filter blur.',
  },
  {
    prop: 'mode',
    type: "'light' | 'dark'",
    defaultVal: "'light'",
    desc: 'Adapts track fill, selected pill contrast, shadow depth, and label ink.',
  },
  {
    prop: 'width / fullWidth',
    type: 'number / boolean',
    defaultVal: '370 / false',
    desc: 'Explicit px width (Figma default 370px) or fluid 100% container width.',
  },
  {
    prop: 'disabled',
    type: 'boolean',
    defaultVal: 'false',
    desc: 'Matches Figma Is Enabled: False variant; blocks pointer & keyboard selection at reduced opacity.',
  },
];

export function SegmentedControlDocumentationView({
  onOpenPreview,
}: SegmentedControlDocumentationViewProps) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 pb-16">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <div className="font-mono text-xs text-[#667085]">
            Component 07 · Figma Node 56:2483 (&ldquo;Segmented Control&rdquo;)
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#111318]">
            Segmented Control
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            An equal-width capsule switcher calibrated to Figma&rsquo;s <code>370 × 50px</code>{' '}
            Large specification with <code>2px</code> perimeter inset, <code>4px</code> option gap,
            smooth sliding selection pill, pointer scrubbing, and optional native CSS{' '}
            <code>backdrop-filter</code> glass track rendering.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenPreview}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#272B36]"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Preview Live
        </button>
      </header>

      {/* 01 Anatomy */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          01. Layer Stack &amp; Geometry
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">01 · Track Shell</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">
              Fills/Tertiary Capsule
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              <code>370 × 50px</code> outer capsule with <code>100px</code> radius and{' '}
              <code>rgba(118, 118, 128, 0.12)</code> Light fill (<code>0.24</code> Dark).
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">02 · Active Pill</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">
              Sliding Selected Fill
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              <code>46px</code> tall pill inset by <code>2px</code> with <code>4px</code> slot
              gaps, solid <code>#FFFFFF</code> fill, and <code>0 2px 20px rgba(0,0,0,0.06)</code>{' '}
              elevation.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">03 · Optical Labels</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">
              SF Pro 590 vs 510 Weight
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              <code>13.33px / 18px</code> with <code>-0.08px</code> tracking. Active label steps
              subtly from Medium <code>510</code> to Semibold <code>590</code> with single-line
              truncation.
            </p>
          </div>
        </div>
      </section>

      {/* 02 Recipes */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          02. Installation &amp; Usage Recipes
        </h2>
        <div className="grid gap-4">
          <DocCodeBlock label="Standard Figma Segmented Control" code={STANDARD_RECIPE} />
          <DocCodeBlock label="Liquid Glass Surface Mode" code={GLASS_RECIPE} />
        </div>
      </section>

      {/* 03 API */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          03. SegmentedControlProps API Reference
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                <th className="px-4 py-3">Prop</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Default</th>
                <th className="px-4 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F5]">
              {PROPS_TABLE.map((row) => (
                <tr key={row.prop} className="align-top">
                  <td className="px-4 py-3 font-mono font-semibold text-[#111318]">{row.prop}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-[#0066CC]">{row.type}</td>
                  <td className="px-4 py-3 font-mono text-[#667085]">{row.defaultVal}</td>
                  <td className="px-4 py-3 text-[#4B5565]">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 04 Accessibility */}
      <section className="flex flex-col gap-3 rounded-2xl border border-[#E5E7EE] bg-white p-6">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          04. Accessibility &amp; Pointer Standards
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5565]">
          <li>
            <strong>WAI-ARIA Radio Group:</strong> Uses <code>role=&quot;radiogroup&quot;</code>{' '}
            and <code>role=&quot;radio&quot;</code> with roving <code>tabIndex</code> so keyboard
            users tab into the active segment once and move across options with{' '}
            <code>ArrowLeft</code>, <code>ArrowRight</code>, <code>Home</code>, and{' '}
            <code>End</code>.
          </li>
          <li>
            <strong>Continuous Pointer Scrubbing:</strong> Pressing and dragging horizontally across
            the capsule smoothly slides the indicator between segments without dropping pointer
            capture.
          </li>
          <li>
            <strong>Reduced Motion:</strong> Respects <code>prefers-reduced-motion</code> via the
            global Slightly iOS stylesheet so sliding transitions resolve instantaneously when
            requested.
          </li>
        </ul>
      </section>
    </div>
  );
}
