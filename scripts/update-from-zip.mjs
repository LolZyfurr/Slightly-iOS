#!/usr/bin/env node
/**
 * Slightly iOS — Drag-and-Drop ZIP Project Updater (Cross-Platform, Zero PowerShell)
 *
 * Updates a local Slightly iOS git clone directly from an AI Studio (or GitHub) .zip download:
 *   - Extracts the ZIP in pure Node.js (with tar/unzip fallback for ZIP64) — never uses PowerShell.
 *   - Preserves .git/, node_modules/, .env* files, and local repo bindings.
 *   - Removes stale deleted files inside managed source folders while skipping protected directories.
 *   - Auto-rebinds slightly-ios.config.json (using your existing config or git remote origin).
 *   - Re-installs dependencies if package.json changed, rebuilds lib/, runs tests, and offers to commit & push.
 */
import { execSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_ROOT = path.resolve(__dirname, '..');

const PLACEHOLDER_REPO = 'YOUR_GITHUB_USER/slightly-ios';

export const PROTECTED_TOP_LEVEL = new Set([
  '.git',
  'node_modules',
  '.env',
  '.env.local',
  '.env.development.local',
  '.env.production.local',
  '.env.test.local',
  '.playwright-cli',
  '.vscode',
  '.idea',
  'package-lock.json',
  'bun.lock',
  'bun.lockb',
  'yarn.lock',
  'pnpm-lock.yaml',
]);

export const IGNORED_ZIP_PREFIXES = ['.aistudio/', '.git/', 'node_modules/', 'dist/', '.playwright-cli/'];

export const MANAGED_SYNC_DIRS = ['src', 'scripts', 'skills', 'bin', 'lib', 'docs', '.github', 'public'];

export function parseGitHubRepoFromRemote(remoteUrl) {
  if (!remoteUrl || typeof remoteUrl !== 'string') return null;
  const trimmed = remoteUrl.trim();
  const match = trimmed.match(/github\.com[:/]([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?\/?$/i);
  return match ? match[1] : null;
}

function sanitizeZipEntryName(rawName) {
  const normalized = rawName.replace(/\\/g, '/').replace(/^\/+/, '');
  const parts = normalized.split('/').filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.some((p) => p === '..' || p.includes('\0'))) {
    throw new Error(`Unsafe path detected in ZIP archive: ${rawName}`);
  }
  return parts.join('/') + (rawName.endsWith('/') || rawName.endsWith('\\') ? '/' : '');
}

/**
 * Pure Node.js ZIP Central Directory reader (supports Stored method 0 & Deflate method 8).
 * Works across Windows, macOS, and Linux with zero PowerShell or external binaries.
 */
export function parseZipEntries(zipBuffer) {
  const minOffset = Math.max(0, zipBuffer.length - 65557);
  let eocdOffset = -1;
  for (let i = zipBuffer.length - 22; i >= minOffset; i--) {
    if (zipBuffer.readUInt32LE(i) === 0x06054b50) {
      const commentLen = zipBuffer.readUInt16LE(i + 20);
      if (i + 22 + commentLen === zipBuffer.length) {
        eocdOffset = i;
        break;
      }
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Could not find End of Central Directory record (not a valid ZIP file).');
  }

  const totalEntries = zipBuffer.readUInt16LE(eocdOffset + 10);
  const cdSize = zipBuffer.readUInt32LE(eocdOffset + 12);
  const cdOffset = zipBuffer.readUInt32LE(eocdOffset + 16);

  if (totalEntries === 0xffff || cdSize === 0xffffffff || cdOffset === 0xffffffff) {
    throw new Error('ZIP64_ARCHIVE');
  }

  const entries = [];
  let pos = cdOffset;
  const cdEnd = cdOffset + cdSize;

  while (pos < cdEnd) {
    const sig = zipBuffer.readUInt32LE(pos);
    if (sig !== 0x02014b50) {
      throw new Error(`Invalid Central Directory header at byte ${pos}.`);
    }

    const flags = zipBuffer.readUInt16LE(pos + 8);
    const method = zipBuffer.readUInt16LE(pos + 10);
    const compressedSize = zipBuffer.readUInt32LE(pos + 20);
    const uncompressedSize = zipBuffer.readUInt32LE(pos + 24);
    const nameLen = zipBuffer.readUInt16LE(pos + 28);
    const extraLen = zipBuffer.readUInt16LE(pos + 30);
    const commentLen = zipBuffer.readUInt16LE(pos + 32);
    const externalAttrs = zipBuffer.readUInt32LE(pos + 38);
    const localHeaderOffset = zipBuffer.readUInt32LE(pos + 42);

    const nameEncoding = (flags & 0x800) !== 0 ? 'utf8' : 'latin1';
    const rawName = zipBuffer.subarray(pos + 46, pos + 46 + nameLen).toString(nameEncoding);
    const name = sanitizeZipEntryName(rawName);
    pos += 46 + nameLen + extraLen + commentLen;

    if (!name) continue;
    if ((flags & 1) !== 0) {
      throw new Error(`Encrypted ZIP entry is not supported: ${name}`);
    }

    entries.push({
      name,
      isDirectory: name.endsWith('/'),
      method,
      compressedSize,
      uncompressedSize,
      externalAttrs,
      localHeaderOffset,
    });
  }

  return entries;
}

export function extractZipBuffer(zipBuffer, destDir) {
  const entries = parseZipEntries(zipBuffer);
  fs.mkdirSync(destDir, { recursive: true });
  const resolvedDest = path.resolve(destDir);

  for (const entry of entries) {
    const relPath = entry.name.replace(/\/+$/, '');
    if (!relPath) continue;
    const outPath = path.resolve(resolvedDest, relPath);
    if (outPath !== resolvedDest && !outPath.startsWith(resolvedDest + path.sep)) {
      throw new Error(`Zip-slip blocked for entry: ${entry.name}`);
    }

    if (entry.isDirectory) {
      fs.mkdirSync(outPath, { recursive: true });
      continue;
    }

    const lfh = entry.localHeaderOffset;
    if (zipBuffer.readUInt32LE(lfh) !== 0x04034b50) {
      throw new Error(`Invalid local file header for ${entry.name}`);
    }
    const lfNameLen = zipBuffer.readUInt16LE(lfh + 26);
    const lfExtraLen = zipBuffer.readUInt16LE(lfh + 28);
    const dataStart = lfh + 30 + lfNameLen + lfExtraLen;
    const compressedSlice = zipBuffer.subarray(dataStart, dataStart + entry.compressedSize);

    let fileData;
    if (entry.method === 0) {
      fileData = compressedSlice;
    } else if (entry.method === 8) {
      fileData = zlib.inflateRawSync(compressedSlice);
    } else {
      throw new Error(`Unsupported compression method (${entry.method}) for ${entry.name}`);
    }

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fileData);

    const unixMode = (entry.externalAttrs >>> 16) & 0o777;
    if (process.platform !== 'win32' && unixMode !== 0) {
      try {
        fs.chmodSync(outPath, unixMode);
      } catch {}
    }
  }
  return entries.length;
}

function extractZipWithFallback(zipPath, destDir) {
  const buf = fs.readFileSync(zipPath);
  try {
    return extractZipBuffer(buf, destDir);
  } catch (err) {
    // Only fall back to OS tools (tar on Windows 10/11, unzip on POSIX) for ZIP64/exotic methods
    const cmd = process.platform === 'win32' ? 'tar' : 'unzip';
    const args =
      process.platform === 'win32'
        ? ['-xf', zipPath, '-C', destDir]
        : ['-q', '-o', zipPath, '-d', destDir];
    const res = spawnSync(cmd, args, { stdio: 'inherit' });
    if (res.status === 0) {
      return -1;
    }
    throw err;
  }
}

export function findProjectRoot(extractedDir) {
  if (fs.existsSync(path.join(extractedDir, 'package.json'))) {
    return extractedDir;
  }
  const children = fs.readdirSync(extractedDir, { withFileTypes: true }).filter((d) => !d.name.startsWith('__MACOSX'));
  const dirs = children.filter((d) => d.isDirectory());
  if (dirs.length === 1) {
    const candidate = path.join(extractedDir, dirs[0].name);
    if (fs.existsSync(path.join(candidate, 'package.json'))) {
      return candidate;
    }
  }
  throw new Error('Could not find package.json inside the extracted ZIP archive.');
}

function walkFiles(baseDir, currentDir = baseDir, results = []) {
  if (!fs.existsSync(currentDir)) return results;
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const fullPath = path.join(currentDir, entry.name);
    const rel = path.relative(baseDir, fullPath).replace(/\\/g, '/');
    if (entry.isDirectory()) {
      walkFiles(baseDir, fullPath, results);
    } else if (entry.isFile()) {
      results.push(rel);
    }
  }
  return results;
}

const IGNORED_PATH_SEGMENTS = new Set(['.git', 'node_modules', '.aistudio', '.playwright-cli', 'dist', '__MACOSX']);
const STRAY_NESTED_PROJECT_DIRS = new Set(['slightly-ios-design-system', 'Slightly-iOS']);

function shouldIgnoreRelPath(relPath) {
  const segments = relPath.split('/').filter(Boolean);
  if (segments.length === 0) return true;
  const top = segments[0];
  if (PROTECTED_TOP_LEVEL.has(top)) return true;
  if (STRAY_NESTED_PROJECT_DIRS.has(top)) return true;
  if (segments.some((seg) => IGNORED_PATH_SEGMENTS.has(seg))) return true;
  if (relPath.startsWith('.env') || segments[segments.length - 1].startsWith('.env')) return true;
  if (relPath.endsWith('.log')) return true;
  for (const prefix of IGNORED_ZIP_PREFIXES) {
    if (relPath === prefix.slice(0, -1) || relPath.startsWith(prefix)) return true;
  }
  return false;
}

export function cleanupStrayNestedRepoDirs(targetRoot, options = {}) {
  const { dryRun = false } = options;
  const rootGit = path.join(targetRoot, '.git');
  if (!fs.existsSync(rootGit)) return [];

  const removed = [];
  for (const dirName of STRAY_NESTED_PROJECT_DIRS) {
    const nestedDir = path.join(targetRoot, dirName);
    if (!fs.existsSync(nestedDir)) continue;
    try {
      if (!fs.statSync(nestedDir).isDirectory()) continue;
    } catch {
      continue;
    }

    // Only auto-remove if the nested folder contains nothing other than .git / empty dirs (safe!)
    const nonGitFiles = walkFiles(nestedDir).filter((rel) => {
      const segs = rel.split('/');
      return !segs.includes('.git') && !segs.includes('.DS_Store') && segs[segs.length - 1] !== 'Thumbs.db';
    });
    if (nonGitFiles.length === 0) {
      removed.push(dirName);
      if (!dryRun) {
        fs.rmSync(nestedDir, { recursive: true, force: true });
      }
    }
  }
  return removed;
}

function removeEmptyDirs(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      removeEmptyDirs(path.join(dirPath, entry.name));
    }
  }
  if (fs.readdirSync(dirPath).length === 0) {
    fs.rmdirSync(dirPath);
  }
}

