import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import { FIGMA_COLOR_SCHEME_GROUPS } from '../design-system/color-scheme';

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

const PALETTE_RECIPE = `import { FIGMA_COLOR_SCHEME_PALETTE } from 'slightly-ios/tokens';

const lightTheme = FIGMA_COLOR_SCHEME_PALETTE.light;
const darkTheme = FIGMA_COLOR_SCHEME_PALETTE.dark;

export const cardStyles = {
  backgroundColor: lightTheme.backgroundsGrouped.secondary,
  color: lightTheme.labels.primary,
  borderColor: lightTheme.separators.nonOpaque,
  accentColor: lightTheme.accents.blue,
};`;

const COMPONENT_RECIPE = `import { ColorScheme, ColorSwatch } from 'slightly-ios';

export function PaletteGallery() {
  return (
    <div className="space-y-6">
      <ColorSwatch tokenId="accents-blue" mode="light" format="hex" />
      <ColorScheme
        mode="light"
        group="accents"
        format="hex"
        onSelectToken={(token) => console.log(token.figmaVariable, token.lightHex)}
      />
    </div>
  );
}`;

const PROPS_TABLE = [
  {
    prop: 'mode',
    type: "'light' | 'dark'",
    defaultVal: "'light'",
    desc: 'Switches all 59 semantic tokens between Figma Light values and calibrated Dark mode counterparts.',
  },
  {
    prop: 'surface',
    type: "'standard' | 'glass'",
    defaultVal: "'standard'",
    desc: 'Wraps the palette grid inside LiquidGlassSurface with optical refraction when set to glass.',
  },
  {
    prop: 'group',
    type: "'all' | ColorSchemeGroupId",
    defaultVal: "'all'",
    desc: 'Filters the rendered palette to one of the 15 Figma Color Scheme frames.',
  },
  {
    prop: 'format',
    type: "'hex' | 'rgba' | 'css-var'",
    defaultVal: "'hex'",
    desc: 'Controls caption readout formatting on each ColorSwatch tile.',
  },
  {
    prop: 'swatchSize',
    type: 'number',
    defaultVal: '72',
    desc: 'Height in px of each color well (clamped between 48 and 112).',
  },
  {
    prop: 'showContrastBadges',
    type: 'boolean',
    defaultVal: 'true',
    desc: 'Displays composited WCAG 2.1 contrast grade badges (AAA, AA, AA Large, Low).',
  },
  {
    prop: 'onSelectToken',
    type: '(token: ColorSchemeTokenSpec) => void',
    defaultVal: 'undefined',
    desc: 'Interactive callback fired when a user selects a swatch.',
  },
];

export function ColorSchemeDocumentationView({
  onOpenPreview,
}: {
  onOpenPreview?: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 pb-16">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <div className="font-mono text-xs text-[#667085]">
            Foundation 23 · Figma Node 63:3754 (&ldquo;Color Scheme&rdquo;)
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#111318]">Color Scheme</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            The Slightly iOS Color Scheme unifies all <strong>59 Figma color variables</strong>{' '}
            across <strong>15 semantic groups</strong>—covering system accents, layered &amp; grouped
            backgrounds, translucent fills, vibrant glass inks, overlays, separators, and kit
            controls.
          </p>
        </div>

        {onOpenPreview && (
          <button
            type="button"
            onClick={onOpenPreview}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#242934]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Preview Theme Live
          </button>
        )}
      </header>

      {/* Section 01: Group Architecture */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#111318]">
            01. Variable Group Architecture (15 Frames)
          </h2>
          <p className="mt-1 text-sm text-[#4B5565]">
            Every variable maps directly to its Figma node ID and variable ID in{' '}
            <code>63:3754</code>, paired with a zero-React CSS variable and Light/Dark lookup
            object.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EE] bg-white">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#EEF0F5] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                <th className="px-4 py-3">Group</th>
                <th className="px-4 py-3">Figma Frame ID</th>
                <th className="px-4 py-3">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F5]">
              {FIGMA_COLOR_SCHEME_GROUPS.map((g) => (
                <tr key={g.id} className="hover:bg-[#FAFBFD]">
                  <td className="px-4 py-2.5 font-semibold text-[#111318]">{g.label}</td>
                  <td className="px-4 py-2.5 font-mono text-[#667085]">{g.figmaFrameId}</td>
                  <td className="px-4 py-2.5 text-[#4B5565]">{g.description}</td>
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
            02. Token &amp; Component Usage Recipes
          </h2>
          <p className="mt-1 text-sm text-[#4B5565]">
            Consume raw color objects from <code>slightly-ios/tokens</code> in Node/Electron/CSS
            pipelines or render interactive swatches with <code>ColorScheme</code>.
          </p>
        </div>

        <div className="grid gap-4">
          <DocCodeBlock label="Node-Safe Palette Lookup" code={PALETTE_RECIPE} />
          <DocCodeBlock label="Interactive Palette & Swatch Components" code={COMPONENT_RECIPE} />
        </div>
      </section>

      {/* Section 03: API Reference */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          03. ColorSchemeProps API Reference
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
    </div>
  );
}
