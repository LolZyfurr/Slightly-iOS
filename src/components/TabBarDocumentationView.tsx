import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Home, Sparkles } from 'lucide-react';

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

const HORIZONTAL_QUICK_START = `import { useState } from 'react';
import { TabBar } from 'slightly-ios';

export function FloatingBottomNav() {
  const [activeId, setActiveId] = useState('home');

  return (
    <TabBar
      orientation="horizontal"
      type="search"
      activeId={activeId}
      onSelect={setActiveId}
      onSearchClick={() => console.log('Open search')}
      items={[
        { id: 'home', label: 'Home', icon: 'home' },
        { id: 'explore', label: 'Explore', icon: 'compass' },
        { id: 'library', label: 'Library', icon: 'layers', badge: '2' },
      ]}
    />
  );
}`;

const VERTICAL_DUO_CODE = `import { useState } from 'react';
import { TabBar } from 'slightly-ios';

export function FloatingVerticalRail() {
  const [activeId, setActiveId] = useState('canvas');

  return (
    <TabBar
      orientation="vertical"
      mode="dark"
      activeId={activeId}
      onSelect={setActiveId}
      items={[
        { id: 'canvas', label: 'Canvas', icon: 'sparkles' },
        { id: 'layers', label: 'Layers', icon: 'layers' },
      ]}
    />
  );
}`;

const TAB_BAR_PROPS = [
  { name: 'orientation', type: "'horizontal' | 'vertical'", defaultVal: "'horizontal'", description: 'Horizontal floating pill (62px tall, icons + 10px labels) or Vertical duo rail (48px wide, icon-only).' },
  { name: 'mode', type: "'light' | 'dark'", defaultVal: "'light'", description: 'Switches Liquid Glass Regular surface tint, Accents/Blue (#0088FF / #0A84FF), and idle ink.' },
  { name: 'type', type: "'default' | 'search'", defaultVal: "'default'", description: 'Pairs the tab capsule with a detached circular Liquid Glass Search orb (62px or 48px).' },
  { name: 'minimized', type: 'boolean', defaultVal: 'false', description: 'Collapses the pill to a compact single-tab bubble representing scrolled-down mobile chrome.' },
  { name: 'activeId', type: 'string', defaultVal: "'tab-1'", description: 'Controlled active tab ID driving the sliding vibrant selection capsule.' },
  { name: 'items', type: 'TabBarItem[]', defaultVal: '2 Figma tabs', description: 'Ordered array of 2–5 tabs ({ id, label, icon?, customIcon?, badge? }) supporting preset SF symbols or any custom ReactNode/SVG/image/glyph.' },
  { name: 'onSelect', type: '(id, item) => void', defaultVal: 'undefined', description: 'Invoked when a tab is clicked or navigated via Arrow/Home/End keys.' },
  { name: 'onSearchClick', type: '() => void', defaultVal: 'undefined', description: 'Fires when the detached Search orb is pressed (type="search").' },
  { name: 'glass', type: 'Partial<FigmaGlassTokens>', defaultVal: 'Frost 6 · Refract 0.7', description: 'Overrides for Figma Liquid Glass - Regular optical parameters.' },
  { name: 'backdropRef', type: 'RefObject<HTMLElement | null>', defaultVal: 'undefined', description: 'Optional background container ref enabling cross-browser optical copy refraction.' },
];

interface TabBarDocumentationViewProps {
  onOpenPreview: () => void;
}

