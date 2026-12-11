import type { CSSProperties } from 'react';

export type TypographyScale =
  | 'large-title'
  | 'title-1'
  | 'title-2'
  | 'title-3'
  | 'body'
  | 'callout'
  | 'subheadline'
  | 'footnote'
  | 'caption-1'
  | 'caption-2';

export type TypographyVariant =
  | 'regular'
  | 'emphasized'
  | 'italic'
  | 'emphasized-italic';

export type TypographyColor =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'accent'
  | 'destructive'
  | 'inherit';

export type TypographyAlign = 'left' | 'center' | 'right';
export type TypographySurface = 'light' | 'dark' | 'glass';
export type TypographyStageView = 'scale' | 'specimen';
export type TypographyElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'p' | 'span' | 'div' | 'label';

export interface TypographyScaleSpec {
  readonly scale: TypographyScale;
  readonly label: string;
  readonly figmaGroupName: string;
  readonly figmaFrameId: string;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly letterSpacing: number;
  readonly emphasizedWeight: 590 | 700;
  readonly supportsItalic: boolean;
  readonly defaultElement: TypographyElement;
  readonly category: 'display' | 'content' | 'caption';
  readonly figmaVariables: {
    readonly size: string;
    readonly leading: string;
    readonly tracking: string;
  };
}

export interface TypographyStyleSpec {
  readonly id: string;
  readonly scale: TypographyScale;
  readonly scaleLabel: string;
  readonly variant: TypographyVariant;
  readonly variantLabel: string;
  readonly figmaName: string;
  readonly figmaNodeId: string;
  readonly figmaStyleId: string;
  readonly fontFamily: string;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly letterSpacing: number;
  readonly fontWeight: 400 | 590 | 700;
  readonly fontStyle: 'normal' | 'italic';
  readonly defaultElement: TypographyElement;
  readonly figmaWeightVariable: string;
}

export interface TypographyConfig {
  scale: TypographyScale;
  variant: TypographyVariant;
  surface: TypographySurface;
  stageView: TypographyStageView;
  color: TypographyColor;
  align: TypographyAlign;
  as: 'auto' | TypographyElement;
  sampleMode: 'figma-labels' | 'custom';
  customText: string;
  showMetricGuides: boolean;
  tabularNums: boolean;
  truncate: boolean;
  scaleFactor: number;
  variantFilter: 'all' | TypographyVariant;
}

export const FIGMA_SF_PRO_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', system-ui, sans-serif";

/**
 * Exact 10 typographic scales from Slightly iOS Figma node 56:1822 ("Fonts").
 * Values preserve Figma's exact px metrics (letterSpacing rounded to 2 decimal px
 * from IEEE 754 float exports).
 */
