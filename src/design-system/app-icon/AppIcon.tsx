import { useId } from 'react';
import {
  APP_ICON_DIMENSIONS,
  APP_ICON_PRESETS,
  FIGMA_APP_ICON_DEFAULTS,
  buildAppleSquirclePath,
  clampIconDimension,
  clampImageScale,
  clampSpecularIntensity,
  renderIconSymbolMarkup,
  resolveAppIconBounds,
  resolveAppIconPalette,
  type AppIconAppearance,
  type AppIconConfig,
  type AppIconForegroundKind,
  type AppIconFrame,
  type AppIconPresetId,
  type AppIconSymbolName,
} from './appIconTokens';

export interface AppIconProps {
  appName?: string;
  appearance?: AppIconAppearance;
  frame?: AppIconFrame;
  preset?: AppIconPresetId;
  backgroundTop?: string;
  backgroundBottom?: string;
  accentColor?: string;
  foregroundColor?: string;
  foregroundKind?: AppIconForegroundKind;
  symbol?: AppIconSymbolName;
  monogram?: string;
  customImageUrl?: string;
  imageScale?: number;
  glassRim?: boolean;
  specularIntensity?: number;
  foregroundShadow?: boolean;
  showGrid?: boolean;
  size?: number;
  className?: string;
  ariaLabel?: string;
}

/**
 * Slightly iOS App Icon — Apple HIG 1024×1024 Master & Electron Dock Icon Renderer.
 *
 * Follows https://developer.apple.com/design/human-interface-guidelines/app-icons:
 * - Continuous 22.5% squircle curvature
 * - macOS / Electron Dock 824×824 frame centered with 100px safe margin & downward drop shadow
 * - iOS full-bleed masked & unmasked Xcode catalog outputs
 * - Default, Dark, Tinted, and Clear Liquid Glass appearances
 */
