import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import zlib from 'node:zlib';

import {
  cleanupStrayNestedRepoDirs,
  extractZipBuffer,
  findProjectRoot,
  parseGitHubRepoFromRemote,
  syncProjectDirectories,
} from './update-from-zip.mjs';

test('cleanupStrayNestedRepoDirs removes nested project dir containing only .git when root .git exists', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'si-stray-test-'));
  try {
    fs.mkdirSync(path.join(tmp, '.git'), { recursive: true });
    fs.writeFileSync(path.join(tmp, '.git/HEAD'), 'ref: refs/heads/main\n');
    fs.mkdirSync(path.join(tmp, 'slightly-ios-design-system/.git/objects'), { recursive: true });
    fs.writeFileSync(path.join(tmp, 'slightly-ios-design-system/.git/HEAD'), 'ref: refs/heads/main\n');

    const removed = cleanupStrayNestedRepoDirs(tmp);
    assert.deepEqual(removed, ['slightly-ios-design-system']);
    assert.equal(fs.existsSync(path.join(tmp, 'slightly-ios-design-system')), false);
    assert.equal(fs.existsSync(path.join(tmp, '.git/HEAD')), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('syncProjectDirectories never copies nested .git or nested project subfolders from ZIP', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'si-nested-ignore-'));
  try {
    const srcRoot = path.join(tmp, 'src-zip');
    const dstRoot = path.join(tmp, 'local-repo');
    fs.mkdirSync(path.join(srcRoot, 'src'), { recursive: true });
    fs.mkdirSync(path.join(srcRoot, 'slightly-ios-design-system/.git'), { recursive: true });
    fs.mkdirSync(path.join(srcRoot, 'src/.git'), { recursive: true });
    fs.writeFileSync(path.join(srcRoot, 'src/ok.ts'), 'export const ok = 1;\n');
    fs.writeFileSync(path.join(srcRoot, 'slightly-ios-design-system/.git/HEAD'), 'bad');
    fs.writeFileSync(path.join(srcRoot, 'src/.git/HEAD'), 'bad');

    syncProjectDirectories(srcRoot, dstRoot);
    assert.equal(fs.existsSync(path.join(dstRoot, 'src/ok.ts')), true);
    assert.equal(fs.existsSync(path.join(dstRoot, 'slightly-ios-design-system')), false);
    assert.equal(fs.existsSync(path.join(dstRoot, 'src/.git')), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

/**
 * Minimal standard ZIP builder (supports Stored method 0 & Deflate method 8) for unit tests.
 */
function buildTestZip(entries) {
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const rawData = Buffer.from(entry.content || '', 'utf8');
    const deflate = entry.deflate !== false && !entry.name.endsWith('/');
    const method = deflate ? 8 : 0;
    const payload = deflate ? zlib.deflateRawSync(rawData) : rawData;

    const lfh = Buffer.alloc(30);
    lfh.writeUInt32LE(0x04034b50, 0);
    lfh.writeUInt16LE(20, 4);
    lfh.writeUInt16LE(0x0800, 6); // UTF-8
    lfh.writeUInt16LE(method, 8);
    lfh.writeUInt32LE(payload.length, 18);
    lfh.writeUInt32LE(rawData.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);

    localChunks.push(lfh, nameBuf, payload);

    const cdh = Buffer.alloc(46);
    cdh.writeUInt32LE(0x02014b50, 0);
    cdh.writeUInt16LE(0x0314, 4);
    cdh.writeUInt16LE(20, 6);
    cdh.writeUInt16LE(0x0800, 8);
    cdh.writeUInt16LE(method, 10);
    cdh.writeUInt32LE(payload.length, 20);
    cdh.writeUInt32LE(rawData.length, 24);
    cdh.writeUInt16LE(nameBuf.length, 28);
    cdh.writeUInt32LE(offset, 42);

    centralChunks.push(cdh, nameBuf);
    offset += lfh.length + nameBuf.length + payload.length;
  }

  const centralBuf = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt16LE(entries.length, 12);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  // Restore entries count at offset 8 and 10 properly
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);

  return Buffer.concat([...localChunks, centralBuf, eocd]);
}

test('parseGitHubRepoFromRemote handles HTTPS and SSH GitHub URLs', () => {
  assert.equal(parseGitHubRepoFromRemote('https://github.com/octocat/slightly-ios.git'), 'octocat/slightly-ios');
  assert.equal(parseGitHubRepoFromRemote('https://github.com/octocat/slightly-ios'), 'octocat/slightly-ios');
  assert.equal(parseGitHubRepoFromRemote('git@github.com:octocat/slightly-ios.git'), 'octocat/slightly-ios');
  assert.equal(parseGitHubRepoFromRemote('https://gitlab.com/foo/bar.git'), null);
});

test('extractZipBuffer extracts nested & deflated files and unwraps single top-level directory', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'si-zip-test-'));
  try {
    const zipBuf = buildTestZip([
      { name: 'slightly-ios-design-system/', deflate: false },
      { name: 'slightly-ios-design-system/package.json', content: '{"name":"slightly-ios"}' },
      { name: 'slightly-ios-design-system/src/index.ts', content: 'export const ok = true;\n' },
    ]);
    extractZipBuffer(zipBuf, tmp);
    const root = findProjectRoot(tmp);
    assert.equal(root, path.join(tmp, 'slightly-ios-design-system'));
    assert.equal(fs.readFileSync(path.join(root, 'src/index.ts'), 'utf8'), 'export const ok = true;\n');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('extractZipBuffer rejects zip-slip traversal paths', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'si-zip-slip-'));
  try {
    const evilZip = buildTestZip([{ name: '../../evil.txt', content: 'nope' }]);
    assert.throws(() => extractZipBuffer(evilZip, tmp), /Unsafe path detected/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('syncProjectDirectories updates files, removes deleted managed files, and preserves .git and .env', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'si-sync-test-'));
  try {
    const srcRoot = path.join(tmp, 'src-zip');
    const dstRoot = path.join(tmp, 'local-repo');

    // Existing local repo with .git, .env, node_modules, an unchanged file, a modified file, and a removed file
    fs.mkdirSync(path.join(dstRoot, '.git/objects'), { recursive: true });
    fs.mkdirSync(path.join(dstRoot, 'node_modules/pkg'), { recursive: true });
    fs.mkdirSync(path.join(dstRoot, 'src/old'), { recursive: true });
    fs.writeFileSync(path.join(dstRoot, '.git/HEAD'), 'ref: refs/heads/main\n');
    fs.writeFileSync(path.join(dstRoot, '.env'), 'SECRET=keep\n');
    fs.writeFileSync(path.join(dstRoot, 'node_modules/pkg/index.js'), 'module.exports = 1;');
    fs.writeFileSync(path.join(dstRoot, 'src/keep.ts'), 'same');
    fs.writeFileSync(path.join(dstRoot, 'src/update.ts'), 'old');
    fs.writeFileSync(path.join(dstRoot, 'src/old/removed.ts'), 'stale');

    // Downloaded ZIP contents
    fs.mkdirSync(path.join(srcRoot, 'src'), { recursive: true });
    fs.mkdirSync(path.join(srcRoot, '.aistudio/logs'), { recursive: true });
    fs.writeFileSync(path.join(srcRoot, 'src/keep.ts'), 'same');
    fs.writeFileSync(path.join(srcRoot, 'src/update.ts'), 'new');
    fs.writeFileSync(path.join(srcRoot, 'src/added.ts'), 'brand-new');
    fs.writeFileSync(path.join(srcRoot, '.aistudio/logs/ignore.json'), '{}');

    const summary = syncProjectDirectories(srcRoot, dstRoot);
    assert.deepEqual(summary.added, ['src/added.ts']);
    assert.deepEqual(summary.updated, ['src/update.ts']);
    assert.deepEqual(summary.deleted, ['src/old/removed.ts']);
    assert.equal(summary.unchanged, 1);

    assert.equal(fs.readFileSync(path.join(dstRoot, '.git/HEAD'), 'utf8'), 'ref: refs/heads/main\n');
    assert.equal(fs.readFileSync(path.join(dstRoot, '.env'), 'utf8'), 'SECRET=keep\n');
    assert.equal(fs.readFileSync(path.join(dstRoot, 'node_modules/pkg/index.js'), 'utf8'), 'module.exports = 1;');
    assert.equal(fs.readFileSync(path.join(dstRoot, 'src/update.ts'), 'utf8'), 'new');
    assert.equal(fs.readFileSync(path.join(dstRoot, 'src/added.ts'), 'utf8'), 'brand-new');
    assert.equal(fs.existsSync(path.join(dstRoot, 'src/old/removed.ts')), false);
    assert.equal(fs.existsSync(path.join(dstRoot, '.aistudio/logs/ignore.json')), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
