import {
  FIGMA_GLASS_DEFAULTS,
  hasCustomGlassTokens,
  type FigmaGlassTokens,
  type SlightlySurfaceMode,
} from '../shared/glassTokens';

export type ContextMenuMode = SlightlySurfaceMode;
export type ContextMenuAlignment = 'vertical' | 'horizontal';
export type ContextMenuSide = 'leading' | 'trailing';
export type ContextMenuItemState = 'default' | 'disabled' | 'destructive';
export type ContextMenuIconName =
  | 'star'
  | 'copy'
  | 'share'
  | 'trash'
  | 'pencil'
  | 'pin'
  | 'folder'
  | 'download'
  | 'sparkles'
  | 'bookmark';

export interface ContextMenuControlAction {
  id: string;
  label: string;
  icon: ContextMenuIconName;
  selected?: boolean;
  destructive?: boolean;
}

export interface ContextMenuSubmenuItem {
  id: string;
  label: string;
  icon?: ContextMenuIconName;
  destructive?: boolean;
}

export type ContextMenuEntry =
  | {
      type: 'separator';
      id: string;
    }
  | {
      type: 'item';
      id: string;
      label: string;
      subtitle?: string;
      showSubtitle?: boolean;
      icon?: ContextMenuIconName;
      showSymbol?: boolean;
      shortcut?: string;
      showShortcut?: boolean;
      state: ContextMenuItemState;
      checked?: boolean;
    }
  | {
      type: 'submenu';
      id: string;
      label: string;
      subtitle?: string;
      showSubtitle?: boolean;
      icon?: ContextMenuIconName;
      showSymbol?: boolean;
      state?: 'default' | 'disabled';
      items: ContextMenuSubmenuItem[];
    };

export interface ContextMenuConfig {
  mode: ContextMenuMode;
  alignment: ContextMenuAlignment;
  side: ContextMenuSide;
  showContentArea: boolean;
  contentLabel: string;
  menuWidth: number;
  cornerRadius: number;
  showControlGroup: boolean;
  menuHasSelection: boolean;
  controlActions: ContextMenuControlAction[];
  entries: ContextMenuEntry[];
  glass: FigmaGlassTokens;
}

/**
 * Exact default values extracted from Slightly iOS Figma node 52:2319 ("Context Menu").
 */
export const FIGMA_CONTEXT_MENU_DEFAULTS: Readonly<ContextMenuConfig> = Object.freeze<ContextMenuConfig>({
  mode: 'light',
  alignment: 'vertical',
  side: 'leading',
  showContentArea: true,
  contentLabel: 'Content Area',
  menuWidth: 250,
  cornerRadius: 34,
  showControlGroup: true,
  menuHasSelection: false,
  controlActions: [
    { id: 'ctrl-1', label: 'Label', icon: 'star', selected: true, destructive: false },
    { id: 'ctrl-2', label: 'Label', icon: 'star', selected: false, destructive: false },
    { id: 'ctrl-3', label: 'Destructive', icon: 'star', selected: false, destructive: true },
  ],
  entries: [
    { type: 'separator', id: 'sep-1' },
    {
      type: 'item',
      id: 'item-1',
      label: 'Label',
      subtitle: 'Subtitle',
      showSubtitle: false,
      icon: 'sparkles',
      showSymbol: true,
      shortcut: '⌘A',
      showShortcut: false,
      state: 'default',
      checked: true,
    },
    {
      type: 'item',
      id: 'item-2',
      label: 'Disabled Action',
      subtitle: 'Subtitle',
      showSubtitle: false,
      icon: 'sparkles',
      showSymbol: true,
      shortcut: '⌘B',
      showShortcut: false,
      state: 'disabled',
      checked: false,
    },
    {
      type: 'item',
      id: 'item-3',
      label: 'Destructive Action',
      subtitle: 'Subtitle',
      showSubtitle: false,
      icon: 'sparkles',
      showSymbol: true,
      shortcut: '⌘C',
      showShortcut: false,
      state: 'destructive',
      checked: false,
    },
    { type: 'separator', id: 'sep-2' },
    {
      type: 'submenu',
      id: 'sub-1',
      label: 'Submenu',
      subtitle: 'Subtitle',
      showSubtitle: false,
      icon: 'folder',
      showSymbol: false,
      state: 'default',
      items: [
        { id: 'sub-1-a', label: 'Move to Folder', icon: 'folder' },
        { id: 'sub-1-b', label: 'Duplicate Item', icon: 'copy' },
        { id: 'sub-1-c', label: 'Delete Forever', icon: 'trash', destructive: true },
      ],
    },
  ],
  glass: { ...FIGMA_GLASS_DEFAULTS },
});

