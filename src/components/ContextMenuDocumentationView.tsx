import React, { useState } from 'react';
import { Check, ChevronRight, Copy, ExternalLink, Sparkles, Star } from 'lucide-react';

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
import { ContextMenuOverlay } from 'slightly-ios';

export function DocumentCardContextMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Context Menu</button>

      <ContextMenuOverlay
        open={open}
        onClose={() => setOpen(false)}
        contentLabel="Quarterly Spec.fig"
        controlActions={[
          { id: 'pin', label: 'Pin', icon: 'pin', selected: true },
          { id: 'share', label: 'Share', icon: 'share' },
          { id: 'trash', label: 'Delete', icon: 'trash', destructive: true },
        ]}
        entries={[
          { type: 'separator', id: 'sep-1' },
          { type: 'item', id: 'rename', label: 'Rename', icon: 'pencil', showSymbol: true, state: 'default' },
          { type: 'item', id: 'archive', label: 'Archive', icon: 'folder', showSymbol: true, state: 'disabled' },
          { type: 'item', id: 'remove', label: 'Delete Forever', icon: 'trash', showSymbol: true, state: 'destructive' },
          { type: 'separator', id: 'sep-2' },
          {
            type: 'submenu',
            id: 'export',
            label: 'Export As',
            items: [
              { id: 'exp-svg', label: 'Vector SVG', icon: 'download' },
              { id: 'exp-png', label: 'Retina PNG (2x)', icon: 'copy' },
            ],
          },
        ]}
        onSelect={(event) => console.log('Selected:', event.source, event.label)}
      />
    </>
  );
}`;

const BACKDROP_OPTICS_CODE = `import { useRef } from 'react';
import { ContextMenu } from 'slightly-ios';

export function OpticalContextMenuOverCanvas() {
  const backdropRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative h-[540px] overflow-hidden rounded-2xl">
      {/* 1. Reference the live background layer for cross-browser RGB refraction */}
      <div ref={backdropRef} className="absolute inset-0">
        <img src="/workspace-canvas.jpg" alt="" className="h-full w-full object-cover" />
      </div>

      {/* 2. Pass backdropRef to ContextMenu */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <ContextMenu
          backdropRef={backdropRef}
          alignment="vertical"
          side="leading"
          contentLabel="Selected Frame"
        />
      </div>
    </div>
  );
}`;

const HORIZONTAL_SHORTCUTS_CODE = `<ContextMenu
  mode="dark"
  alignment="horizontal"
  side="trailing"
  menuHasSelection
  showControlGroup={false}
  entries={[
    {
      type: 'item',
      id: 'copy',
      label: 'Copy Layer',
      subtitle: 'Includes Liquid Glass tokens',
      showSubtitle: true,
      icon: 'copy',
      showSymbol: true,
      shortcut: '⌘C',
      showShortcut: true,
      state: 'default',
      checked: true,
    },
    { type: 'separator', id: 'sep-1' },
    {
      type: 'submenu',
      id: 'move',
      label: 'Move To',
      items: [
        { id: 'drafts', label: 'Drafts', icon: 'folder' },
        { id: 'trash', label: 'Trash', icon: 'trash', destructive: true },
      ],
    },
  ]}
