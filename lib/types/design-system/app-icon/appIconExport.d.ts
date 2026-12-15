/**
 * Slightly iOS App Icon Exporter & Zero-Dependency Electron Icon Packager
 *
 * Rasterizes crisp 16px..1024px PNG icons directly in the browser from the master HIG SVG
 * and packages them into a deterministic uncompressed ZIP archive (`build/icon.png`,
 * `build/icon.iconset/`, `build/icons/{size}x{size}.png`, `build/ios/`, and `electron-builder.icon.json`).
 */
import { type AppIconConfig } from './appIconTokens';
export interface ZipEntryInput {
    name: string;
    data: Uint8Array;
}
export declare function crc32(bytes: Uint8Array): number;
/**
 * Pure TypeScript Store-mode (uncompressed) ZIP writer.
 * Safe in both Node.js unit tests and browsers with zero external runtime dependencies.
 */
export declare function createStoreZip(entries: readonly ZipEntryInput[]): Uint8Array;
export declare function buildElectronIconConfigJson(appName: string): string;
/**
 * Browser-only rasterizer converting the Apple HIG SVG into a crisp PNG Uint8Array.
 */
export declare function renderAppIconPngBytes(config: AppIconConfig, size: number, frameOverride?: AppIconConfig['frame']): Promise<Uint8Array>;
export declare function triggerBlobDownload(blob: Blob, filename: string): void;
export declare function downloadAppIconSvg(config: AppIconConfig): Promise<void>;
export declare function downloadAppIconPng(config: AppIconConfig, size?: number): Promise<void>;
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
export declare function downloadElectronIconPackZip(config: AppIconConfig): Promise<number>;
