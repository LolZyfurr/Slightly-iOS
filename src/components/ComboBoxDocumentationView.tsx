import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface ComboBoxDocumentationViewProps {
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

const BASIC_COMBO_RECIPE = `import { useState } from 'react';
import { ComboBox } from 'slightly-ios';

export function ScaleSelector() {
  const [value, setValue] = useState('Value');

  return (
    <ComboBox
      value={value}
      onChange={setValue}
      options={[
        { id: 'value', label: 'Value' },
        { id: 'compact', label: 'Compact' },
        { id: 'regular', label: 'Regular' },
        { id: 'expanded', label: 'Expanded' },
      ]}
    />
  );
}`;

const STRICT_PICKER_RECIPE = `import { useState } from 'react';
import { ComboBox } from 'slightly-ios';

export function ResolutionInput() {
  const [resolution, setResolution] = useState('1440 × 900');

  return (
    <ComboBox
      value={resolution}
      onChange={setResolution}
      width={200}
      allowCustomValue={false}
      filterable
      menuSurface="glass"
      options={[
        { id: 'hd', label: '1280 × 720' },
        { id: 'desktop', label: '1440 × 900' },
        { id: 'fhd', label: '1920 × 1080' },
        { id: 'uhd', label: '3840 × 2160' },
      ]}
    />
  );
}`;

const PROPS_TABLE = [
  {
    prop: 'value / onChange',
    type: 'string / (next: string, option?) => void',
    defaultVal: "'Value'",
    desc: 'Controlled text value updated when typing or picking from the dropdown listbox.',
  },
  {
    prop: 'options',
    type: '{ id: string; label: string; disabled?: boolean }[]',
    defaultVal: '5 Figma presets',
    desc: 'Selectable dropdown items rendered inside the Liquid Glass or solid menu popover.',
  },
  {
    prop: 'width',
    type: 'number | string',
    defaultVal: '100',
    desc: 'Field width in px (88–360) or CSS string; height stays fixed at Figma Global/Height (24px).',
  },
  {
    prop: 'mode',
    type: "'light' | 'dark'",
    defaultVal: "'light'",
    desc: 'Switches field background, 1px rim shadow, inner chevron pill fill, and menu palette.',
  },
  {
    prop: 'menuSurface',
    type: "'glass' | 'solid'",
    defaultVal: "'glass'",
    desc: 'Renders the option popover via LiquidGlassSurface (r:14px) or a crisp solid card.',
  },
  {
    prop: 'filterable / allowCustomValue',
    type: 'boolean / boolean',
    defaultVal: 'true / true',
    desc: 'Filters options live while typing; when allowCustomValue is false, reverts unmatched blur drafts.',
  },
  {
    prop: 'showText / disabled',
    type: 'boolean / boolean',
    defaultVal: 'true / false',
    desc: 'Mirrors Figma Show Text variant toggle and disables interaction at 45% opacity.',
  },
];

export function ComboBoxDocumentationView({ onOpenPreview }: ComboBoxDocumentationViewProps) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div className="space-y-1.5">
          <div className="font-mono text-xs text-[#667085]">
            Component 11 · Figma Node 63:1669
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111318]">Combo Box</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            Editable text input combined with a nested <code>24×20px</code> disclosure button and a{' '}
            <code>LiquidGlassSurface</code> option listbox. Built directly from Figma node{' '}
            <code>63:1669</code> with full ARIA <code>role=&ldquo;combobox&rdquo;</code> keyboard
            and filter support.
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

      {/* Anatomy */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#111318]">01. Figma Node 63:1669 Anatomy</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">Text Field · Global</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">100×24px · r:6px</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              <code>8px</code> left inset and <code>28px</code> right inset with a 1px{' '}
              <code>rgba(0,0,0,0.08)</code> rim shadow and <code>SF Pro 510 13/16px</code> text.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">Combo Box Button</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">24×20px · r:4.5px</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              Docked at <code>2px</code> top/right/bottom inset with{' '}
              <code>rgba(0,0,0,0.08)</code> fill and a bold <code>11px</code> downward chevron.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">Dropdown Listbox</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">Liquid Glass · r:14px</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              Supports arrow-key cycling, live substring filtering, custom free-form input, and
              outside-click or <code>Escape</code> dismissal.
            </p>
          </div>
        </div>
      </section>

      {/* Recipes */}
      <section className="space-y-4">
        <h2 className="text-base font-bold text-[#111318]">02. Usage Recipes</h2>
        <DocCodeBlock label="Default Figma 100×24px Combo Box" code={BASIC_COMBO_RECIPE} />
        <DocCodeBlock label="Fixed-Choice Filterable Picker (200px)" code={STRICT_PICKER_RECIPE} />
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