/>`;

const CONTEXT_MENU_PROPS = [
  {
    name: 'mode',
    type: "'light' | 'dark'",
    defaultVal: "'light'",
    description: 'Switches elevated Content Area surface, vibrant label hierarchy, and Liquid Glass tint.',
  },
  {
    name: 'alignment',
    type: "'vertical' | 'horizontal'",
    defaultVal: "'vertical'",
    description: 'Stacks the 250px menu below the Content Area (vertical) or beside it (horizontal) with 16px gap.',
  },
  {
    name: 'side',
    type: "'leading' | 'trailing'",
    defaultVal: "'leading'",
    description: 'Attaches the menu to the leading (left) or trailing (right) edge of the Content Area.',
  },
  {
    name: 'showContentArea',
    type: 'boolean',
    defaultVal: 'true',
    description: 'Renders the elevated 351×160 Content Area preview card (r: 30px) anchored to the menu.',
  },
  {
    name: 'contentLabel / children',
    type: 'string | ReactNode',
    defaultVal: '"Content Area"',
    description: 'Custom React node or centered SF Pro 17/22 label displayed inside the Content Area.',
  },
  {
    name: 'menuWidth',
    type: 'number',
    defaultVal: '250',
    description: 'Fixed width of the Liquid Glass menu container in CSS pixels.',
  },
  {
    name: 'cornerRadius',
    type: 'number',
    defaultVal: '34',
    description: 'Outer continuous Liquid Glass corner radius in CSS pixels.',
  },
  {
    name: 'showControlGroup',
    type: 'boolean',
    defaultVal: 'true',
    description: 'Shows the top horizontal quick-action tile row (56px tall, r: 20px, 6px gap).',
  },
  {
    name: 'menuHasSelection',
    type: 'boolean',
    defaultVal: 'false',
    description: 'Reserves the leading checkmark gutter for selectable menu rows (Figma Menu has Selection).',
  },
  {
    name: 'controlActions',
    type: 'ContextMenuControlAction[]',
    defaultVal: '3 Figma tiles',
    description: 'Quick-action tiles rendered above the menu list with selected and destructive variants.',
  },
  {
    name: 'entries',
    type: 'ContextMenuEntry[]',
    defaultVal: '6 Figma rows',
    description: 'Ordered list of separators, interactive items (default/disabled/destructive), and submenus.',
  },
  {
    name: 'glass',
    type: 'Partial<FigmaGlassTokens>',
    defaultVal: 'FIGMA_GLASS_DEFAULTS',
    description: 'Overrides for Figma Liquid Glass - Regular - Medium optical parameters.',
  },
  {
    name: 'onSelect',
    type: '(event: ContextMenuSelectionEvent) => void',
    defaultVal: 'undefined',
    description: 'Fires with id, label, source ("control" | "item" | "submenu-item"), and destructive flag.',
  },
  {
    name: 'backdropRef',
    type: 'RefObject<HTMLElement | null>',
    defaultVal: 'undefined',
    description: 'Optional background container ref enabling cross-browser optical copy refraction & RGB chroma.',
  },
];

const ENTRY_TYPES = [
  {
    variant: 'separator',
    fields: 'type: "separator", id: string',
    notes: '1px vibrant divider (#E6E6E6 linear-burn) with 10px top/bottom and 8px horizontal padding.',
  },
  {
    variant: 'item',
    fields: 'id, label, state ("default" | "disabled" | "destructive"), icon?, showSymbol?, subtitle?, showSubtitle?, shortcut?, showShortcut?, checked?',
    notes: '40px base row height in SF Pro 17px/20px (-0.43px) with optional 13px subtitle and 15px shortcut.',
  },
  {
    variant: 'submenu',
    fields: 'id, label, items: ContextMenuSubmenuItem[], icon?, showSymbol?, subtitle?, showSubtitle?, state?',
    notes: 'Displays a trailing chevron (›) and expands nested submenu actions inline on activation.',
  },
];

interface ContextMenuDocumentationViewProps {
  onOpenOverlayPreview: () => void;
}

export const ContextMenuDocumentationView: React.FC<ContextMenuDocumentationViewProps> = ({
  onOpenOverlayPreview,
}) => {
  return (
    <div className="mx-auto max-w-4xl space-y-12 pb-16">
      {/* Section 01: Overview & Anatomy */}
      <section className="space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#5B6170]">
            Component 02 · Figma Node 52:2319 · Powered by liquidglass.dev
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
            Context Menu
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
            An elevated preview surface paired with a 250px Liquid Glass command menu featuring a
            quick-action Control Group, vibrant separators, Default/Disabled/Destructive items, and
            expandable submenus. Built directly from Slightly iOS Figma node 52:2319 using{' '}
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

        {/* Layer Anatomy Blueprint */}
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E4E7EE] bg-white p-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mx-auto flex w-full max-w-[270px] flex-col gap-3">
              {/* Elevated Content Area schematic */}
              <div className="flex h-20 flex-col items-center justify-center rounded-[22px] border border-dashed border-[#8E96A8] bg-[#F8F9FB] px-3 text-center">
                <span className="text-xs font-medium text-[#4B5262]">Content Area</span>
                <span className="mt-0.5 font-mono text-[10px] text-[#7D8494]">
                  351×160 · r: 30px · gap 16px
                </span>
              </div>

              {/* Liquid Glass Menu schematic */}
              <div className="rounded-[26px] border border-dashed border-[#8E96A8] bg-[#F8F9FB] p-2.5">
                <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] text-[#5B6170]">
                  <span>250px × hug</span>
                  <span>r: 34px · py: 10px</span>
                </div>

                {/* Control Group */}
                <div className="grid grid-cols-3 gap-1.5 px-0.5">
                  <div className="flex h-11 flex-col items-center justify-center rounded-2xl bg-[#E9ECEF] text-[10px] font-medium text-[#111318]">
                    <Star className="mb-0.5 h-3 w-3" aria-hidden="true" />
                    Selected
                  </div>
                  <div className="flex h-11 flex-col items-center justify-center rounded-2xl border border-[#DCE0E8] bg-white text-[10px] font-medium text-[#111318]">
                    <Star className="mb-0.5 h-3 w-3" aria-hidden="true" />
                    Label
                  </div>
                  <div className="flex h-11 flex-col items-center justify-center rounded-2xl border border-[#DCE0E8] bg-white text-[10px] font-medium text-[#FF383C]">
                    <Star className="mb-0.5 h-3 w-3" aria-hidden="true" />
                    Destruct.
                  </div>
                </div>

                {/* Separator */}
                <div className="my-2 px-2">
                  <div className="h-px w-full bg-[#DCE0E8]" />
                </div>

                {/* Items */}
                <div className="space-y-1 px-1.5 text-[11px]">
                  <div className="flex items-center justify-between rounded-lg bg-white px-2 py-1.5">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#111318]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Label
                    </span>
                    <span className="font-mono text-[10px] text-[#5B6170]">40px</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg px-2 py-1 text-[#A0A6B4]">
                    <span>Disabled Action</span>
                    <span className="font-mono text-[10px]">Tertiary</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg px-2 py-1 text-[#FF383C]">
                    <span>Destructive Action</span>
                    <span className="font-mono text-[10px]">#FF383C</span>
                  </div>
                  <div className="my-1 px-0.5">
                    <div className="h-px w-full bg-[#DCE0E8]" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white px-2 py-1.5 font-medium text-[#111318]">
                    <span>Submenu</span>
                    <ChevronRight className="h-3 w-3" aria-hidden="true" />
                  </div>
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
                  <strong className="font-semibold text-[#111318]">Content Area</strong> — Elevated{' '}
                  <code className="text-xs">351×160</code> preview card (
                  <code className="text-xs">r: 30px</code>, shadow{' '}
                  <code className="text-xs">0 0 32px rgba(0,0,0,0.2)</code>) separated from the menu
                  by a <code className="text-xs">16px</code> gap.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">
                  02
                </span>
                <span>
                  <strong className="font-semibold text-[#111318]">Liquid Glass Menu Shell</strong> —
                  Fixed <code className="text-xs">250px</code> surface with{' '}
                  <code className="text-xs">34px</code> radius,{' '}
                  <code className="text-xs">10px</code> vertical padding, and shared{' '}
                  <code className="text-xs">liquidglass.dev</code> optical refraction.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">
                  03
                </span>
                <span>
                  <strong className="font-semibold text-[#111318]">Control Group</strong> — Horizontal
                  row (<code className="text-xs">px: 10px</code>, <code className="text-xs">gap: 6px</code>)
                  of <code className="text-xs">56px</code> tiles (<code className="text-xs">r: 20px</code>)
                  supporting selected vibrant fill (<code className="text-xs">#EDEDED</code>) and
                  destructive styling.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#111318] tabular-nums">
                  04
                </span>
                <span>
                  <strong className="font-semibold text-[#111318]">Menu Items &amp; Submenus</strong> —
                  Inset <code className="text-xs">16px</code> on left/right with vibrant{' '}
                  <code className="text-xs">1px</code> separators, <code className="text-xs">40px</code>{' '}
                  rows in SF Pro <code className="text-xs">17/20 (-0.43px)</code>, optional
                  subtitles, shortcuts, checkmarks, and inline expandable submenus.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Section 02: Installation & Usage Recipes */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
            02. Installation &amp; Usage Recipes
          </h2>
          <button
            type="button"
            onClick={onOpenOverlayPreview}
            className="text-xs font-semibold text-[#0A84FF] underline decoration-[#0A84FF]/30 underline-offset-4 hover:decoration-[#0A84FF]"
          >
            Test interactive menu overlay
          </button>
        </div>

        <p className="text-sm leading-relaxed text-[#4B5262]">
          Copy{' '}
          <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 text-xs text-[#111318]">
            src/design-system/context-menu/
          </code>
          ,{' '}
          <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 text-xs text-[#111318]">
            src/design-system/shared/
          </code>
          , and the shared{' '}
          <code className="rounded bg-[#EEF0F5] px-1.5 py-0.5 text-xs text-[#111318]">
            LiquidGlassSurface
          </code>{' '}
          + <code className="text-xs">src/lib/liquid-glass.js</code> engine into any React project.
          Both Action Sheet and Context Menu share the exact same Liquid Glass token contract so
          optical tuning stays uniform across every surface.
        </p>

        <div className="space-y-4">
          <CodeBlock title="Quick Start (Overlay Presentation)" language="tsx" code={QUICK_START_CODE} />
          <CodeBlock
            title="Cross-Browser Optical Backdrop Mode"
            language="tsx"
            code={BACKDROP_OPTICS_CODE}
          />
          <CodeBlock
            title="Horizontal Trailing Variant with Shortcuts & Selection"
            language="tsx"
            code={HORIZONTAL_SHORTCUTS_CODE}
          />
        </div>
      </section>

      {/* Section 03: API Reference Tables */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111318]">
          03. Props &amp; Entry Schema Reference
        </h2>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[#111318]">ContextMenuProps</h3>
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
                {CONTEXT_MENU_PROPS.map((row) => (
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
          <h3 className="text-sm font-semibold text-[#111318]">ContextMenuEntry Union</h3>
          <div className="overflow-x-auto rounded-xl border border-[#E4E7EE] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#ECEEF2] bg-[#FAFBFD] text-xs font-semibold text-[#5B6170]">
                  <th className="px-4 py-3">Variant</th>
                  <th className="px-4 py-3">Fields</th>
                  <th className="px-4 py-3">Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEEF2] text-xs">
                {ENTRY_TYPES.map((row) => (
                  <tr key={row.variant} className="hover:bg-[#FAFBFD]">
                    <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-[#111318]">
                      {row.variant}
                    </td>
                    <td className="px-4 py-3 font-mono text-[#0A84FF]">{row.fields}</td>
                    <td className="px-4 py-3 leading-relaxed text-[#4B5262]">{row.notes}</td>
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
            Uses semantic <code className="text-xs">role=&quot;menu&quot;</code>,{' '}
            <code className="text-xs">role=&quot;menuitem&quot;</code>, and{' '}
            <code className="text-xs">role=&quot;separator&quot;</code> across both Control Group
            tiles and menu rows.
          </li>
          <li>
            Submenu triggers expose <code className="text-xs">aria-haspopup=&quot;menu&quot;</code>{' '}
            and <code className="text-xs">aria-expanded</code>, and disabled rows apply native{' '}
            <code className="text-xs">disabled</code> semantics so callbacks never fire.
          </li>
          <li>
            <code className="text-xs">ContextMenuOverlay</code> supports keyboard{' '}
            <code className="text-xs">Escape</code> dismissal, backdrop click dismissal, and honors{' '}
            <code className="text-xs">prefers-reduced-motion</code>.
          </li>
        </ul>
      </section>
    </div>
  );
};