export function syncProjectDirectories(sourceRoot, targetRoot, options = {}) {
  const { dryRun = false } = options;
  const sourceFiles = walkFiles(sourceRoot).filter((rel) => !shouldIgnoreRelPath(rel));
  const sourceSet = new Set(sourceFiles);

  const summary = {
    added: [],
    updated: [],
    unchanged: 0,
    deleted: [],
  };

  for (const rel of sourceFiles) {
    const srcFile = path.join(sourceRoot, rel);
    const dstFile = path.join(targetRoot, rel);
    const srcBuf = fs.readFileSync(srcFile);

    if (!fs.existsSync(dstFile)) {
      summary.added.push(rel);
      if (!dryRun) {
        fs.mkdirSync(path.dirname(dstFile), { recursive: true });
        fs.writeFileSync(dstFile, srcBuf);
      }
    } else {
      const dstBuf = fs.readFileSync(dstFile);
      if (Buffer.compare(srcBuf, dstBuf) !== 0) {
        summary.updated.push(rel);
        if (!dryRun) {
          fs.mkdirSync(path.dirname(dstFile), { recursive: true });
          fs.writeFileSync(dstFile, srcBuf);
        }
      } else {
        summary.unchanged += 1;
      }
    }
  }

  // Prune removed files inside managed directories only (never touching .git, node_modules, .env*, or custom user folders)
  for (const managedDir of MANAGED_SYNC_DIRS) {
    const targetManaged = path.join(targetRoot, managedDir);
    if (!fs.existsSync(targetManaged)) continue;
    const existingFiles = walkFiles(targetRoot, targetManaged);
    for (const rel of existingFiles) {
      if (shouldIgnoreRelPath(rel)) continue;
      if (!sourceSet.has(rel)) {
        summary.deleted.push(rel);
        if (!dryRun) {
          fs.rmSync(path.join(targetRoot, rel), { force: true });
        }
      }
    }
    if (!dryRun) {
      removeEmptyDirs(targetManaged);
    }
  }

  if (!dryRun && process.platform !== 'win32') {
    for (const execRel of ['update-from-zip.sh', 'bin/slightly-ios.mjs', 'scripts/update-from-zip.mjs', 'scripts/configure-repo.mjs', 'scripts/sync-skill.mjs', 'scripts/build-lib.mjs']) {
      const p = path.join(targetRoot, execRel);
      if (fs.existsSync(p)) {
        try {
          fs.chmodSync(p, 0o755);
        } catch {}
      }
    }
  }

  return summary;
}

