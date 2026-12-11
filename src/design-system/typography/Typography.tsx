import type { CSSProperties, ReactNode } from 'react';
import {
  getTypographyCssStyle,
  getTypographyStyle,
  type TypographyAlign,
  type TypographyColor,
  type TypographyElement,
  type TypographyScale,
  type TypographyVariant,
} from './typographyTokens';

export interface TypographyProps {
  /** One of the 10 Slightly iOS Figma typographic scales (node 56:1822). */
  scale?: TypographyScale;
  /** Style variant; italic variants gracefully resolve to upright on display heading scales. */
  variant?: TypographyVariant;
  /** Semantic HTML element override. Defaults to the scale's semantic tag (h1-h4, p, span). */
  as?: TypographyElement;
  /** Semantic ink color token. */
  color?: TypographyColor;
  /** Appearance mode for semantic ink color tokens. */
  mode?: 'light' | 'dark';
  /** Horizontal text alignment. */
  align?: TypographyAlign;
  /** Enable tabular lining numerals for aligned counters and specs. */
  tabularNums?: boolean;
  /** Single-line ellipsis truncation. */
  truncate?: boolean;
  /** Dynamic Type scale multiplier (0.75 to 1.5, default 1). */
  scaleFactor?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  'data-testid'?: string;
}

/**
 * Slightly iOS Typography primitive implementing all 32 SF Pro text styles
 * from Figma node 56:1822 ("Fonts") with exact font-size, line-height,
 * letter-spacing, and optical font-weight (400 / 590 / 700).
 */
export function Typography({
  scale = 'body',
  variant = 'regular',
  as,
  color = 'primary',
  mode = 'light',
  align,
  tabularNums = false,
  truncate = false,
  scaleFactor = 1,
  className = '',
  style,
  children,
  'data-testid': dataTestId = 'slightly-ios-typography',
}: TypographyProps) {
  const spec = getTypographyStyle(scale, variant);
  const Tag = as ?? spec.defaultElement;
  const computedStyle = getTypographyCssStyle(spec.scale, spec.variant, {
    scaleFactor,
    color,
    mode,
    align,
    tabularNums,
  });

  return (
    <Tag
      data-testid={dataTestId}
      data-scale={spec.scale}
      data-variant={spec.variant}
      data-figma-style={spec.figmaName}
      data-mode={mode}
      className={`font-sf-pro m-0 ${truncate ? 'truncate' : ''} ${className}`.trim()}
      style={{ ...computedStyle, ...style }}
    >
      {children}
    </Tag>
  );
}
