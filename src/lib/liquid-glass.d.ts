/**
 * TypeScript declarations for liquidglass.dev (liquid-glass.js v1.0.0)
 * Source: https://liquidglass.dev/lib/liquid-glass.js
 */

export interface LiquidGlassParams {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  radius?: number;
  refraction?: number;
  bezel?: number;
  curvature?: number;
  ior?: number;
  invert?: boolean;
  chroma?: number;
  blur?: number;
  specular?: number;
  specularWidth?: number;
  lightAngle?: number;
  mapScale?: number;
}

export interface CreateGlassOptions extends LiquidGlassParams {
  mode?: 'filter' | 'backdrop';
  fit?: boolean;
  clip?: boolean;
  sync?: boolean;
  hidden?: boolean;
  fallback?: string;
}

export interface LiquidGlassInstance {
  update(next?: LiquidGlassParams & { hidden?: boolean }): void;
  flush(): void;
  readonly params: Required<LiquidGlassParams>;
  readonly filterId: string;
  destroy(): void;
}

export interface LensMapResult {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  scale: number;
}

export interface SpringOptions {
  stiffness?: number;
  damping?: number;
  mass?: number;
}

export interface SpringInstance {
  set(next: number, options?: { immediate?: boolean }): void;
  readonly value: number;
  readonly target: number;
  stop(): void;
}

export declare const DEFAULTS: Readonly<Required<LiquidGlassParams>>;
export declare const engine: 'blink' | 'webkit' | 'gecko' | 'unknown';
export declare const reducedMotion: { readonly matches: boolean };

export declare function renderLensMap(
  options?: LiquidGlassParams,
  scale?: number
): LensMapResult;

export declare function createGlass(
  target: HTMLElement,
  options?: CreateGlassOptions
): LiquidGlassInstance;

export declare function createSpring(
  initial: number,
  onUpdate: (value: number, velocity: number) => void,
  options?: SpringOptions
): SpringInstance;