function zipContainsProjectQuick(zipPath) {
  try {
    const stat = fs.statSync(zipPath);
    if (!stat.isFile() || stat.size < 22 || stat.size > 150 * 1024 * 1024) return false;
    const entries = parseZipEntries(fs.readFileSync(zipPath));
    return entries.some(
      (e) =>
        e.name === 'package.json' ||
        e.name.endsWith('/package.json') ||
        e.name.includes('src/design-system/')
    );
  } catch {
    return false;
  }
}

function findLatestDownloadZip() {
  const downloadsDir = path.join(os.homedir(), 'Downloads');
  if (!fs.existsSync(downloadsDir)) return null;

  const candidates = fs
    .readdirSync(downloadsDir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.toLowerCase().endsWith('.zip'))
    .map((d) => {
      const fullPath = path.join(downloadsDir, d.name);
      const stat = fs.statSync(fullPath);
      const lower = d.name.toLowerCase();
      const nameScore =
        lower.includes('slightly') || lower.includes('ios') || lower.includes('nox') ? 1 : 0;
      return { fullPath, name: d.name, mtimeMs: stat.mtimeMs, nameScore };
    })
    .sort((a, b) => b.nameScore - a.nameScore || b.mtimeMs - a.mtimeMs);

  for (const cand of candidates.slice(0, 12)) {
    if (zipContainsProjectQuick(cand.fullPath)) {
      return cand;
    }
  }
  return null;
}

