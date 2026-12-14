#!/usr/bin/env node
/**
 * Slightly iOS — Auto-Updating AI Agent Skill Sync
 *
 * Pulls the latest SKILL.md, references/components.md, and manifest.json from GitHub `main`
 * (or copies from the local package when offline/in-repo) into AI agent skill directories so
 * every project (old and new) builds with identical, up-to-date Slightly iOS APIs and tokens.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_REPO = 'LolZyfurr/Slightly-iOS';
const DEFAULT_BRANCH = 'main';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

function resolveRepoConfig() {
  const cfgPath = path.join(packageRoot, 'slightly-ios.config.json');
  if (fs.existsSync(cfgPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
      return {
        repo: parsed.repo || DEFAULT_REPO,
        branch: parsed.branch || DEFAULT_BRANCH,
      };
    } catch {}
  }
  return { repo: DEFAULT_REPO, branch: DEFAULT_BRANCH };
}

async function fetchText(url) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

export async function syncSlightlySkill(options = {}) {
  const defaults = resolveRepoConfig();
  const repo = options.repo || defaults.repo;
  const branch = options.branch || defaults.branch;
  const cwd = options.cwd || process.cwd();

  const targetDirs = [];
  if (options.dir) {
    targetDirs.push(path.resolve(cwd, options.dir));
  } else if (options.all) {
    targetDirs.push(
      path.join(cwd, '.skills', 'slightly-ios'),
      path.join(cwd, '.claude', 'skills', 'slightly-ios'),
      path.join(cwd, '.agents', 'skills', 'slightly-ios'),
      path.join(cwd, '.aistudio', 'skills', 'slightly-ios')
    );
  } else {
    // Auto-detect existing agent skill folders, or default to .skills/slightly-ios
    const candidates = [
      path.join(cwd, '.skills'),
      path.join(cwd, '.claude', 'skills'),
      path.join(cwd, '.agents', 'skills'),
      path.join(cwd, '.aistudio', 'skills'),
    ];
    for (const parent of candidates) {
      if (fs.existsSync(parent)) {
        targetDirs.push(path.join(parent, 'slightly-ios'));
      }
    }
    if (targetDirs.length === 0) {
      targetDirs.push(path.join(cwd, '.skills', 'slightly-ios'));
    }
  }

  let skillMd = '';
  let componentsMd = '';
  let higLayoutsMd = '';
  let manifestJson = '';
  let source = 'remote';

  const hasValidRepo = repo && !repo.includes('YOUR_GITHUB_USER');
  if (hasValidRepo && !options.localOnly) {
    try {
      const rawBase = `https://raw.githubusercontent.com/${repo}/${branch}`;
      [skillMd, componentsMd, higLayoutsMd, manifestJson] = await Promise.all([
        fetchText(`${rawBase}/skills/slightly-ios/SKILL.md`),
        fetchText(`${rawBase}/skills/slightly-ios/references/components.md`),
        fetchText(`${rawBase}/skills/slightly-ios/references/hig-layouts.md`),
        fetchText(`${rawBase}/lib/manifest.json`),
      ]);
    } catch {
      source = 'local-fallback';
    }
  } else {
    source = 'local';
  }

  if (!skillMd) {
    skillMd = fs.readFileSync(path.join(packageRoot, 'skills/slightly-ios/SKILL.md'), 'utf8');
    componentsMd = fs.readFileSync(
      path.join(packageRoot, 'skills/slightly-ios/references/components.md'),
      'utf8'
    );
    const localHigPath = path.join(packageRoot, 'skills/slightly-ios/references/hig-layouts.md');
    if (fs.existsSync(localHigPath)) {
      higLayoutsMd = fs.readFileSync(localHigPath, 'utf8');
    }
    const localManifestPath = path.join(packageRoot, 'lib/manifest.json');
    if (fs.existsSync(localManifestPath)) {
      manifestJson = fs.readFileSync(localManifestPath, 'utf8');
    }
  }

  for (const dir of targetDirs) {
    fs.mkdirSync(path.join(dir, 'references'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'SKILL.md'), skillMd, 'utf8');
    fs.writeFileSync(path.join(dir, 'references', 'components.md'), componentsMd, 'utf8');
    if (higLayoutsMd) {
      fs.writeFileSync(path.join(dir, 'references', 'hig-layouts.md'), higLayoutsMd, 'utf8');
    }
    if (manifestJson) {
      fs.writeFileSync(path.join(dir, 'manifest.json'), manifestJson, 'utf8');
    }
  }

  // Also refresh Cursor .mdc rule if .cursor exists or --all passed
  if (options.all || fs.existsSync(path.join(cwd, '.cursor'))) {
    const cursorRulesDir = path.join(cwd, '.cursor', 'rules');
    fs.mkdirSync(cursorRulesDir, { recursive: true });
    const cursorHeader = `---\ndescription: Slightly iOS Design System, Apple HIG layouts & Liquid Glass guidelines (auto-synced)\nglobs: ["**/*.tsx", "**/*.jsx", "**/*.html", "**/*.ts"]\nalwaysApply: true\n---\n\n`;
    const cursorBody = higLayoutsMd ? `${skillMd}\n\n---\n\n${higLayoutsMd}` : skillMd;
    fs.writeFileSync(path.join(cursorRulesDir, 'slightly-ios.mdc'), cursorHeader + cursorBody, 'utf8');
  }

  return { source, repo, branch, targetDirs };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const all = args.includes('--all');
  const localOnly = args.includes('--local');
  const dirIdx = args.indexOf('--dir');
  const dir = dirIdx !== -1 ? args[dirIdx + 1] : undefined;

  syncSlightlySkill({ all, localOnly, dir })
    .then(({ source, targetDirs }) => {
      console.log(`Synced Slightly iOS AI skill (${source}) to:`);
      for (const d of targetDirs) console.log(`  - ${path.relative(process.cwd(), d) || d}`);
    })
    .catch((err) => {
      console.error('Failed to sync Slightly iOS skill:', err.message);
      process.exit(1);
    });
}