export interface ContextMenuTokenReference {
  figmaVariable: string;
  figmaValue: string;
  propOrCss: string;
  category: 'Liquid Glass' | 'Control Group' | 'Menu Items' | 'Color' | 'Layout';
  notes: string;
}

export const CONTEXT_MENU_TOKEN_CATALOG: readonly ContextMenuTokenReference[] = [
  {
    figmaVariable: 'Backgrounds/Primary - Elevated',
    figmaValue: '#FFFFFF (Light) / #1C1C1E (Dark)',
    propOrCss: '--si-cm-content-bg',
    category: 'Color',
    notes: 'Elevated preview card surface (351×160, r:30px, 0 0 32px rgba(0,0,0,0.2)).',
  },
  {
    figmaVariable: 'Fills - Vibrant/Tertiary',
    figmaValue: '#EDEDED (linear-burn)',
    propOrCss: '--si-cm-control-selected',
    category: 'Control Group',
    notes: 'Selected state fill behind a 56px tall, 20px-radius Control Group tile.',
  },
  {
    figmaVariable: 'Menus/Control Group/Padding Top',
    figmaValue: '6px',
    propOrCss: '--si-cm-control-py',
    category: 'Control Group',
    notes: 'Vertical padding inside each quick-action tile; horizontal padding 4px, gap 5px.',
  },
  {
    figmaVariable: 'Menus/Control Group/Symbol Height',
    figmaValue: '22px',
    propOrCss: '--si-cm-control-symbol-h',
    category: 'Control Group',
    notes: 'Fixed symbol box height above 12px/18px SF Pro 510 label.',
  },
  {
    figmaVariable: 'Menus/Menu Items/Padding Sides',
    figmaValue: '16px',
    propOrCss: '--si-cm-items-px',
    category: 'Menu Items',
    notes: 'Left and right inset of the Menu Items slot inside the 250px menu container.',
  },
  {
    figmaVariable: 'Menus/Menu Items/Title Font Size & Line Height',
    figmaValue: '17px / 20px (-0.43px)',
    propOrCss: '--si-cm-item-size',
    category: 'Menu Items',
    notes: 'SF Pro 400 Regular row label with 10px top/bottom padding (40px row height).',
  },
  {
    figmaVariable: 'Menus/Menu Items/Subtitle Line Height',
    figmaValue: '13px / 18px',
    propOrCss: '--si-cm-subtitle-lh',
    category: 'Menu Items',
    notes: 'Optional secondary caption rendered below item label with 2px vertical gap.',
  },
  {
    figmaVariable: 'Menus/Menu Items/Separator Padding',
    figmaValue: '10px top & bottom (8px sides)',
    propOrCss: '--si-cm-sep-py',
    category: 'Menu Items',
    notes: '1px horizontal divider using Separators/Vibrant (#E6E6E6 linear-burn).',
  },
  {
    figmaVariable: 'Labels - Vibrant/Primary',
    figmaValue: '#1A1A1A (Light) / #FFFFFF (Dark)',
    propOrCss: '--si-cm-label-primary',
    category: 'Color',
    notes: 'Default row labels, symbols, control tiles, and submenu chevron.',
  },
  {
    figmaVariable: 'Labels - Vibrant/Secondary',
    figmaValue: '#727272 (Light) / rgba(255,255,255,0.6)',
    propOrCss: '--si-cm-label-secondary',
    category: 'Color',
    notes: 'Subtitles and trailing keyboard shortcut glyphs (15px SF Pro 510).',
  },
  {
    figmaVariable: 'Labels - Vibrant/Tertiary & Quaternary',
    figmaValue: '#BFBFBF / #D9D9D9',
    propOrCss: '--si-cm-label-disabled',
    category: 'Color',
    notes: 'Disabled row label/symbol (Tertiary) and disabled subtitle/shortcut (Quaternary).',
  },
  {
    figmaVariable: 'Accents/Red',
    figmaValue: '#FF383C (Light) / #FF453A (Dark)',
    propOrCss: '--si-destructive-red',
    category: 'Color',
    notes: 'Destructive control group tiles and destructive menu item labels + icons.',
  },
  {
    figmaVariable: 'Liquid Glass - Regular - Medium',
    figmaValue: 'Frost 16 · Refract 0.7 · Depth 30 · Disp 0.2',
    propOrCss: 'glass',
    category: 'Liquid Glass',
    notes: '250px menu surface with 34px corner radius, 10px top/bottom padding, native CSS backdrop-filter blur.',
  },
  {
    figmaVariable: 'Context Menu Geometry (52:2319)',
    figmaValue: 'Content 351×160 + 16px gap + Menu 250px',
    propOrCss: 'alignment / side / menuWidth',
    category: 'Layout',
    notes: 'Supports Vertical/Horizontal alignment and Leading/Trailing menu attachment.',
  },
];