export const FIGMA_TYPOGRAPHY_SCALES: readonly TypographyScaleSpec[] = Object.freeze([
  {
    scale: 'large-title',
    label: 'Large Title',
    figmaGroupName: 'Large Title',
    figmaFrameId: '56:1796',
    fontSize: 34,
    lineHeight: 41,
    letterSpacing: 0.4,
    emphasizedWeight: 700,
    supportsItalic: false,
    defaultElement: 'h1',
    category: 'display',
    figmaVariables: {
      size: 'Size/Large Title',
      leading: 'Leading/Large Title',
      tracking: 'Typography/Letter spacing/Large-title',
    },
  },
  {
    scale: 'title-1',
    label: 'Title 1',
    figmaGroupName: 'Title1',
    figmaFrameId: '56:1955',
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 0.38,
    emphasizedWeight: 700,
    supportsItalic: false,
    defaultElement: 'h2',
    category: 'display',
    figmaVariables: {
      size: 'Size/Title 1',
      leading: 'Leading/Title 1',
      tracking: 'Typography/Letter spacing/Title-1',
    },
  },
  {
    scale: 'title-2',
    label: 'Title 2',
    figmaGroupName: 'Title2',
    figmaFrameId: '56:1974',
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.26,
    emphasizedWeight: 700,
    supportsItalic: false,
    defaultElement: 'h3',
    category: 'display',
    figmaVariables: {
      size: 'Size/Title 2',
      leading: 'Leading/Title 2',
      tracking: 'Typography/Letter spacing/Title-2',
    },
  },
  {
    scale: 'title-3',
    label: 'Title 3',
    figmaGroupName: 'Title3',
    figmaFrameId: '56:1993',
    fontSize: 20,
    lineHeight: 25,
    letterSpacing: -0.45,
    emphasizedWeight: 590,
    supportsItalic: false,
    defaultElement: 'h4',
    category: 'display',
    figmaVariables: {
      size: 'Size/Title 3',
      leading: 'Leading/Title 3',
      tracking: 'Typography/Letter spacing/Title-3',
    },
  },
  {
    scale: 'body',
    label: 'Body',
    figmaGroupName: 'Body',
    figmaFrameId: '56:2013',
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.43,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: 'p',
    category: 'content',
    figmaVariables: {
      size: 'Size/Body',
      leading: 'Leading/Body',
      tracking: 'Typography/Letter spacing/Body',
    },
  },
  {
    scale: 'callout',
    label: 'Callout',
    figmaGroupName: 'Callout',
    figmaFrameId: '56:2038',
    fontSize: 16,
    lineHeight: 21,
    letterSpacing: -0.31,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: 'p',
    category: 'content',
    figmaVariables: {
      size: 'Size/Callout',
      leading: 'Leading/Callout',
      tracking: 'Typography/Letter spacing/Callout',
    },
  },
  {
    scale: 'subheadline',
    label: 'Subheadline',
    figmaGroupName: 'Subheadline',
    figmaFrameId: '56:2061',
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.23,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: 'p',
    category: 'content',
    figmaVariables: {
      size: 'Size/Subheadline',
      leading: 'Leading/Subheadline',
      tracking: 'Typography/Letter spacing/Subheadline',
    },
  },
  {
    scale: 'footnote',
    label: 'Footnote',
    figmaGroupName: 'Footnote',
    figmaFrameId: '56:2084',
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: 'span',
    category: 'caption',
    figmaVariables: {
      size: 'Size/Footnote',
      leading: 'Leading/Footnote',
      tracking: 'Typography/Letter spacing/Footnote',
    },
  },
  {
    scale: 'caption-1',
    label: 'Caption 1',
    figmaGroupName: 'Caption1',
    figmaFrameId: '56:2107',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: 'span',
    category: 'caption',
    figmaVariables: {
      size: 'Size/Caption 1',
      leading: 'Leading/Caption 1',
      tracking: 'Typography/Letter spacing/Caption-1',
    },
  },
  {
    scale: 'caption-2',
    label: 'Caption 2',
    figmaGroupName: 'Caption2',
    figmaFrameId: '56:2145',
    fontSize: 11,
    lineHeight: 13,
    letterSpacing: 0.06,
    emphasizedWeight: 590,
    supportsItalic: true,
    defaultElement: 'span',
    category: 'caption',
    figmaVariables: {
      size: 'Size/Caption 2',
      leading: 'Leading/Caption 2',
      tracking: 'Typography/Letter spacing/Caption-2',
    },
  },
]);

interface StyleNodeMapping {
  readonly nodeId: string;
  readonly styleId: string;
}

