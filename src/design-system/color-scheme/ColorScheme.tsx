import type { CSSProperties, RefObject } from 'react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import { FIGMA_GLASS_DEFAULTS, type FigmaGlassTokens } from '../shared/glassTokens';
import {
  FIGMA_COLOR_SCHEME_GROUPS,
  clampColorSchemeSwatchSize,
  computeContrastRatio,
  filterColorSchemeTokens,
  formatColorTokenValue,
  getColorSchemeToken,
  getWcagGrade,
  resolveColorSchemeValue,
  type ColorSchemeFormat,
  type ColorSchemeGroupId,
  type ColorSchemeMode,
  type ColorSchemeTokenSpec,
} from './colorSchemeTokens';

export interface ColorSwatchProps {
  /** Token id, Figma variable name, or CSS variable name (e.g. 'accents-blue' or 'Accents/Blue'). */
  tokenId: string;
  mode?: ColorSchemeMode;
  format?: ColorSchemeFormat;
  size?: number;
  selected?: boolean;
  showLabel?: boolean;
  showValue?: boolean;
  showAlphaCheckerboard?: boolean;
  showContrastBadge?: boolean;
  onSelect?: (token: ColorSchemeTokenSpec) => void;
  className?: string;
  style?: CSSProperties;
  'data-testid'?: string;
}

const CHECKERBOARD_STYLE: CSSProperties = {
  backgroundImage:
    'linear-gradient(45deg, rgba(128,128,136,0.16) 25%, transparent 25%), ' +
    'linear-gradient(-45deg, rgba(128,128,136,0.16) 25%, transparent 25%), ' +
    'linear-gradient(45deg, transparent 75%, rgba(128,128,136,0.16) 75%), ' +
    'linear-gradient(-45deg, transparent 75%, rgba(128,128,136,0.16) 75%)',
  backgroundSize: '12px 12px',
  backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0',
};

/**
 * Renders a single Figma-calibrated Slightly iOS color swatch with optional alpha checkerboard,
 * contrast grade badge, and interactive selection.
 */
export function ColorSwatch({
  tokenId,
  mode = 'light',
  format = 'hex',
  size = 72,
  selected = false,
  showLabel = true,
  showValue = true,
  showAlphaCheckerboard = true,
  showContrastBadge = false,
  onSelect,
  className = '',
  style,
  'data-testid': dataTestId,
}: ColorSwatchProps) {
  const token = getColorSchemeToken(tokenId);
  const clampedSize = clampColorSchemeSwatchSize(size);
  const colorValue = resolveColorSchemeValue(token, mode);
  const formattedValue = formatColorTokenValue(token, mode, format);
  const tuple = mode === 'dark' ? token.dark : token.light;
  const isTranslucent = tuple.a < 0.999;

  const baseBg =
    mode === 'dark' ? { r: 0, g: 0, b: 0, a: 1 } : { r: 255, g: 255, b: 255, a: 1 };
  const contrast = computeContrastRatio(tuple, baseBg);
  const grade = getWcagGrade(contrast);

  const isDark = mode === 'dark';

  return (
    <button
      type="button"
      onClick={onSelect ? () => onSelect(token) : undefined}
      aria-pressed={onSelect ? selected : undefined}
      aria-label={`${token.figmaVariable} (${formattedValue})`}
      data-testid={dataTestId ?? `color-swatch-${token.id}`}
      data-token-id={token.id}
      data-selected={selected ? 'true' : 'false'}
      style={{
        width: `${Math.max(108, clampedSize + 44)}px`,
        ...style,
      }}
      className={`font-sf-pro group flex flex-col items-stretch rounded-2xl border p-2 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${
        selected
          ? isDark
            ? 'border-[#0A84FF] bg-white/10 ring-2 ring-[#0A84FF]/45 focus-visible:outline-[#0A84FF]'
            : 'border-[#0088FF] bg-[#0088FF]/[0.06] ring-2 ring-[#0088FF]/30 focus-visible:outline-[#0088FF]'
          : isDark
            ? 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-white'
            : 'border-black/8 bg-white/85 hover:border-black/18 hover:bg-white focus-visible:outline-[#111318]'
      } ${onSelect ? 'cursor-pointer' : 'cursor-default'} ${className}`.trim()}
    >
      <div
        className={`relative w-full overflow-hidden rounded-xl border ${
          isDark ? 'border-white/18' : 'border-black/10'
        }`}
        style={{
          height: `${clampedSize}px`,
          ...(showAlphaCheckerboard && isTranslucent ? CHECKERBOARD_STYLE : undefined),
          backgroundColor: !isTranslucent || !showAlphaCheckerboard ? undefined : 'transparent',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: colorValue,
          }}
        />
        {showContrastBadge && (
          <span
            className={`absolute right-1.5 bottom-1.5 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-semibold backdrop-blur-xs ${
              isDark
                ? 'bg-black/60 text-white/90 ring-1 ring-white/15'
                : 'bg-white/88 text-[#111318] ring-1 ring-black/10'
            }`}
          >
            {grade}
          </span>
        )}
      </div>

      {(showLabel || showValue) && (
        <div className="mt-2 flex min-w-0 flex-col gap-0.5 px-0.5">
          {showLabel && (
            <span
              className={`truncate text-[12px] leading-tight font-semibold ${
                isDark ? 'text-white' : 'text-[#111318]'
              }`}
              title={token.name}
            >
              {token.name}
            </span>
          )}
          {showValue && (
            <span
              className={`truncate font-mono text-[10px] leading-tight tabular-nums ${
                isDark ? 'text-white/60' : 'text-[#5B6170]'
              }`}
              title={formattedValue}
            >
              {formattedValue}
            </span>
          )}
        </div>
      )}
    </button>
  );
}

