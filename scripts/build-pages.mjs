#!/usr/bin/env node
/**
 * Builds the static Playground & Documentation site into the root `/docs` folder
 * for GitHub Pages (`Settings -> Pages -> Branch: main -> Folder: /docs`).
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');

const configPath = path.join(rootDir, 'slightly-ios.config.json');
const config = fs.existsSync(configPath)
  ? JSON.parse(fs.readFileSync(configPath, 'utf8'))
  : { repo: 'LolZyfurr/Slightly-iOS' };

const [owner = 'LolZyfurr', repoName = 'Slightly-iOS'] = (config.repo || 'LolZyfurr/Slightly-iOS').split('/');
const pagesUrl = `https://${owner.toLowerCase()}.github.io/${repoName}/`;

console.log('Building GitHub Pages static site into docs/...');
execSync('npx vite build --base=./ --outDir=docs --emptyOutDir', {
  cwd: rootDir,
  stdio: 'inherit',
});

// Remove workspace-internal Figma JSON & debug log snapshots from published docs/
const aistudioAssets = path.join(docsDir, 'assets', 'aistudio');
if (fs.existsSync(aistudioAssets)) {
  fs.rmSync(aistudioAssets, { recursive: true, force: true });
}

// Required so GitHub Pages skips Jekyll and serves modern JS/CSS bundles cleanly
fs.writeFileSync(path.join(docsDir, '.nojekyll'), '', 'utf8');

// SPA fallback page for GitHub Pages
const indexHtml = path.join(docsDir, 'index.html');
if (fs.existsSync(indexHtml)) {
  fs.copyFileSync(indexHtml, path.join(docsDir, '404.html'));
}

console.log(`Built GitHub Pages root folder at docs/ (target URL: ${pagesUrl})`);