const FIGMA_NODE_MAP: Record<string, StyleNodeMapping> = {
  'large-title/regular': { nodeId: '56:1780', styleId: '12635:87' },
  'large-title/emphasized': { nodeId: '56:1952', styleId: '12635:88' },
  'title-1/regular': { nodeId: '56:1956', styleId: '12635:89' },
  'title-1/emphasized': { nodeId: '56:1957', styleId: '12635:90' },
  'title-2/regular': { nodeId: '56:1975', styleId: '12635:91' },
  'title-2/emphasized': { nodeId: '56:1976', styleId: '12635:92' },
  'title-3/regular': { nodeId: '56:1994', styleId: '12635:93' },
  'title-3/emphasized': { nodeId: '56:1995', styleId: '12635:94' },
  'body/regular': { nodeId: '56:2014', styleId: '12635:97' },
  'body/emphasized': { nodeId: '56:2015', styleId: '12635:98' },
  'body/italic': { nodeId: '56:2032', styleId: '12635:99' },
  'body/emphasized-italic': { nodeId: '56:2035', styleId: '12635:100' },
  'callout/regular': { nodeId: '56:2039', styleId: '12635:101' },
  'callout/emphasized': { nodeId: '56:2040', styleId: '12635:102' },
  'callout/italic': { nodeId: '56:2041', styleId: '12635:103' },
  'callout/emphasized-italic': { nodeId: '56:2042', styleId: '12635:104' },
  'subheadline/regular': { nodeId: '56:2062', styleId: '12635:105' },
  'subheadline/emphasized': { nodeId: '56:2063', styleId: '12635:106' },
  'subheadline/italic': { nodeId: '56:2064', styleId: '12635:107' },
  'subheadline/emphasized-italic': { nodeId: '56:2065', styleId: '12635:108' },
  'footnote/regular': { nodeId: '56:2085', styleId: '12635:109' },
  'footnote/emphasized': { nodeId: '56:2086', styleId: '12635:110' },
  'footnote/italic': { nodeId: '56:2087', styleId: '12635:111' },
  'footnote/emphasized-italic': { nodeId: '56:2088', styleId: '12635:112' },
  'caption-1/regular': { nodeId: '56:2108', styleId: '12635:113' },
  'caption-1/emphasized': { nodeId: '56:2109', styleId: '12635:114' },
  'caption-1/italic': { nodeId: '56:2110', styleId: '12635:115' },
  'caption-1/emphasized-italic': { nodeId: '56:2111', styleId: '12635:116' },
  'caption-2/regular': { nodeId: '56:2146', styleId: '12635:117' },
  'caption-2/emphasized': { nodeId: '56:2147', styleId: '12635:121' },
  'caption-2/italic': { nodeId: '56:2148', styleId: '12635:122' },
  'caption-2/emphasized-italic': { nodeId: '56:2149', styleId: '12635:123' },
};

const VARIANT_LABELS: Record<TypographyVariant, string> = {
  regular: 'Regular',
  emphasized: 'Emphasized',
  italic: 'Italic',
  'emphasized-italic': 'Emphasized Italic',
};

function buildAllTypographyStyles(): readonly TypographyStyleSpec[] {
  const result: TypographyStyleSpec[] = [];

  for (const scaleSpec of FIGMA_TYPOGRAPHY_SCALES) {
    const variants: TypographyVariant[] = scaleSpec.supportsItalic
      ? ['regular', 'emphasized', 'italic', 'emphasized-italic']
      : ['regular', 'emphasized'];

    for (const variant of variants) {
      const key = `${scaleSpec.scale}/${variant}`;
      const nodeMeta = FIGMA_NODE_MAP[key];
      const isEmphasized = variant === 'emphasized' || variant === 'emphasized-italic';
      const isItalic = variant === 'italic' || variant === 'emphasized-italic';
      const fontWeight: 400 | 590 | 700 = isEmphasized ? scaleSpec.emphasizedWeight : 400;

      const figmaWeightVariable =
        fontWeight === 700
          ? 'Typography/Font Weight/Bold'
          : fontWeight === 590 && isItalic
            ? 'Typography/Font Weight/Semibold-italic'
            : fontWeight === 590
              ? 'Typography/Font Weight/Semibold'
              : isItalic
                ? 'Typography/Font Weight/Regular-italic'
                : 'Typography/Font Weight/Regular';

      result.push({
        id: key,
        scale: scaleSpec.scale,
        scaleLabel: scaleSpec.label,
        variant,
        variantLabel: VARIANT_LABELS[variant],
        figmaName: `${scaleSpec.figmaGroupName}/${VARIANT_LABELS[variant]}`,
        figmaNodeId: nodeMeta.nodeId,
        figmaStyleId: nodeMeta.styleId,
        fontFamily: 'SF Pro',
        fontSize: scaleSpec.fontSize,
        lineHeight: scaleSpec.lineHeight,
        letterSpacing: scaleSpec.letterSpacing,
        fontWeight,
        fontStyle: isItalic ? 'italic' : 'normal',
        defaultElement: scaleSpec.defaultElement,
        figmaWeightVariable,
      });
    }
  }

  return Object.freeze(result);
}

