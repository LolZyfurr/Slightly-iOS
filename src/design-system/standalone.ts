/**
 * Slightly iOS — Standalone Browser Bundle Entry
 *
 * Self-contained ESM/UMD bundle for plain HTML pages via jsDelivr with zero build step.
 * Bundles React 19, ReactDOM, Lucide icons, and all Slightly iOS components + tokens.
 */

import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import * as SlightlyIOS from './index';

export * from './index';
export { React };

const mountedRoots = new WeakMap<Element, Root>();

/**
 * Injects the Slightly iOS stylesheet from jsDelivr (or a custom CSS URL) into `<head>` once.
 */
export function injectSlightlyIOSStyles(
  cssUrl = 'https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/slightly-ios.css'
): HTMLLinkElement | null {
  if (typeof document === 'undefined') return null;
  const existing = document.querySelector<HTMLLinkElement>('link[data-slightly-ios-css="true"]');
  if (existing) {
    if (existing.href !== cssUrl) existing.href = cssUrl;
    return existing;
  }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = cssUrl;
  link.setAttribute('data-slightly-ios-css', 'true');
  document.head.appendChild(link);
  return link;
}

/**
 * Mounts any React element or Slightly iOS component into a DOM container without JSX or a bundler.
 *
 * Example:
 * ```html
 * <div id="app"></div>
 * <script type="module">
 *   import { ActionSheet, renderSlightlyIOS, injectSlightlyIOSStyles } from 'https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USER/slightly-ios@main/lib/slightly-ios.standalone.js';
 *   injectSlightlyIOSStyles();
 *   renderSlightlyIOS(ActionSheet, { title: 'Save Changes?' }, '#app');
 * </script>
 * ```
 */
export function renderSlightlyIOS<P extends object>(
  Component: React.ComponentType<P> | React.ReactElement,
  propsOrTarget?: P | string | Element | null,
  maybeTarget?: string | Element | null
): () => void {
  if (typeof document === 'undefined') {
    throw new Error('renderSlightlyIOS() can only be called in a browser DOM environment.');
  }

  let element: React.ReactElement;
  let targetArg: string | Element | null | undefined;

  if (React.isValidElement(Component)) {
    element = Component;
    targetArg = propsOrTarget as string | Element | null | undefined;
  } else {
    element = React.createElement(Component, (propsOrTarget as P) ?? ({} as P));
    targetArg = maybeTarget;
  }

  const container =
    typeof targetArg === 'string' ? document.querySelector(targetArg) : targetArg;
  if (!container) {
    throw new Error(`renderSlightlyIOS(): target container not found (${String(targetArg)})`);
  }

  let root = mountedRoots.get(container);
  if (!root) {
    root = createRoot(container);
    mountedRoots.set(container, root);
  }
  root.render(element);

  return () => {
    const activeRoot = mountedRoots.get(container);
    if (activeRoot) {
      activeRoot.unmount();
      mountedRoots.delete(container);
    }
  };
}

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).SlightlyIOS = {
    ...SlightlyIOS,
    React,
    renderSlightlyIOS,
    injectSlightlyIOSStyles,
  };
}
