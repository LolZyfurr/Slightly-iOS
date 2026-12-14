import React from 'react';
import type { FigmaGlassTokens } from '../shared/glassTokens';
import { type TabBarIconName, type TabBarItem, type TabBarMode, type TabBarOrientation, type TabBarType } from './tabBarTokens';
export interface TabBarProps<TCustomIcon = React.ReactNode> {
    /** Horizontal bottom pill (Figma 50:1447) or vertical duo rail (Figma 50:1672) */
    orientation?: TabBarOrientation;
    /** Light or Dark Liquid Glass Regular appearance */
    mode?: TabBarMode;
    /** Default tab pill or paired with a detached circular Liquid Glass Search button */
    type?: TabBarType;
    /** Compact scroll-minimized capsule showing only the active tab until tapped */
    minimized?: boolean;
    /** Controlled active tab ID */
    activeId?: string;
    /** Ordered tab items (2 to 5 recommended) */
    items?: TabBarItem<TCustomIcon>[];
    /** Invoked when a tab is clicked or activated via keyboard navigation */
    onSelect?: (id: string, item: TabBarItem<TCustomIcon>) => void;
    /** Invoked when the detached Search pill is clicked (when type="search") */
    onSearchClick?: () => void;
    /** Optional Liquid Glass Regular optical overrides */
    glass?: Partial<FigmaGlassTokens>;
    /** @deprecated No longer required; native CSS backdrop-filter blurs layers automatically. */
    backdropRef?: React.RefObject<HTMLElement | null>;
    backdropRevision?: string | number;
    positionKey?: string;
    ariaLabel?: string;
    className?: string;
}
export declare const TAB_BAR_ICONS: readonly {
    id: TabBarIconName;
    label: string;
}[];
/**
 * Slightly iOS Tab Bar (Figma Horizontal 50:1447 & Vertical 50:1672)
 *
 * Floating full-capsule Liquid Glass Regular navigation bar using native CSS backdrop-filter,
 * featuring Accents/Blue (#0088FF) active tinting, a smooth sliding vibrant selection pill,
 * optional detached Search orb, and minimized scroll-compact mode.
 */
export declare function TabBar<TCustomIcon = React.ReactNode>({ orientation, mode, type, minimized, activeId, items, onSelect, onSearchClick, glass, backdropRef, backdropRevision, positionKey, ariaLabel, className, }: TabBarProps<TCustomIcon>): React.JSX.Element;
