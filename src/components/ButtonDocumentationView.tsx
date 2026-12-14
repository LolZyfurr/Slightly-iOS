import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface ButtonDocumentationViewProps {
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

const LIQUID_GLASS_RECIPE = `import { Button } from 'slightly-ios';

export function ConfirmationToolbar() {
  return (
    <div className="flex items-center gap-3">
      {/* Figma 61:964 — Button - Liquid Glass - Text (50px pill) */}
      <Button
        label="Save Changes"
        buttonStyle="glass-prominent"
        size="large"
        onClick={() => console.log('Saved')}
      />

      {/* Figma 61:955 — Button - Liquid Glass - Symbol (50x50 orb) */}
      <Button
        ariaLabel="Confirm"
        symbol="check"
        labelStyle="icon-only"
        buttonStyle="glass-prominent"
        size="large"
        onClick={() => console.log('Confirmed')}
      />
    </div>
  );
}`;

const CONTENT_AREA_RECIPE = `import { Button } from 'slightly-ios';

export function MediaCardActions() {
  return (
    <div className="flex items-center gap-2">
      {/* Figma 61:951 — Button - Content Area (Small 28px pill) */}
      <Button
        label="Play"
        symbol="play"
        size="small"
        buttonStyle="bordered-prominent"
        labelStyle="title-and-icon"
        onClick={() => console.log('Playing')}
      />

      <Button
        label="Delete"
        symbol="trash"
        size="small"
        buttonStyle="bordered"
        labelStyle="title-and-icon"
        destructive
        onClick={() => console.log('Deleted')}
      />
    </div>
  );
}`;

const PROPS_TABLE = [
  {
    prop: 'label / ariaLabel',
    type: 'string',
    defaultVal: "'Label'",
    desc: 'Visible button title for text styles, and automatic aria-label fallback for icon-only orbs.',
  },
  {
    prop: 'buttonStyle',
    type: "'glass-prominent' | 'glass' | 'bordered-prominent' | 'bordered' | 'plain'",
    defaultVal: "'glass-prominent'",
    desc: 'Maps Figma Liquid Glass Prominent/Regular pills (61:964, 61:955) and Content Area pills (61:951).',
  },
  {
    prop: 'size',
    type: "'large' | 'medium' | 'small'",
    defaultVal: "'large'",
    desc: 'Large (50px, pad 16×20, 17/18px), Medium (36px, pad 8×14), or Small (28px, pad 4×10, 15/20px).',
  },
  {
    prop: 'labelStyle',
    type: "'title-only' | 'icon-only' | 'title-and-icon'",
    defaultVal: "'title-only'",
    desc: 'Switches between text pill, circular symbol orb (50×50 Large), or compact icon+label button.',
  },
  {
    prop: 'symbol / customIcon',
    type: 'ButtonSymbolName / ReactNode',
    defaultVal: "'check' / undefined",
    desc: 'Built-in icon glyph or custom ReactNode, inline SVG, path d, image URL, or emoji rendered beside or instead of label text.',
  },
  {
    prop: 'accent / destructive',
    type: 'ButtonAccentPreset / boolean',
    defaultVal: "'blue' / false",
    desc: 'Applies Accents/Blue (#0088FF) or semantic red (rgb(255, 56, 60)) across glass tint, fill, or text.',
  },
  {
    prop: 'mode / disabled / fullWidth',
    type: "'light' | 'dark' / boolean / boolean",
    defaultVal: "'light' / false / false",
    desc: 'Adapts contrast across Light/Dark themes, suppresses interaction at 40% opacity when disabled, or stretches 100%.',
  },
];

export function ButtonDocumentationView({ onOpenPreview }: ButtonDocumentationViewProps) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 pb-16">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <div className="font-mono text-xs text-[#667085]">
            Component 09 · Figma Nodes 61:964, 61:955 &amp; 61:951
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#111318]">Button</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            A unified pill button family covering Figma&rsquo;s <code>50px</code>{' '}
            <strong>Liquid Glass Text</strong> (<code>61:964</code>), <code>50×50px</code>{' '}
            <strong>Liquid Glass Symbol Orb</strong> (<code>61:955</code>), and <code>28px</code>{' '}
            <strong>Content Area Bordered-Prominent</strong> action button (<code>61:951</code>).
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
          01. Three Exported Figma Archetypes
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">61:964 · Glass Text</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">
              50px Prominent Capsule
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              <code>16 × 20px</code> padding, <code>0.94</code> White Backing +{' '}
              <code>Accents/Blue</code> tint, <code>Frost 6px</code> Liquid Glass, and SF Pro{' '}
              <code>510</code> <code>17/18px</code> label.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">61:955 · Glass Symbol</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">50×50px Circular Orb</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              Zero padding fixed <code>50×50px</code> orb with full-capsule <code>1000px</code>{' '}
              radius and SF Pro <code>590</code> (Semibold) <code>19/22px</code> centered glyph.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">61:951 · Content Area</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">28px Bordered Pill</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              Compact in-page pill with <code>4 × 10px</code> padding, <code>3px</code> icon-label
              gap, solid <code>#0088FF</code> fill, and <code>Subheadline/Regular</code> (
              <code>15/20px -0.23</code>).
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
          <DocCodeBlock label="Liquid Glass Text & Symbol Toolbar" code={LIQUID_GLASS_RECIPE} />
          <DocCodeBlock label="Content Area & Destructive Pills" code={CONTENT_AREA_RECIPE} />
        </div>
      </section>

      {/* 03 API */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          03. ButtonProps API Reference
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
          04. Accessibility &amp; Touch Standards
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5565]">
          <li>
            <strong>Accessible Icon Orbs:</strong> When <code>labelStyle=&quot;icon-only&quot;</code>{' '}
            is selected, the button automatically falls back to <code>ariaLabel ?? label</code> so
            screen readers always announce a clear action name.
          </li>
          <li>
            <strong>Native Button Semantics:</strong> Renders a genuine HTML{' '}
            <code>&lt;button&gt;</code> element with <code>disabled</code> propagation, crisp{' '}
            <code>focus-visible</code> outlines, and spring-tactile <code>active:scale-[0.96]</code>{' '}
            press compression.
          </li>
          <li>
            <strong>Liquid Glass Legibility:</strong> Prominent glass buttons layer a{' '}
            <code>0.94</code> tinted backing over native CSS <code>backdrop-filter</code> blur so
            white labels preserve high contrast over bright or busy wallpapers.
          </li>
        </ul>
      </section>
    </div>
  );
}
