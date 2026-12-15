#!/usr/bin/env node
import { execSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Scanner } from '@tailwindcss/oxide';
import esbuild from 'esbuild';
import { compile as compileTailwind } from 'tailwindcss';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const libDir = path.join(rootDir, 'lib');

const config = JSON.parse(fs.readFileSync(path.join(rootDir, 'slightly-ios.config.json'), 'utf8'));
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const version = pkg.version || config.version || '1.0.0';
const repo = config.repo || 'YOUR_GITHUB_USER/slightly-ios';
const branch = config.branch || 'main';

fs.rmSync(libDir, { recursive: true, force: true });
fs.mkdirSync(libDir, { recursive: true });

// 1. Build scoped, conflict-free CSS (Tailwind theme + scanned design-system utilities + SF Pro + keyframes)
async function buildCss() {
  const scanner = new Scanner({
    sources: [
      {
        base: path.join(rootDir, 'src', 'design-system'),
        pattern: '**/*.{ts,tsx}',
        negated: false,
      },
    ],
  });
  const candidates = scanner.scan();

  const tailwindInput = [
    '@import "tailwindcss/theme" layer(theme);',
    '@import "tailwindcss/utilities" layer(utilities);',
  ].join('\n');

  const compiled = await compileTailwind(tailwindInput, {
    loadStylesheet: async (id, base) => {
      const resolved = require.resolve(id, { paths: [base || rootDir] });
      return {
        content: fs.readFileSync(resolved, 'utf8'),
        base: path.dirname(resolved),
      };
    },
  });

  const utilitiesCss = compiled.build(candidates);

  const tokensModuleUrl = pathToFileURL(path.join(libDir, 'tokens.js')).href;
  const { generateColorSchemeCssVariables } = await import(tokensModuleUrl);
  const colorSchemeCss = generateColorSchemeCssVariables({ includeDarkBlock: true });

  const scopedBaseCss = `/*! Slightly iOS Design System v${version} | MIT/Apache-2.0 */
:root {
  --si-sf-pro: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', system-ui, sans-serif;
  --si-label-primary: #000000;
  --si-fill-secondary: rgba(120, 120, 128, 0.16);
  --si-destructive-red: rgb(255, 56, 60);
  --si-sheet-radius: 34px;
  --si-sheet-padding: 14px;
  --si-action-height: 48px;
  --si-action-gap: 8px;
}

${colorSchemeCss}

/* Scoped preflight reset in @layer base so Slightly iOS works cleanly in standalone HTML, Node SSR, and Electron apps without clobbering host styles */
@layer theme, base, components, utilities;
@layer base {
  [data-testid^="slightly-ios-"],
  [data-testid^="slightly-ios-"] *,
  [data-testid^="slightly-ios-"] *::before,
  [data-testid^="slightly-ios-"] *::after,
  [data-slightly-ios],
  [data-slightly-ios] *,
  [data-slightly-ios] *::before,
  [data-slightly-ios] *::after,
  [data-testid="action-sheet-modal-overlay"] *,
  [data-testid="context-menu-modal-overlay"] *,
  [data-testid="sheet-modal-overlay"] *,
  [data-testid="alert-modal-overlay"] * {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }

  [data-testid^="slightly-ios-"] button,
  [data-testid^="slightly-ios-"] input,
  [data-testid^="slightly-ios-"] select,
  [data-testid^="slightly-ios-"] textarea,
  [data-slightly-ios] button,
  [data-testid="action-sheet-modal-overlay"] button,
  [data-testid="context-menu-modal-overlay"] button,
  [data-testid="sheet-modal-overlay"] button,
  [data-testid="sheet-modal-overlay"] input,
  [data-testid="alert-modal-overlay"] button,
  [data-testid="alert-modal-overlay"] input {
    font: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    letter-spacing: inherit;
    color: inherit;
    border-radius: 0;
    background-color: transparent;
    opacity: 1;
  }

  [data-testid^="slightly-ios-"] button,
  [data-testid^="slightly-ios-"] [role="button"],
  [data-slightly-ios] button,
  [data-testid="action-sheet-modal-overlay"] button,
  [data-testid="context-menu-modal-overlay"] button,
  [data-testid="sheet-modal-overlay"] button,
  [data-testid="alert-modal-overlay"] button {
    cursor: pointer;
  }
}

.font-sf-pro {
  font-family: var(--si-sf-pro, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', system-ui, sans-serif);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@keyframes siSheetIn {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes siSpinStep {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes siProgressIndeterminate {
  0% {
    transform: translateX(-110%);
  }
  100% {
    transform: translateX(310%);
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-testid^="slightly-ios-"],
  [data-testid^="slightly-ios-"] *,
  [data-slightly-ios],
  [data-slightly-ios] * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;

  const finalCss = `${scopedBaseCss}\n${utilitiesCss}`;
  fs.writeFileSync(path.join(libDir, 'slightly-ios.css'), finalCss, 'utf8');
  return Buffer.byteLength(finalCss, 'utf8');
}

// 2. Build JS bundles for Node, Electron, Bundlers, ImportMap CDN, Standalone Browser & UMD
async function buildJs() {
  const banner = {
    js: `/* Slightly iOS Design System v${version} | https://github.com/${repo} */`,
  };

  // A. Main package ESM + CJS (for Vite, Next.js, Node SSR, Electron renderer with bundler)
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/index.ts')],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    target: ['es2022', 'node18'],
    jsx: 'automatic',
    external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client', 'lucide-react'],
    outfile: path.join(libDir, 'slightly-ios.js'),
    sourcemap: true,
    banner,
  });

  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/index.ts')],
    bundle: true,
    format: 'cjs',
    platform: 'node',
    target: ['node18'],
    jsx: 'automatic',
    external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client', 'lucide-react'],
    outfile: path.join(libDir, 'slightly-ios.cjs'),
    sourcemap: true,
    banner,
  });

  // B. Browser CDN ESM (jsDelivr + <script type="importmap"> — bundles lucide-react, keeps React external)
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/index.ts')],
    bundle: true,
    minify: true,
    format: 'esm',
    platform: 'browser',
    target: ['es2022'],
    jsx: 'automatic',
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    outfile: path.join(libDir, 'slightly-ios.cdn.js'),
    sourcemap: true,
    banner,
  });

  // C. Standalone zero-config Browser ESM (bundles React 19, ReactDOM, lucide-react + renderSlightlyIOS helper)
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/standalone.ts')],
    bundle: true,
    minify: true,
    format: 'esm',
    platform: 'browser',
    target: ['es2022'],
    jsx: 'automatic',
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    outfile: path.join(libDir, 'slightly-ios.standalone.js'),
    banner,
  });

  // D. Classic <script> IIFE bundle (exposes window.SlightlyIOS with React/ReactDOM bundled)
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/standalone.ts')],
    bundle: true,
    minify: true,
    format: 'iife',
    globalName: 'SlightlyIOSBundle',
    platform: 'browser',
    target: ['es2022'],
    jsx: 'automatic',
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    outfile: path.join(libDir, 'slightly-ios.umd.js'),
    banner,
  });

  // E. Pure Node-safe Tokens & Generators (zero React, zero DOM)
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/tokens.ts')],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    target: ['es2022', 'node18'],
    outfile: path.join(libDir, 'tokens.js'),
    sourcemap: true,
    banner,
  });

  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/tokens.ts')],
    bundle: true,
    format: 'cjs',
    platform: 'node',
    target: ['node18'],
    outfile: path.join(libDir, 'tokens.cjs'),
    sourcemap: true,
    banner,
  });

  // F. Electron Main / Preload / Renderer Helpers (zero React, safe in Electron main & preload)
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/electron/index.ts')],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    target: ['es2022', 'node18'],
    outfile: path.join(libDir, 'electron.js'),
    sourcemap: true,
    banner,
  });

  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/design-system/electron/index.ts')],
    bundle: true,
    format: 'cjs',
    platform: 'node',
    target: ['node18'],
    outfile: path.join(libDir, 'electron.cjs'),
    sourcemap: true,
    banner,
  });

  // G. Smart jsDelivr Auto-Updater Loader (resolves latest GitHub SHA for cache-free cross-app consistency)
  const autoloadSource = `/**
 * Slightly iOS — Auto-Updating jsDelivr Loader
 * Resolves the latest commit SHA on GitHub (${repo}@${branch}) so every app
 * receives consistent, cache-busted updates automatically, with graceful fallback to @${branch}.
 */
const DEFAULT_REPO = ${JSON.stringify(repo)};
const DEFAULT_BRANCH = ${JSON.stringify(branch)};
const CACHE_KEY_PREFIX = 'slightly-ios:sha:';

export async function resolveLatestRef(repo = DEFAULT_REPO, branch = DEFAULT_BRANCH, cacheTtlMs = 60_000) {
  const cacheKey = \`\${CACHE_KEY_PREFIX}\${repo}@\${branch}\`;
  try {
    if (typeof sessionStorage !== 'undefined') {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.sha && Date.now() - parsed.ts < cacheTtlMs) {
          return parsed.sha;
        }
      }
    }
  } catch {}

  try {
    const res = await fetch(\`https://api.github.com/repos/\${repo}/commits/\${branch}\`, {
      headers: { Accept: 'application/vnd.github.sha' },
      cache: 'no-store',
    });
    if (res.ok) {
      const sha = (await res.text()).trim();
      if (/^[0-9a-f]{7,40}$/i.test(sha)) {
        try {
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem(cacheKey, JSON.stringify({ sha, ts: Date.now() }));
          }
        } catch {}
        return sha;
      }
    }
  } catch {}

  return branch;
}

export async function loadSlightlyIOS(options = {}) {
  const {
    repo = DEFAULT_REPO,
    branch = DEFAULT_BRANCH,
    mode = 'standalone',
    injectCss = true,
    cacheTtlMs = 60_000,
  } = options;

  const ref = await resolveLatestRef(repo, branch, cacheTtlMs);
  const baseUrl = \`https://cdn.jsdelivr.net/gh/\${repo}@\${ref}/lib\`;

  if (injectCss && typeof document !== 'undefined') {
    const cssHref = \`\${baseUrl}/slightly-ios.css\`;
    let link = document.querySelector('link[data-slightly-ios-css="true"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.setAttribute('data-slightly-ios-css', 'true');
      document.head.appendChild(link);
    }
    if (link.href !== cssHref) link.href = cssHref;
  }

  const entryFile = mode === 'cdn' ? 'slightly-ios.cdn.js' : 'slightly-ios.standalone.js';
  const mod = await import(/* @vite-ignore */ \`\${baseUrl}/\${entryFile}\`);
  return { ...mod, ref, baseUrl };
}
`;
  fs.writeFileSync(path.join(libDir, 'autoload.js'), autoloadSource, 'utf8');
}

// 3. Emit TypeScript declarations
function buildTypes() {
  execSync('npx tsc -p tsconfig.lib.json', { cwd: rootDir, stdio: 'inherit' });

  // Convenience root .d.ts re-exports so package.json types resolve cleanly
  fs.writeFileSync(path.join(libDir, 'index.d.ts'), `export * from './types/design-system/index';\n`);
  fs.writeFileSync(path.join(libDir, 'tokens.d.ts'), `export * from './types/design-system/tokens';\n`);
  fs.writeFileSync(path.join(libDir, 'electron.d.ts'), `export * from './types/design-system/electron/index';\n`);
  fs.writeFileSync(path.join(libDir, 'standalone.d.ts'), `export * from './types/design-system/standalone';\n`);
}

// 4. Write deterministic machine-readable manifest for AI agents & auto-updaters
function computeContentHash() {
  const hash = crypto.createHash('sha256');
  const inputs = [
    'lib/slightly-ios.css',
    'lib/slightly-ios.js',
    'lib/slightly-ios.cdn.js',
    'lib/slightly-ios.standalone.js',
    'lib/tokens.js',
    'lib/electron.js',
    'skills/slightly-ios/SKILL.md',
    'skills/slightly-ios/references/hig-layouts.md',
  ];
  for (const rel of inputs) {
    const p = path.join(rootDir, rel);
    if (fs.existsSync(p)) {
      hash.update(rel);
      hash.update(fs.readFileSync(p));
    }
  }
  return hash.digest('hex').slice(0, 16);
}

function writeManifest(cssBytes) {
  const contentHash = computeContentHash();
  const manifest = {
    name: 'slightly-ios',
    displayName: 'Slightly iOS',
    version,
    repo,
    branch,
    contentHash,
    cssBytes,
    cdn: {
      css: `https://cdn.jsdelivr.net/gh/${repo}@${branch}/lib/slightly-ios.css`,
      esm: `https://cdn.jsdelivr.net/gh/${repo}@${branch}/lib/slightly-ios.cdn.js`,
      standalone: `https://cdn.jsdelivr.net/gh/${repo}@${branch}/lib/slightly-ios.standalone.js`,
      umd: `https://cdn.jsdelivr.net/gh/${repo}@${branch}/lib/slightly-ios.umd.js`,
      autoload: `https://cdn.jsdelivr.net/gh/${repo}@${branch}/lib/autoload.js`,
      skill: `https://raw.githubusercontent.com/${repo}/${branch}/skills/slightly-ios/SKILL.md`,
      skillComponents: `https://raw.githubusercontent.com/${repo}/${branch}/skills/slightly-ios/references/components.md`,
      skillHigLayouts: `https://raw.githubusercontent.com/${repo}/${branch}/skills/slightly-ios/references/hig-layouts.md`,
      manifest: `https://raw.githubusercontent.com/${repo}/${branch}/lib/manifest.json`,
    },
    components: [
      'ActionSheet',
      'ActionSheetModal',
      'LiquidGlassSurface',
      'ContextMenu',
      'ContextMenuOverlay',
      'Slider',
      'ToggleSwitch',
      'TabBar',
      'Typography',
      'SegmentedControl',
      'Window',
      'Button',
      'Scrollbar',
      'ComboBox',
      'SearchBar',
      'Stepper',
      'PopupButton',
      'Checkbox',
      'RadioButton',
      'RadioGroup',
      'Notification',
      'Spinner',
      'ProgressBar',
      'Tooltip',
      'Popover',
      'Sheet',
      'SheetModal',
      'Alert',
      'AlertModal',
      'ColorScheme',
      'ColorSwatch',
      'TextField',
      'Toolbar',
      'ToolbarButton',
      'ToolbarButtonGroup',
      'ToolbarPopupButton',
      'ToolbarPullDownButton',
      'ToolbarSegmentedControl',
      'Menu',
    ],
    exports: {
      '.': './lib/slightly-ios.js',
      './tokens': './lib/tokens.js',
      './electron': './lib/electron.js',
      './standalone': './lib/slightly-ios.standalone.js',
      './styles.css': './lib/slightly-ios.css',
      './manifest.json': './lib/manifest.json',
    },
  };
  fs.writeFileSync(path.join(libDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
}

async function main() {
  await buildJs();
  const cssBytes = await buildCss();
  buildTypes();
  writeManifest(cssBytes);
  console.log(`Built Slightly iOS v${version} into lib/ (CSS: ${(cssBytes / 1024).toFixed(1)} kB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
