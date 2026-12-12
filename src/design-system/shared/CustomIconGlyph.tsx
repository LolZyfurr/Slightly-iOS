import React from 'react';
import {
  isSafeCustomIconImageUrl,
  looksLikeSvgPathData,
  parseSafeSvgIcon,
} from './customIconSpec';

interface CustomIconGlyphProps {
  value: React.ReactNode;
  size: number;
  strokeWidth?: number;
}

function toReactSvgAttrKey(attr: string): string {
  switch (attr) {
    case 'stroke-width':
      return 'strokeWidth';
    case 'stroke-linecap':
      return 'strokeLinecap';
    case 'stroke-linejoin':
      return 'strokeLinejoin';
    case 'fill-rule':
      return 'fillRule';
    case 'clip-rule':
      return 'clipRule';
    default:
      return attr;
  }
}

export function CustomIconGlyph({ value, size, strokeWidth = 2 }: CustomIconGlyphProps) {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return null;

    const parsedSvg = parseSafeSvgIcon(trimmed);
    if (parsedSvg) {
      return (
        <svg
          viewBox={parsedSvg.viewBox}
          width={size}
          height={size}
          fill={parsedSvg.fill ?? 'none'}
          stroke={parsedSvg.stroke ?? 'currentColor'}
          strokeWidth={parsedSvg.strokeWidth ?? strokeWidth}
          strokeLinecap={(parsedSvg.strokeLinecap as 'round' | 'butt' | 'square') ?? 'round'}
          strokeLinejoin={(parsedSvg.strokeLinejoin as 'round' | 'miter' | 'bevel') ?? 'round'}
          aria-hidden="true"
          className="shrink-0"
          style={{ width: `${size}px`, height: `${size}px` }}
        >
          {parsedSvg.elements.map((el, index) => {
            const reactAttrs: Record<string, string> = {};
            for (const [k, v] of Object.entries(el.attrs)) {
              reactAttrs[toReactSvgAttrKey(k)] = v;
            }
            return React.createElement(el.tag, { key: index, ...reactAttrs });
          })}
        </svg>
      );
    }

    if (looksLikeSvgPathData(trimmed)) {
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
          style={{ width: `${size}px`, height: `${size}px` }}
        >
          <path d={trimmed} />
        </svg>
      );
    }

    if (isSafeCustomIconImageUrl(trimmed)) {
      return (
        <img
          src={trimmed}
          alt=""
          aria-hidden="true"
          className="shrink-0 object-contain"
          style={{ width: `${size}px`, height: `${size}px` }}
        />
      );
    }

    return (
      <span
        aria-hidden="true"
        className="inline-flex shrink-0 items-center justify-center leading-none select-none"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          fontSize: `${Math.max(11, Math.round(size * 0.92))}px`,
        }}
      >
        {trimmed}
      </span>
    );
  }

  if (React.isValidElement<{ style?: React.CSSProperties }>(value)) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full [&>img]:h-full [&>img]:w-full [&>img]:object-contain"
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        {value}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center leading-none"
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      {value}
    </span>
  );
}
