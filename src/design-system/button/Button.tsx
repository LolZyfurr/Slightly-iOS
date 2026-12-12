import {
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';
import {
  ArrowRight,
  Check,
  Download,
  Heart,
  Play,
  Plus,
  Share,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { LiquidGlassSurface } from '../action-sheet/LiquidGlassSurface';
import { CustomIconGlyph } from '../shared/CustomIconGlyph';
import { type FigmaGlassTokens } from '../shared/glassTokens';
import {
  BUTTON_SIZE_METRICS,
  FIGMA_BUTTON_GLASS_DEFAULTS,
  clampButtonLabel,
  isGlassButtonStyle,
  resolveButtonAccentColors,
  type ButtonAccentPreset,
  type ButtonLabelStyle,
  type ButtonMode,
  type ButtonSize,
  type ButtonStyle,
  type ButtonSymbolName,
} from './buttonTokens';

export const BUTTON_ICONS: Record<ButtonSymbolName, typeof Check> = {
  check: Check,
  play: Play,
  plus: Plus,
  sparkles: Sparkles,
  share: Share,
  heart: Heart,
  download: Download,
  trash: Trash2,
  'arrow-right': ArrowRight,
};

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style' | 'children'> {
  label?: string;
  symbol?: ButtonSymbolName;
  customIcon?: ReactNode;
  buttonStyle?: ButtonStyle;
  size?: ButtonSize;
  labelStyle?: ButtonLabelStyle;
  mode?: ButtonMode;
  accent?: ButtonAccentPreset;
  destructive?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  glass?: Partial<FigmaGlassTokens>;
  backdropRef?: RefObject<HTMLElement | null>;
  backdropRevision?: string | number;
  ariaLabel?: string;
  style?: CSSProperties;
  className?: string;
}

/**
 * Slightly iOS Button implementing Figma nodes:
 * - 61:964 ("Button - Liquid Glass - Text", 50px pill, pad 16×20, SF Pro 510 17/18px)
 * - 61:955 ("Button - Liquid Glass - Symbol", 50×50 orb, SF Pro 590 19px symbol)
 * - 61:951 ("Button - Content Area", 28px Small Bordered-Prominent pill, SF Pro 400 15/20px)
 */
export function Button({
  label = 'Label',
  symbol = 'check',
  customIcon,
  buttonStyle = 'glass-prominent',
  size = 'large',
  labelStyle = 'title-only',
  mode = 'light',
  accent = 'blue',
  destructive = false,
  disabled = false,
  fullWidth = false,
  glass,
  backdropRef,
  backdropRevision,
  ariaLabel,
  style,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  const metrics = BUTTON_SIZE_METRICS[size];
  const isDark = mode === 'dark';
  const isIconOnly = labelStyle === 'icon-only';
  const showIcon = labelStyle === 'icon-only' || labelStyle === 'title-and-icon';
  const showLabel = !isIconOnly;
  const displayLabel = clampButtonLabel(label);
  const Icon = BUTTON_ICONS[symbol] ?? Check;

  const { primary: accentPrimary, tintedBg } = resolveButtonAccentColors(
    accent,
    destructive,
    mode
  );
  const useGlass = isGlassButtonStyle(buttonStyle);

  const resolvedGlass: FigmaGlassTokens = {
    ...FIGMA_BUTTON_GLASS_DEFAULTS,
    ...glass,
    surfaceOpacity:
      buttonStyle === 'glass-prominent'
        ? glass?.surfaceOpacity ?? 0.94
        : Math.min(0.76, glass?.surfaceOpacity ?? 0.68),
  };

  const labelColor =
    buttonStyle === 'glass-prominent' || buttonStyle === 'bordered-prominent'
      ? '#FFFFFF'
      : buttonStyle === 'glass'
        ? destructive
          ? accentPrimary
          : isDark
            ? '#FFFFFF'
            : '#000000'
        : accentPrimary;

  const buttonDimensionStyle: CSSProperties = {
    height: `${metrics.height}px`,
    minWidth: isIconOnly ? `${metrics.height}px` : undefined,
    width: isIconOnly ? `${metrics.height}px` : fullWidth ? '100%' : undefined,
    paddingLeft: isIconOnly ? 0 : `${metrics.paddingX}px`,
    paddingRight: isIconOnly ? 0 : `${metrics.paddingX}px`,
    paddingTop: isIconOnly ? 0 : `${metrics.paddingY}px`,
    paddingBottom: isIconOnly ? 0 : `${metrics.paddingY}px`,
    gap: `${metrics.gap}px`,
    borderRadius: `${metrics.borderRadius}px`,
    color: labelColor,
    fontSize: `${metrics.fontSize}px`,
    lineHeight: `${metrics.lineHeight}px`,
    fontWeight: metrics.fontWeight,
    letterSpacing: `${metrics.letterSpacing}px`,
  };

  const iconPx = isIconOnly ? metrics.iconOnlyFontSize : metrics.symbolSize;
  const hasCustomIcon =
    customIcon !== undefined &&
    customIcon !== null &&
    (typeof customIcon !== 'string' || customIcon.trim().length > 0);

  const innerContent = (
    <>
      {showIcon &&
        (hasCustomIcon ? (
          <CustomIconGlyph
            value={customIcon}
            size={iconPx}
            strokeWidth={isIconOnly ? 2.25 : 2.1}
          />
        ) : (
          <Icon
            aria-hidden="true"
            style={{
              width: `${iconPx}px`,
              height: `${iconPx}px`,
              strokeWidth: isIconOnly ? 2.25 : 2.1,
              fill: symbol === 'play' && !isIconOnly ? 'currentColor' : 'none',
            }}
            className="shrink-0"
          />
        ))}
      {showLabel && (
        <span className="truncate whitespace-nowrap leading-none" style={{ lineHeight: `${metrics.lineHeight}px` }}>
          {displayLabel}
        </span>
      )}
    </>
  );

  if (useGlass) {
    const isProminent = buttonStyle === 'glass-prominent';
    const buttonBoxShadow = isProminent
      ? '0 8px 15px rgba(0, 0, 0, 0.04), -1.25px 0 0 -0.75px rgba(230, 230, 230, 0.55), 1.25px 0 0 -0.75px rgba(230, 230, 230, 0.55)'
      : '0 6px 18px rgba(0, 0, 0, 0.10)';

    return (
      <button
        type={type}
        disabled={disabled}
        aria-label={ariaLabel ?? (isIconOnly ? displayLabel : undefined)}
        data-testid="slightly-ios-button"
        data-button-style={buttonStyle}
        data-size={size}
        data-label-style={labelStyle}
        data-mode={mode}
        data-destructive={destructive ? 'true' : 'false'}
        className={`font-sf-pro group relative inline-flex shrink-0 select-none items-center justify-center rounded-full border-0 bg-transparent p-0 transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0088FF] ${
          disabled
            ? 'cursor-not-allowed opacity-40'
            : 'cursor-pointer hover:brightness-[1.03] active:scale-[0.96]'
        } ${fullWidth && !isIconOnly ? 'w-full' : ''} ${className}`.trim()}
        style={{
          height: `${metrics.height}px`,
          width: isIconOnly ? `${metrics.height}px` : fullWidth ? '100%' : undefined,
          borderRadius: `${metrics.borderRadius}px`,
          boxShadow: buttonBoxShadow,
          ...style,
        }}
        {...rest}
      >
        <LiquidGlassSurface
          cornerRadius={metrics.borderRadius}
          mode={mode}
          glass={resolvedGlass}
          backdropRef={backdropRef}
          backdropRevision={backdropRevision}
          className={fullWidth && !isIconOnly ? 'w-full' : ''}
        >
          <span
            className="relative flex items-center justify-center overflow-hidden rounded-full"
            style={buttonDimensionStyle}
          >
            {/* Figma Prominent White Backing + LINEAR_BURN Accent Tint + Inner Specular Sheen */}
            {isProminent && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    backgroundColor: accentPrimary,
                    opacity: isDark ? 0.88 : 0.92,
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    boxShadow:
                      'inset 0 1px 1px rgba(255, 255, 255, 0.55), inset 0 -2px 6px rgba(0, 0, 0, 0.14)',
                  }}
                />
              </>
            )}
            <span
              className="relative z-10 inline-flex items-center justify-center"
              style={{ gap: `${metrics.gap}px` }}
            >
              {innerContent}
            </span>
          </span>
        </LiquidGlassSurface>
      </button>
    );
  }

  // Non-glass Content Area styles (Figma 61:951 Bordered - Prominent, Bordered / Tinted, Plain)
  const nonGlassBg =
    buttonStyle === 'bordered-prominent'
      ? accentPrimary
      : buttonStyle === 'bordered'
        ? tintedBg
        : 'transparent';

  const nonGlassHoverClass =
    buttonStyle === 'bordered-prominent'
      ? 'hover:brightness-105'
      : buttonStyle === 'bordered'
        ? 'hover:brightness-95 dark:hover:brightness-110'
        : isDark
          ? 'hover:bg-white/10'
          : 'hover:bg-black/5';

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel ?? (isIconOnly ? displayLabel : undefined)}
      data-testid="slightly-ios-button"
      data-button-style={buttonStyle}
      data-size={size}
      data-label-style={labelStyle}
      data-mode={mode}
      data-destructive={destructive ? 'true' : 'false'}
      className={`font-sf-pro inline-flex shrink-0 select-none items-center justify-center rounded-full transition-[transform,filter,background-color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0088FF] ${
        disabled
          ? 'cursor-not-allowed opacity-40'
          : `cursor-pointer active:scale-[0.96] ${nonGlassHoverClass}`
      } ${className}`.trim()}
      style={{
        ...buttonDimensionStyle,
        backgroundColor: nonGlassBg,
        ...style,
      }}
      {...rest}
    >
      {innerContent}
    </button>
  );
}
