#!/usr/bin/env node
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { syncSlightlySkill } from '../scripts/sync-skill.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');

function readLocalManifest() {
  const manifestPath = path.join(pkgRoot, 'lib', 'manifest.json');
  if (!fs.existsSync(manifestPath)) return null;
  return JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
}

async function cmdCheck() {
  const local = readLocalManifest();
  if (!local) {
    console.error('lib/manifest.json not found. Run `npm run build:lib` first.');
    process.exit(1);
  }
  console.log(`Local Slightly iOS: v${local.version} (${local.repo}#${local.branch})`);
  if (local.repo.includes('YOUR_GITHUB_USER')) {
    console.log('Repo placeholder not configured yet. Run: npm run configure:repo -- <owner>/<repo>');
    return;
  }
  try {
    const res = await fetch(local.cdn.manifest, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const remote = await res.json();
    const remoteSig = remote.contentHash || remote.builtAt || 'unknown';
    const localSig = local.contentHash || local.builtAt || 'unknown';
    console.log(`Remote GitHub main: v${remote.version} (${remoteSig})`);
    if (remoteSig !== localSig || remote.version !== local.version) {
      console.log('Update available! Run `npx slightly-ios update` to sync code & AI skill.');
    } else {
      console.log('You are up to date with GitHub main.');
    }
  } catch (err) {
    console.log(`Could not reach GitHub (${err.message}).`);
  }
}

async function cmdUpdate() {
  const local = readLocalManifest();
  const repo = local?.repo || 'LolZyfurr/Slightly-iOS';
  const branch = local?.branch || 'main';
  if (!repo.includes('YOUR_GITHUB_USER')) {
    console.log(`Updating slightly-ios from github:${repo}#${branch}...`);
    execSync(`npm install github:${repo}#${branch}`, { stdio: 'inherit' });
  }
  const result = await syncSlightlySkill({
    all: process.argv.includes('--all'),
    repo,
    branch,
  });
  console.log(`Skill synced (${result.source}) to ${result.targetDirs.length} location(s).`);
}

async function cmdSyncSkill() {
  const args = process.argv.slice(3);
  const all = args.includes('--all');
  const localOnly = args.includes('--local');
  const dirIdx = args.indexOf('--dir');
  const dir = dirIdx !== -1 ? args[dirIdx + 1] : undefined;
  const result = await syncSlightlySkill({ all, localOnly, dir });
  console.log(`Slightly iOS AI skill synced (${result.source}):`);
  for (const d of result.targetDirs) console.log(`  - ${d}`);
}

function cmdHelp() {
  console.log(`Slightly iOS CLI

Usage:
  slightly-ios sync-skill [--all | --dir <path> | --local]  Install/update the AI agent skill
  slightly-ios update [--all]                               Update slightly-ios from GitHub & sync skill
  slightly-ios check                                        Check local vs. GitHub main version
`);
}

const subcommand = process.argv[2];
if (subcommand === 'sync-skill' || subcommand === 'init-skill') {
  cmdSyncSkill().catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else if (subcommand === 'update') {
  cmdUpdate().catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else if (subcommand === 'check') {
  cmdCheck().catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else {
  cmdHelp();
}