export function AppIcon({
  appName = FIGMA_APP_ICON_DEFAULTS.appName,
  appearance = FIGMA_APP_ICON_DEFAULTS.appearance,
  frame = FIGMA_APP_ICON_DEFAULTS.frame,
  preset = FIGMA_APP_ICON_DEFAULTS.preset,
  backgroundTop,
  backgroundBottom,
  accentColor,
  foregroundColor,
  foregroundKind = FIGMA_APP_ICON_DEFAULTS.foregroundKind,
  symbol = FIGMA_APP_ICON_DEFAULTS.symbol,
  monogram = FIGMA_APP_ICON_DEFAULTS.monogram,
  customImageUrl = FIGMA_APP_ICON_DEFAULTS.customImageUrl,
  imageScale = FIGMA_APP_ICON_DEFAULTS.imageScale,
  glassRim = FIGMA_APP_ICON_DEFAULTS.glassRim,
  specularIntensity = FIGMA_APP_ICON_DEFAULTS.specularIntensity,
  foregroundShadow = FIGMA_APP_ICON_DEFAULTS.foregroundShadow,
  showGrid = FIGMA_APP_ICON_DEFAULTS.showGrid,
  size = 128,
  className,
  ariaLabel,
}: AppIconProps) {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const presetSpec = preset !== 'custom' ? APP_ICON_PRESETS[preset] : undefined;

  const resolvedConfig: AppIconConfig = {
    appName,
    appearance,
    frame,
    preset,
    backgroundTop: backgroundTop ?? presetSpec?.backgroundTop ?? FIGMA_APP_ICON_DEFAULTS.backgroundTop,
    backgroundBottom:
      backgroundBottom ?? presetSpec?.backgroundBottom ?? FIGMA_APP_ICON_DEFAULTS.backgroundBottom,
    accentColor: accentColor ?? presetSpec?.accentColor ?? FIGMA_APP_ICON_DEFAULTS.accentColor,
    foregroundColor:
      foregroundColor ?? presetSpec?.foregroundColor ?? FIGMA_APP_ICON_DEFAULTS.foregroundColor,
    foregroundKind,
    symbol,
    monogram,
    customImageUrl,
    imageScale: clampImageScale(imageScale),
    glassRim,
    specularIntensity: clampSpecularIntensity(specularIntensity),
    foregroundShadow,
    showGrid,
  };

  const px = clampIconDimension(size);
  const bounds = resolveAppIconBounds(resolvedConfig.frame);
  const palette = resolveAppIconPalette(resolvedConfig);
  const ratio = bounds.isUnmasked ? 0 : APP_ICON_DIMENSIONS.squircleCornerRatio;
  const clipPathD = buildAppleSquirclePath(bounds.x, bounds.y, bounds.size, ratio);
  const rimInset = bounds.isUnmasked ? 1.5 : 2;
  const rimPathD = buildAppleSquirclePath(
    bounds.x + rimInset,
    bounds.y + rimInset,
    bounds.size - rimInset * 2,
    bounds.isUnmasked ? 0 : ratio
  );

  const bgGradId = `si-icon-bg-${reactId}`;
  const radialId = `si-icon-rad-${reactId}`;
  const rimGradId = `si-icon-rim-${reactId}`;
  const clipId = `si-icon-clip-${reactId}`;
  const dockShadowId = `si-icon-dock-${reactId}`;
  const fgShadowId = `si-icon-fg-${reactId}`;

  const cx = 512;
  const cy = 512;
  const iconSize = bounds.size;
  const glyphBoxSize = iconSize * 0.52;
  const glyphScale = glyphBoxSize / 24;
  const glyphX = cx - glyphBoxSize / 2;
  const glyphY = cy - glyphBoxSize / 2;

  const monogramText = (resolvedConfig.monogram || 'Si').trim().slice(0, 3) || 'Si';
  const monogramFontSize =
    monogramText.length <= 1
      ? iconSize * 0.44
      : monogramText.length === 2
        ? iconSize * 0.36
        : iconSize * 0.27;

  const imgBox = iconSize * resolvedConfig.imageScale;
  const imgX = cx - imgBox / 2;
  const imgY = cy - imgBox / 2;

  return (
    <div
      data-testid="slightly-ios-app-icon"
      data-appearance={resolvedConfig.appearance}
      data-frame={resolvedConfig.frame}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: px,
        height: px,
        flexShrink: 0,
      }}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 1024 1024"
        fill="none"
        role="img"
        aria-label={ariaLabel ?? `${resolvedConfig.appName} app icon (${resolvedConfig.appearance})`}
      >
        <defs>
          <linearGradient id={bgGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={palette.bgTop} stopOpacity={palette.bgOpacity} />
            <stop offset="100%" stopColor={palette.bgBottom} stopOpacity={palette.bgOpacity} />
          </linearGradient>
          <radialGradient id={radialId} cx="50%" cy="18%" r="72%">
            <stop
              offset="0%"
              stopColor={palette.radialTintColor}
              stopOpacity={palette.radialTintOpacity}
            />
            <stop offset="100%" stopColor={palette.radialTintColor} stopOpacity={0} />
          </radialGradient>
          <linearGradient id={rimGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={palette.rimTopColor} stopOpacity={palette.rimOpacity} />
            <stop offset="48%" stopColor={palette.rimTopColor} stopOpacity={0.12} />
            <stop
              offset="100%"
              stopColor={palette.rimBottomColor}
              stopOpacity={palette.rimOpacity * 0.35}
            />
          </linearGradient>
          <clipPath id={clipId}>
            <path d={clipPathD} />
          </clipPath>
          <filter id={dockShadowId} x="-18%" y="-14%" width="136%" height="142%">
            <feDropShadow
              dx="0"
              dy={APP_ICON_DIMENSIONS.macOsDropShadow.dy}
              stdDeviation={APP_ICON_DIMENSIONS.macOsDropShadow.blur}
              floodColor="#000000"
              floodOpacity={APP_ICON_DIMENSIONS.macOsDropShadow.opacity}
            />
          </filter>
          <filter id={fgShadowId} x="-20%" y="-20%" width="140%" height="145%">
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="18"
              floodColor="#000000"
              floodOpacity={resolvedConfig.appearance === 'clear' ? 0.2 : 0.24}
            />
          </filter>
        </defs>

        <g filter={bounds.includeMacShadow ? `url(#${dockShadowId})` : undefined}>
          <g clipPath={`url(#${clipId})`}>
            <rect
              x={bounds.x}
              y={bounds.y}
              width={bounds.size}
              height={bounds.size}
              fill={`url(#${bgGradId})`}
            />
            <rect
              x={bounds.x}
              y={bounds.y}
              width={bounds.size}
              height={bounds.size}
              fill={`url(#${radialId})`}
            />
            {palette.specularOpacity > 0.01 && (
              <ellipse
                cx={cx}
                cy={bounds.y + iconSize * 0.1}
                rx={iconSize * 0.44}
                ry={iconSize * 0.24}
                fill="#FFFFFF"
                opacity={palette.specularOpacity * 0.26}
              />
            )}

            {resolvedConfig.foregroundKind === 'image' && resolvedConfig.customImageUrl.trim() ? (
              <g filter={resolvedConfig.foregroundShadow ? `url(#${fgShadowId})` : undefined}>
                <image
                  href={resolvedConfig.customImageUrl.trim()}
                  x={imgX}
                  y={imgY}
                  width={imgBox}
                  height={imgBox}
                  preserveAspectRatio="xMidYMid meet"
                />
              </g>
            ) : resolvedConfig.foregroundKind === 'monogram' ? (
              <text
                x={cx}
                y={cy + monogramFontSize * 0.35}
                textAnchor="middle"
                fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif"
                fontWeight={700}
                fontSize={monogramFontSize}
                letterSpacing="-0.03em"
                fill={palette.foregroundFill}
                fillOpacity={palette.foregroundOpacity}
                filter={resolvedConfig.foregroundShadow ? `url(#${fgShadowId})` : undefined}
              >
                {monogramText}
              </text>
            ) : (
              <g
                transform={`translate(${glyphX}, ${glyphY}) scale(${glyphScale})`}
                opacity={palette.foregroundOpacity}
                filter={resolvedConfig.foregroundShadow ? `url(#${fgShadowId})` : undefined}
                dangerouslySetInnerHTML={{
                  __html: renderIconSymbolMarkup(resolvedConfig.symbol, palette.foregroundFill),
                }}
              />
            )}

            {resolvedConfig.glassRim ? (
              <path
                d={rimPathD}
                fill="none"
                stroke={`url(#${rimGradId})`}
                strokeWidth={bounds.size === 824 ? 5 : 6}
              />
            ) : (
              <path
                d={rimPathD}
                fill="none"
                stroke={palette.borderStroke}
                strokeOpacity={palette.borderOpacity}
                strokeWidth={2}
              />
            )}
          </g>
        </g>

        {resolvedConfig.showGrid && (
          <g opacity={0.58} pointerEvents="none" data-testid="app-icon-hig-grid">
            <rect
              x={100}
              y={100}
              width={824}
              height={824}
              rx={185}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.7}
              strokeWidth={2}
              strokeDasharray="10 8"
            />
            <circle
              cx={512}
              cy={512}
              r={APP_ICON_DIMENSIONS.outerKeylineCircleDiameter / 2}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.48}
              strokeWidth={1.5}
            />
            <circle
              cx={512}
              cy={512}
              r={APP_ICON_DIMENSIONS.opticalSafeCircleDiameter / 2}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.85}
              strokeWidth={2}
              strokeDasharray="8 6"
            />
            <circle
              cx={512}
              cy={512}
              r={APP_ICON_DIMENSIONS.innerKeylineCircleDiameter / 2}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.48}
              strokeWidth={1.5}
            />
            <line x1={0} y1={512} x2={1024} y2={512} stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={1.5} />
            <line x1={512} y1={0} x2={512} y2={1024} stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={1.5} />
            <line x1={0} y1={0} x2={1024} y2={1024} stroke="#FFFFFF" strokeOpacity={0.28} strokeWidth={1.5} />
            <line x1={1024} y1={0} x2={0} y2={1024} stroke="#FFFFFF" strokeOpacity={0.28} strokeWidth={1.5} />
          </g>
        )}
      </svg>
    </div>
  );
}