/** Complete 32 text styles extracted from Slightly iOS Figma node 56:1822. */
export const FIGMA_TYPOGRAPHY_STYLES: readonly TypographyStyleSpec[] = buildAllTypographyStyles();

export const FIGMA_TYPOGRAPHY_DEFAULTS: Readonly<TypographyConfig> = Object.freeze<TypographyConfig>({
  scale: 'large-title',
  variant: 'regular',
  surface: 'dark',
  stageView: 'scale',
  color: 'primary',
  align: 'left',
  as: 'auto',
  sampleMode: 'figma-labels',
  customText: 'Optical clarity meets disciplined hierarchy across every Slightly iOS surface.',
  showMetricGuides: true,
  tabularNums: false,
  truncate: false,
  scaleFactor: 1,
  variantFilter: 'all',
});

export function getTypographyScaleSpec(scale: TypographyScale): TypographyScaleSpec {
  return (
    FIGMA_TYPOGRAPHY_SCALES.find((item) => item.scale === scale) ?? FIGMA_TYPOGRAPHY_SCALES[0]
  );
}

export function getAvailableVariantsForScale(scale: TypographyScale): TypographyVariant[] {
  const spec = getTypographyScaleSpec(scale);
  return spec.supportsItalic
    ? ['regular', 'emphasized', 'italic', 'emphasized-italic']
    : ['regular', 'emphasized'];
}

export function resolveVariantForScale(
  scale: TypographyScale,
  variant: TypographyVariant
): TypographyVariant {
  const available = getAvailableVariantsForScale(scale);
  if (available.includes(variant)) return variant;
  if (variant === 'emphasized-italic') return 'emphasized';
  return 'regular';
}

export function getTypographyStyle(
  scale: TypographyScale,
  variant: TypographyVariant = 'regular'
): TypographyStyleSpec {
  const resolvedVariant = resolveVariantForScale(scale, variant);
  return (
    FIGMA_TYPOGRAPHY_STYLES.find(
      (style) => style.scale === scale && style.variant === resolvedVariant
    ) ?? FIGMA_TYPOGRAPHY_STYLES[0]
  );
}

export function clampTypographyScaleFactor(factor: number): number {
  if (!Number.isFinite(factor)) return 1;
  return Math.round(Math.min(1.5, Math.max(0.75, factor)) * 100) / 100;
}

export function resolveTypographyColorValue(
  color: TypographyColor,
  mode: 'light' | 'dark'
): string | undefined {
  if (color === 'inherit') return undefined;
  if (mode === 'dark') {
    switch (color) {
      case 'primary':
        return '#FFFFFF';
      case 'secondary':
        return 'rgba(235, 235, 245, 0.68)';
      case 'tertiary':
        return 'rgba(235, 235, 245, 0.42)';
      case 'accent':
        return '#0A84FF';
      case 'destructive':
        return '#FF453A';
    }
  }
  switch (color) {
    case 'primary':
      return '#000000';
    case 'secondary':
      return 'rgba(60, 60, 67, 0.68)';
    case 'tertiary':
      return 'rgba(60, 60, 67, 0.38)';
    case 'accent':
      return '#0088FF';
    case 'destructive':
      return '#FF383C';
  }
}

