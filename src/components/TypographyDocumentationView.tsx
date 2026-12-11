import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  FIGMA_TYPOGRAPHY_SCALES,
  formatLetterSpacing,
} from '../design-system/typography';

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

const BASIC_RECIPE = `import { Typography } from 'slightly-ios';

export function ArticleHeader() {
  return (
    <header className="space-y-1.5">
      <Typography scale="caption-1" variant="emphasized" color="accent">
        DESIGN SYSTEM · 56:1822
      </Typography>
      <Typography scale="large-title" variant="emphasized">
        Slightly iOS Typography
      </Typography>
      <Typography scale="body" color="secondary">
        Consistent Apple HIG scale metrics powered by SF Pro across every app surface.
      </Typography>
    </header>
  );
}`;

const GLASS_RECIPE = `import { LiquidGlassSurface } from 'slightly-ios';
import { Typography } from 'slightly-ios';

export function GlassCalloutCard() {
  return (
    <LiquidGlassSurface cornerRadius={28} mode="light">
      <div className="space-y-2 p-5">
        <Typography scale="title-3" variant="emphasized">
          Spatial Telemetry
        </Typography>
        <Typography scale="callout" variant="italic" color="secondary">
          Real-time optical refraction keeps captions legible over photography.
        </Typography>
        <Typography scale="footnote" tabularNums color="tertiary">
          Updated 11:30 AM · 60 fps
        </Typography>
      </div>
    </LiquidGlassSurface>
  );
}`;

const PROPS_TABLE = [
  {
    prop: 'scale',
    type: "'large-title' | 'title-1' | 'title-2' | 'title-3' | 'body' | 'callout' | 'subheadline' | 'footnote' | 'caption-1' | 'caption-2'",
    defaultVal: "'body'",
    desc: 'Selects one of the 10 Figma typographic scales (exact fontSize, lineHeight, and letterSpacing).',
  },
  {
    prop: 'variant',
    type: "'regular' | 'emphasized' | 'italic' | 'emphasized-italic'",
    defaultVal: "'regular'",
    desc: 'Selects weight and slant. Italic variants safely resolve to upright on display headings (Large Title–Title 3).',
  },
  {
    prop: 'as',
    type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'p' | 'span' | 'div' | 'label'",
    defaultVal: 'scale default',
    desc: 'Overrides the rendered HTML element while keeping exact visual metrics for accessible heading outlines.',
  },
  {
    prop: 'color',
    type: "'primary' | 'secondary' | 'tertiary' | 'accent' | 'destructive' | 'inherit'",
    defaultVal: "'primary'",
    desc: 'Semantic ink token adapting automatically between Light and Dark mode.',
  },
  {
    prop: 'mode',
    type: "'light' | 'dark'",
    defaultVal: "'light'",
    desc: 'Switches semantic ink polarity (e.g. #000000 in Light vs #FFFFFF in Dark, #0088FF vs #0A84FF accent).',
  },
  {
    prop: 'tabularNums',
    type: 'boolean',
    defaultVal: 'false',
    desc: 'Enables font-variant-numeric: tabular-nums for aligned metrics, timestamps, and counters.',
  },
  {
    prop: 'truncate',
    type: 'boolean',
    defaultVal: 'false',
    desc: 'Applies single-line ellipsis overflow truncation.',
  },
  {
    prop: 'scaleFactor',
    type: 'number',
    defaultVal: '1',
    desc: 'Dynamic Type multiplier clamped between 0.75 and 1.50 for accessibility scaling.',
  },
];