function escapeStr(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

export function generateContextMenuJsx(config: ContextMenuConfig): string {
  const lines: string[] = [
    `import { ContextMenu } from 'slightly-ios';`,
    ``,
    `export function ExampleContextMenu() {`,
    `  return (`,
    `    <ContextMenu`,
  ];

  if (config.mode !== FIGMA_CONTEXT_MENU_DEFAULTS.mode) {
    lines.push(`      mode="${config.mode}"`);
  }
  if (config.alignment !== FIGMA_CONTEXT_MENU_DEFAULTS.alignment) {
    lines.push(`      alignment="${config.alignment}"`);
  }
  if (config.side !== FIGMA_CONTEXT_MENU_DEFAULTS.side) {
    lines.push(`      side="${config.side}"`);
  }
  if (!config.showContentArea) {
    lines.push(`      showContentArea={false}`);
  } else if (config.contentLabel !== FIGMA_CONTEXT_MENU_DEFAULTS.contentLabel) {
    lines.push(`      contentLabel="${escapeStr(config.contentLabel)}"`);
  }
  if (config.menuWidth !== FIGMA_CONTEXT_MENU_DEFAULTS.menuWidth) {
    lines.push(`      menuWidth={${config.menuWidth}}`);
  }
  if (config.cornerRadius !== FIGMA_CONTEXT_MENU_DEFAULTS.cornerRadius) {
    lines.push(`      cornerRadius={${config.cornerRadius}}`);
  }
  if (!config.showControlGroup) {
    lines.push(`      showControlGroup={false}`);
  }
  if (config.menuHasSelection) {
    lines.push(`      menuHasSelection`);
  }

  if (hasCustomGlassTokens(config.glass)) {
    const g = config.glass;
    lines.push(`      glass={{`);
    lines.push(`        frost: ${g.frost},`);
    lines.push(`        refraction: ${g.refraction},`);
    lines.push(`        depth: ${g.depth},`);
    lines.push(`        dispersion: ${g.dispersion},`);
    lines.push(`        lightAngle: ${g.lightAngle},`);
    lines.push(`        lightIntensity: ${g.lightIntensity},`);
    lines.push(`        splay: ${g.splay},`);
    lines.push(`        surfaceOpacity: ${g.surfaceOpacity},`);
    lines.push(`      }}`);
  }

  if (config.showControlGroup) {
    lines.push(`      controlActions={[`);
    for (const ctrl of config.controlActions) {
      const parts = [
        `id: "${escapeStr(ctrl.id)}"`,
        `label: "${escapeStr(ctrl.label)}"`,
        `icon: "${ctrl.icon}"`,
      ];
      if (ctrl.selected) parts.push(`selected: true`);
      if (ctrl.destructive) parts.push(`destructive: true`);
      lines.push(`        { ${parts.join(', ')} },`);
    }
    lines.push(`      ]}`);
  }

  lines.push(`      entries={[`);
  for (const entry of config.entries) {
    if (entry.type === 'separator') {
      lines.push(`        { type: "separator", id: "${escapeStr(entry.id)}" },`);
    } else if (entry.type === 'item') {
      const parts = [
        `type: "item"`,
        `id: "${escapeStr(entry.id)}"`,
        `label: "${escapeStr(entry.label)}"`,
        `state: "${entry.state}"`,
      ];
      if (entry.showSymbol && entry.icon) parts.push(`icon: "${entry.icon}", showSymbol: true`);
      if (entry.showSubtitle && entry.subtitle) {
        parts.push(`subtitle: "${escapeStr(entry.subtitle)}", showSubtitle: true`);
      }
      if (entry.showShortcut && entry.shortcut) {
        parts.push(`shortcut: "${escapeStr(entry.shortcut)}", showShortcut: true`);
      }
      if (config.menuHasSelection && entry.checked) parts.push(`checked: true`);
      lines.push(`        { ${parts.join(', ')} },`);
    } else {
      const subItems = entry.items
        .map(
          (s) =>
            `{ id: "${escapeStr(s.id)}", label: "${escapeStr(s.label)}"${
              s.destructive ? ', destructive: true' : ''
            } }`
        )
        .join(', ');
      lines.push(
        `        { type: "submenu", id: "${escapeStr(entry.id)}", label: "${escapeStr(
          entry.label
        )}", items: [${subItems}] },`
      );
    }
  }
  lines.push(`      ]}`);
  lines.push(`      onSelect={(item) => console.log('Selected:', item.label)}`);
  lines.push(`    />`);
  lines.push(`  );`);
  lines.push(`}`);

  return lines.join('\n');
}

export function generateContextMenuCssTokens(config: ContextMenuConfig): string {
  const isDark = config.mode === 'dark';
  return [
    `:root {`,
    `  /* Slightly iOS Context Menu — Geometry (Node 52:2319) */`,
    `  --si-cm-content-width: 351px;`,
    `  --si-cm-content-height: 160px;`,
    `  --si-cm-content-radius: 30px;`,
    `  --si-cm-menu-width: ${config.menuWidth}px;`,
    `  --si-cm-menu-radius: ${config.cornerRadius}px;`,
    `  --si-cm-menu-py: 10px;`,
    `  --si-cm-gap: 16px;`,
    `  --si-cm-items-px: 16px;`,
    `  --si-cm-control-h: 56px;`,
    `  --si-cm-control-radius: 20px;`,
    `  --si-cm-control-gap: 6px;`,
    ``,
    `  /* Slightly iOS Context Menu — ${isDark ? 'Dark' : 'Light'} Vibrant Colors */`,
    `  --si-cm-content-bg: ${isDark ? '#1C1C1E' : '#FFFFFF'};`,
    `  --si-cm-label-primary: ${isDark ? '#FFFFFF' : '#1A1A1A'};`,
    `  --si-cm-label-secondary: ${isDark ? 'rgba(255, 255, 255, 0.6)' : '#727272'};`,
    `  --si-cm-label-disabled: ${isDark ? 'rgba(255, 255, 255, 0.32)' : '#BFBFBF'};`,
    `  --si-cm-separator: ${isDark ? 'rgba(255, 255, 255, 0.14)' : '#E6E6E6'};`,
    `  --si-cm-control-selected: ${isDark ? 'rgba(255, 255, 255, 0.14)' : '#EDEDED'};`,
    `  --si-destructive-red: ${isDark ? '#FF453A' : '#FF383C'};`,
    `  --si-glass-frost: ${config.glass.frost}px;`,
    `  --si-glass-refraction: ${config.glass.refraction};`,
    `  --si-glass-depth: ${config.glass.depth}px;`,
    `  --si-glass-dispersion: ${config.glass.dispersion};`,
    `}`,
  ].join('\n');
}

export function addMenuEntry(
  entries: ContextMenuEntry[],
  kind: 'item' | 'separator' | 'submenu' = 'item'
): ContextMenuEntry[] {
  const uid = `${kind}-${Date.now()}-${entries.length + 1}`;
  if (kind === 'separator') {
    return [...entries, { type: 'separator', id: uid }];
  }
  if (kind === 'submenu') {
    return [
      ...entries,
      {
        type: 'submenu',
        id: uid,
        label: 'More Options',
        showSymbol: false,
        state: 'default',
        items: [
          { id: `${uid}-1`, label: 'Option A', icon: 'star' },
          { id: `${uid}-2`, label: 'Option B', icon: 'copy' },
        ],
      },
    ];
  }
  return [
    ...entries,
    {
      type: 'item',
      id: uid,
      label: `Action ${entries.filter((e) => e.type !== 'separator').length + 1}`,
      subtitle: 'Details',
      showSubtitle: false,
      icon: 'sparkles',
      showSymbol: true,
      shortcut: '⌘K',
      showShortcut: false,
      state: 'default',
      checked: false,
    },
  ];
}

export function updateMenuEntry(
  entries: ContextMenuEntry[],
  id: string,
  patch: Record<string, unknown>
): ContextMenuEntry[] {
  return entries.map((entry) => {
    if (entry.id !== id || entry.type === 'separator') return entry;
    return { ...entry, ...patch } as ContextMenuEntry;
  });
}

export function removeMenuEntry(entries: ContextMenuEntry[], id: string): ContextMenuEntry[] {
  const nonSepCount = entries.filter((e) => e.type !== 'separator').length;
  const target = entries.find((e) => e.id === id);
  if (!target) return entries;
  if (target.type !== 'separator' && nonSepCount <= 1) return entries;
  return entries.filter((e) => e.id !== id);
}

export function moveMenuEntry(
  entries: ContextMenuEntry[],
  id: string,
  direction: 'up' | 'down'
): ContextMenuEntry[] {
  const idx = entries.findIndex((e) => e.id === id);
  if (idx === -1) return entries;
  const nextIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (nextIdx < 0 || nextIdx >= entries.length) return entries;
  const copy = [...entries];
  const [moved] = copy.splice(idx, 1);
  copy.splice(nextIdx, 0, moved);
  return copy;
}

export function updateControlAction(
  controls: ContextMenuControlAction[],
  id: string,
  patch: Partial<Omit<ContextMenuControlAction, 'id'>>
): ContextMenuControlAction[] {
  return controls.map((ctrl) => (ctrl.id === id ? { ...ctrl, ...patch } : ctrl));
}