export function getTypographyCssStyle(
  scale: TypographyScale,
  variant: TypographyVariant = 'regular',
  options: {
    scaleFactor?: number;
    color?: TypographyColor;
    mode?: 'light' | 'dark';
    align?: TypographyAlign;
    tabularNums?: boolean;
  } = {}
): CSSProperties {
  const style = getTypographyStyle(scale, variant);
  const factor = clampTypographyScaleFactor(options.scaleFactor ?? 1);
  const scaledSize = Math.round(style.fontSize * factor * 100) / 100;
  const scaledLineHeight = Math.round(style.lineHeight * factor * 100) / 100;
  const scaledTracking = Math.round(style.letterSpacing * factor * 100) / 100;
  const resolvedColor = resolveTypographyColorValue(
    options.color ?? 'inherit',
    options.mode ?? 'light'
  );

  return {
    fontFamily: FIGMA_SF_PRO_STACK,
    fontSize: `${scaledSize}px`,
    lineHeight: `${scaledLineHeight}px`,
    letterSpacing: `${scaledTracking}px`,
    fontWeight: style.fontWeight,
    fontStyle: style.fontStyle,
    textAlign: options.align,
    fontVariantNumeric: options.tabularNums ? 'tabular-nums' : undefined,
    color: resolvedColor,
  };
}

export function filterTypographyStyles(
  query: string,
  scaleFilter: 'all' | TypographyScale = 'all',
  variantFilter: 'all' | TypographyVariant = 'all'
): TypographyStyleSpec[] {
  const q = query.trim().toLowerCase();
  return FIGMA_TYPOGRAPHY_STYLES.filter((style) => {
    if (scaleFilter !== 'all' && style.scale !== scaleFilter) return false;
    if (variantFilter !== 'all' && style.variant !== variantFilter) return false;
    if (!q) return true;
    return (
      style.figmaName.toLowerCase().includes(q) ||
      style.scaleLabel.toLowerCase().includes(q) ||
      style.variantLabel.toLowerCase().includes(q) ||
      `${style.fontSize}px`.includes(q) ||
      String(style.fontWeight).includes(q)
    );
  });
}

export function formatLetterSpacing(value: number): string {
  if (value === 0) return '0px';
  const sign = value > 0 ? '+' : '';
  return `${sign}${Number(value.toFixed(2))}px`;
}

export function generateTypographyJsx(config: TypographyConfig): string {
  const resolvedVariant = resolveVariantForScale(config.scale, config.variant);
  const spec = getTypographyStyle(config.scale, resolvedVariant);
  const props: string[] = [`scale="${spec.scale}"`];

  if (resolvedVariant !== 'regular') {
    props.push(`variant="${resolvedVariant}"`);
  }
  if (config.as !== 'auto' && config.as !== spec.defaultElement) {
    props.push(`as="${config.as}"`);
  }
  if (config.color !== 'primary') {
    props.push(`color="${config.color}"`);
  }
  if (config.surface === 'dark') {
    props.push(`mode="dark"`);
  }
  if (config.align !== 'left') {
    props.push(`align="${config.align}"`);
  }
  if (config.tabularNums) {
    props.push(`tabularNums`);
  }
  if (config.truncate) {
    props.push(`truncate`);
  }
  if (config.scaleFactor !== 1) {
    props.push(`scaleFactor={${clampTypographyScaleFactor(config.scaleFactor)}}`);
  }

  const text =
    config.sampleMode === 'figma-labels' ? spec.figmaName : config.customText || spec.figmaName;

  return `import { Typography } from 'slightly-ios';

export function ExampleTypography() {
  return (
    <Typography ${props.join(' ')}>
      ${text}
    </Typography>
  );
}`;
}

