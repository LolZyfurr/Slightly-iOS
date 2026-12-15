/**
 * Slightly iOS App Icon Exporter & Zero-Dependency Electron Icon Packager
 *
 * Rasterizes crisp 16px..1024px PNG icons directly in the browser from the master HIG SVG
 * and packages them into a deterministic uncompressed ZIP archive (`build/icon.png`,
 * `build/icon.iconset/`, `build/icons/{size}x{size}.png`, `build/ios/`, and `electron-builder.icon.json`).
 */

import {
  APP_ICON_ELECTRON_SIZES,
  APP_ICON_ICONSET_ENTRIES,
  generateAppIconSvg,
  type AppIconConfig,
} from './appIconTokens';

export interface ZipEntryInput {
  name: string;
  data: Uint8Array;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/**
 * Pure TypeScript Store-mode (uncompressed) ZIP writer.
 * Safe in both Node.js unit tests and browsers with zero external runtime dependencies.
 */
export function createStoreZip(entries: readonly ZipEntryInput[]): Uint8Array {
  const encoder = new TextEncoder();
  const localChunks: Uint8Array[] = [];
  const centralChunks: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const data = entry.data;
    const checksum = crc32(data);

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true); // version needed
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // compression method: 0 (store)
    lv.setUint16(10, 0, true); // mod time
    lv.setUint16(12, 0, true); // mod date
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localChunks.push(localHeader, data);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, checksum, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralChunks.push(centralHeader);
    offset += localHeader.length + data.length;
  }

  let centralSize = 0;
  for (const c of centralChunks) centralSize += c.length;

  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalSize = offset + centralSize + eocd.length;
  const output = new Uint8Array(totalSize);
  let cursor = 0;
  for (const chunk of localChunks) {
    output.set(chunk, cursor);
    cursor += chunk.length;
  }
  for (const chunk of centralChunks) {
    output.set(chunk, cursor);
    cursor += chunk.length;
  }
  output.set(eocd, cursor);
  return output;
}

export function buildElectronIconConfigJson(appName: string): string {
  const safeName = appName.trim() || 'Slightly Studio';
  return JSON.stringify(
    {
      productName: safeName,
      directories: {
        buildResources: 'build',
      },
      mac: {
        icon: 'build/icon.icns',
        category: 'public.app-category.developer-tools',
      },
      win: {
        icon: 'build/icons/256x256.png',
      },
      linux: {
        icon: 'build/icons',
      },
    },
    null,
    2
  );
}

/**
 * Browser-only rasterizer converting the Apple HIG SVG into a crisp PNG Uint8Array.
 */
export async function renderAppIconPngBytes(
  config: AppIconConfig,
  size: number,
  frameOverride?: AppIconConfig['frame']
): Promise<Uint8Array> {
  if (typeof document === 'undefined') {
    throw new Error('renderAppIconPngBytes() requires a browser DOM canvas.');
  }

  const effectiveConfig: AppIconConfig = frameOverride
    ? { ...config, frame: frameOverride, showGrid: false }
    : { ...config, showGrid: false };

  const svgText = generateAppIconSvg(effectiveConfig, {
    includeGrid: false,
    renderSize: size,
    idPrefix: `si-export-${size}`,
  });

  const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to load SVG into canvas for PNG export.'));
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D canvas context.');
    }
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Canvas failed to serialize PNG blob.'));
      }, 'image/png');
    });

    const buf = await pngBlob.arrayBuffer();
    return new Uint8Array(buf);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof document === 'undefined') return;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadAppIconSvg(config: AppIconConfig): Promise<void> {
  const svg = generateAppIconSvg(config, { includeGrid: false, renderSize: 1024 });
  const slug = (config.appName || 'app-icon')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'app-icon';
  triggerBlobDownload(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${slug}-1024.svg`);
}

export async function downloadAppIconPng(config: AppIconConfig, size = 1024): Promise<void> {
  const bytes = await renderAppIconPngBytes(config, size);
  const slug = (config.appName || 'app-icon')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'app-icon';
  triggerBlobDownload(
    new Blob([new Uint8Array(bytes)], { type: 'image/png' }),
    `${slug}-${config.frame}-${size}.png`
  );
}

/**
 * Generates and downloads a complete Electron + macOS/iOS HIG Asset ZIP pack containing:
 * - build/icon.png (1024x1024 master PNG)
 * - build/icon.svg (1024x1024 vector source)
 * - build/icons/{16..1024}x{16..1024}.png
 * - build/icon.iconset/icon_*.png (ready for `iconutil -c icns build/icon.iconset -o build/icon.icns`)
 * - build/ios/AppIcon-1024x1024.png (full-bleed unmasked iOS Xcode catalog PNG)
 * - electron-builder.icon.json
 * - README-ICONS.txt
 */
export async function downloadElectronIconPackZip(config: AppIconConfig): Promise<number> {
  const encoder = new TextEncoder();
  const pngBySize = new Map<number, Uint8Array>();

  for (const size of APP_ICON_ELECTRON_SIZES) {
    const bytes = await renderAppIconPngBytes(config, size);
    pngBySize.set(size, bytes);
  }

  const iosUnmaskedBytes = await renderAppIconPngBytes(config, 1024, 'ios-unmasked');
  const svgMaster = generateAppIconSvg(config, { includeGrid: false, renderSize: 1024 });
  const readmeText = [
    `${config.appName || 'Slightly App'} — Apple HIG & Electron App Icon Pack`,
    `================================================================`,
    ``,
    `Included assets:`,
    `- build/icon.png                1024x1024 master Electron icon (${config.frame})`,
    `- build/icon.svg                Scalable vector master (1024x1024 viewBox)`,
    `- build/icons/*.png             Multi-size Linux/Windows icon set (16px..1024px)`,
    `- build/icon.iconset/*.png      Apple .iconset ladder (@1x and @2x)`,
    `- build/ios/AppIcon-1024x1024.png  Unmasked full-bleed square for Xcode Asset Catalogs`,
    `- electron-builder.icon.json    Drop-in electron-builder icon snippet`,
    ``,
    `Create macOS .icns on macOS:`,
    `  iconutil -c icns build/icon.iconset -o build/icon.icns`,
  ].join('\n');

  const entries: ZipEntryInput[] = [
    {
      name: 'build/icon.png',
      data: pngBySize.get(1024)!,
    },
    {
      name: 'build/icon.svg',
      data: encoder.encode(svgMaster),
    },
    {
      name: 'build/ios/AppIcon-1024x1024.png',
      data: iosUnmaskedBytes,
    },
    {
      name: 'electron-builder.icon.json',
      data: encoder.encode(buildElectronIconConfigJson(config.appName)),
    },
    {
      name: 'README-ICONS.txt',
      data: encoder.encode(readmeText),
    },
  ];

  for (const size of APP_ICON_ELECTRON_SIZES) {
    entries.push({
      name: `build/icons/${size}x${size}.png`,
      data: pngBySize.get(size)!,
    });
  }

  for (const entry of APP_ICON_ICONSET_ENTRIES) {
    entries.push({
      name: `build/icon.iconset/${entry.filename}`,
      data: pngBySize.get(entry.size)!,
    });
  }

  const zipBytes = createStoreZip(entries);
  const slug = (config.appName || 'slightly-app')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'slightly-app';

  triggerBlobDownload(
    new Blob([new Uint8Array(zipBytes)], { type: 'application/zip' }),
    `${slug}-electron-icons.zip`
  );
  return entries.length;
}