export const TabBarDocumentationView: React.FC<TabBarDocumentationViewProps> = ({
  onOpenPreview,
}) => {
  return (
    <div className="mx-auto max-w-4xl space-y-12 pb-16">
      {/* Section 01: Overview & Dual Anatomy */}
      <section className="space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#5B6170]">
            Component 05 · Figma Nodes 50:1447 &amp; 50:1672 · Powered by liquidglass.dev
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
            Tab Bar
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
            Floating full-capsule navigation bars available in both Horizontal (bottom pill with
            icons and 10px SF Pro labels) and Vertical Duo (48px icon-only rail) orientations. Built
            on Figma&apos;s crisper <code className="text-xs">Liquid Glass - Regular (Frost 6px)</code>{' '}
            material powered by{' '}
            <a
              href="https://liquidglass.dev/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#111318] underline decoration-[#CBD2DE] underline-offset-4 transition-colors hover:decoration-[#111318]"
            >
              liquidglass.dev
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            .
          </p>
        </div>

        {/* Dual Anatomy Blueprint */}
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E4E7EE] bg-white p-6 md:grid-cols-12">
          <div className="flex flex-col items-center justify-center gap-5 md:col-span-5">
            {/* Horizontal 50:1447 schematic */}
            <div className="w-full rounded-xl border border-dashed border-[#8E96A8] bg-[#F8F9FB] p-4">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-[#5B6170]">
                <span>Horizontal · 50:1447</span>
                <span>188×62 · r:1000</span>
              </div>
              <div className="mx-auto flex h-[54px] max-w-[200px] items-center rounded-full border border-[#DCE0E8] bg-white p-1 shadow-xs">
                <div className="flex h-full flex-1 flex-col items-center justify-center rounded-full bg-[#EDEDED] text-[#0088FF]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span className="mt-0.5 text-[9px] font-semibold">Tab 1</span>
                </div>
                <div className="flex h-full flex-1 flex-col items-center justify-center rounded-full text-[#1A1A1A]">
                  <Home className="h-4 w-4" aria-hidden="true" />
                  <span className="mt-0.5 text-[9px] font-semibold">Tab 2</span>
                </div>
              </div>
            </div>

            {/* Vertical 50:1672 schematic */}
            <div className="w-full rounded-xl border border-dashed border-[#8E96A8] bg-[#F8F9FB] p-4">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-[#5B6170]">
                <span>Vertical Duo · 50:1672</span>
                <span>48×110 · py:6</span>
              </div>
              <div className="flex items-center justify-center gap-5">
                <div className="flex w-[44px] flex-col items-center gap-1 rounded-full border border-[#DCE0E8] bg-white py-1.5 shadow-xs">
                  <div className="flex h-10 w-9 items-center justify-center rounded-full bg-[#EDEDED] text-[#0088FF]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="flex h-10 w-9 items-center justify-center rounded-full text-[#1A1A1A]">
                    <Home className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <div className="space-y-1 font-mono text-[10px] text-[#5B6170]">
                  <div>Tab cell: 48×48px</div>
                  <div>Selection: 44×52px</div>
                  <div>Gap: 2px · Icon-only</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-4 md:col-span-7">
            <h2 className="text-base font-semibold text-[#111318]">01. Layer Stack &amp; Anatomy</h2>
            <ol className="space-y-3 text-sm text-[#4B5262]">
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">01</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Liquid Glass Regular Shell</strong> —
                  Full-pill capsule (<code className="text-xs">r: 1000px</code>) using{' '}
                  <code className="text-xs">Frost 6px</code>, <code className="text-xs">Refraction 0.7</code>,
                  and <code className="text-xs">Depth 30px</code> for crystal-clear floating optics.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">02</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Sliding Selection Capsule</strong> —
                  Vibrant tertiary fill (<code className="text-xs">#EDEDED</code> linear-burn) that
                  glides smoothly between active tab indices along the primary axis.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">03</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Vibrant Tint Hierarchy</strong> —
                  Active tab adopts <code className="text-xs">Accents/Blue (#0088FF)</code>; idle
                  tabs use <code className="text-xs">Labels - Vibrant/Primary (#1A1A1A)</code>.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">04</span>
                <span>
                  <strong className="font-semibold text-[#111318]">Search Orb &amp; Minimized Mode</strong> —
                  Setting <code className="text-xs">type=&quot;search&quot;</code> attaches a matching
                  circular Liquid Glass Search orb (<code className="text-xs">12px</code> gap);{' '}
                  <code className="text-xs">minimized</code> collapses to a compact active pill.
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
            Test interactive app canvas preview
          </button>
        </div>

        <div className="space-y-4">
          <CodeBlock
            title="Horizontal Floating Bottom Bar with Search Orb"
            language="tsx"
            code={HORIZONTAL_QUICK_START}
          />
          <CodeBlock
            title="Vertical Duo Rail (Dark Liquid Glass)"
            language="tsx"
            code={VERTICAL_DUO_CODE}
          />
        </div>
      </section>

      {/* Section 03: API Reference */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
          03. TabBarProps API Reference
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
              {TAB_BAR_PROPS.map((row) => (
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
            Uses WAI-ARIA <code className="text-xs">role=&quot;tablist&quot;</code> with{' '}
            <code className="text-xs">aria-orientation</code> matching{' '}
            <code className="text-xs">horizontal</code> or <code className="text-xs">vertical</code>{' '}
            and roving <code className="text-xs">tabIndex</code> across{' '}
            <code className="text-xs">role=&quot;tab&quot;</code> buttons.
          </li>
          <li>
            Supports <code className="text-xs">ArrowLeft</code> /{' '}
            <code className="text-xs">ArrowRight</code> (horizontal),{' '}
            <code className="text-xs">ArrowUp</code> / <code className="text-xs">ArrowDown</code>{' '}
            (vertical), plus <code className="text-xs">Home</code> and{' '}
            <code className="text-xs">End</code> wrap-around navigation.
          </li>
          <li>
            Icon-only vertical tabs preserve descriptive <code className="text-xs">aria-label</code>{' '}
            attributes sourced from each tab item&apos;s <code className="text-xs">label</code>.
          </li>
        </ul>
      </section>
    </div>
  );
};