export interface ColorSchemeProps {
  /** Appearance mode for all 59 semantic tokens. */
  mode?: ColorSchemeMode;
  /** Surface container style ('standard' flat vs 'glass' LiquidGlassSurface). */
  surface?: 'standard' | 'glass';
  /** Optional group filter ('all' or one of the 15 Figma groups). */
  group?: 'all' | ColorSchemeGroupId;
  /** Optional search filter across names, hex, CSS variables, and node IDs. */
  query?: string;
  /** Display format on swatch captions. */
  format?: ColorSchemeFormat;
  /** Swatch tile height in px (clamped 48–112, default 72). */
  swatchSize?: number;
  showLabels?: boolean;
  showValues?: boolean;
  showAlphaCheckerboard?: boolean;
  showContrastBadges?: boolean;
  selectedTokenId?: string;
  onSelectToken?: (token: ColorSchemeTokenSpec) => void;
  glass?: Partial<FigmaGlassTokens>;
  backdropRef?: RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  className?: string;
  'data-testid'?: string;
}

/**
 * Slightly iOS Color Scheme primitive rendering all 15 Figma variable groups
 * and 59 tokens from Figma node 63:3754 ("Color Scheme").
 */
export function ColorScheme({
  mode = 'light',
  surface = 'standard',
  group = 'all',
  query = '',
  format = 'hex',
  swatchSize = 72,
  showLabels = true,
  showValues = true,
  showAlphaCheckerboard = true,
  showContrastBadges = true,
  selectedTokenId,
  onSelectToken,
  glass,
  backdropRef,
  backdropRevision,
  className = '',
  'data-testid': dataTestId = 'slightly-ios-color-scheme',
}: ColorSchemeProps) {
  const tokens = filterColorSchemeTokens(query, group);
  const isDark = mode === 'dark';

  const grouped = FIGMA_COLOR_SCHEME_GROUPS.map((g) => ({
    group: g,
    items: tokens.filter((t) => t.group === g.id),
  })).filter((entry) => entry.items.length > 0);

  const innerContent =
    grouped.length === 0 ? (
      <div
        className={`rounded-2xl border border-dashed px-6 py-10 text-center text-sm ${
          isDark
            ? 'border-white/20 text-white/65'
            : 'border-black/15 text-[#5B6170]'
        }`}
      >
        No Figma color variables match &ldquo;{query}&rdquo;.
      </div>
    ) : (
      <div className="flex flex-col gap-6">
        {grouped.map(({ group: groupMeta, items }) => (
          <section
            key={groupMeta.id}
            aria-labelledby={`color-group-${groupMeta.id}`}
            className="flex flex-col gap-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <h2
                  id={`color-group-${groupMeta.id}`}
                  className={`text-sm font-semibold tracking-tight ${
                    isDark ? 'text-white' : 'text-[#111318]'
                  }`}
                >
                  {groupMeta.label}
                </h2>
                <span
                  className={`font-mono text-[11px] ${
                    isDark ? 'text-white/45' : 'text-[#667085]'
                  }`}
                >
                  {items.length} {items.length === 1 ? 'token' : 'tokens'} · {groupMeta.figmaFrameId}
                </span>
              </div>
              <p
                className={`text-xs ${
                  isDark ? 'text-white/55' : 'text-[#5B6170]'
                }`}
              >
                {groupMeta.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {items.map((token) => (
                <ColorSwatch
                  key={token.id}
                  tokenId={token.id}
                  mode={mode}
                  format={format}
                  size={swatchSize}
                  selected={selectedTokenId === token.id}
                  showLabel={showLabels}
                  showValue={showValues}
                  showAlphaCheckerboard={showAlphaCheckerboard}
                  showContrastBadge={showContrastBadges}
                  onSelect={onSelectToken}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    );

  if (surface === 'glass') {
    return (
      <LiquidGlassSurface
        cornerRadius={28}
        mode={mode}
        glass={{ ...FIGMA_GLASS_DEFAULTS, ...glass }}
        backdropRef={backdropRef}
        backdropRevision={backdropRevision}
        className={`w-full ${className}`.trim()}
        data-testid={dataTestId}
      >
        <div className="p-5 sm:p-6">{innerContent}</div>
      </LiquidGlassSurface>
    );
  }

  return (
    <div
      data-testid={dataTestId}
      data-mode={mode}
      className={`font-sf-pro w-full ${className}`.trim()}
    >
      {innerContent}
    </div>
  );
}
