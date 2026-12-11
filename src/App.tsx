import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  AppWindow,
  Columns3,
  Layers,
  Menu,
  PanelBottom,
  Play,
  SlidersHorizontal,
  ToggleRight,
  Type,
  X,
} from 'lucide-react';
import {
  ActionSheetModal,
  FIGMA_ACTION_SHEET_DEFAULTS,
  FIGMA_GLASS_DEFAULTS,
  LiquidGlassSurface,
  addActionItem,
  moveActionItem,
  removeActionItem,
  updateActionItem,
  type ActionSheetAction,
  type ActionSheetConfig,
} from './design-system/action-sheet';
import {
  ContextMenuOverlay,
  FIGMA_CONTEXT_MENU_DEFAULTS,
  addMenuEntry,
  moveMenuEntry,
  removeMenuEntry,
  updateControlAction,
  updateMenuEntry,
  type ContextMenuConfig,
  type ContextMenuControlAction,
  type ContextMenuSelectionEvent,
} from './design-system/context-menu';
import {
  FIGMA_SLIDER_DEFAULTS,
  Slider,
  type SliderConfig,
} from './design-system/slider';
import {
  FIGMA_TOGGLE_SWITCH_DEFAULTS,
  ToggleSwitch,
  type ToggleSwitchConfig,
} from './design-system/toggle-switch';
import {
  FIGMA_TAB_BAR_DEFAULTS,
  FIGMA_TAB_BAR_GLASS_DEFAULTS,
  TabBar,
  addTabItem,
  moveTabItem,
  removeTabItem,
  setTabBarCount,
  updateTabItem,
  type TabBarConfig,
  type TabBarItem,
} from './design-system/tab-bar';
import {
  FIGMA_TYPOGRAPHY_DEFAULTS,
  Typography,
  getTypographyStyle,
  resolveVariantForScale,
  type TypographyConfig,
  type TypographyScale,
  type TypographyVariant,
} from './design-system/typography';
import {
  FIGMA_SEGMENTED_CONTROL_DEFAULTS,
  SegmentedControl,
  addSegmentOption,
  moveSegmentOption,
  removeSegmentOption,
  setSegmentCount,
  updateSegmentOption,
  type SegmentedControlConfig,
  type SegmentedControlOption,
} from './design-system/segmented-control';
import {
  FIGMA_WINDOW_DEFAULTS,
  Window as SlightlyWindow,
  type WindowConfig,
} from './design-system/window';
import { PlaygroundStage } from './components/PlaygroundStage';
import { InspectorPanel } from './components/InspectorPanel';
import { DocumentationView } from './components/DocumentationView';
import { TokensSpecView } from './components/TokensSpecView';
import { ContextMenuStage } from './components/ContextMenuStage';
import { ContextMenuInspector } from './components/ContextMenuInspector';
import { ContextMenuDocumentationView } from './components/ContextMenuDocumentationView';
import { ContextMenuTokensSpecView } from './components/ContextMenuTokensSpecView';
import { SliderStage } from './components/SliderStage';
import { SliderInspector } from './components/SliderInspector';
import { SliderDocumentationView } from './components/SliderDocumentationView';
import { SliderTokensSpecView } from './components/SliderTokensSpecView';
import { ToggleSwitchStage } from './components/ToggleSwitchStage';
import { ToggleSwitchInspector } from './components/ToggleSwitchInspector';
import { ToggleSwitchDocumentationView } from './components/ToggleSwitchDocumentationView';
import { ToggleSwitchTokensSpecView } from './components/ToggleSwitchTokensSpecView';
import { TabBarStage } from './components/TabBarStage';
import { TabBarInspector } from './components/TabBarInspector';
import { TabBarDocumentationView } from './components/TabBarDocumentationView';
import { TabBarTokensSpecView } from './components/TabBarTokensSpecView';
import { TypographyStage } from './components/TypographyStage';
import { TypographyInspector } from './components/TypographyInspector';
import { TypographyDocumentationView } from './components/TypographyDocumentationView';
import { TypographyTokensSpecView } from './components/TypographyTokensSpecView';
import { SegmentedControlStage } from './components/SegmentedControlStage';
import { SegmentedControlInspector } from './components/SegmentedControlInspector';
import { SegmentedControlDocumentationView } from './components/SegmentedControlDocumentationView';
import { SegmentedControlTokensSpecView } from './components/SegmentedControlTokensSpecView';
import { WindowStage } from './components/WindowStage';
import { WindowInspector } from './components/WindowInspector';
import { WindowDocumentationView } from './components/WindowDocumentationView';
import { WindowTokensSpecView } from './components/WindowTokensSpecView';
import { StageBackdropLayer, type StageBackdropId } from './components/StageBackdrops';

type WorkspaceView = 'playground' | 'documentation' | 'tokens';
type ComponentId =
  | 'action-sheet'
  | 'context-menu'
  | 'slider'
  | 'toggle-switch'
  | 'tab-bar'
  | 'typography'
  | 'segmented-control'
  | 'window';

function createInitialActionSheetConfig(): ActionSheetConfig {
  return {
    ...FIGMA_ACTION_SHEET_DEFAULTS,
    actions: FIGMA_ACTION_SHEET_DEFAULTS.actions.map((a) => ({ ...a })),
    glass: { ...FIGMA_GLASS_DEFAULTS },
  };
}

function createInitialContextMenuConfig(): ContextMenuConfig {
  return {
    ...FIGMA_CONTEXT_MENU_DEFAULTS,
    controlActions: FIGMA_CONTEXT_MENU_DEFAULTS.controlActions.map((c) => ({ ...c })),
    entries: FIGMA_CONTEXT_MENU_DEFAULTS.entries.map((entry) =>
      entry.type === 'submenu'
        ? { ...entry, items: entry.items.map((item) => ({ ...item })) }
        : { ...entry }
    ),
    glass: { ...FIGMA_GLASS_DEFAULTS },
  };
}

function createInitialSliderConfig(): SliderConfig {
  return {
    ...FIGMA_SLIDER_DEFAULTS,
    glass: { ...FIGMA_GLASS_DEFAULTS },
  };
}

function createInitialToggleSwitchConfig(): ToggleSwitchConfig {
  return {
    ...FIGMA_TOGGLE_SWITCH_DEFAULTS,
    glass: { ...FIGMA_GLASS_DEFAULTS },
  };
}

