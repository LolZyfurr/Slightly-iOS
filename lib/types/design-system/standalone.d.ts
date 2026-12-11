/**
 * Slightly iOS — Standalone Browser Bundle Entry
 *
 * Self-contained ESM/UMD bundle for plain HTML pages via jsDelivr with zero build step.
 * Bundles React 19, ReactDOM, Lucide icons, and all Slightly iOS components + tokens.
 */
import React from 'react';
export * from './index';
export { React };
/**
 * Injects the Slightly iOS stylesheet from jsDelivr (or a custom CSS URL) into `<head>` once.
 */
export declare function injectSlightlyIOSStyles(cssUrl?: string): HTMLLinkElement | null;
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
export declare function renderSlightlyIOS<P extends object>(Component: React.ComponentType<P> | React.ReactElement, propsOrTarget?: P | string | Element | null, maybeTarget?: string | Element | null): () => void;
