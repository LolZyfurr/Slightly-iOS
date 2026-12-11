#!/usr/bin/env node
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const inputRepo = process.argv[2]?.trim();
const inputBranch = process.argv[3]?.trim() || 'main';

if (!inputRepo || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(inputRepo)) {
  console.error('Usage: npm run configure:repo -- <github-owner>/<repo-name> [branch]');
  console.error('Example: npm run configure:repo -- acme/slightly-ios main');
  process.exit(1);
}

const configPath = path.join(rootDir, 'slightly-ios.config.json');
const currentConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const prevRepo = currentConfig.repo || 'YOUR_GITHUB_USER/slightly-ios';

currentConfig.repo = inputRepo;
currentConfig.branch = inputBranch;
fs.writeFileSync(configPath, JSON.stringify(currentConfig, null, 2) + '\n', 'utf8');

const [prevOwner = 'YOUR_GITHUB_USER', prevName = 'slightly-ios'] = prevRepo.split('/');
const prevPagesHost = `https://${prevOwner.toLowerCase()}.github.io/${prevName}`;
const [nextOwner, nextName] = inputRepo.split('/');
const nextPagesHost = `https://${nextOwner.toLowerCase()}.github.io/${nextName}`;

const filesToUpdate = [
  'package.json',
  'README.md',
  'SETUP.md',
  'src/design-system/standalone.ts',
  'skills/slightly-ios/SKILL.md',
  'skills/slightly-ios/references/components.md',
  'scripts/sync-skill.mjs',
  'bin/slightly-ios.mjs',
  '.github/workflows/build-and-purge.yml',
];

for (const relPath of filesToUpdate) {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath)) continue;
  const content = fs.readFileSync(fullPath, 'utf8');
  const updated = content
    .replaceAll(prevRepo, inputRepo)
    .replaceAll('YOUR_GITHUB_USER/slightly-ios', inputRepo)
    .replaceAll(prevPagesHost, nextPagesHost)
    .replaceAll('https://lolzyfurr.github.io/Slightly-iOS', nextPagesHost);
  if (updated !== content) {
    fs.writeFileSync(fullPath, updated, 'utf8');
    console.log(`Updated ${relPath}`);
  }
}

console.log(`Configured Slightly iOS for github:${inputRepo}#${inputBranch}`);
console.log('Rebuilding lib/ bundles and manifest...');
execSync('node scripts/build-lib.mjs', { cwd: rootDir, stdio: 'inherit' });
console.log('Rebuilding GitHub Pages docs/ folder...');
execSync('node scripts/build-pages.mjs', { cwd: rootDir, stdio: 'inherit' });