function createInitialTabBarConfig(): TabBarConfig {
  return {
    ...FIGMA_TAB_BAR_DEFAULTS,
    items: FIGMA_TAB_BAR_DEFAULTS.items.map((item) => ({ ...item })),
    glass: { ...FIGMA_TAB_BAR_GLASS_DEFAULTS },
  };
}

function createInitialTypographyConfig(): TypographyConfig {
  return { ...FIGMA_TYPOGRAPHY_DEFAULTS };
}

function createInitialSegmentedControlConfig(): SegmentedControlConfig {
  return {
    ...FIGMA_SEGMENTED_CONTROL_DEFAULTS,
    options: FIGMA_SEGMENTED_CONTROL_DEFAULTS.options.map((o) => ({ ...o })),
    glass: { ...FIGMA_GLASS_DEFAULTS },
  };
}

function createInitialWindowConfig(): WindowConfig {
  return {
    ...FIGMA_WINDOW_DEFAULTS,
    glass: { ...FIGMA_GLASS_DEFAULTS },
  };
}

export default function App() {
  const [activeComponent, setActiveComponent] = useState<ComponentId>('window');
  const [activeView, setActiveView] = useState<WorkspaceView>('playground');
  const [backdrop, setBackdrop] = useState<StageBackdropId>('studio-mesh');

  // Component 01: Action Sheet
  const [actionSheetConfig, setActionSheetConfig] = useState<ActionSheetConfig>(
    createInitialActionSheetConfig
  );
  const [actionSheetModalOpen, setActionSheetModalOpen] = useState(false);
  const [lastTriggeredAction, setLastTriggeredAction] = useState<{
    action: ActionSheetAction;
    count: number;
  } | null>(null);

  // Component 02: Context Menu
  const [contextMenuConfig, setContextMenuConfig] = useState<ContextMenuConfig>(
    createInitialContextMenuConfig
  );
  const [contextMenuOverlayOpen, setContextMenuOverlayOpen] = useState(false);
  const [lastMenuSelection, setLastMenuSelection] = useState<{
    event: ContextMenuSelectionEvent;
    count: number;
  } | null>(null);

  // Component 03: Slider
  const [sliderConfig, setSliderConfig] = useState<SliderConfig>(createInitialSliderConfig);

  // Component 04: Toggle Switch
  const [toggleConfig, setToggleConfig] = useState<ToggleSwitchConfig>(
    createInitialToggleSwitchConfig
  );

  // Component 05: Tab Bar
  const [tabBarConfig, setTabBarConfig] = useState<TabBarConfig>(createInitialTabBarConfig);
  const [tabBarSearchCount, setTabBarSearchCount] = useState(0);
  const [tabBarPreviewOpen, setTabBarPreviewOpen] = useState(false);
  const tabBarPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 06: Typography
  const [typographyConfig, setTypographyConfig] = useState<TypographyConfig>(
    createInitialTypographyConfig
  );
  const [typographyPreviewOpen, setTypographyPreviewOpen] = useState(false);
  const typographyPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 07: Segmented Control
  const [segmentedConfig, setSegmentedConfig] = useState<SegmentedControlConfig>(
    createInitialSegmentedControlConfig
  );
  const [segmentedPreviewOpen, setSegmentedPreviewOpen] = useState(false);
  const segmentedPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 08: Window
  const [windowConfig, setWindowConfig] = useState<WindowConfig>(createInitialWindowConfig);
  const [windowPreviewOpen, setWindowPreviewOpen] = useState(false);
  const [windowPreviewOffset, setWindowPreviewOffset] = useState({ x: 0, y: 0 });
  const [windowPreviewZoomed, setWindowPreviewZoomed] = useState(false);
  const [windowPreviewTab, setWindowPreviewTab] = useState('overview');
  const windowPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Interactive Controls Sheet Preview Overlay (for Slider & Toggle Switch)
  const [controlsPreviewOpen, setControlsPreviewOpen] = useState(false);

  useEffect(() => {
    if (
      !controlsPreviewOpen &&
      !tabBarPreviewOpen &&
      !typographyPreviewOpen &&
      !segmentedPreviewOpen &&
      !windowPreviewOpen
    ) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setControlsPreviewOpen(false);
        setTabBarPreviewOpen(false);
        setTypographyPreviewOpen(false);
        setSegmentedPreviewOpen(false);
        setWindowPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    controlsPreviewOpen,
    tabBarPreviewOpen,
    typographyPreviewOpen,
    segmentedPreviewOpen,
    windowPreviewOpen,
  ]);

  // Action Sheet handlers
  const handleActionTrigger = (action: ActionSheetAction) => {
    setLastTriggeredAction((prev) =>
      prev && prev.action.id === action.id
        ? { action, count: prev.count + 1 }
        : { action, count: 1 }
    );
  };

  const handleAddAction = () => {
    setActionSheetConfig((prev) => ({
      ...prev,
      actions: addActionItem(prev.actions),
    }));
  };

  const handleUpdateAction = (id: string, patch: Partial<Omit<ActionSheetAction, 'id'>>) => {
    setActionSheetConfig((prev) => ({
      ...prev,
      actions: updateActionItem(prev.actions, id, patch),
    }));
  };

  const handleRemoveAction = (id: string) => {
    setActionSheetConfig((prev) => ({
      ...prev,
      actions: removeActionItem(prev.actions, id),
    }));
  };

  const handleMoveAction = (id: string, direction: 'up' | 'down') => {
    setActionSheetConfig((prev) => ({
      ...prev,
      actions: moveActionItem(prev.actions, id, direction),
    }));
  };

  const handleResetActionSheet = () => {
    setActionSheetConfig(createInitialActionSheetConfig());
    setLastTriggeredAction(null);
  };

  // Context Menu handlers
  const handleMenuSelect = (event: ContextMenuSelectionEvent) => {
    setLastMenuSelection((prev) =>
      prev && prev.event.id === event.id && prev.event.source === event.source
        ? { event, count: prev.count + 1 }
        : { event, count: 1 }
    );
  };

  const handleAddMenuEntry = (kind: 'item' | 'separator' | 'submenu') => {
    setContextMenuConfig((prev) => ({
      ...prev,
      entries: addMenuEntry(prev.entries, kind),
    }));
  };

  const handleUpdateMenuEntry = (id: string, patch: Record<string, unknown>) => {
    setContextMenuConfig((prev) => ({
      ...prev,
      entries: updateMenuEntry(prev.entries, id, patch),
    }));
  };

  const handleRemoveMenuEntry = (id: string) => {
    setContextMenuConfig((prev) => ({
      ...prev,
      entries: removeMenuEntry(prev.entries, id),
    }));
  };

  const handleMoveMenuEntry = (id: string, direction: 'up' | 'down') => {
    setContextMenuConfig((prev) => ({
      ...prev,
      entries: moveMenuEntry(prev.entries, id, direction),
    }));
  };

  const handleUpdateControl = (
    id: string,
    patch: Partial<Omit<ContextMenuControlAction, 'id'>>
  ) => {
    setContextMenuConfig((prev) => ({
      ...prev,
      controlActions: updateControlAction(prev.controlActions, id, patch),
    }));
  };

  const handleResetContextMenu = () => {
    setContextMenuConfig(createInitialContextMenuConfig());
    setLastMenuSelection(null);
  };

  // Tab Bar handlers
  const handleTabBarCount = (count: number) => {
    setTabBarConfig((prev) => {
      const next = setTabBarCount(prev.items, count, prev.activeId);
      return { ...prev, items: next.items, activeId: next.activeId };
    });
  };

  const handleAddTab = () => {
    setTabBarConfig((prev) => ({
      ...prev,
      items: addTabItem(prev.items),
    }));
  };

  const handleUpdateTab = (id: string, patch: Partial<Omit<TabBarItem, 'id'>>) => {
    setTabBarConfig((prev) => ({
      ...prev,
      items: updateTabItem(prev.items, id, patch),
    }));
  };

  const handleRemoveTab = (id: string) => {
    setTabBarConfig((prev) => {
      const next = removeTabItem(prev.items, id, prev.activeId);
      return { ...prev, items: next.items, activeId: next.activeId };
    });
  };

  const handleMoveTab = (id: string, direction: 'up' | 'down') => {
    setTabBarConfig((prev) => ({
      ...prev,
      items: moveTabItem(prev.items, id, direction),
    }));
  };

  const handleResetTabBar = () => {
    setTabBarConfig(createInitialTabBarConfig());
    setTabBarSearchCount(0);
  };

  const handleViewChange = (next: WorkspaceView) => {
    setActiveView(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleComponentChange = (next: ComponentId) => {
    setActiveComponent(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectTypographyStyle = (scale: TypographyScale, variant: TypographyVariant) => {
    setTypographyConfig((prev) => ({
      ...prev,
      scale,
      variant: resolveVariantForScale(scale, variant),
    }));
  };

  // Segmented Control handlers
  const handleSetSegmentCount = (count: number) => {
    setSegmentedConfig((prev) => {
      const next = setSegmentCount(prev.options, count, prev.value);
      return { ...prev, options: next.options, value: next.value };
    });
  };

  const handleAddSegment = () => {
    setSegmentedConfig((prev) => ({
      ...prev,
      options: addSegmentOption(prev.options),
    }));
  };

  const handleUpdateSegment = (
    id: string,
    patch: Partial<Omit<SegmentedControlOption, 'id'>>
  ) => {
    setSegmentedConfig((prev) => ({
      ...prev,
      options: updateSegmentOption(prev.options, id, patch),
    }));
  };

  const handleRemoveSegment = (id: string) => {
    setSegmentedConfig((prev) => {
      const next = removeSegmentOption(prev.options, id, prev.value);
      return { ...prev, options: next.options, value: next.value };
    });
  };

  const handleMoveSegment = (id: string, direction: 'up' | 'down') => {
    setSegmentedConfig((prev) => ({
      ...prev,
      options: moveSegmentOption(prev.options, id, direction),
    }));
  };

  const handleWindowTitleBarDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const origin = windowPreviewOffset;

    const handleMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      setWindowPreviewOffset({
        x: Math.max(-240, Math.min(240, origin.x + dx)),
        y: Math.max(-140, Math.min(140, origin.y + dy)),
      });
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const handleOpenPreview = () => {
    if (activeComponent === 'action-sheet') {
      setActionSheetModalOpen(true);
    } else if (activeComponent === 'context-menu') {
      setContextMenuOverlayOpen(true);
    } else if (activeComponent === 'tab-bar') {
      setTabBarPreviewOpen(true);
    } else if (activeComponent === 'typography') {
      setTypographyPreviewOpen(true);
    } else if (activeComponent === 'segmented-control') {
      setSegmentedPreviewOpen(true);
    } else if (activeComponent === 'window') {
      setWindowPreviewOffset({ x: 0, y: 0 });
      setWindowPreviewZoomed(false);
      setWindowPreviewOpen(true);
    } else {
      setControlsPreviewOpen(true);
    }
  };

  const previewButtonLabel =
    activeComponent === 'action-sheet'
      ? 'Preview Modal'
      : activeComponent === 'context-menu'
        ? 'Preview Overlay'
        : 'Preview Live';

  const menuItemCount = contextMenuConfig.entries.filter((e) => e.type !== 'separator').length;
  const controlsOverlayMode =
    activeComponent === 'toggle-switch' ? toggleConfig.mode : sliderConfig.mode;
  const controlsOverlayIsDark = controlsOverlayMode === 'dark';
  const activeTypographySpec = getTypographyStyle(typographyConfig.scale, typographyConfig.variant);

  const catalogItems: { id: ComponentId; label: string; num: string; icon: typeof Layers }[] = [
    { id: 'action-sheet', label: 'Action Sheet', num: '01', icon: Layers },
    { id: 'context-menu', label: 'Context Menu', num: '02', icon: Menu },
    { id: 'slider', label: 'Slider', num: '03', icon: SlidersHorizontal },
    { id: 'toggle-switch', label: 'Toggle Switch', num: '04', icon: ToggleRight },
    { id: 'tab-bar', label: 'Tab Bar', num: '05', icon: PanelBottom },
    { id: 'typography', label: 'Typography', num: '06', icon: Type },
    { id: 'segmented-control', label: 'Segmented Control', num: '07', icon: Columns3 },
    { id: 'window', label: 'Window', num: '08', icon: AppWindow },
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F8F9FB] text-[#111318]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E4E7EE] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-8 sm:px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleViewChange('playground');
            }}
            className="whitespace-nowrap shrink-0 text-sm font-bold tracking-tight text-[#111318] sm:text-base"
            style={{ fontFamily: 'var(--si-font-display)' }}
          >
            Slightly iOS
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary sections"
            className="flex min-w-0 items-center gap-3 text-xs font-medium sm:gap-6 sm:text-sm"
          >
            {(
              [
                { id: 'playground', label: 'Playground', shortLabel: 'Playground' },
                { id: 'documentation', label: 'Documentation', shortLabel: 'Docs' },
                { id: 'tokens', label: 'Tokens & Spec', shortLabel: 'Tokens' },
              ] as const
            ).map((navItem) => {
              const isCurrent = activeView === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => handleViewChange(navItem.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  aria-label={navItem.label}
                  className={`relative whitespace-nowrap shrink-0 py-1 transition-colors ${
                    isCurrent
                      ? 'text-[#111318]'
                      : 'text-[#5B6170] hover:text-[#111318]'
                  }`}
                >
                  <span className="sm:hidden">{navItem.shortLabel}</span>
                  <span className="hidden sm:inline">{navItem.label}</span>
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#111318]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleOpenPreview}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#111318] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#272B36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111318] sm:px-3.5 sm:py-2"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sm:hidden">Preview</span>
              <span className="hidden sm:inline">{previewButtonLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Shell */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col md:flex-row">
        {/* Left Component Catalog Rail */}
        <aside
          aria-label="Component catalog"
          className="w-full shrink-0 border-b border-[#E4E7EE] bg-white px-4 py-4 md:w-56 md:border-b-0 md:border-r md:px-5 md:py-6"
        >
          <div className="flex items-center justify-between md:block">
            <div className="text-xs font-semibold text-[#5B6170]">Components</div>
            <div className="text-xs text-[#7D8494] md:mt-1">8 built · step by step</div>
          </div>

          <nav
            aria-label="Built components"
            className="mt-3 grid grid-cols-2 gap-1.5 md:grid-cols-1 md:gap-1"
          >
            {catalogItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeComponent === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleComponentChange(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors sm:px-3 sm:text-sm ${
                    isActive
                      ? 'bg-[#F2F4F8] font-semibold text-[#111318]'
                      : 'font-medium text-[#5B6170] hover:bg-[#F7F8FA] hover:text-[#111318]'
                  }`}
                >
                  <span className="inline-flex min-w-0 items-center gap-2 truncate">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="ml-1 shrink-0 font-mono text-[11px] text-[#5B6170] tabular-nums">
                    {item.num}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-6 hidden border-t border-[#ECEEF2] pt-5 md:block">
            <div className="text-xs font-semibold text-[#5B6170]">Glass Engine</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5B6170]">
              Refraction, frost, and chromatic dispersion powered by{' '}
              <a
                href="https://liquidglass.dev/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#111318] underline decoration-[#CBD2DE] underline-offset-2 hover:decoration-[#111318]"
              >
                liquidglass.dev
              </a>
              .
            </p>
          </div>
        </aside>

        {/* Primary Viewport */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* 01: Action Sheet */}
          {activeComponent === 'action-sheet' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Action Sheet
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 47:461 · SF Pro 17/22 · Real-time liquidglass.dev refraction
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {actionSheetConfig.width}px · r:{actionSheetConfig.cornerRadius}px ·{' '}
                      {actionSheetConfig.actions.length} actions
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <PlaygroundStage
                      config={actionSheetConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setActionSheetConfig((prev) => ({ ...prev, mode }))}
                      lastTriggered={lastTriggeredAction}
                      onActionTrigger={handleActionTrigger}
                      onClearTriggered={() => setLastTriggeredAction(null)}
                    />

                    <InspectorPanel
                      config={actionSheetConfig}
                      onChange={setActionSheetConfig}
                      onAddAction={handleAddAction}
                      onUpdateAction={handleUpdateAction}
                      onRemoveAction={handleRemoveAction}
                      onMoveAction={handleMoveAction}
                      onResetDefaults={handleResetActionSheet}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <DocumentationView onOpenModalPreview={() => setActionSheetModalOpen(true)} />
              )}

              {activeView === 'tokens' && <TokensSpecView config={actionSheetConfig} />}
            </>
          )}

          {/* 02: Context Menu */}
          {activeComponent === 'context-menu' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Context Menu
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 52:2319 · SF Pro 17/20 · Real-time liquidglass.dev refraction
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {contextMenuConfig.menuWidth}px · r:{contextMenuConfig.cornerRadius}px ·{' '}
                      {contextMenuConfig.alignment} / {contextMenuConfig.side} · {menuItemCount}{' '}
                      items
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <ContextMenuStage
                      config={contextMenuConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setContextMenuConfig((prev) => ({ ...prev, mode }))}
                      lastSelected={lastMenuSelection}
                      onSelect={handleMenuSelect}
                      onClearSelected={() => setLastMenuSelection(null)}
                    />

                    <ContextMenuInspector
                      config={contextMenuConfig}
                      onChange={setContextMenuConfig}
                      onAddEntry={handleAddMenuEntry}
                      onUpdateEntry={handleUpdateMenuEntry}
                      onRemoveEntry={handleRemoveMenuEntry}
                      onMoveEntry={handleMoveMenuEntry}
                      onUpdateControl={handleUpdateControl}
                      onResetDefaults={handleResetContextMenu}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <ContextMenuDocumentationView
                  onOpenOverlayPreview={() => setContextMenuOverlayOpen(true)}
                />
              )}

              {activeView === 'tokens' && (
                <ContextMenuTokensSpecView config={contextMenuConfig} />
              )}
            </>
          )}

          {/* 03: Slider */}
          {activeComponent === 'slider' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Slider</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 50:1372 · 400×52 · 38×24 capsule knob with liquidglass.dev active lens
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {sliderConfig.width}px × 52px · {sliderConfig.value}% · {sliderConfig.state}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <SliderStage
                      config={sliderConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setSliderConfig((prev) => ({ ...prev, mode }))}
                      onValueChange={(value) => setSliderConfig((prev) => ({ ...prev, value }))}
                    />

                    <SliderInspector
                      config={sliderConfig}
                      onChange={setSliderConfig}
                      onResetDefaults={() => setSliderConfig(createInitialSliderConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <SliderDocumentationView onOpenPreview={() => setControlsPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <SliderTokensSpecView config={sliderConfig} />}
            </>
          )}

          {/* 04: Toggle Switch */}
          {activeComponent === 'toggle-switch' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Toggle Switch
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 50:1442 · 64×28 · Accents/Green #34C759 with liquidglass.dev active lens
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      64×28 · {toggleConfig.checked ? 'On' : 'Off'} ·{' '}
                      {toggleConfig.enabled ? 'Enabled' : 'Disabled'}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <ToggleSwitchStage
                      config={toggleConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setToggleConfig((prev) => ({ ...prev, mode }))}
                      onCheckedChange={(checked) =>
                        setToggleConfig((prev) => ({ ...prev, checked }))
                      }
                    />

                    <ToggleSwitchInspector
                      config={toggleConfig}
                      onChange={setToggleConfig}
                      onResetDefaults={() => setToggleConfig(createInitialToggleSwitchConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <ToggleSwitchDocumentationView onOpenPreview={() => setControlsPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <ToggleSwitchTokensSpecView config={toggleConfig} />}
            </>
          )}

          {/* 05: Tab Bar */}
          {activeComponent === 'tab-bar' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Tab Bar</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 50:1447 &amp; 50:1672 · Liquid Glass Regular (Frost 6px) ·
                        Accents/Blue #0088FF
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {tabBarConfig.orientation} · {tabBarConfig.items.length} tabs ·{' '}
                      {tabBarConfig.type}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <TabBarStage
                      config={tabBarConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setTabBarConfig((prev) => ({ ...prev, mode }))}
                      onOrientationChange={(orientation) =>
                        setTabBarConfig((prev) => ({ ...prev, orientation }))
                      }
                      onSelectTab={(id) => setTabBarConfig((prev) => ({ ...prev, activeId: id }))}
                      onSearchClick={() => setTabBarSearchCount((c) => c + 1)}
                      searchTriggeredCount={tabBarSearchCount}
                    />

                    <TabBarInspector
                      config={tabBarConfig}
                      onChange={setTabBarConfig}
                      onSetCount={handleTabBarCount}
                      onAddTab={handleAddTab}
                      onUpdateTab={handleUpdateTab}
                      onRemoveTab={handleRemoveTab}
                      onMoveTab={handleMoveTab}
                      onResetDefaults={handleResetTabBar}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <TabBarDocumentationView onOpenPreview={() => setTabBarPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <TabBarTokensSpecView config={tabBarConfig} />}
            </>
          )}

          {/* 06: Typography (Font List) */}
          {activeComponent === 'typography' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Typography
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 56:1822 (&ldquo;Fonts&rdquo;) · SF Pro · 10 Scales · 32
                        Text Styles
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {activeTypographySpec.figmaName} · {activeTypographySpec.fontSize}/
                      {activeTypographySpec.lineHeight}px · w{activeTypographySpec.fontWeight}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <TypographyStage
                      config={typographyConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onSelectStyle={handleSelectTypographyStyle}
                      onChange={(patch) =>
                        setTypographyConfig((prev) => ({ ...prev, ...patch }))
                      }
                    />

                    <TypographyInspector
                      config={typographyConfig}
                      onChange={(patch) =>
                        setTypographyConfig((prev) => ({ ...prev, ...patch }))
                      }
                      onSelectStyle={handleSelectTypographyStyle}
                      onReset={() => setTypographyConfig(createInitialTypographyConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && <TypographyDocumentationView />}

              {activeView === 'tokens' && <TypographyTokensSpecView />}
            </>
          )}

          {/* 07: Segmented Control */}
          {activeComponent === 'segmented-control' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Segmented Control
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 56:2483 · 370×50 Large capsule · Fills/Tertiary + #FFFFFF
                        sliding pill
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {segmentedConfig.size} · {segmentedConfig.options.length} segments ·{' '}
                      {segmentedConfig.surface}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <SegmentedControlStage
                      config={segmentedConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setSegmentedConfig((prev) => ({ ...prev, mode }))}
                      onSurfaceChange={(surface) =>
                        setSegmentedConfig((prev) => ({ ...prev, surface }))
                      }
                      onSelect={(value) => setSegmentedConfig((prev) => ({ ...prev, value }))}
                    />

                    <SegmentedControlInspector
                      config={segmentedConfig}
                      onChange={setSegmentedConfig}
                      onSetCount={handleSetSegmentCount}
                      onAddOption={handleAddSegment}
                      onUpdateOption={handleUpdateSegment}
                      onRemoveOption={handleRemoveSegment}
                      onMoveOption={handleMoveSegment}
                      onResetDefaults={() =>
                        setSegmentedConfig(createInitialSegmentedControlConfig())
                      }
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <SegmentedControlDocumentationView
                  onOpenPreview={() => setSegmentedPreviewOpen(true)}
                />
              )}

              {activeView === 'tokens' && (
                <SegmentedControlTokensSpecView config={segmentedConfig} />
              )}
            </>
          )}

          {/* 08: Window */}
          {activeComponent === 'window' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Window</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 56:5129 (&ldquo;Windows - Composed&rdquo;) · 840×400 ·
                        Electron-ready desktop frame &amp; liquidglass.dev shell
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {windowConfig.width}×{windowConfig.height} · r:{windowConfig.cornerRadius}px ·{' '}
                      {windowConfig.windowType}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <WindowStage
                      config={windowConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setWindowConfig((prev) => ({ ...prev, mode }))}
                      onSurfaceChange={(surface) =>
                        setWindowConfig((prev) => ({ ...prev, surface }))
                      }
                    />

                    <WindowInspector
                      config={windowConfig}
                      onChange={setWindowConfig}
                      onResetDefaults={() => setWindowConfig(createInitialWindowConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <WindowDocumentationView
                  onOpenPreview={() => {
                    setWindowPreviewOffset({ x: 0, y: 0 });
                    setWindowPreviewZoomed(false);
                    setWindowPreviewOpen(true);
                  }}
                />
              )}

              {activeView === 'tokens' && <WindowTokensSpecView config={windowConfig} />}
            </>
          )}
        </main>
      </div>

      {/* Live Interactive Action Sheet Modal Preview */}
      <ActionSheetModal
        open={actionSheetModalOpen}
        onClose={() => setActionSheetModalOpen(false)}
        title={actionSheetConfig.title}
        message={actionSheetConfig.message}
        showMessage={actionSheetConfig.showMessage}
        actions={actionSheetConfig.actions}
        mode={actionSheetConfig.mode}
        width={actionSheetConfig.width}
        cornerRadius={actionSheetConfig.cornerRadius}
        glass={actionSheetConfig.glass}
        onAction={handleActionTrigger}
      />

      {/* Live Interactive Context Menu Overlay Preview */}
      <ContextMenuOverlay
        open={contextMenuOverlayOpen}
        onClose={() => setContextMenuOverlayOpen(false)}
        mode={contextMenuConfig.mode}
        alignment={contextMenuConfig.alignment}
        side={contextMenuConfig.side}
        showContentArea={contextMenuConfig.showContentArea}
        contentLabel={contextMenuConfig.contentLabel}
        menuWidth={contextMenuConfig.menuWidth}
        cornerRadius={contextMenuConfig.cornerRadius}
        showControlGroup={contextMenuConfig.showControlGroup}
        menuHasSelection={contextMenuConfig.menuHasSelection}
        controlActions={contextMenuConfig.controlActions}
        entries={contextMenuConfig.entries}
        glass={contextMenuConfig.glass}
        onSelect={handleMenuSelect}
      />

      {/* Live Interactive Controls Popover Preview (Slider + Toggle Switch together) */}
      {controlsPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="controls-preview-overlay"
        >
          <div
            onClick={() => setControlsPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/30 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[432px] animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <LiquidGlassSurface cornerRadius={34} mode={controlsOverlayMode}>
              <div className="flex flex-col p-4">
                <div className="flex items-center justify-between px-2 pb-3">
                  <div
                    className="font-sf-pro text-[17px] font-semibold tracking-[-0.43px]"
                    style={{ color: controlsOverlayIsDark ? '#FFFFFF' : '#1A1A1A' }}
                  >
                    Display &amp; Controls
                  </div>
                  <button
                    type="button"
                    onClick={() => setControlsPreviewOpen(false)}
                    aria-label="Close live preview"
                    className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                      controlsOverlayIsDark
                        ? 'bg-white/15 text-white hover:bg-white/25'
                        : 'bg-black/8 text-[#1A1A1A] hover:bg-black/15'
                    }`}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 px-2 py-2.5">
                  <div>
                    <div
                      className="font-sf-pro text-[15px]"
                      style={{ color: controlsOverlayIsDark ? '#FFFFFF' : '#1A1A1A' }}
                    >
                      True Tone Optics
                    </div>
                    <div
                      className="font-sf-pro text-[12px]"
                      style={{
                        color: controlsOverlayIsDark ? 'rgba(255,255,255,0.6)' : '#727272',
                      }}
                    >
                      {toggleConfig.checked ? 'Active' : 'Off'}
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={toggleConfig.checked}
                    onChange={(checked) => setToggleConfig((prev) => ({ ...prev, checked }))}
                    disabled={!toggleConfig.enabled}
                    mode={controlsOverlayMode}
                    state={toggleConfig.state}
                    showAxLabel={toggleConfig.showAxLabel}
                    accent={toggleConfig.accent}
                    glass={toggleConfig.glass}
                    ariaLabel="True Tone Optics"
                  />
                </div>

                <div className="mt-1">
                  <div className="flex items-center justify-between px-4 pb-1">
                    <span
                      className="font-sf-pro text-[13px]"
                      style={{
                        color: controlsOverlayIsDark ? 'rgba(255,255,255,0.65)' : '#727272',
                      }}
                    >
                      Brightness
                    </span>
                    <span
                      className="font-mono text-xs tabular-nums"
                      style={{
                        color: controlsOverlayIsDark ? 'rgba(255,255,255,0.75)' : '#1A1A1A',
                      }}
                    >
                      {sliderConfig.value}%
                    </span>
                  </div>
                  <Slider
                    value={sliderConfig.value}
                    onChange={(value) => setSliderConfig((prev) => ({ ...prev, value }))}
                    min={sliderConfig.min}
                    max={sliderConfig.max}
                    step={sliderConfig.step}
                    mode={controlsOverlayMode}
                    width={400}
                    state={sliderConfig.state}
                    showTicks={sliderConfig.showTicks}
                    tickCount={sliderConfig.tickCount}
                    snapToTicks={sliderConfig.snapToTicks}
                    showSymbols={sliderConfig.showSymbols}
                    symbolPreset={sliderConfig.symbolPreset}
                    showSeparator={sliderConfig.showSeparator}
                    accent={sliderConfig.accent}
                    disabled={sliderConfig.disabled}
                    glass={sliderConfig.glass}
                    ariaLabel="Preview brightness slider"
                  />
                </div>
              </div>
            </LiquidGlassSurface>
          </div>
        </div>
      )}

      {/* Live Interactive Dual Tab Bar App Canvas Preview */}
      {tabBarPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="tab-bar-preview-overlay"
        >
          <div
            onClick={() => setTabBarPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/35 backdrop-blur-[4px]"
          />
          <div className="relative z-10 h-[520px] w-full max-w-[440px] overflow-hidden rounded-[36px] border border-white/30 shadow-2xl animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div ref={tabBarPreviewBackdropRef} className="absolute inset-0">
              <StageBackdropLayer backdrop={backdrop} />
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between p-5">
              {/* Top Canvas Header */}
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-white/88 px-3 py-1.5 text-xs font-semibold text-[#111318] shadow-sm backdrop-blur-md">
                  {tabBarConfig.items.find((i) => i.id === tabBarConfig.activeId)?.label ?? 'Tab 1'} ·
                  Live Navigation
                </div>
                <button
                  type="button"
                  onClick={() => setTabBarPreviewOpen(false)}
                  aria-label="Close tab bar preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#111318] backdrop-blur-md transition-colors hover:bg-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Side-by-side floating Vertical Duo rail anchored right */}
              <div className="flex flex-1 items-center justify-end pr-1">
                <TabBar
                  orientation="vertical"
                  mode={tabBarConfig.mode}
                  type="default"
                  activeId={tabBarConfig.activeId}
                  items={tabBarConfig.items}
                  glass={tabBarConfig.glass}
                  backdropRef={tabBarPreviewBackdropRef}
                  backdropRevision={backdrop}
                  onSelect={(id) => setTabBarConfig((prev) => ({ ...prev, activeId: id }))}
                  ariaLabel="Floating vertical tab rail"
                />
              </div>

              {/* Bottom-docked Horizontal Tab Bar */}
              <div className="flex justify-center pb-1">
                <TabBar
                  orientation="horizontal"
                  mode={tabBarConfig.mode}
                  type={tabBarConfig.type}
                  minimized={tabBarConfig.minimized}
                  activeId={tabBarConfig.activeId}
                  items={tabBarConfig.items}
                  glass={tabBarConfig.glass}
                  backdropRef={tabBarPreviewBackdropRef}
                  backdropRevision={backdrop}
                  onSelect={(id) => setTabBarConfig((prev) => ({ ...prev, activeId: id }))}
                  onSearchClick={() => setTabBarSearchCount((c) => c + 1)}
                  ariaLabel="Floating bottom tab bar"
                />
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Live Interactive Typography Composition Preview */}
      {typographyPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="typography-preview-overlay"
        >
          <div
            onClick={() => setTypographyPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/40 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[460px] overflow-hidden rounded-[34px] border border-white/25 shadow-2xl animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div ref={typographyPreviewBackdropRef} className="absolute inset-0">
              <StageBackdropLayer backdrop={backdrop} />
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={typographyConfig.surface === 'dark' ? 'dark' : 'light'}
                backdropRef={typographyPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-3.5 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={typographyConfig.surface === 'dark' ? 'dark' : 'light'}
                        scaleFactor={typographyConfig.scaleFactor}
                      >
                        SLIGHTLY IOS TYPE RAMP · 56:1822
                      </Typography>
                      <Typography
                        scale="large-title"
                        variant="emphasized"
                        mode={typographyConfig.surface === 'dark' ? 'dark' : 'light'}
                        scaleFactor={typographyConfig.scaleFactor}
                      >
                        Editorial Clarity
                      </Typography>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTypographyPreviewOpen(false)}
                      aria-label="Close typography preview"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        typographyConfig.surface === 'dark'
                          ? 'bg-white/15 text-white hover:bg-white/25'
                          : 'bg-black/8 text-[#111318] hover:bg-black/15'
                      }`}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <Typography
                    scale="title-3"
                    variant="regular"
                    color="secondary"
                    mode={typographyConfig.surface === 'dark' ? 'dark' : 'light'}
                    scaleFactor={typographyConfig.scaleFactor}
                  >
                    Ten harmonized SF Pro scales calibrated for optical legibility across glass and
                    solid surfaces.
                  </Typography>

                  <Typography
                    scale="body"
                    variant="regular"
                    mode={typographyConfig.surface === 'dark' ? 'dark' : 'light'}
                    scaleFactor={typographyConfig.scaleFactor}
                  >
                    Display titles anchor at 34/41px Bold 700, while Body, Callout, and Subheadline
                    use optical Semibold 590 with tight negative tracking.
                  </Typography>

                  <Typography
                    scale="callout"
                    variant="italic"
                    color="secondary"
                    mode={typographyConfig.surface === 'dark' ? 'dark' : 'light'}
                    scaleFactor={typographyConfig.scaleFactor}
                  >
                    &ldquo;Every numeric readout, caption, and emphasized label inherits identical
                    vertical rhythm.&rdquo;
                  </Typography>

                  <div
                    className={`flex items-center justify-between border-t pt-3 ${
                      typographyConfig.surface === 'dark' ? 'border-white/12' : 'border-black/10'
                    }`}
                  >
                    <Typography
                      scale="footnote"
                      variant="emphasized"
                      tabularNums
                      mode={typographyConfig.surface === 'dark' ? 'dark' : 'light'}
                      scaleFactor={typographyConfig.scaleFactor}
                    >
                      Scale {typographyConfig.scaleFactor.toFixed(2)}× · 32 Styles
                    </Typography>
                    <Typography
                      scale="caption-2"
                      variant="regular"
                      color="tertiary"
                      mode={typographyConfig.surface === 'dark' ? 'dark' : 'light'}
                      scaleFactor={typographyConfig.scaleFactor}
                    >
                      SF Pro · Figma 56:1822
                    </Typography>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}
      {/* Live Interactive Segmented Control App Card Preview */}
      {segmentedPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="segmented-control-preview-overlay"
        >
          <div
            onClick={() => setSegmentedPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/40 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[460px] overflow-hidden rounded-[34px] border border-white/25 shadow-2xl animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div ref={segmentedPreviewBackdropRef} className="absolute inset-0">
              <StageBackdropLayer backdrop={backdrop} />
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={segmentedConfig.mode}
                backdropRef={segmentedPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={segmentedConfig.mode}
                      >
                        LIVE VIEW SWITCHER
                      </Typography>
                      <Typography
                        scale="title-2"
                        variant="emphasized"
                        mode={segmentedConfig.mode}
                      >
                        {segmentedConfig.options.find((o) => o.id === segmentedConfig.value)
                          ?.label ?? 'Active View'}
                      </Typography>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSegmentedPreviewOpen(false)}
                      aria-label="Close segmented control preview"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        segmentedConfig.mode === 'dark'
                          ? 'bg-white/15 text-white hover:bg-white/25'
                          : 'bg-black/8 text-[#111318] hover:bg-black/15'
                      }`}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <SegmentedControl
                    options={segmentedConfig.options}
                    value={segmentedConfig.value}
                    onChange={(value) => setSegmentedConfig((prev) => ({ ...prev, value }))}
                    size={segmentedConfig.size}
                    mode={segmentedConfig.mode}
                    surface={segmentedConfig.surface}
                    fullWidth
                    disabled={!segmentedConfig.enabled}
                    glass={segmentedConfig.glass}
                    backdropRef={segmentedPreviewBackdropRef}
                    backdropRevision={backdrop}
                    ariaLabel="Live preview segmented switcher"
                  />

                  <div
                    className={`rounded-2xl border p-4 ${
                      segmentedConfig.mode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/70'
                    }`}
                  >
                    <Typography
                      scale="subheadline"
                      variant="emphasized"
                      mode={segmentedConfig.mode}
                    >
                      Active Panel:{' '}
                      {segmentedConfig.options.find((o) => o.id === segmentedConfig.value)?.label}
                    </Typography>
                    <Typography
                      scale="footnote"
                      color="secondary"
                      mode={segmentedConfig.mode}
                      className="mt-1"
                    >
                      Segment{' '}
                      {Math.max(
                        1,
                        segmentedConfig.options.findIndex((o) => o.id === segmentedConfig.value) + 1
                      )}{' '}
                      of {segmentedConfig.options.length} selected · Drag smoothly across options or
                      use Left/Right arrow keys.
                    </Typography>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Draggable Electron Desktop Window Preview */}
      {windowPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="window-preview-overlay"
        >
          <div
            onClick={() => setWindowPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 flex h-[min(600px,88vh)] w-full max-w-[960px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-white/25 shadow-2xl animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div ref={windowPreviewBackdropRef} className="absolute inset-0">
              <StageBackdropLayer backdrop={backdrop} />
            </div>

            <div className="absolute top-3.5 right-3.5 left-3.5 z-30 flex items-center justify-between">
              <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs font-medium text-[#111318] shadow-xs backdrop-blur-md">
                Drag the title bar to move · Click red orb or press Esc to close
              </div>
              <button
                type="button"
                onClick={() => setWindowPreviewOpen(false)}
                aria-label="Close window preview"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/88 text-[#111318] shadow-xs backdrop-blur-md transition-colors hover:bg-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative z-20 flex w-full justify-center px-4"
              style={{
                transform: `translate3d(${windowPreviewOffset.x}px, ${windowPreviewOffset.y}px, 0)`,
              }}
            >
              <SlightlyWindow
                title={windowConfig.title}
                subtitle={windowConfig.subtitle}
                showSubtitle={windowConfig.showSubtitle}
                edited={windowConfig.edited}
                showSymbol={windowConfig.showSymbol}
                symbol={windowConfig.symbol}
                mode={windowConfig.mode}
                active={windowConfig.active}
                windowType={windowConfig.windowType}
                surface={windowConfig.surface}
                width={Math.min(windowConfig.width, 840)}
                height={windowPreviewZoomed ? 470 : Math.min(windowConfig.height, 420)}
                cornerRadius={windowConfig.cornerRadius}
                showScrollbar={windowConfig.showScrollbar}
                electronDragRegion={windowConfig.electronDragRegion}
                glass={windowConfig.glass}
                backdropRef={windowPreviewBackdropRef}
                backdropRevision={`${backdrop}-${windowConfig.mode}`}
                onTitleBarPointerDown={handleWindowTitleBarDrag}
                onClose={() => setWindowPreviewOpen(false)}
                onMinimize={() => setWindowPreviewOpen(false)}
                onZoom={() => setWindowPreviewZoomed((z) => !z)}
                sidebarContent={
                  <div className="flex flex-col gap-1 text-xs">
                    {(['overview', 'ipc', 'glass'] as const).map((tabId) => (
                      <button
                        key={tabId}
                        type="button"
                        onClick={() => setWindowPreviewTab(tabId)}
                        className={`rounded-lg px-2.5 py-1.5 text-left font-medium capitalize transition-colors ${
                          windowPreviewTab === tabId
                            ? windowConfig.mode === 'dark'
                              ? 'bg-white/15 text-white'
                              : 'bg-black/8 text-[#111318]'
                            : windowConfig.mode === 'dark'
                              ? 'text-white/65 hover:text-white'
                              : 'text-[#4B5565] hover:text-[#111318]'
                        }`}
                      >
                        {tabId === 'ipc' ? 'Electron IPC' : tabId}
                      </button>
                    ))}
                  </div>
                }
                toolbarContent={
                  <SegmentedControl
                    size="small"
                    width={240}
                    mode={windowConfig.mode}
                    surface={windowConfig.surface === 'glass' ? 'glass' : 'standard'}
                    value={windowPreviewTab}
                    onChange={setWindowPreviewTab}
                    options={[
                      { id: 'overview', label: 'Overview' },
                      { id: 'ipc', label: 'IPC' },
                      { id: 'glass', label: 'Glass' },
                    ]}
                    ariaLabel="Preview window tabs"
                  />
                }
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={windowConfig.mode}
                      >
                        ELECTRON DESKTOP SHELL
                      </Typography>
                      <Typography
                        scale="title-3"
                        variant="emphasized"
                        mode={windowConfig.mode}
                      >
                        {windowPreviewTab === 'overview'
                          ? 'Native Frame Geometry'
                          : windowPreviewTab === 'ipc'
                            ? 'Preload Bridge Ready'
                            : 'Optical Glass Vibrancy'}
                      </Typography>
                    </div>
                    {windowConfig.windowType !== 'toolbar' && (
                      <SegmentedControl
                        size="small"
                        width={256}
                        mode={windowConfig.mode}
                        surface={windowConfig.surface === 'glass' ? 'glass' : 'standard'}
                        value={windowPreviewTab}
                        onChange={setWindowPreviewTab}
                        options={[
                          { id: 'overview', label: 'Overview' },
                          { id: 'ipc', label: 'IPC' },
                          { id: 'glass', label: 'Glass' },
                        ]}
                        ariaLabel="Desktop window view switcher"
                      />
                    )}
                  </div>

                  <Typography scale="footnote" color="secondary" mode={windowConfig.mode}>
                    This floating desktop window combines Figma&rsquo;s 840×400 frame, 16px corners,
                    6px hard scroll-edge title bar, jewel traffic light controls, and synced 6px
                    vertical scrollbar. Grab the title bar to reposition it over the wallpaper.
                  </Typography>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ['Drag Region', '-webkit-app-region: drag / no-drag'],
                      ['Title Bar Frost', 'blur(6px) + 0.67px bottom hairline'],
                      ['Dual Drop Shadow', '0 18px 54px (0.30) + 1px (0.80) rim'],
                      ['Scrollbar Sync', 'ResizeObserver 12px lane · 6px thumb'],
                    ].map(([heading, spec]) => (
                      <div
                        key={heading}
                        className={`rounded-xl border p-3 ${
                          windowConfig.mode === 'dark'
                            ? 'border-white/10 bg-white/[0.05]'
                            : 'border-black/8 bg-black/[0.025]'
                        }`}
                      >
                        <Typography
                          scale="footnote"
                          variant="emphasized"
                          mode={windowConfig.mode}
                        >
                          {heading}
                        </Typography>
                        <div
                          className="mt-0.5 font-mono text-[11px]"
                          style={{
                            color:
                              windowConfig.mode === 'dark'
                                ? 'rgba(255,255,255,0.62)'
                                : '#5B6170',
                          }}
                        >
                          {spec}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SlightlyWindow>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