function askQuestion(promptText) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(promptText, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function readJsonSafe(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function getGitRemoteOrigin(rootDir) {
  try {
    return execSync('git remote get-url origin', { cwd: rootDir, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString('utf8')
      .trim();
  } catch {
    return null;
  }
}

function getGitBranch(rootDir) {
  try {
    const branch = execSync('git rev-parse --abbrev-ref HEAD', {
      cwd: rootDir,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString('utf8')
      .trim();
    return branch && branch !== 'HEAD' ? branch : null;
  } catch {
    return null;
  }
}

async function resolveZipInput(rawArg, assumeYes) {
  const cleaned = rawArg ? rawArg.replace(/^["']|["']$/g, '').trim() : '';
  if (cleaned) {
    const resolved = path.resolve(cleaned);
    if (!fs.existsSync(resolved)) {
      throw new Error(`ZIP file not found: ${resolved}`);
    }
    return resolved;
  }

  const latest = findLatestDownloadZip();
  if (latest) {
    const when = new Date(latest.mtimeMs).toLocaleString();
    console.log(`Found latest project ZIP in Downloads:\n  ${latest.fullPath} (${when})`);
    if (assumeYes || !process.stdin.isTTY) {
      return latest.fullPath;
    }
    const answer = await askQuestion('Use this ZIP to update Slightly iOS? [Y/n] (or paste another .zip path): ');
    if (!answer || /^y(es)?$/i.test(answer)) {
      return latest.fullPath;
    }
    if (!/^n(o)?$/i.test(answer)) {
      const customPath = path.resolve(answer.replace(/^["']|["']$/g, '').trim());
      if (!fs.existsSync(customPath)) throw new Error(`ZIP file not found: ${customPath}`);
      return customPath;
    }
    throw new Error('Cancelled by user.');
  }

  if (!process.stdin.isTTY) {
    throw new Error('No ZIP file provided. Drag and drop a .zip onto update-from-zip.bat (or pass its path).');
  }
  const entered = await askQuestion('Drag a .zip file onto this window (or paste its path) and press Enter: ');
  const resolved = path.resolve(entered.replace(/^["']|["']$/g, '').trim());
  if (!entered || !fs.existsSync(resolved)) {
    throw new Error(`ZIP file not found: ${resolved || '(empty)'}`);
  }
  return resolved;
}

export async function main(argv = process.argv.slice(2), rootDir = DEFAULT_ROOT) {
  const flags = new Set(argv.filter((a) => a.startsWith('--')));
  const positional = argv.filter((a) => !a.startsWith('--'));

  const dryRun = flags.has('--dry-run');
  const skipInstall = flags.has('--skip-install');
  const skipTest = flags.has('--skip-test');
  const forcePush = flags.has('--push');
  const noPush = flags.has('--no-push');
  const assumeYes = flags.has('--yes') || flags.has('-y');

  console.log('===============================================');
  console.log('  Slightly iOS — ZIP Project Updater');
  console.log('===============================================\n');

  const zipPath = await resolveZipInput(positional[0], assumeYes);
  console.log(`Source ZIP : ${zipPath}`);
  console.log(`Target Repo: ${rootDir}\n`);

  // Capture local repo config + git remote BEFORE syncing
  const localConfig = readJsonSafe(path.join(rootDir, 'slightly-ios.config.json'));
  const localPkgBefore = readJsonSafe(path.join(rootDir, 'package.json'));
  const originUrl = getGitRemoteOrigin(rootDir);
  const originRepo = parseGitHubRepoFromRemote(originUrl);
  const gitBranch = getGitBranch(rootDir);

  let preservedRepo =
    localConfig?.repo && localConfig.repo !== PLACEHOLDER_REPO ? localConfig.repo : originRepo;
  const preservedBranch = localConfig?.branch || gitBranch || 'main';

  const hasRootGit = fs.existsSync(path.join(rootDir, '.git'));
  if (hasRootGit && originUrl && !dryRun) {
    try {
      const dirtyBefore = execSync('git status --porcelain', { cwd: rootDir }).toString('utf8').trim();
      execSync(`git fetch origin ${preservedBranch} --quiet`, { cwd: rootDir, stdio: 'ignore' });
      const behindCount = Number(
        execSync(`git rev-list --count HEAD..origin/${preservedBranch}`, {
          cwd: rootDir,
          stdio: ['ignore', 'pipe', 'ignore'],
        })
          .toString('utf8')
          .trim() || '0'
      );
      if (behindCount > 0 && !dirtyBefore) {
        console.log(`Syncing ${behindCount} newer commit(s) from origin/${preservedBranch}...`);
        execSync(`git pull --ff-only origin ${preservedBranch}`, { cwd: rootDir, stdio: 'inherit' });
      }
    } catch {}
  }

  const tmpExtractDir = fs.mkdtempSync(path.join(os.tmpdir(), 'slightly-ios-zip-'));
  try {
    console.log('1/5 Extracting ZIP archive (preserving .git, node_modules, .env)...');
    extractZipWithFallback(zipPath, tmpExtractDir);
    const sourceRoot = findProjectRoot(tmpExtractDir);

    if (!fs.existsSync(path.join(sourceRoot, 'src', 'design-system'))) {
      throw new Error('The ZIP does not appear to be a Slightly iOS project (missing src/design-system).');
    }

    console.log('2/5 Syncing project files...');
    const summary = syncProjectDirectories(sourceRoot, rootDir, { dryRun });
    const cleanedDirs = cleanupStrayNestedRepoDirs(rootDir, { dryRun });
    console.log(
      `    Added: ${summary.added.length}, Updated: ${summary.updated.length}, Deleted: ${summary.deleted.length}, Unchanged: ${summary.unchanged}`
    );
    if (cleanedDirs.length > 0) {
      console.log(`    Cleaned stray nested folder(s): ${cleanedDirs.join(', ')}`);
    }

    if (dryRun) {
      console.log('\n[dry-run] No files modified.');
      return;
    }

    // Re-check package.json for dependency changes
    const localPkgAfter = readJsonSafe(path.join(rootDir, 'package.json'));
    const depsChanged =
      JSON.stringify(localPkgBefore?.dependencies || {}) !== JSON.stringify(localPkgAfter?.dependencies || {}) ||
      JSON.stringify(localPkgBefore?.devDependencies || {}) !== JSON.stringify(localPkgAfter?.devDependencies || {});
    const needsInstall = !fs.existsSync(path.join(rootDir, 'node_modules')) || depsChanged;

    if (!skipInstall && needsInstall) {
      console.log('3/5 Dependencies changed — running npm install...');
      execSync('npm install', { cwd: rootDir, stdio: 'inherit' });
    } else {
      console.log('3/5 Dependencies unchanged — skipping npm install.');
    }

    // Re-apply GitHub repository binding if known, then rebuild lib/ & docs/
    const updatedConfig = readJsonSafe(path.join(rootDir, 'slightly-ios.config.json'));
    if (preservedRepo && preservedRepo !== PLACEHOLDER_REPO) {
      console.log(`4/5 Re-applying GitHub repo binding (${preservedRepo}#${preservedBranch}) & rebuilding lib/ + docs/...`);
      execSync(`node scripts/configure-repo.mjs ${preservedRepo} ${preservedBranch}`, {
        cwd: rootDir,
        stdio: 'inherit',
      });
    } else if (updatedConfig?.repo && updatedConfig.repo !== PLACEHOLDER_REPO) {
      console.log(`4/5 Rebuilding lib/ and GitHub Pages docs/ for ${updatedConfig.repo}...`);
      execSync('npm run build:lib', { cwd: rootDir, stdio: 'inherit' });
      execSync('npm run build:pages', { cwd: rootDir, stdio: 'inherit' });
    } else {
      console.log('4/5 Rebuilding lib/ and GitHub Pages docs/...');
      execSync('npm run build:lib', { cwd: rootDir, stdio: 'inherit' });
      execSync('npm run build:pages', { cwd: rootDir, stdio: 'inherit' });
    }

    if (!skipTest) {
      console.log('5/5 Running design system tests...');
      execSync('npm test', { cwd: rootDir, stdio: 'inherit' });
    } else {
      console.log('5/5 Skipped tests (--skip-test).');
    }

    // Check Git status & offer commit/push
    if (fs.existsSync(path.join(rootDir, '.git'))) {
      const statusOut = execSync('git status --short', { cwd: rootDir }).toString('utf8').trim();
      console.log('\nGit Status:');
      if (!statusOut) {
        console.log('  Working tree clean — already matches your ZIP.');
      } else {
        const lines = statusOut.split(/\r?\n/);
        for (const line of lines.slice(0, 20)) console.log(`  ${line}`);
        if (lines.length > 20) console.log(`  ...and ${lines.length - 20} more files`);

        if (!noPush) {
          let doCommitPush = forcePush;
          if (!doCommitPush && process.stdin.isTTY) {
            const label = originUrl ? `origin (${preservedBranch})` : 'local git';
            const ans = await askQuestion(`\nCommit & ${originUrl ? 'push to ' + label : 'commit locally'}? [Y/n] `);
            doCommitPush = !ans || /^y(es)?$/i.test(ans);
          }

          if (doCommitPush) {
            execSync('git add -A', { cwd: rootDir, stdio: 'inherit' });
            execSync('git commit -m "chore: update Slightly iOS from AI Studio ZIP"', {
              cwd: rootDir,
              stdio: 'inherit',
            });
            if (originUrl) {
              try {
                execSync('git push', { cwd: rootDir, stdio: 'inherit' });
              } catch {
                console.log(`\nRemote origin/${preservedBranch} has new commits — rebasing automatically and retrying push...`);
                execSync(`git pull --rebase -X ours origin ${preservedBranch}`, { cwd: rootDir, stdio: 'inherit' });
                execSync('git push', { cwd: rootDir, stdio: 'inherit' });
              }
              console.log('\nPushed to GitHub! GitHub Actions + jsDelivr purge will refresh all connected apps automatically.');
            } else {
              console.log('\nCommitted locally. Add a remote with "git remote add origin <url>" and run "git push -u origin main".');
            }
          }
        }
      }
    } else {
      console.log('\nUpdate complete! (This folder is not a .git repository yet — initialize git whenever ready.)');
    }
  } finally {
    fs.rmSync(tmpExtractDir, { recursive: true, force: true });
  }
}

const isEntryPoint =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isEntryPoint) {
  main().catch((err) => {
    console.error(`\n[Error] ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  });
}
