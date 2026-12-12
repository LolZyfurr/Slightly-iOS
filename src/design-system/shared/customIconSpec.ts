/**
 * Pure, DOM-free utilities for custom icon specification, safe SVG subset parsing,
 * and JSX code generation shared across Button and TabBar.
 */

export type CustomIconKind = 'svg' | 'path' | 'image' | 'text';

export interface SafeSvgPrimitive {
  tag: 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon';
  attrs: Record<string, string>;
}

export interface ParsedSafeSvg {
  viewBox: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: string;
  strokeLinecap?: string;
  strokeLinejoin?: string;
  elements: SafeSvgPrimitive[];
}

export const DEFAULT_CUSTOM_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>';

const SAFE_SVG_TAGS = new Set([
  'path',
  'circle',
  'rect',
  'line',
  'polyline',
  'polygon',
]);

const ALLOWED_ATTRS = new Set([
  'd',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'width',
  'height',
  'points',
  'fill',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'opacity',
  'fill-rule',
  'clip-rule',
]);

function parseAttributes(rawAttrs: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRegex = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let match: RegExpExecArray | null;
  while ((match = attrRegex.exec(rawAttrs)) !== null) {
    const key = match[1].toLowerCase();
    const val = (match[2] ?? match[3] ?? '').trim();
    if (!ALLOWED_ATTRS.has(key)) continue;
    if (/javascript:|expression\s*\(|url\s*\(/i.test(val)) continue;
    attrs[key] = val;
  }
  return attrs;
}

export function isSafeCustomIconImageUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (/^(https?:\/\/|\/(?!\/))/i.test(trimmed)) return true;
  if (/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);/i.test(trimmed)) return true;
  return false;
}

export function parseSafeSvgIcon(raw: string): ParsedSafeSvg | null {
  const trimmed = raw.trim();
  if (!/^<svg\b/i.test(trimmed)) return null;

  const openMatch = trimmed.match(/<svg\b([^>]*)>/i);
  const svgAttrRaw = openMatch?.[1] ?? '';

  const viewBoxMatch = svgAttrRaw.match(/viewBox\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const viewBox = (viewBoxMatch?.[1] ?? viewBoxMatch?.[2] ?? '0 0 24 24').trim();

  const fillMatch = svgAttrRaw.match(/\bfill\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const strokeMatch = svgAttrRaw.match(/\bstroke\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const strokeWidthMatch = svgAttrRaw.match(/\bstroke-width\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const strokeCapMatch = svgAttrRaw.match(/\bstroke-linecap\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const strokeJoinMatch = svgAttrRaw.match(/\bstroke-linejoin\s*=\s*(?:"([^"]*)"|'([^']*)')/i);

  const elements: SafeSvgPrimitive[] = [];
  const tagRegex = /<(path|circle|rect|line|polyline|polygon)\b([^>]*?)\/?\s*>/gi;
  let tagMatch: RegExpExecArray | null;
  while ((tagMatch = tagRegex.exec(trimmed)) !== null) {
    const tag = tagMatch[1].toLowerCase();
    if (!SAFE_SVG_TAGS.has(tag)) continue;
    const attrs = parseAttributes(tagMatch[2] ?? '');
    if (Object.keys(attrs).length === 0) continue;
    elements.push({
      tag: tag as SafeSvgPrimitive['tag'],
      attrs,
    });
  }

  if (elements.length === 0) return null;

  return {
    viewBox,
    fill: fillMatch?.[1] ?? fillMatch?.[2],
    stroke: strokeMatch?.[1] ?? strokeMatch?.[2],
    strokeWidth: strokeWidthMatch?.[1] ?? strokeWidthMatch?.[2],
    strokeLinecap: strokeCapMatch?.[1] ?? strokeCapMatch?.[2],
    strokeLinejoin: strokeJoinMatch?.[1] ?? strokeJoinMatch?.[2],
    elements,
  };
}

export function looksLikeSvgPathData(raw: string): boolean {
  const trimmed = raw.trim();
  return /^[Mm]\s*-?\d/.test(trimmed) && /[LlHhVvCcSsQqTtAaZz]/.test(trimmed);
}

export function classifyCustomIconString(raw: string): CustomIconKind {
  const trimmed = raw.trim();
  if (parseSafeSvgIcon(trimmed)) return 'svg';
  if (looksLikeSvgPathData(trimmed)) return 'path';
  if (isSafeCustomIconImageUrl(trimmed)) return 'image';
  return 'text';
}

export function formatCustomIconJsxExpression(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '""';
  const kind = classifyCustomIconString(trimmed);
  if (kind === 'svg') {
    const parsed = parseSafeSvgIcon(trimmed);
    if (parsed) {
      const inner = parsed.elements
        .map((el) => {
          const attrStr = Object.entries(el.attrs)
            .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
            .join(' ');
          return `<${el.tag} ${attrStr} />`;
        })
        .join('');
      return `<svg viewBox=${JSON.stringify(parsed.viewBox)} fill=${JSON.stringify(
        parsed.fill ?? 'none'
      )} stroke=${JSON.stringify(parsed.stroke ?? 'currentColor')} strokeWidth={${
        Number(parsed.strokeWidth) || 2
      }}>${inner}</svg>`;
    }
  }
  if (kind === 'path') {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d=${JSON.stringify(
      trimmed
    )} /></svg>`;
  }
  if (kind === 'image') {
    return `<img src=${JSON.stringify(trimmed)} alt="" className="h-full w-full object-contain" />`;
  }
  return JSON.stringify(trimmed);
}

export function formatCustomIconJsxPropValue(raw: string): string {
  const expr = formatCustomIconJsxExpression(raw);
  return expr.startsWith('<') ? `{${expr}}` : expr;
}