export function TypographyDocumentationView() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 pb-16">
      {/* Header */}
      <header className="border-b border-[#E5E7EE] pb-6">
        <div className="font-mono text-xs text-[#667085]">
          Component 06 · Figma Node 56:1822 (&ldquo;Fonts&rdquo;)
        </div>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#111318]">Typography</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
          The Slightly iOS Typography system codifies all <strong>32 SF Pro text styles</strong> across{' '}
          <strong>10 hierarchical scales</strong> directly from the Figma specification—preserving
          optical Semibold (<code>590</code>) vs Bold (<code>700</code>) weight rules, negative
          tracking on mid-range copy, and positive breathing tracking on display and micro captions.
        </p>
      </header>

      {/* Section 01: Hierarchy & Scale Matrix */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#111318]">
            01. Scale Architecture &amp; Weight Ladder
          </h2>
          <p className="mt-1 text-sm text-[#4B5565]">
            Display scales (<code>Large Title</code> through <code>Title 3</code>) expose 2 upright
            variants (<code>Regular</code> &amp; <code>Emphasized</code>), while body and caption
            scales (<code>Body</code> through <code>Caption 2</code>) expose all 4 variants
            including true italic cuts.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
          <table className="w-full min-w-[620px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                <th className="px-4 py-3">Scale</th>
                <th className="px-4 py-3">Tag</th>
                <th className="px-4 py-3">Size / Leading</th>
                <th className="px-4 py-3">Tracking</th>
                <th className="px-4 py-3">Emphasized Weight</th>
                <th className="px-4 py-3">Variants</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F5] font-mono tabular-nums">
              {FIGMA_TYPOGRAPHY_SCALES.map((s) => (
                <tr key={s.scale} className="hover:bg-[#FAFBFD]">
                  <td className="px-4 py-2.5 font-sans font-semibold text-[#111318]">{s.label}</td>
                  <td className="px-4 py-2.5 text-[#667085]">&lt;{s.defaultElement}&gt;</td>
                  <td className="px-4 py-2.5 text-[#111318]">
                    {s.fontSize}px / {s.lineHeight}px
                  </td>
                  <td className="px-4 py-2.5 text-[#344054]">
                    {formatLetterSpacing(s.letterSpacing)}
                  </td>
                  <td className="px-4 py-2.5 text-[#111318]">
                    {s.emphasizedWeight} ({s.emphasizedWeight === 700 ? 'Bold' : 'Semibold'})
                  </td>
                  <td className="px-4 py-2.5 font-sans text-[#4B5565]">
                    {s.supportsItalic
                      ? 'Regular, Emphasized, Italic, Emphasized Italic'
                      : 'Regular, Emphasized'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 02: Usage Recipes */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#111318]">
            02. Installation &amp; Usage Recipes
          </h2>
          <p className="mt-1 text-sm text-[#4B5565]">
            Import <code>Typography</code> from the local design system package to enforce consistent
            SF Pro metrics across pages, cards, and Liquid Glass surfaces.
          </p>
        </div>

        <div className="grid gap-4">
          <DocCodeBlock label="Editorial Header Lockup" code={BASIC_RECIPE} />
          <DocCodeBlock label="Typography Inside Liquid Glass" code={GLASS_RECIPE} />
        </div>
      </section>

      {/* Section 03: API Reference */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          03. TypographyProps API Reference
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

      {/* Section 04: Accessibility & Dynamic Type */}
      <section className="flex flex-col gap-3 rounded-2xl border border-[#E5E7EE] bg-white p-6">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          04. Accessibility &amp; Dynamic Type Standards
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5565]">
          <li>
            <strong>Decoupled visual scale &amp; document outline:</strong> Always keep heading
            levels sequential (<code>h1</code> → <code>h2</code> → <code>h3</code>). Use the{' '}
            <code>as</code> prop whenever visual hierarchy differs from semantic document structure.
          </li>
          <li>
            <strong>Optical weight 590 vs 700:</strong> Large display headings (22–34px) emphasize
            at Bold <code>700</code>, while smaller text (11–20px) uses Apple&rsquo;s optical
            Semibold <code>590</code> to avoid stroke congestion on high-DPI screens.
          </li>
          <li>
            <strong>Dynamic Type scaling:</strong> Pass <code>scaleFactor</code> (0.75–1.50) to
            scale font size, line height, and tracking proportionally without breaking vertical
            rhythm.
          </li>
          <li>
            <strong>Glass legibility:</strong> When setting typography on top of translucent Liquid
            Glass surfaces, prefer <code>primary</code> ink for headings and body copy and reserve{' '}
            <code>secondary</code> / <code>tertiary</code> for supporting metadata.
          </li>
        </ul>
      </section>
    </div>
  );
}