export function generateTypographyCssTokens(config?: Pick<TypographyConfig, 'scaleFactor'>): string {
  const factor = clampTypographyScaleFactor(config?.scaleFactor ?? 1);
  const lines: string[] = [
    `/* Slightly iOS Typography Tokens — Figma Node 56:1822 (32 Styles, SF Pro) */`,
    `:root {`,
    `  --si-font-family-sf-pro: ${FIGMA_SF_PRO_STACK};`,
    `  --si-font-weight-regular: 400;`,
    `  --si-font-weight-semibold: 590;`,
    `  --si-font-weight-bold: 700;`,
    ``,
  ];

  for (const s of FIGMA_TYPOGRAPHY_SCALES) {
    const size = Math.round(s.fontSize * factor * 100) / 100;
    const leading = Math.round(s.lineHeight * factor * 100) / 100;
    const tracking = Math.round(s.letterSpacing * factor * 100) / 100;
    lines.push(`  /* ${s.label} (${s.figmaFrameId}) */`);
    lines.push(`  --si-text-${s.scale}-size: ${size}px;`);
    lines.push(`  --si-text-${s.scale}-leading: ${leading}px;`);
    lines.push(`  --si-text-${s.scale}-tracking: ${tracking}px;`);
    lines.push(`  --si-text-${s.scale}-emphasized-weight: ${s.emphasizedWeight};`);
  }

  lines.push(`}`);
  return lines.join('\n');
}

export interface TypographyTokenSpecItem {
  readonly id: string;
  readonly category: 'Scale' | 'Weight' | 'Family' | 'Rhythm';
  readonly figmaVariable: string;
  readonly cssVar: string;
  readonly value: string;
  readonly note: string;
}

export const TYPOGRAPHY_TOKEN_CATALOG: readonly TypographyTokenSpecItem[] = Object.freeze([
  {
    id: 'font-family',
    category: 'Family',
    figmaVariable: 'Typography/Font family/SF Pro',
    cssVar: '--si-font-family-sf-pro',
    value: 'SF Pro (System UI Fallback)',
    note: 'Apple SF Pro Display / Text stack shared by every Slightly iOS component',
  },
  {
    id: 'weight-regular',
    category: 'Weight',
    figmaVariable: 'Typography/Font Weight/Regular',
    cssVar: '--si-font-weight-regular',
    value: '400',
    note: 'Default upright body and display weight across all 10 scales',
  },
  {
    id: 'weight-semibold',
    category: 'Weight',
    figmaVariable: 'Typography/Font Weight/Semibold',
    cssVar: '--si-font-weight-semibold',
    value: '590',
    note: 'Optical iOS Semibold used for Title3, Body, Callout, Subheadline, Footnote, Caption1, Caption2 Emphasized',
  },
  {
    id: 'weight-bold',
    category: 'Weight',
    figmaVariable: 'Typography/Font Weight/Bold',
    cssVar: '--si-font-weight-bold',
    value: '700',
    note: 'Bold display emphasis used exclusively for Large Title, Title1, and Title2 Emphasized',
  },
  {
    id: 'weight-regular-italic',
    category: 'Weight',
    figmaVariable: 'Typography/Font Weight/Regular-italic',
    cssVar: '--si-font-style-italic',
    value: '400 italic',
    note: 'Available on Body through Caption2 (6 scales)',
  },
  {
    id: 'weight-semibold-italic',
    category: 'Weight',
    figmaVariable: 'Typography/Font Weight/Semibold-italic',
    cssVar: '--si-font-weight-semibold + italic',
    value: '590 italic',
    note: 'Emphasized Italic on Body through Caption2 (6 scales)',
  },
  {
    id: 'rhythm-group-spacing',
    category: 'Rhythm',
    figmaVariable: 'Fonts Frame · itemSpacing',
    cssVar: '--si-type-group-gap',
    value: '20px',
    note: 'Vertical spacing between scale groups in Figma Fonts specimen frame (56:1822)',
  },
  ...FIGMA_TYPOGRAPHY_SCALES.map((s) => ({
    id: `scale-${s.scale}`,
    category: 'Scale' as const,
    figmaVariable: `${s.figmaVariables.size} / ${s.figmaVariables.leading}`,
    cssVar: `--si-text-${s.scale}-*`,
    value: `${s.fontSize}px / ${s.lineHeight}px · ${formatLetterSpacing(s.letterSpacing)}`,
    note: `${s.supportsItalic ? '4 variants (Regular, Emphasized 590, Italic, Emphasized Italic)' : `2 variants (Regular 400, Emphasized ${s.emphasizedWeight})`}`,
  })),
]);
