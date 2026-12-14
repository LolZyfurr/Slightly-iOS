import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface WindowDocumentationViewProps {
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

const ELECTRON_RECIPE = `// 1. Electron main.ts (Native OS Shadow + Fullscreen/Maximize Sync — Windows, macOS & Linux)
import path from 'node:path';
import { app, BrowserWindow, ipcMain } from 'electron';
import {
  attachSlightlyWindowEvents,
  createSlightlyWindowOptions,
  registerSlightlyWindowIpc,
} from 'slightly-ios/electron';

app.whenReady().then(() => {
  const win = new BrowserWindow(
    createSlightlyWindowOptions({
      width: 1120,
      height: 720,
      mode: 'dark',
      surface: 'solid',   // uses native OS outer shadow (hasShadow: true) with zero CSS clipping
      preload: path.join(__dirname, 'preload.js'),
    })
  );

  attachSlightlyWindowEvents(win);
  registerSlightlyWindowIpc(ipcMain, (event) => BrowserWindow.fromWebContents(event.sender));
});

// 2. Renderer CSS (required so <Window> fills 100% of the window in normal, maximize & fullscreen)
// import { SLIGHTLY_ELECTRON_HOST_CSS } from 'slightly-ios/electron';
// html, body, #root { width: 100%; height: 100%; margin: 0; padding: 0; overflow: hidden; }

// 3. Renderer App.tsx (Window auto-detects Electron, fills viewport 100%, and uses OS shadow)
import 'slightly-ios/styles.css';
import { Window } from 'slightly-ios';
import { getSlightlyWindowHandlers } from 'slightly-ios/electron';

export function DesktopShell() {
  return (
    <Window
      title="Slightly iOS Studio"
      subtitle="main.tsx"
      showSubtitle
      edited
      mode="dark"
      {...getSlightlyWindowHandlers()}
    >
      <main>Scrollable workspace content (20px Figma padding)</main>
    </Window>
  );
}`;

const TRANSPARENT_FLOATING_RECIPE = `/* Note: Standard desktop apps should use surface="solid" with native OS shadows (above). */
/* Only use transparent: true when building a borderless floating HUD/widget over desktop. */
html, body, #root {
  width: 100%;
  height: 100%;
  background: transparent !important;
  background-color: transparent !important;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

export function FloatingHudWindow() {
  return (
    <Window
      title="Floating HUD"
      mode="dark"
      surface="glass"
      cornerRadius={16}
      showOuterShadow={false}
    >
      <div>Translucent frameless HUD shell</div>
    </Window>
  );
}`;

const GLASS_SIDEBAR_RECIPE = `import { Window } from 'slightly-ios';

export function FloatingGlassInspector() {
  return (
    <Window
      title="Inspector"
      windowType="sidebar"
      surface="glass"
      mode="dark"
      showSymbol
      symbol="layers"
      width={720}
      height={420}
      sidebarContent={<nav>Sidebar links</nav>}
    >
      <div>Native CSS backdrop-filter vibrant panel content</div>
    </Window>
  );
}`;

const PROPS_TABLE = [
  {
    prop: 'title / subtitle',
    type: 'string',
    defaultVal: "'Title' / 'Subtitle'",
    desc: 'SF Pro 700 13/15px title with optional 11/13px 510 subtitle when showSubtitle is enabled.',
  },
  {
    prop: 'edited / showSymbol',
    type: 'boolean',
    defaultVal: 'false',
    desc: 'Appends "— Edited" document indicator or renders a 15px leading symbol beside the title.',
  },
  {
    prop: 'windowType',
    type: "'default-title' | 'sidebar' | 'toolbar' | 'frameless'",
    defaultVal: "'default-title'",
    desc: 'Switches between classic title bar, split sidebar layout, 44px toolbar header, or frameless overlay controls.',
  },
  {
    prop: 'surface',
    type: "'solid' | 'glass'",
    defaultVal: "'solid'",
    desc: 'Solid uses Figma Window Background (#FFFFFF / #1E1E22); Glass applies native CSS backdrop-filter vibrancy.',
  },
  {
    prop: 'active / mode',
    type: "boolean / 'light' | 'dark'",
    defaultVal: "true / 'light'",
    desc: 'Controls macOS focus elevation and dims traffic light orbs to neutral gray when inactive (re-illuminating on hover).',
  },
  {
    prop: 'width / height / cornerRadius',
    type: 'number | string / number | string / number',
    defaultVal: '840 / 400 / 16',
    desc: 'Unclamped by default; automatically stretches to 100% when Electron viewport fitting is active and flattens corners to 0px in fullscreen.',
  },
  {
    prop: 'fitElectronViewport',
    type: 'boolean',
    defaultVal: 'auto (true in Electron)',
    desc: 'Stretches Window to fill 100% of the Electron BrowserWindow, disables clipped CSS outer shadows, and locks edge-to-edge in fullscreen.',
  },
  {
    prop: 'showScrollbar / showOuterShadow',
    type: 'boolean / boolean',
    defaultVal: 'true / !Electron',
    desc: 'Controls the synced 12px vertical scrollbar lane and CSS drop shadow (defaults to false inside Electron so Windows/macOS render native shadows).',
  },
  {
    prop: 'electronDragRegion',
    type: 'boolean',
    defaultVal: 'true',
    desc: 'Emits -webkit-app-region: drag on the title bar and no-drag on traffic lights and toolbar controls.',
  },
  {
    prop: 'onClose / onMinimize / onZoom',
    type: '() => void',
    defaultVal: 'auto (Electron IPC)',
    desc: 'Auto-wires to window.slightlyIOS / window.electronAPI inside Electron when omitted (plus title-bar double-click zoom). Do not replace with in-app collapsed React state.',
  },
];

const BORDER_CAUSES = [
  {
    title: '1. CSS outer shadow clipping at BrowserWindow bounds',
    detail:
      'Windows and macOS already draw native drop shadows outside the OS window frame. Leave showOuterShadow={false} (now automatic in Electron) with surface="solid" + transparent: false.',
  },
  {
    title: '2. Empty space or gaps in maximize / fullscreen',
    detail:
      'Pass attachSlightlyWindowEvents(win) in main.ts and set SLIGHTLY_ELECTRON_HOST_CSS (html, body, #root width/height 100%, margin 0). Window auto-fills inset: 0 and drops cornerRadius to 0px.',
  },
  {
    title: '3. Minimize or Fullscreen collapsing UI inside the window',
    detail:
      'Never override onMinimize or onZoom with React collapse state. Omit those props (or spread {...getSlightlyWindowHandlers()}) with registerSlightlyWindowIpc + exposeSlightlyWindowBridge so Electron minimizes/maximizes natively.',
  },
  {
    title: '4. Windows 11 DWM border on transparent frameless shells',
    detail:
      'On Windows, createSlightlyWindowOptions keeps hasShadow: true & thickFrame: true for solid native windows, and sets hasShadow: false & thickFrame: false when transparent: true.',
  },
];

export function WindowDocumentationView({ onOpenPreview }: WindowDocumentationViewProps) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 pb-16">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EE] pb-6">
        <div>
          <div className="font-mono text-xs text-[#667085]">
            Component 08 · Figma Node 56:5129 (&ldquo;Windows - Composed&rdquo;)
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#111318]">Window</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565]">
            An Electron-ready desktop window shell calibrated to Figma&rsquo;s{' '}
            <code>840 × 400px</code> composition with continuous <code>16px</code> corners, native
            OS shadow support, automatic fullscreen/maximize viewport fitting,{' '}
            <code>Scroll Edge Effect - Hard</code> frosted title bar, jewel-shaded{' '}
            <code>14px</code> traffic lights, synced vertical scrollbar, and native CSS{' '}
            <code>backdrop-filter</code> shell vibrancy.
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
          01. Layer Stack &amp; Anatomy
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">01 · Shell &amp; Elevation</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">
              Dual Desktop Drop Shadow
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              <code>840 × 400px</code> frame with <code>16px</code> radius,{' '}
              <code>0 18px 54px rgba(0,0,0,0.30)</code> key shadow, and a crisp{' '}
              <code>1px rgba(0,0,0,0.80)</code> perimeter rim that softens when inactive.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">02 · Title Bar</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">
              Scroll Edge Effect &mdash; Hard
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              <code>32px</code> header with <code>rgba(255,255,255,0.85)</code> fill,{' '}
              <code>blur(6px)</code> backdrop frost, and a <code>0.67px</code> bottom hairline for
              crisp separation over scrolling content.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EE] bg-white p-4">
            <div className="font-mono text-[11px] text-[#667085]">03 · Controls &amp; Scrollbar</div>
            <div className="mt-1 text-sm font-semibold text-[#111318]">
              Traffic Lights &amp; 6px Thumb
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
              Three <code>14 × 14px</code> jewel-shaded controls (<code>9px</code> gap) reveal
              hover glyphs together, while the <code>12px</code> right lane tracks body scroll via{' '}
              <code>ResizeObserver</code>.
            </p>
          </div>
        </div>
      </section>

      {/* 02 Recipes */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          02. Electron &amp; Web Usage Recipes
        </h2>
        <div className="grid gap-4">
          <DocCodeBlock label="Electron Transparent Frameless Shell (Recommended)" code={ELECTRON_RECIPE} />
          <DocCodeBlock label="Floating Rounded Window with CSS Shadow" code={TRANSPARENT_FLOATING_RECIPE} />
          <DocCodeBlock label="Floating Liquid Glass Sidebar Panel" code={GLASS_SIDEBAR_RECIPE} />
        </div>
      </section>

      {/* 03 Transparent Electron Window Guide */}
      <section
        data-testid="window-transparency-guide"
        className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EE] bg-white p-6"
      >
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#667085]">
            Troubleshooting &amp; Platform Setup
          </div>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-[#111318]">
            03. Transparent &amp; Borderless Electron Windows (Windows, macOS &amp; Linux)
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4B5565]">
            Seeing a dark rectangular box or thin 1px border around your rounded{' '}
            <code>&lt;Window&gt;</code> in Electron? Every layer from the OS window down to the
            React root must agree on transparency:
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {BORDER_CAUSES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#EEF0F5] bg-[#FAFBFD] p-4"
            >
              <div className="text-xs font-semibold text-[#111318]">{item.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5565]">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#E5E7EE] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#344054]">
          <strong className="text-[#111318]">Windows, macOS &amp; Fullscreen Note:</strong> For
          standard desktop windows, keep <code>surface=&quot;solid&quot;</code> and{' '}
          <code>transparent: false</code> so Windows and macOS render native outside OS shadows and
          window snapping automatically (with zero clipped CSS shadow inside the viewport). Pass{' '}
          <code>attachSlightlyWindowEvents(win)</code> in Main so <code>&lt;Window&gt;</code>{' '}
          strips corner radius to <code>0px</code> and locks edge-to-edge (<code>100vw × 100vh</code>)
          whenever maximized or fullscreened.
        </div>
      </section>

      {/* 04 API */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          04. WindowProps API Reference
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

      {/* 05 Electron & Accessibility */}
      <section className="flex flex-col gap-3 rounded-2xl border border-[#E5E7EE] bg-white p-6">
        <h2 className="text-lg font-bold tracking-tight text-[#111318]">
          05. Electron Drag Regions &amp; Accessibility Standards
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5565]">
          <li>
            <strong>Frameless Drag Semantics:</strong> With <code>electronDragRegion</code> enabled,
            the title bar emits <code>-webkit-app-region: drag</code> while traffic lights and
            toolbar buttons automatically declare <code>-webkit-app-region: no-drag</code> so clicks
            never get swallowed by OS window dragging.
          </li>
          <li>
            <strong>Floating Web Panels:</strong> Pass <code>onTitleBarPointerDown</code> to drag
            the window freely across web canvases (demonstrated in <strong>Preview Live</strong>).
          </li>
          <li>
            <strong>Accessible Window Controls:</strong> Each traffic light button exposes explicit{' '}
            <code>aria-label</code> names (<code>Close window</code>, <code>Minimize window</code>,{' '}
            <code>Zoom window</code>) and keyboard focus rings.
          </li>
        </ul>
      </section>
    </div>
  );
}
