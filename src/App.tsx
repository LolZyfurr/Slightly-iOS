import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  AlertCircle,
  AppWindow,
  ArrowUpDown,
  Bell,
  CheckSquare,
  ChevronsUpDown,
  Columns3,
  Layers,
  LayoutGrid,
  ListFilter,
  Loader2,
  Menu as MenuIconLucide,
  MessageSquare,
  MessageSquareMore,
  Minus,
  MousePointerClick,
  PanelBottom,
  PanelBottomOpen,
  PanelTop,
  Palette,
  Play,
  Search,
  SlidersHorizontal,
  TextCursorInput,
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
  DEFAULT_CUSTOM_WINDOW_BOUNDS,
  FIGMA_WINDOW_DEFAULTS,
  Window as SlightlyWindow,
  resolveWindowSize,
  type WindowConfig,
} from './design-system/window';
import {
  Button,
  FIGMA_BUTTON_ARCHETYPES,
  FIGMA_BUTTON_DEFAULTS,
  FIGMA_BUTTON_GLASS_DEFAULTS,
  type ButtonArchetypePresetId,
  type ButtonConfig,
} from './design-system/button';
import {
  FIGMA_SCROLLBAR_ARCHETYPES,
  FIGMA_SCROLLBAR_DEFAULTS,
  Scrollbar,
  computeScrollbarGeometry,
  formatScrollbarPageLabel,
  formatScrollbarPositionLabel,
  type ScrollbarArchetypePresetId,
  type ScrollbarConfig,
} from './design-system/scrollbar';
import {
  ComboBox,
  FIGMA_COMBO_BOX_DEFAULTS,
  FIGMA_COMBO_BOX_GLASS_DEFAULTS,
  addComboBoxOption,
  clampComboBoxWidth,
  moveComboBoxOption,
  removeComboBoxOption,
  updateComboBoxOption,
  type ComboBoxConfig,
  type ComboBoxOption,
} from './design-system/combo-box';
import {
  FIGMA_SEARCH_BAR_ARCHETYPES,
  FIGMA_SEARCH_BAR_DEFAULTS,
  FIGMA_SEARCH_BAR_GLASS_DEFAULTS,
  SEARCH_BAR_VARIANT_METRICS,
  SearchBar,
  clampSearchBarWidth,
  type SearchBarArchetypePresetId,
  type SearchBarConfig,
} from './design-system/search-bar';
import {
  FIGMA_STEPPER_ARCHETYPES,
  FIGMA_STEPPER_DEFAULTS,
  FIGMA_STEPPER_GLASS_DEFAULTS,
  STEPPER_VARIANT_METRICS,
  Stepper,
  clampStepperWidth,
  type StepperArchetypePresetId,
  type StepperConfig,
} from './design-system/stepper';
import {
  FIGMA_POPUP_BUTTON_ARCHETYPES,
  FIGMA_POPUP_BUTTON_DEFAULTS,
  FIGMA_POPUP_BUTTON_GLASS_DEFAULTS,
  POPUP_BUTTON_VARIANT_METRICS,
  PopupButton,
  addPopupOption,
  movePopupOption,
  removePopupOption,
  updatePopupOption,
  type PopupButtonArchetypePresetId,
  type PopupButtonConfig,
  type PopupButtonOption,
} from './design-system/popup-button';
import {
  Checkbox,
  FIGMA_SELECTION_CONTROLS_DEFAULTS,
  RadioGroup,
  addCheckboxItem,
  addRadioOption,
  clampSelectionSpacing,
  removeCheckboxItem,
  removeRadioOption,
  toggleCheckboxItem,
  type SelectionControlsConfig,
  type SelectionOption,
} from './design-system/selection-controls';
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
import { ButtonStage } from './components/ButtonStage';
import { ButtonInspector } from './components/ButtonInspector';
import { ButtonDocumentationView } from './components/ButtonDocumentationView';
import { ButtonTokensSpecView } from './components/ButtonTokensSpecView';
import { ScrollbarStage } from './components/ScrollbarStage';
import { ScrollbarInspector } from './components/ScrollbarInspector';
import { ScrollbarDocumentationView } from './components/ScrollbarDocumentationView';
import { ScrollbarTokensSpecView } from './components/ScrollbarTokensSpecView';
import { ComboBoxStage } from './components/ComboBoxStage';
import { ComboBoxInspector } from './components/ComboBoxInspector';
import { ComboBoxDocumentationView } from './components/ComboBoxDocumentationView';
import { ComboBoxTokensSpecView } from './components/ComboBoxTokensSpecView';
import { SearchBarStage } from './components/SearchBarStage';
import { SearchBarInspector } from './components/SearchBarInspector';
import { SearchBarDocumentationView } from './components/SearchBarDocumentationView';
import { SearchBarTokensSpecView } from './components/SearchBarTokensSpecView';
import { StepperStage } from './components/StepperStage';
import { StepperInspector } from './components/StepperInspector';
import { StepperDocumentationView } from './components/StepperDocumentationView';
import { StepperTokensSpecView } from './components/StepperTokensSpecView';
import { PopupButtonStage } from './components/PopupButtonStage';
import { PopupButtonInspector } from './components/PopupButtonInspector';
import { PopupButtonDocumentationView } from './components/PopupButtonDocumentationView';
import { PopupButtonTokensSpecView } from './components/PopupButtonTokensSpecView';
import { SelectionControlsStage } from './components/SelectionControlsStage';
import { SelectionControlsInspector } from './components/SelectionControlsInspector';
import { SelectionControlsDocumentationView } from './components/SelectionControlsDocumentationView';
import { SelectionControlsTokensSpecView } from './components/SelectionControlsTokensSpecView';
import {
  FIGMA_NOTIFICATION_DEFAULTS,
  FIGMA_NOTIFICATION_GLASS_DEFAULTS,
  Notification,
  clampNotificationWidth,
  type NotificationConfig,
} from './design-system/notification';
import {
  FIGMA_SPINNER_DEFAULTS,
  Spinner,
  type SpinnerConfig,
} from './design-system/spinner';
import {
  FIGMA_PROGRESS_BAR_DEFAULTS,
  ProgressBar,
  clampProgressWidth,
  type ProgressBarConfig,
} from './design-system/progress-bar';
import {
  FIGMA_TOOLTIP_DEFAULTS,
  Tooltip,
  type TooltipConfig,
} from './design-system/tooltip';
import {
  FIGMA_POPOVER_DEFAULTS,
  Popover,
  type PopoverConfig,
} from './design-system/popover';
import {
  FIGMA_SHEET_DEFAULTS,
  SheetModal,
  clampSheetHeight,
  clampSheetWidth,
  type SheetConfig,
} from './design-system/sheet';
import {
  AlertModal,
  FIGMA_ALERT_DEFAULTS,
  addAlertAction,
  clampAlertWidth,
  moveAlertAction,
  removeAlertAction,
  updateAlertAction,
  type AlertAction,
  type AlertConfig,
} from './design-system/alert';
import { NotificationStage } from './components/NotificationStage';
import { NotificationInspector } from './components/NotificationInspector';
import { NotificationDocumentationView } from './components/NotificationDocumentationView';
import { NotificationTokensSpecView } from './components/NotificationTokensSpecView';
import { SpinnerStage } from './components/SpinnerStage';
import { SpinnerInspector } from './components/SpinnerInspector';
import { SpinnerDocumentationView } from './components/SpinnerDocumentationView';
import { SpinnerTokensSpecView } from './components/SpinnerTokensSpecView';
import { ProgressBarStage } from './components/ProgressBarStage';
import { ProgressBarInspector } from './components/ProgressBarInspector';
import { ProgressBarDocumentationView } from './components/ProgressBarDocumentationView';
import { ProgressBarTokensSpecView } from './components/ProgressBarTokensSpecView';
import { TooltipStage } from './components/TooltipStage';
import { TooltipInspector } from './components/TooltipInspector';
import { TooltipDocumentationView } from './components/TooltipDocumentationView';
import { TooltipTokensSpecView } from './components/TooltipTokensSpecView';
import { PopoverStage } from './components/PopoverStage';
import { PopoverInspector } from './components/PopoverInspector';
import { PopoverDocumentationView } from './components/PopoverDocumentationView';
import { PopoverTokensSpecView } from './components/PopoverTokensSpecView';
import { SheetStage } from './components/SheetStage';
import { SheetInspector } from './components/SheetInspector';
import { SheetDocumentationView } from './components/SheetDocumentationView';
import { SheetTokensSpecView } from './components/SheetTokensSpecView';
import { AlertStage } from './components/AlertStage';
import { AlertInspector } from './components/AlertInspector';
import { AlertDocumentationView } from './components/AlertDocumentationView';
import { AlertTokensSpecView } from './components/AlertTokensSpecView';
import {
  FIGMA_COLOR_SCHEME_DEFAULTS,
  FIGMA_COLOR_SCHEME_GROUPS,
  FIGMA_COLOR_SCHEME_PALETTE,
  FIGMA_COLOR_SCHEME_TOKENS,
  ColorSwatch,
  formatColorTokenValue,
  getColorSchemeToken,
  type ColorSchemeConfig,
  type ColorSchemeMode,
} from './design-system/color-scheme';
import { ColorSchemeStage } from './components/ColorSchemeStage';
import { ColorSchemeInspector } from './components/ColorSchemeInspector';
import { ColorSchemeDocumentationView } from './components/ColorSchemeDocumentationView';
import { ColorSchemeTokensSpecView } from './components/ColorSchemeTokensSpecView';
import {
  FIGMA_TEXT_FIELD_ARCHETYPES,
  FIGMA_TEXT_FIELD_DEFAULTS,
  TEXT_FIELD_VARIANT_METRICS,
  TextField,
  clampTextFieldWidth,
  resolveTextFieldContainerHeight,
  type TextFieldConfig,
  type TextFieldVariant,
} from './design-system/text-field';
import { TextFieldStage } from './components/TextFieldStage';
import { TextFieldInspector } from './components/TextFieldInspector';
import { TextFieldDocumentationView } from './components/TextFieldDocumentationView';
import { TextFieldTokensSpecView } from './components/TextFieldTokensSpecView';
import {
  FIGMA_TOOLBARS_DEFAULTS,
  Toolbar,
  type ToolbarsConfig,
} from './design-system/toolbars';
import { ToolbarsStage } from './components/ToolbarsStage';
import { ToolbarsInspector } from './components/ToolbarsInspector';
import { ToolbarsDocumentationView } from './components/ToolbarsDocumentationView';
import { ToolbarsTokensSpecView } from './components/ToolbarsTokensSpecView';
import {
  FIGMA_MENU_DEFAULTS,
  Menu,
  addMenuDemoItem,
  addMenuSeparator,
  clampMenuWidth,
  moveMenuRow,
  removeMenuRow,
  updateMenuRow,
  type MenuConfig,
  type MenuSelectionEvent,
} from './design-system/menu';
import { MenuStage } from './components/MenuStage';
import { MenuInspector } from './components/MenuInspector';
import { MenuDocumentationView } from './components/MenuDocumentationView';
import { MenuTokensSpecView } from './components/MenuTokensSpecView';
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
  | 'window'
  | 'button'
  | 'scrollbar'
  | 'combo-box'
  | 'search-bar'
  | 'stepper'
  | 'popup-button'
  | 'selection-controls'
  | 'notification'
  | 'spinner'
  | 'progress-bar'
  | 'tooltip'
  | 'popover'
  | 'sheet'
  | 'alert'
  | 'color-scheme'
  | 'text-field'
  | 'toolbars'
  | 'menu';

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
    sizeBounds: { ...DEFAULT_CUSTOM_WINDOW_BOUNDS },
    glass: { ...FIGMA_GLASS_DEFAULTS },
  };
}

function createInitialButtonConfig(): ButtonConfig {
  return {
    ...FIGMA_BUTTON_DEFAULTS,
    glass: { ...FIGMA_BUTTON_GLASS_DEFAULTS },
  };
}

function createInitialScrollbarConfig(): ScrollbarConfig {
  return { ...FIGMA_SCROLLBAR_DEFAULTS };
}

function createInitialComboBoxConfig(): ComboBoxConfig {
  return {
    ...FIGMA_COMBO_BOX_DEFAULTS,
    options: FIGMA_COMBO_BOX_DEFAULTS.options.map((o) => ({ ...o })),
    glass: { ...FIGMA_COMBO_BOX_GLASS_DEFAULTS },
  };
}

function createInitialSearchBarConfig(): SearchBarConfig {
  return {
    ...FIGMA_SEARCH_BAR_DEFAULTS,
    glass: { ...FIGMA_SEARCH_BAR_GLASS_DEFAULTS },
  };
}

function createInitialStepperConfig(): StepperConfig {
  return {
    ...FIGMA_STEPPER_DEFAULTS,
    glass: { ...FIGMA_STEPPER_GLASS_DEFAULTS },
  };
}

function createInitialPopupButtonConfig(): PopupButtonConfig {
  return {
    ...FIGMA_POPUP_BUTTON_DEFAULTS,
    options: FIGMA_POPUP_BUTTON_DEFAULTS.options.map((o) => ({ ...o })),
    glass: { ...FIGMA_POPUP_BUTTON_GLASS_DEFAULTS },
  };
}

function createInitialSelectionControlsConfig(): SelectionControlsConfig {
  return {
    ...FIGMA_SELECTION_CONTROLS_DEFAULTS,
    checkboxItems: FIGMA_SELECTION_CONTROLS_DEFAULTS.checkboxItems.map((o) => ({ ...o })),
    radioOptions: FIGMA_SELECTION_CONTROLS_DEFAULTS.radioOptions.map((o) => ({ ...o })),
  };
}

function createInitialNotificationConfig(): NotificationConfig {
  return {
    ...FIGMA_NOTIFICATION_DEFAULTS,
    glass: { ...FIGMA_NOTIFICATION_GLASS_DEFAULTS },
  };
}

function createInitialSpinnerConfig(): SpinnerConfig {
  return { ...FIGMA_SPINNER_DEFAULTS };
}

function createInitialProgressBarConfig(): ProgressBarConfig {
  return { ...FIGMA_PROGRESS_BAR_DEFAULTS };
}

function createInitialTooltipConfig(): TooltipConfig {
  return { ...FIGMA_TOOLTIP_DEFAULTS };
}

function createInitialPopoverConfig(): PopoverConfig {
  return { ...FIGMA_POPOVER_DEFAULTS };
}

function createInitialSheetConfig(): SheetConfig {
  return { ...FIGMA_SHEET_DEFAULTS };
}

function createInitialAlertConfig(): AlertConfig {
  return {
    ...FIGMA_ALERT_DEFAULTS,
    fields: FIGMA_ALERT_DEFAULTS.fields.map((f) => ({ ...f })),
    actions: FIGMA_ALERT_DEFAULTS.actions.map((a) => ({ ...a })),
    glass: { ...FIGMA_GLASS_DEFAULTS },
  };
}

function createInitialColorSchemeConfig(): ColorSchemeConfig {
  return {
    ...FIGMA_COLOR_SCHEME_DEFAULTS,
  };
}

function createInitialTextFieldConfig(): TextFieldConfig {
  return {
    ...FIGMA_TEXT_FIELD_DEFAULTS,
  };
}

function createInitialToolbarsConfig(): ToolbarsConfig {
  return {
    ...FIGMA_TOOLBARS_DEFAULTS,
    buttonGroupItems: FIGMA_TOOLBARS_DEFAULTS.buttonGroupItems.map((i) => ({ ...i })),
    popupOptions: FIGMA_TOOLBARS_DEFAULTS.popupOptions.map((o) => ({ ...o })),
    pullDownOptions: FIGMA_TOOLBARS_DEFAULTS.pullDownOptions.map((o) => ({ ...o })),
    segmentedItems: FIGMA_TOOLBARS_DEFAULTS.segmentedItems.map((i) => ({ ...i })),
  };
}

function createInitialMenuConfig(): MenuConfig {
  return {
    ...FIGMA_MENU_DEFAULTS,
    entries: FIGMA_MENU_DEFAULTS.entries.map((entry) =>
      entry.type === 'submenu'
        ? { ...entry, items: entry.items.map((item) => ({ ...item })) }
        : { ...entry }
    ),
  };
}

export default function App() {
  const [activeComponent, setActiveComponent] = useState<ComponentId>('notification');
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

  // Component 09: Button
  const [buttonConfig, setButtonConfig] = useState<ButtonConfig>(createInitialButtonConfig);
  const [buttonPreviewOpen, setButtonPreviewOpen] = useState(false);
  const [buttonPreviewActionNote, setButtonPreviewActionNote] = useState('Ready');
  const buttonPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 10: Scrollbar
  const [scrollbarConfig, setScrollbarConfig] = useState<ScrollbarConfig>(
    createInitialScrollbarConfig
  );
  const [scrollbarPreviewOpen, setScrollbarPreviewOpen] = useState(false);
  const scrollbarPreviewBackdropRef = useRef<HTMLDivElement | null>(null);
  const scrollbarPreviewVertRef = useRef<HTMLDivElement | null>(null);
  const scrollbarPreviewHorizRef = useRef<HTMLDivElement | null>(null);

  // Component 11: Combo Box
  const [comboBoxConfig, setComboBoxConfig] = useState<ComboBoxConfig>(
    createInitialComboBoxConfig
  );
  const [comboBoxPreviewOpen, setComboBoxPreviewOpen] = useState(false);
  const [comboPreviewFormat, setComboPreviewFormat] = useState('PNG (Lossless)');
  const [comboPreviewScale, setComboPreviewScale] = useState('2x Retina');
  const comboBoxPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 12: Search Bar
  const [searchBarConfig, setSearchBarConfig] = useState<SearchBarConfig>(
    createInitialSearchBarConfig
  );
  const [searchBarActionNote, setSearchBarActionNote] = useState(
    'Type to search, click mic, or press Done'
  );
  const [searchBarPreviewOpen, setSearchBarPreviewOpen] = useState(false);
  const [searchBarPreviewQuery, setSearchBarPreviewQuery] = useState('');
  const searchBarPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 13: Stepper
  const [stepperConfig, setStepperConfig] = useState<StepperConfig>(createInitialStepperConfig);

  // Component 14: Pop-Up Button
  const [popupButtonConfig, setPopupButtonConfig] = useState<PopupButtonConfig>(
    createInitialPopupButtonConfig
  );

  // Component 15: Checkboxes & Radio Buttons
  const [selectionConfig, setSelectionConfig] = useState<SelectionControlsConfig>(
    createInitialSelectionControlsConfig
  );

  // Interactive Form & Input Controls Preview Modal (Components 13-15)
  const [formPreviewOpen, setFormPreviewOpen] = useState(false);
  const formPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Components 16-22: Overlays, Dialogs & Feedback
  const [notificationConfig, setNotificationConfig] = useState<NotificationConfig>(
    createInitialNotificationConfig
  );
  const [spinnerConfig, setSpinnerConfig] = useState<SpinnerConfig>(createInitialSpinnerConfig);
  const [progressBarConfig, setProgressBarConfig] = useState<ProgressBarConfig>(
    createInitialProgressBarConfig
  );
  const [tooltipConfig, setTooltipConfig] = useState<TooltipConfig>(createInitialTooltipConfig);
  const [popoverConfig, setPopoverConfig] = useState<PopoverConfig>(createInitialPopoverConfig);
  const [sheetConfig, setSheetConfig] = useState<SheetConfig>(createInitialSheetConfig);
  const [sheetModalOpen, setSheetModalOpen] = useState(false);
  const [alertConfig, setAlertConfig] = useState<AlertConfig>(createInitialAlertConfig);
  const [alertModalOpen, setAlertModalOpen] = useState(false);

  // Interactive Feedback & Overlay Preview Card (Components 16-20)
  const [feedbackPreviewOpen, setFeedbackPreviewOpen] = useState(false);
  const [feedbackPopoverOpen, setFeedbackPopoverOpen] = useState(true);
  const feedbackPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 23: Color Scheme
  const [colorSchemeConfig, setColorSchemeConfig] = useState<ColorSchemeConfig>(
    createInitialColorSchemeConfig
  );
  const [colorSchemePreviewOpen, setColorSchemePreviewOpen] = useState(false);
  const colorSchemePreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 24: Text Field
  const [textFieldConfig, setTextFieldConfig] = useState<TextFieldConfig>(
    createInitialTextFieldConfig
  );
  const [textFieldActionNote, setTextFieldActionNote] = useState(
    'Edit grouped, list-row, or compact fields'
  );
  const [textFieldPreviewOpen, setTextFieldPreviewOpen] = useState(false);
  const textFieldPreviewBackdropRef = useRef<HTMLDivElement | null>(null);

  // Component 25: Toolbars
  const [toolbarsConfig, setToolbarsConfig] = useState<ToolbarsConfig>(createInitialToolbarsConfig);
  const [toolbarsActionNote, setToolbarsActionNote] = useState(
    'Click any toolbar button, menu, or segment'
  );
  const [toolbarsPreviewOpen, setToolbarsPreviewOpen] = useState(false);

  // Component 26: Menu
  const [menuConfig, setMenuConfig] = useState<MenuConfig>(createInitialMenuConfig);
  const [menuLastSelected, setMenuLastSelected] = useState<MenuSelectionEvent | null>(null);
  const [menuPreviewOpen, setMenuPreviewOpen] = useState(false);

  // Interactive Controls Sheet Preview Overlay (for Slider & Toggle Switch)
  const [controlsPreviewOpen, setControlsPreviewOpen] = useState(false);

  useEffect(() => {
    if (
      !controlsPreviewOpen &&
      !tabBarPreviewOpen &&
      !typographyPreviewOpen &&
      !segmentedPreviewOpen &&
      !windowPreviewOpen &&
      !buttonPreviewOpen &&
      !scrollbarPreviewOpen &&
      !comboBoxPreviewOpen &&
      !searchBarPreviewOpen &&
      !formPreviewOpen &&
      !feedbackPreviewOpen &&
      !colorSchemePreviewOpen &&
      !textFieldPreviewOpen &&
      !toolbarsPreviewOpen &&
      !menuPreviewOpen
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
        setButtonPreviewOpen(false);
        setScrollbarPreviewOpen(false);
        setComboBoxPreviewOpen(false);
        setSearchBarPreviewOpen(false);
        setFormPreviewOpen(false);
        setFeedbackPreviewOpen(false);
        setColorSchemePreviewOpen(false);
        setTextFieldPreviewOpen(false);
        setToolbarsPreviewOpen(false);
        setMenuPreviewOpen(false);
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
    buttonPreviewOpen,
    scrollbarPreviewOpen,
    comboBoxPreviewOpen,
    searchBarPreviewOpen,
    formPreviewOpen,
    feedbackPreviewOpen,
    colorSchemePreviewOpen,
    textFieldPreviewOpen,
    toolbarsPreviewOpen,
    menuPreviewOpen,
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

  const handleApplyButtonArchetype = (presetId: ButtonArchetypePresetId) => {
    const preset = FIGMA_BUTTON_ARCHETYPES[presetId];
    setButtonConfig((prev) => ({
      ...prev,
      ...preset.patch,
      glass: { ...FIGMA_BUTTON_GLASS_DEFAULTS },
    }));
  };

  const handleApplyScrollbarArchetype = (presetId: ScrollbarArchetypePresetId) => {
    const preset = FIGMA_SCROLLBAR_ARCHETYPES[presetId];
    setScrollbarConfig((prev) => ({
      ...prev,
      ...preset.patch,
    }));
  };

  const handleAddComboBoxOption = () => {
    setComboBoxConfig((prev) => ({
      ...prev,
      options: addComboBoxOption(prev.options),
    }));
  };

  const handleUpdateComboBoxOption = (id: string, patch: Partial<Omit<ComboBoxOption, 'id'>>) => {
    setComboBoxConfig((prev) => ({
      ...prev,
      options: updateComboBoxOption(prev.options, id, patch),
    }));
  };

  const handleRemoveComboBoxOption = (id: string) => {
    setComboBoxConfig((prev) => ({
      ...prev,
      options: removeComboBoxOption(prev.options, id),
    }));
  };

  const handleMoveComboBoxOption = (id: string, direction: 'up' | 'down') => {
    setComboBoxConfig((prev) => ({
      ...prev,
      options: moveComboBoxOption(prev.options, id, direction),
    }));
  };

  const handleApplySearchBarArchetype = (presetId: SearchBarArchetypePresetId) => {
    const preset = FIGMA_SEARCH_BAR_ARCHETYPES[presetId];
    setSearchBarConfig((prev) => ({
      ...prev,
      ...preset.patch,
      glass: { ...FIGMA_SEARCH_BAR_GLASS_DEFAULTS },
    }));
    setSearchBarActionNote(`Switched to ${preset.label} (Figma ${preset.figmaNodeId})`);
  };

  // Component 13: Stepper handler
  const handleApplyStepperArchetype = (presetId: StepperArchetypePresetId) => {
    const preset = FIGMA_STEPPER_ARCHETYPES[presetId];
    setStepperConfig((prev) => ({
      ...prev,
      ...preset.patch,
      glass: { ...FIGMA_STEPPER_GLASS_DEFAULTS },
    }));
  };

  // Component 14: Pop-Up Button handlers
  const handleApplyPopupButtonArchetype = (presetId: PopupButtonArchetypePresetId) => {
    const preset = FIGMA_POPUP_BUTTON_ARCHETYPES[presetId];
    setPopupButtonConfig((prev) => ({
      ...prev,
      ...preset.patch,
      glass: { ...FIGMA_POPUP_BUTTON_GLASS_DEFAULTS },
    }));
  };

  const handleAddPopupOption = () => {
    setPopupButtonConfig((prev) => ({
      ...prev,
      options: addPopupOption(prev.options),
    }));
  };

  const handleUpdatePopupOption = (id: string, patch: Partial<Omit<PopupButtonOption, 'id'>>) => {
    setPopupButtonConfig((prev) => ({
      ...prev,
      options: updatePopupOption(prev.options, id, patch),
    }));
  };

  const handleRemovePopupOption = (id: string) => {
    setPopupButtonConfig((prev) => {
      const next = removePopupOption(prev.options, id, prev.value);
      return { ...prev, options: next.options, value: next.value };
    });
  };

  const handleMovePopupOption = (id: string, direction: 'up' | 'down') => {
    setPopupButtonConfig((prev) => ({
      ...prev,
      options: movePopupOption(prev.options, id, direction),
    }));
  };

  // Component 15: Selection Controls handlers
  const handleToggleCheckbox = (id: string) => {
    setSelectionConfig((prev) => ({
      ...prev,
      checkboxItems: toggleCheckboxItem(prev.checkboxItems, id),
    }));
  };

  const handleAddCheckbox = () => {
    setSelectionConfig((prev) => ({
      ...prev,
      checkboxItems: addCheckboxItem(prev.checkboxItems),
    }));
  };

  const handleUpdateCheckbox = (id: string, patch: Partial<Omit<SelectionOption, 'id'>>) => {
    setSelectionConfig((prev) => ({
      ...prev,
      checkboxItems: prev.checkboxItems.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleRemoveCheckbox = (id: string) => {
    setSelectionConfig((prev) => ({
      ...prev,
      checkboxItems: removeCheckboxItem(prev.checkboxItems, id),
    }));
  };

  const handleAddRadio = () => {
    setSelectionConfig((prev) => ({
      ...prev,
      radioOptions: addRadioOption(prev.radioOptions),
    }));
  };

  const handleUpdateRadio = (id: string, patch: Partial<Omit<SelectionOption, 'id'>>) => {
    setSelectionConfig((prev) => ({
      ...prev,
      radioOptions: prev.radioOptions.map((opt) => (opt.id === id ? { ...opt, ...patch } : opt)),
    }));
  };

  const handleRemoveRadio = (id: string) => {
    setSelectionConfig((prev) => {
      const next = removeRadioOption(prev.radioOptions, id, prev.radioValue);
      return { ...prev, radioOptions: next.options, radioValue: next.radioValue };
    });
  };

  // Alert handlers
  const handleAddAlertAction = () => {
    setAlertConfig((prev) => ({ ...prev, actions: addAlertAction(prev.actions) }));
  };

  const handleUpdateAlertAction = (id: string, patch: Partial<Omit<AlertAction, 'id'>>) => {
    setAlertConfig((prev) => ({ ...prev, actions: updateAlertAction(prev.actions, id, patch) }));
  };

  const handleRemoveAlertAction = (id: string) => {
    setAlertConfig((prev) => ({ ...prev, actions: removeAlertAction(prev.actions, id) }));
  };

  const handleMoveAlertAction = (id: string, direction: 'up' | 'down') => {
    setAlertConfig((prev) => ({ ...prev, actions: moveAlertAction(prev.actions, id, direction) }));
  };

  const handleAlertFieldChange = (fieldId: string, nextValue: string) => {
    setAlertConfig((prev) => ({
      ...prev,
      fields: prev.fields.map((f) => (f.id === fieldId ? { ...f, value: nextValue } : f)),
    }));
  };

  const handleApplyTextFieldArchetype = (variant: TextFieldVariant) => {
    const preset = FIGMA_TEXT_FIELD_ARCHETYPES[variant];
    setTextFieldConfig((prev) => ({
      ...prev,
      ...preset.patch,
    }));
    setTextFieldActionNote(`Applied ${preset.label} (${preset.figmaNodeId})`);
  };

    const handleOpenPreview = () => {
    if (activeComponent === 'action-sheet') {
      setActionSheetModalOpen(true);
    } else if (activeComponent === 'context-menu') {
      setContextMenuOverlayOpen(true);
    } else if (activeComponent === 'sheet') {
      setSheetModalOpen(true);
    } else if (activeComponent === 'alert') {
      setAlertModalOpen(true);
    } else if (
      activeComponent === 'notification' ||
      activeComponent === 'spinner' ||
      activeComponent === 'progress-bar' ||
      activeComponent === 'tooltip' ||
      activeComponent === 'popover'
    ) {
      setFeedbackPopoverOpen(true);
      setFeedbackPreviewOpen(true);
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
    } else if (activeComponent === 'button') {
      setButtonPreviewActionNote('Ready');
      setButtonPreviewOpen(true);
    } else if (activeComponent === 'scrollbar') {
      setScrollbarPreviewOpen(true);
    } else if (activeComponent === 'combo-box') {
      setComboBoxPreviewOpen(true);
    } else if (activeComponent === 'search-bar') {
      setSearchBarPreviewQuery(searchBarConfig.value);
      setSearchBarPreviewOpen(true);
    } else if (
      activeComponent === 'stepper' ||
      activeComponent === 'popup-button' ||
      activeComponent === 'selection-controls'
    ) {
      setFormPreviewOpen(true);
    } else if (activeComponent === 'color-scheme') {
      setColorSchemePreviewOpen(true);
    } else if (activeComponent === 'text-field') {
      setTextFieldPreviewOpen(true);
    } else if (activeComponent === 'toolbars') {
      setToolbarsPreviewOpen(true);
    } else if (activeComponent === 'menu') {
      setMenuPreviewOpen(true);
    } else {
      setControlsPreviewOpen(true);
    }
  };

  const previewButtonLabel =
    activeComponent === 'action-sheet' ||
    activeComponent === 'sheet' ||
    activeComponent === 'alert'
      ? 'Preview Modal'
      : activeComponent === 'context-menu'
        ? 'Preview Overlay'
        : 'Preview Live';

  const menuItemCount = contextMenuConfig.entries.filter((e) => e.type !== 'separator').length;
  const controlsOverlayMode =
    activeComponent === 'toggle-switch' ? toggleConfig.mode : sliderConfig.mode;
  const controlsOverlayIsDark = controlsOverlayMode === 'dark';
  const formPreviewMode =
    activeComponent === 'popup-button'
      ? popupButtonConfig.mode
      : activeComponent === 'selection-controls'
        ? selectionConfig.mode
        : stepperConfig.mode;
  const feedbackPreviewMode =
    activeComponent === 'spinner'
      ? spinnerConfig.mode
      : activeComponent === 'progress-bar'
        ? progressBarConfig.mode
        : activeComponent === 'tooltip'
          ? tooltipConfig.mode
          : activeComponent === 'popover'
            ? popoverConfig.mode
            : notificationConfig.mode;
  const activeTypographySpec = getTypographyStyle(typographyConfig.scale, typographyConfig.variant);
  const activeColorSchemeToken = getColorSchemeToken(colorSchemeConfig.selectedTokenId);
  const colorSchemePreviewMode: ColorSchemeMode =
    colorSchemeConfig.surface === 'dark' ? 'dark' : 'light';
  const textFieldMetrics = TEXT_FIELD_VARIANT_METRICS[textFieldConfig.variant];

  const catalogItems: { id: ComponentId; label: string; num: string; icon: typeof Layers }[] = [
    { id: 'action-sheet', label: 'Action Sheet', num: '01', icon: Layers },
    { id: 'context-menu', label: 'Context Menu', num: '02', icon: MenuIconLucide },
    { id: 'slider', label: 'Slider', num: '03', icon: SlidersHorizontal },
    { id: 'toggle-switch', label: 'Toggle Switch', num: '04', icon: ToggleRight },
    { id: 'tab-bar', label: 'Tab Bar', num: '05', icon: PanelBottom },
    { id: 'typography', label: 'Typography', num: '06', icon: Type },
    { id: 'segmented-control', label: 'Segmented Control', num: '07', icon: Columns3 },
    { id: 'window', label: 'Window', num: '08', icon: AppWindow },
    { id: 'button', label: 'Button', num: '09', icon: MousePointerClick },
    { id: 'scrollbar', label: 'Scrollbar', num: '10', icon: ChevronsUpDown },
    { id: 'combo-box', label: 'Combo Box', num: '11', icon: ListFilter },
    { id: 'search-bar', label: 'Search Bar', num: '12', icon: Search },
    { id: 'stepper', label: 'Stepper', num: '13', icon: ArrowUpDown },
    { id: 'popup-button', label: 'Pop-Up Button', num: '14', icon: PanelTop },
    { id: 'selection-controls', label: 'Check & Radio', num: '15', icon: CheckSquare },
    { id: 'notification', label: 'Notification', num: '16', icon: Bell },
    { id: 'spinner', label: 'Spinner', num: '17', icon: Loader2 },
    { id: 'progress-bar', label: 'Progress Bar', num: '18', icon: Minus },
    { id: 'tooltip', label: 'Tooltip', num: '19', icon: MessageSquare },
    { id: 'popover', label: 'Popover', num: '20', icon: MessageSquareMore },
    { id: 'sheet', label: 'Sheet', num: '21', icon: PanelBottomOpen },
    { id: 'alert', label: 'Alert', num: '22', icon: AlertCircle },
    { id: 'color-scheme', label: 'Color Scheme', num: '23', icon: Palette },
    { id: 'text-field', label: 'Text Field', num: '24', icon: TextCursorInput },
    { id: 'toolbars', label: 'Toolbars', num: '25', icon: LayoutGrid },
    { id: 'menu', label: 'Menu', num: '26', icon: MenuIconLucide },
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
            <div className="text-xs text-[#7D8494] md:mt-1">{catalogItems.length} components</div>
          </div>

          <nav
            aria-label="Component library"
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
                        Slightly iOS Figma 47:461 · SF Pro 17/22 · Native CSS backdrop-filter blur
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
                        Slightly iOS Figma 52:2319 · SF Pro 17/20 · Native CSS backdrop-filter blur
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
                        Slightly iOS Figma 50:1372 · 400×52 · 38×24 capsule knob with native glass blur lens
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
                        Slightly iOS Figma 50:1442 · 64×28 · Accents/Green #34C759 with native glass blur lens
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
                        Electron-ready desktop frame &amp; native blur shell
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {(() => {
                        const resolved = resolveWindowSize(
                          windowConfig.width,
                          windowConfig.height,
                          windowConfig.clampEnabled ? windowConfig.sizeBounds : undefined
                        );
                        return `${resolved.width}×${resolved.height}`;
                      })()}{' '}
                      · r:{windowConfig.cornerRadius}px · {windowConfig.windowType}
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

          {/* 09: Button */}
          {activeComponent === 'button' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Button</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 61:964 · 61:955 · 61:951 · Liquid Glass Text, Symbol Orb
                        &amp; Content Area Pills
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {buttonConfig.buttonStyle} · {buttonConfig.size} · {buttonConfig.labelStyle}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <ButtonStage
                      config={buttonConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setButtonConfig((prev) => ({ ...prev, mode }))}
                      onApplyArchetype={handleApplyButtonArchetype}
                    />

                    <ButtonInspector
                      config={buttonConfig}
                      onChange={setButtonConfig}
                      onApplyArchetype={handleApplyButtonArchetype}
                      onResetDefaults={() => setButtonConfig(createInitialButtonConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <ButtonDocumentationView
                  onOpenPreview={() => {
                    setButtonPreviewActionNote('Ready');
                    setButtonPreviewOpen(true);
                  }}
                />
              )}

              {activeView === 'tokens' && <ButtonTokensSpecView config={buttonConfig} />}
            </>
          )}

          {/* 10: Scrollbar */}
          {activeComponent === 'scrollbar' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Scrollbar
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:476 &amp; 63:472 · 12px Overlay Lane, 3px Inset &amp;
                        6px Capsule Thumb
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {scrollbarConfig.orientation} ·{' '}
                      {computeScrollbarGeometry(
                        scrollbarConfig.length,
                        scrollbarConfig.pageScale,
                        scrollbarConfig.progress
                      ).outerLength}
                      px ·{' '}
                      {formatScrollbarPageLabel(
                        scrollbarConfig.orientation,
                        scrollbarConfig.pageScale
                      )}{' '}
                      ·{' '}
                      {formatScrollbarPositionLabel(
                        scrollbarConfig.orientation,
                        scrollbarConfig.progress
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <ScrollbarStage
                      config={scrollbarConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setScrollbarConfig((prev) => ({ ...prev, mode }))}
                      onProgressChange={(progress) =>
                        setScrollbarConfig((prev) => ({ ...prev, progress }))
                      }
                      onApplyArchetype={handleApplyScrollbarArchetype}
                    />

                    <ScrollbarInspector
                      config={scrollbarConfig}
                      onChange={setScrollbarConfig}
                      onApplyArchetype={handleApplyScrollbarArchetype}
                      onResetDefaults={() => setScrollbarConfig(createInitialScrollbarConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <ScrollbarDocumentationView onOpenPreview={() => setScrollbarPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <ScrollbarTokensSpecView config={scrollbarConfig} />}
            </>
          )}

          {/* 11: Combo Box */}
          {activeComponent === 'combo-box' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Combo Box
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:1669 · 100×24px Editable Field, Nested 24×20px Chevron
                        Button &amp; Liquid Glass Popover
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {clampComboBoxWidth(comboBoxConfig.width)}×24px · {comboBoxConfig.options.length}{' '}
                      options · {comboBoxConfig.menuSurface}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <ComboBoxStage
                      config={comboBoxConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setComboBoxConfig((prev) => ({ ...prev, mode }))}
                      onValueChange={(value) => setComboBoxConfig((prev) => ({ ...prev, value }))}
                      onWidthChange={(width) =>
                        setComboBoxConfig((prev) => ({ ...prev, width: clampComboBoxWidth(width) }))
                      }
                    />

                    <ComboBoxInspector
                      config={comboBoxConfig}
                      onChange={setComboBoxConfig}
                      onAddOption={handleAddComboBoxOption}
                      onUpdateOption={handleUpdateComboBoxOption}
                      onRemoveOption={handleRemoveComboBoxOption}
                      onMoveOption={handleMoveComboBoxOption}
                      onResetDefaults={() => setComboBoxConfig(createInitialComboBoxConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <ComboBoxDocumentationView onOpenPreview={() => setComboBoxPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <ComboBoxTokensSpecView config={comboBoxConfig} />}
            </>
          )}

          {/* 12: Search Bar */}
          {activeComponent === 'search-bar' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Search Bar
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:2162 · 63:2122 · 63:2184 · 63:2191 · Accessory,
                        Sidebar, Toolbar Glass &amp; Compact Fields
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {searchBarConfig.variant} ·{' '}
                      {clampSearchBarWidth(searchBarConfig.width, searchBarConfig.variant)}×
                      {SEARCH_BAR_VARIANT_METRICS[searchBarConfig.variant].height}px ·{' '}
                      {searchBarConfig.mode}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <SearchBarStage
                      config={searchBarConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setSearchBarConfig((prev) => ({ ...prev, mode }))}
                      onValueChange={(value) => setSearchBarConfig((prev) => ({ ...prev, value }))}
                      onApplyArchetype={handleApplySearchBarArchetype}
                      lastActionNote={searchBarActionNote}
                      onSearchActionNote={setSearchBarActionNote}
                    />

                    <SearchBarInspector
                      config={searchBarConfig}
                      onChange={setSearchBarConfig}
                      onApplyArchetype={handleApplySearchBarArchetype}
                      onResetDefaults={() => {
                        setSearchBarConfig(createInitialSearchBarConfig());
                        setSearchBarActionNote('Reset to Figma defaults');
                      }}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <SearchBarDocumentationView
                  onOpenPreview={() => {
                    setSearchBarPreviewQuery(searchBarConfig.value);
                    setSearchBarPreviewOpen(true);
                  }}
                />
              )}

              {activeView === 'tokens' && <SearchBarTokensSpecView config={searchBarConfig} />}
            </>
          )}

          {/* 13: Stepper */}
          {activeComponent === 'stepper' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Stepper</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:2365 · 63:2374 · 63:2486 · 63:2431 · Pill, Field &amp;
                        Chevron Steppers
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {stepperConfig.variant} ·{' '}
                      {clampStepperWidth(stepperConfig.width, stepperConfig.variant)}×
                      {STEPPER_VARIANT_METRICS[stepperConfig.variant].height}px · val=
                      {stepperConfig.value}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <StepperStage
                      config={stepperConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setStepperConfig((prev) => ({ ...prev, mode }))}
                      onValueChange={(value) => setStepperConfig((prev) => ({ ...prev, value }))}
                      onApplyArchetype={handleApplyStepperArchetype}
                    />

                    <StepperInspector
                      config={stepperConfig}
                      onChange={setStepperConfig}
                      onApplyArchetype={handleApplyStepperArchetype}
                      onResetDefaults={() => setStepperConfig(createInitialStepperConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <StepperDocumentationView onOpenPreview={() => setFormPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <StepperTokensSpecView config={stepperConfig} />}
            </>
          )}

          {/* 14: Pop-Up Button */}
          {activeComponent === 'popup-button' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Pop-Up Button
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:2297 · 63:2306 · 63:2321 · Liquid Glass XL, Content
                        Area &amp; Inline Tinted Selectors
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {popupButtonConfig.variant} ·{' '}
                      {POPUP_BUTTON_VARIANT_METRICS[popupButtonConfig.variant].height}px ·{' '}
                      {popupButtonConfig.options.length} choices
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <PopupButtonStage
                      config={popupButtonConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) =>
                        setPopupButtonConfig((prev) => ({ ...prev, mode }))
                      }
                      onValueChange={(value) =>
                        setPopupButtonConfig((prev) => ({ ...prev, value }))
                      }
                      onApplyArchetype={handleApplyPopupButtonArchetype}
                    />

                    <PopupButtonInspector
                      config={popupButtonConfig}
                      onChange={setPopupButtonConfig}
                      onApplyArchetype={handleApplyPopupButtonArchetype}
                      onAddOption={handleAddPopupOption}
                      onUpdateOption={handleUpdatePopupOption}
                      onRemoveOption={handleRemovePopupOption}
                      onMoveOption={handleMovePopupOption}
                      onResetDefaults={() =>
                        setPopupButtonConfig(createInitialPopupButtonConfig())
                      }
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <PopupButtonDocumentationView onOpenPreview={() => setFormPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <PopupButtonTokensSpecView config={popupButtonConfig} />}
            </>
          )}

          {/* 15: Check & Radio */}
          {activeComponent === 'selection-controls' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Check &amp; Radio
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:2207 &amp; 63:2217 · 16×16px Checkboxes (Off/On/Mixed)
                        &amp; Radio Buttons
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      accent:{selectionConfig.accent} · spacing:
                      {clampSelectionSpacing(selectionConfig.spacing)}px ·{' '}
                      {selectionConfig.radioOrientation}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <SelectionControlsStage
                      config={selectionConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setSelectionConfig((prev) => ({ ...prev, mode }))}
                      onKindChange={(kind) => setSelectionConfig((prev) => ({ ...prev, kind }))}
                      onToggleCheckbox={handleToggleCheckbox}
                      onRadioChange={(radioValue) =>
                        setSelectionConfig((prev) => ({ ...prev, radioValue }))
                      }
                    />

                    <SelectionControlsInspector
                      config={selectionConfig}
                      onChange={setSelectionConfig}
                      onAddCheckbox={handleAddCheckbox}
                      onUpdateCheckbox={handleUpdateCheckbox}
                      onRemoveCheckbox={handleRemoveCheckbox}
                      onAddRadio={handleAddRadio}
                      onUpdateRadio={handleUpdateRadio}
                      onRemoveRadio={handleRemoveRadio}
                      onResetDefaults={() =>
                        setSelectionConfig(createInitialSelectionControlsConfig())
                      }
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <SelectionControlsDocumentationView
                  onOpenPreview={() => setFormPreviewOpen(true)}
                />
              )}

              {activeView === 'tokens' && (
                <SelectionControlsTokensSpecView config={selectionConfig} />
              )}
            </>
          )}

          {/* 16: Notification */}
          {activeComponent === 'notification' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Notification
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:3645 · Clear Liquid Glass Notification Banner (Stack
                        1–3 &amp; Attachment)
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {clampNotificationWidth(notificationConfig.width)}px · r:
                      {notificationConfig.cornerRadius}px · stack {notificationConfig.stack}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <NotificationStage
                      config={notificationConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setNotificationConfig((prev) => ({ ...prev, mode }))}
                      onStackChange={(stack) =>
                        setNotificationConfig((prev) => ({ ...prev, stack }))
                      }
                    />
                    <NotificationInspector
                      config={notificationConfig}
                      onChange={setNotificationConfig}
                      onResetDefaults={() =>
                        setNotificationConfig(createInitialNotificationConfig())
                      }
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <NotificationDocumentationView onOpenPreview={() => setFeedbackPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && (
                <NotificationTokensSpecView config={notificationConfig} />
              )}
            </>
          )}

          {/* 17: Spinner */}
          {activeComponent === 'spinner' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Spinner</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:3583 · 8-Blade Stepped Activity Indicator (16 / 24 /
                        35px)
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      size:{spinnerConfig.size} · {spinnerConfig.paused ? 'paused' : '0.8s steps(8)'}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <SpinnerStage
                      config={spinnerConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setSpinnerConfig((prev) => ({ ...prev, mode }))}
                      onSizeChange={(size) => setSpinnerConfig((prev) => ({ ...prev, size }))}
                    />
                    <SpinnerInspector
                      config={spinnerConfig}
                      onChange={setSpinnerConfig}
                      onResetDefaults={() => setSpinnerConfig(createInitialSpinnerConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <SpinnerDocumentationView onOpenPreview={() => setFeedbackPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <SpinnerTokensSpecView config={spinnerConfig} />}
            </>
          )}

          {/* 18: Progress Bar */}
          {activeComponent === 'progress-bar' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Progress Bar
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:3544 · Determinate &amp; Indeterminate 4px Capsule Track
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {progressBarConfig.indeterminate
                        ? 'indeterminate'
                        : `${progressBarConfig.value}/${progressBarConfig.max}`}{' '}
                      · {clampProgressWidth(progressBarConfig.width)}px
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <ProgressBarStage
                      config={progressBarConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setProgressBarConfig((prev) => ({ ...prev, mode }))}
                      onValueChange={(value) =>
                        setProgressBarConfig((prev) => ({ ...prev, value }))
                      }
                    />
                    <ProgressBarInspector
                      config={progressBarConfig}
                      onChange={setProgressBarConfig}
                      onResetDefaults={() => setProgressBarConfig(createInitialProgressBarConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <ProgressBarDocumentationView onOpenPreview={() => setFeedbackPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <ProgressBarTokensSpecView config={progressBarConfig} />}
            </>
          )}

          {/* 19: Tooltip */}
          {activeComponent === 'tooltip' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Tooltip</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:3470 · Materials/Ultrathick Hover &amp; Keyboard
                        Caption
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      placement:{tooltipConfig.placement} · delay:{tooltipConfig.delayMs}ms
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <TooltipStage
                      config={tooltipConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setTooltipConfig((prev) => ({ ...prev, mode }))}
                      onPlacementChange={(placement) =>
                        setTooltipConfig((prev) => ({ ...prev, placement }))
                      }
                    />
                    <TooltipInspector
                      config={tooltipConfig}
                      onChange={setTooltipConfig}
                      onResetDefaults={() => setTooltipConfig(createInitialTooltipConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <TooltipDocumentationView onOpenPreview={() => setFeedbackPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <TooltipTokensSpecView config={tooltipConfig} />}
            </>
          )}

          {/* 20: Popover */}
          {activeComponent === 'popover' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Popover</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:3429 · iPad Materials/Thick Panel with 13×56px Curved
                        Pointer
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {popoverConfig.width}×{popoverConfig.height}px · {popoverConfig.edge}/
                      {popoverConfig.arrowPosition}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <PopoverStage
                      config={popoverConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setPopoverConfig((prev) => ({ ...prev, mode }))}
                      onEdgeChange={(edge) => setPopoverConfig((prev) => ({ ...prev, edge }))}
                    />
                    <PopoverInspector
                      config={popoverConfig}
                      onChange={setPopoverConfig}
                      onResetDefaults={() => setPopoverConfig(createInitialPopoverConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <PopoverDocumentationView onOpenPreview={() => setFeedbackPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <PopoverTokensSpecView config={popoverConfig} />}
            </>
          )}

          {/* 21: Sheet */}
          {activeComponent === 'sheet' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Sheet</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:3266 · Elevated iPad Modal Sheet with Grabber &amp;
                        Toolbar
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {clampSheetWidth(sheetConfig.width)}×{clampSheetHeight(sheetConfig.height)}px ·
                      r:{sheetConfig.cornerRadius}px
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <SheetStage
                      config={sheetConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setSheetConfig((prev) => ({ ...prev, mode }))}
                      onSearchQueryChange={(searchQuery) =>
                        setSheetConfig((prev) => ({ ...prev, searchQuery }))
                      }
                      onOpenModal={() => setSheetModalOpen(true)}
                    />
                    <SheetInspector
                      config={sheetConfig}
                      onChange={setSheetConfig}
                      onResetDefaults={() => setSheetConfig(createInitialSheetConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <SheetDocumentationView onOpenPreview={() => setSheetModalOpen(true)} />
              )}

              {activeView === 'tokens' && <SheetTokensSpecView config={sheetConfig} />}
            </>
          )}

          {/* 22: Alert */}
          {activeComponent === 'alert' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Alert</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:2771 · Liquid Glass Dialog with Grouped Text Inputs
                        &amp; Role Pills
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {clampAlertWidth(alertConfig.width)}px · {alertConfig.actions.length} actions ·{' '}
                      {alertConfig.buttonLayout}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <AlertStage
                      config={alertConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setAlertConfig((prev) => ({ ...prev, mode }))}
                      onFieldChange={handleAlertFieldChange}
                      onOpenModal={() => setAlertModalOpen(true)}
                    />
                    <AlertInspector
                      config={alertConfig}
                      onChange={setAlertConfig}
                      onAddAction={handleAddAlertAction}
                      onUpdateAction={handleUpdateAlertAction}
                      onRemoveAction={handleRemoveAlertAction}
                      onMoveAction={handleMoveAlertAction}
                      onResetDefaults={() => setAlertConfig(createInitialAlertConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <AlertDocumentationView onOpenPreview={() => setAlertModalOpen(true)} />
              )}

              {activeView === 'tokens' && <AlertTokensSpecView config={alertConfig} />}
            </>
          )}

          {/* 23: Color Scheme */}
          {activeComponent === 'color-scheme' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Color Scheme
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:3754 · {FIGMA_COLOR_SCHEME_GROUPS.length} Variable
                        Groups · {FIGMA_COLOR_SCHEME_TOKENS.length} Semantic Tokens
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {activeColorSchemeToken.figmaVariable} ·{' '}
                      {formatColorTokenValue(
                        activeColorSchemeToken,
                        colorSchemePreviewMode,
                        colorSchemeConfig.format
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <ColorSchemeStage
                      config={colorSchemeConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onSelectToken={(selectedTokenId) =>
                        setColorSchemeConfig((prev) => ({ ...prev, selectedTokenId }))
                      }
                      onChange={(patch) =>
                        setColorSchemeConfig((prev) => ({ ...prev, ...patch }))
                      }
                    />
                    <ColorSchemeInspector
                      config={colorSchemeConfig}
                      onChange={(patch) =>
                        setColorSchemeConfig((prev) => ({ ...prev, ...patch }))
                      }
                      onReset={() => setColorSchemeConfig(createInitialColorSchemeConfig())}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <ColorSchemeDocumentationView
                  onOpenPreview={() => setColorSchemePreviewOpen(true)}
                />
              )}

              {activeView === 'tokens' && <ColorSchemeTokensSpecView />}
            </>
          )}

          {/* 24: Text Field */}
          {activeComponent === 'text-field' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Text Field
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 63:3997 · 63:4009 · 63:4014 — Grouped Stack, List Row
                        &amp; Compact Desktop
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {clampTextFieldWidth(textFieldConfig.width, textFieldConfig.variant)}×
                      {textFieldConfig.variant === 'grouped'
                        ? resolveTextFieldContainerHeight(
                            'grouped',
                            textFieldConfig.secondField ? 2 : 1
                          )
                        : textFieldMetrics.rowHeight}
                      px · r:{textFieldMetrics.cornerRadius}px · {textFieldConfig.variant}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <TextFieldStage
                      config={textFieldConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setTextFieldConfig((prev) => ({ ...prev, mode }))}
                      onApplyArchetype={handleApplyTextFieldArchetype}
                      onValueChange={(value) => setTextFieldConfig((prev) => ({ ...prev, value }))}
                      onSecondaryValueChange={(secondaryValue) =>
                        setTextFieldConfig((prev) => ({ ...prev, secondaryValue }))
                      }
                      lastActionNote={textFieldActionNote}
                      onActionNote={setTextFieldActionNote}
                    />
                    <TextFieldInspector
                      config={textFieldConfig}
                      onChange={setTextFieldConfig}
                      onApplyArchetype={handleApplyTextFieldArchetype}
                      onResetDefaults={() => {
                        setTextFieldConfig(createInitialTextFieldConfig());
                        setTextFieldActionNote('Reset to Figma 63:3997 defaults');
                      }}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <TextFieldDocumentationView onOpenPreview={() => setTextFieldPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <TextFieldTokensSpecView config={textFieldConfig} />}
            </>
          )}

          {/* 25: Toolbars */}
          {activeComponent === 'toolbars' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">
                        Toolbars
                      </h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 65:1206–65:1554 · XL 36px Liquid Glass Button, Group,
                        Pop-Up, Pull Down &amp; Segmented Control
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      36px tall · r:1000px · blur(6px) · {toolbarsConfig.mode}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <ToolbarsStage
                      config={toolbarsConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setToolbarsConfig((prev) => ({ ...prev, mode }))}
                      onActiveElementChange={(activeElement) =>
                        setToolbarsConfig((prev) => ({ ...prev, activeElement }))
                      }
                      onPopupChange={(popupValue) =>
                        setToolbarsConfig((prev) => ({ ...prev, popupValue }))
                      }
                      onSegmentedChange={(segmentedValue) =>
                        setToolbarsConfig((prev) => ({ ...prev, segmentedValue }))
                      }
                      lastActionNote={toolbarsActionNote}
                      onActionNote={setToolbarsActionNote}
                    />
                    <ToolbarsInspector
                      config={toolbarsConfig}
                      onChange={setToolbarsConfig}
                      onResetDefaults={() => {
                        setToolbarsConfig(createInitialToolbarsConfig());
                        setToolbarsActionNote('Reset to Figma 65:1206–65:1554 defaults');
                      }}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <ToolbarsDocumentationView onOpenPreview={() => setToolbarsPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <ToolbarsTokensSpecView config={toolbarsConfig} />}
            </>
          )}

          {/* 26: Menu */}
          {activeComponent === 'menu' && (
            <>
              {activeView === 'playground' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight text-[#111318]">Menu</h1>
                      <p className="mt-1 text-sm text-[#5B6170]">
                        Slightly iOS Figma 65:723 · 244px macOS Liquid Glass Pull-Down Menu with
                        Shortcuts &amp; Submenus
                      </p>
                    </div>
                    <div className="font-mono text-xs text-[#5B6170] tabular-nums">
                      {clampMenuWidth(menuConfig.width)}px · r:12px · {menuConfig.entries.length}{' '}
                      entries
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <MenuStage
                      config={menuConfig}
                      backdrop={backdrop}
                      onBackdropChange={setBackdrop}
                      onModeChange={(mode) => setMenuConfig((prev) => ({ ...prev, mode }))}
                      lastSelected={menuLastSelected}
                      onSelect={(event) => setMenuLastSelected(event)}
                      onClearSelected={() => setMenuLastSelected(null)}
                    />
                    <MenuInspector
                      config={menuConfig}
                      onChange={setMenuConfig}
                      onAddItem={() =>
                        setMenuConfig((prev) => ({
                          ...prev,
                          entries: addMenuDemoItem(prev.entries),
                        }))
                      }
                      onAddSeparator={() =>
                        setMenuConfig((prev) => ({
                          ...prev,
                          entries: addMenuSeparator(prev.entries),
                        }))
                      }
                      onUpdateRow={(id, patch) =>
                        setMenuConfig((prev) => ({
                          ...prev,
                          entries: updateMenuRow(prev.entries, id, patch),
                        }))
                      }
                      onRemoveRow={(id) =>
                        setMenuConfig((prev) => ({
                          ...prev,
                          entries: removeMenuRow(prev.entries, id),
                        }))
                      }
                      onMoveRow={(id, direction) =>
                        setMenuConfig((prev) => ({
                          ...prev,
                          entries: moveMenuRow(prev.entries, id, direction),
                        }))
                      }
                      onResetDefaults={() => {
                        setMenuConfig(createInitialMenuConfig());
                        setMenuLastSelected(null);
                      }}
                    />
                  </div>
                </div>
              )}

              {activeView === 'documentation' && (
                <MenuDocumentationView onOpenPreview={() => setMenuPreviewOpen(true)} />
              )}

              {activeView === 'tokens' && <MenuTokensSpecView config={menuConfig} />}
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
                width={windowConfig.width}
                height={windowPreviewZoomed ? windowConfig.height + 90 : windowConfig.height}
                sizeBounds={windowConfig.clampEnabled ? windowConfig.sizeBounds : undefined}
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

      {/* Live Interactive Button Bar & Action Sheet Card Preview */}
      {buttonPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="button-preview-overlay"
        >
          <div
            onClick={() => setButtonPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[480px] overflow-hidden rounded-[34px] border border-white/25 shadow-2xl animate-[nbSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div ref={buttonPreviewBackdropRef} className="absolute inset-0">
              <StageBackdropLayer backdrop={backdrop} />
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={buttonConfig.mode}
                backdropRef={buttonPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={buttonConfig.mode}
                      >
                        BUTTON ARCHETYPES IN CONTEXT
                      </Typography>
                      <Typography
                        scale="title-3"
                        variant="emphasized"
                        mode={buttonConfig.mode}
                      >
                        Action Bar &amp; Media Controls
                      </Typography>
                    </div>
                    <Button
                      ariaLabel="Close button preview"
                      symbol="check"
                      labelStyle="icon-only"
                      buttonStyle="glass"
                      size="medium"
                      mode={buttonConfig.mode}
                      backdropRef={buttonPreviewBackdropRef}
                      backdropRevision={backdrop}
                      onClick={() => setButtonPreviewOpen(false)}
                    />
                  </div>

                  {/* Content Area Small Row */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 ${
                      buttonConfig.mode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/75'
                    }`}
                  >
                    <div>
                      <Typography
                        scale="subheadline"
                        variant="emphasized"
                        mode={buttonConfig.mode}
                      >
                        Spatial Audio Preview
                      </Typography>
                      <Typography scale="footnote" color="secondary" mode={buttonConfig.mode}>
                        Status: {buttonPreviewActionNote}
                      </Typography>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        label="Play"
                        symbol="play"
                        size="small"
                        buttonStyle="bordered-prominent"
                        labelStyle="title-and-icon"
                        mode={buttonConfig.mode}
                        accent={buttonConfig.accent}
                        onClick={() => setButtonPreviewActionNote('Playing track')}
                      />
                      <Button
                        label="Share"
                        symbol="share"
                        size="small"
                        buttonStyle="bordered"
                        labelStyle="title-and-icon"
                        mode={buttonConfig.mode}
                        accent={buttonConfig.accent}
                        onClick={() => setButtonPreviewActionNote('Share sheet ready')}
                      />
                    </div>
                  </div>

                  {/* Liquid Glass 50px Action Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                    <Button
                      label="Cancel"
                      buttonStyle="glass"
                      size="large"
                      mode={buttonConfig.mode}
                      backdropRef={buttonPreviewBackdropRef}
                      backdropRevision={backdrop}
                      onClick={() => setButtonPreviewOpen(false)}
                    />
                    <div className="flex items-center gap-2.5">
                      <Button
                        label={buttonConfig.label}
                        symbol={buttonConfig.symbol}
                        customIcon={
                          buttonConfig.iconSource === 'custom' &&
                          buttonConfig.customIcon?.trim()
                            ? buttonConfig.customIcon
                            : undefined
                        }
                        buttonStyle={buttonConfig.buttonStyle}
                        size={buttonConfig.size}
                        labelStyle={buttonConfig.labelStyle}
                        mode={buttonConfig.mode}
                        accent={buttonConfig.accent}
                        destructive={buttonConfig.destructive}
                        disabled={!buttonConfig.enabled}
                        glass={buttonConfig.glass}
                        backdropRef={buttonPreviewBackdropRef}
                        backdropRevision={backdrop}
                        onClick={() =>
                          setButtonPreviewActionNote(
                            `Triggered "${buttonConfig.label}" (${buttonConfig.buttonStyle})`
                          )
                        }
                      />
                      <Button
                        ariaLabel="Confirm action"
                        symbol="check"
                        labelStyle="icon-only"
                        buttonStyle="glass-prominent"
                        size="large"
                        mode={buttonConfig.mode}
                        accent={buttonConfig.accent}
                        backdropRef={buttonPreviewBackdropRef}
                        backdropRevision={backdrop}
                        onClick={() => setButtonPreviewActionNote('Confirmed with symbol orb')}
                      />
                    </div>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Interactive Dual-Axis Scrollbar Preview */}
      {scrollbarPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="scrollbar-preview-overlay"
        >
          <div
            onClick={() => setScrollbarPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[500px] overflow-hidden rounded-[34px] border border-white/25 shadow-2xl animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div ref={scrollbarPreviewBackdropRef} className="absolute inset-0">
              <StageBackdropLayer backdrop={backdrop} />
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={scrollbarConfig.mode}
                backdropRef={scrollbarPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={scrollbarConfig.mode}
                      >
                        DUAL-AXIS SCROLLABLE PANE
                      </Typography>
                      <Typography
                        scale="title-3"
                        variant="emphasized"
                        mode={scrollbarConfig.mode}
                      >
                        Synced Overlay Scrollbars
                      </Typography>
                    </div>
                    <Button
                      ariaLabel="Close scrollbar preview"
                      symbol="check"
                      labelStyle="icon-only"
                      buttonStyle="glass"
                      size="medium"
                      mode={scrollbarConfig.mode}
                      backdropRef={scrollbarPreviewBackdropRef}
                      backdropRevision={backdrop}
                      onClick={() => setScrollbarPreviewOpen(false)}
                    />
                  </div>

                  {/* Vertical Synced List */}
                  <div
                    className={`flex h-44 overflow-hidden rounded-2xl border ${
                      scrollbarConfig.mode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/80'
                    }`}
                  >
                    <div
                      ref={scrollbarPreviewVertRef}
                      className="flex-1 overflow-y-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                      <div className="flex flex-col gap-2">
                        {[
                          '01 · Action Sheet',
                          '02 · Context Menu',
                          '03 · Slider',
                          '04 · Toggle Switch',
                          '05 · Tab Bar',
                          '06 · Typography',
                          '07 · Segmented Control',
                          '08 · Window',
                          '09 · Button',
                          '10 · Scrollbar',
                        ].map((item) => (
                          <div
                            key={item}
                            className={`rounded-xl border px-3 py-2 text-xs font-medium ${
                              scrollbarConfig.mode === 'dark'
                                ? 'border-white/10 bg-white/[0.05] text-white'
                                : 'border-black/6 bg-white text-[#111318]'
                            }`}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center pr-0.5">
                      <Scrollbar
                        orientation="vertical"
                        mode={scrollbarConfig.mode}
                        appearance={scrollbarConfig.appearance}
                        expandOnHover={scrollbarConfig.expandOnHover}
                        targetRef={scrollbarPreviewVertRef}
                        ariaLabel="Preview vertical scrollbar"
                      />
                    </div>
                  </div>

                  {/* Horizontal Synced Strip */}
                  <div
                    className={`flex flex-col overflow-hidden rounded-2xl border ${
                      scrollbarConfig.mode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/80'
                    }`}
                  >
                    <div
                      ref={scrollbarPreviewHorizRef}
                      className="flex gap-2.5 overflow-x-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                      {['12px Lane', '3px Inset', '6px Thumb', 'r:1000 Capsule', '0.50 Alpha'].map(
                        (chip) => (
                          <div
                            key={chip}
                            className={`shrink-0 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                              scrollbarConfig.mode === 'dark'
                                ? 'border-white/10 bg-white/[0.05] text-white'
                                : 'border-black/6 bg-white text-[#111318]'
                            }`}
                          >
                            {chip}
                          </div>
                        )
                      )}
                    </div>
                    <div className="flex justify-center pb-0.5">
                      <Scrollbar
                        orientation="horizontal"
                        mode={scrollbarConfig.mode}
                        appearance={scrollbarConfig.appearance}
                        expandOnHover={scrollbarConfig.expandOnHover}
                        targetRef={scrollbarPreviewHorizRef}
                        ariaLabel="Preview horizontal scrollbar"
                      />
                    </div>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Interactive Combo Box Export Inspector Preview */}
      {comboBoxPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="combo-box-preview-overlay"
        >
          <div
            onClick={() => setComboBoxPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[460px] animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[34px] border border-white/25 shadow-2xl">
              <div ref={comboBoxPreviewBackdropRef} className="absolute inset-0">
                <StageBackdropLayer backdrop={backdrop} />
              </div>
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={comboBoxConfig.mode}
                backdropRef={comboBoxPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5 pb-8">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={comboBoxConfig.mode}
                      >
                        INSPECTOR EXPORT PANEL
                      </Typography>
                      <Typography
                        scale="title-3"
                        variant="emphasized"
                        mode={comboBoxConfig.mode}
                      >
                        Live Combo Box Controls
                      </Typography>
                    </div>
                    <Button
                      ariaLabel="Close combo box preview"
                      symbol="check"
                      labelStyle="icon-only"
                      buttonStyle="glass"
                      size="medium"
                      mode={comboBoxConfig.mode}
                      backdropRef={comboBoxPreviewBackdropRef}
                      backdropRevision={backdrop}
                      onClick={() => setComboBoxPreviewOpen(false)}
                    />
                  </div>

                  <div
                    className={`flex flex-col gap-3.5 rounded-2xl border p-4 ${
                      comboBoxConfig.mode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <Typography scale="subheadline" mode={comboBoxConfig.mode}>
                        Preset
                      </Typography>
                      <ComboBox
                        value={comboBoxConfig.value}
                        onChange={(value) => setComboBoxConfig((prev) => ({ ...prev, value }))}
                        options={comboBoxConfig.options}
                        placeholder={comboBoxConfig.placeholder}
                        showText={comboBoxConfig.showText}
                        mode={comboBoxConfig.mode}
                        width={Math.max(160, clampComboBoxWidth(comboBoxConfig.width))}
                        menuSurface={comboBoxConfig.menuSurface}
                        filterable={comboBoxConfig.filterable}
                        allowCustomValue={comboBoxConfig.allowCustomValue}
                        glass={comboBoxConfig.glass}
                        backdropRef={comboBoxPreviewBackdropRef}
                        backdropRevision={backdrop}
                        ariaLabel="Preset selector"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <Typography scale="subheadline" mode={comboBoxConfig.mode}>
                        Format
                      </Typography>
                      <ComboBox
                        value={comboPreviewFormat}
                        onChange={setComboPreviewFormat}
                        options={[
                          { id: 'png', label: 'PNG (Lossless)' },
                          { id: 'svg', label: 'SVG Vector' },
                          { id: 'webp', label: 'WebP (90%)' },
                          { id: 'pdf', label: 'PDF Print' },
                        ]}
                        mode={comboBoxConfig.mode}
                        width={160}
                        menuSurface={comboBoxConfig.menuSurface}
                        glass={comboBoxConfig.glass}
                        backdropRef={comboBoxPreviewBackdropRef}
                        backdropRevision={backdrop}
                        ariaLabel="Export format selector"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <Typography scale="subheadline" mode={comboBoxConfig.mode}>
                        Scale
                      </Typography>
                      <ComboBox
                        value={comboPreviewScale}
                        onChange={setComboPreviewScale}
                        options={[
                          { id: '1x', label: '1x Standard' },
                          { id: '2x', label: '2x Retina' },
                          { id: '3x', label: '3x Super Retina' },
                        ]}
                        mode={comboBoxConfig.mode}
                        width={160}
                        menuSurface={comboBoxConfig.menuSurface}
                        glass={comboBoxConfig.glass}
                        backdropRef={comboBoxPreviewBackdropRef}
                        backdropRevision={backdrop}
                        ariaLabel="Export scale selector"
                      />
                    </div>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Interactive Search Bar Spotlight & Component Filter Preview */}
      {searchBarPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="search-bar-preview-overlay"
        >
          <div
            onClick={() => setSearchBarPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[460px] overflow-hidden rounded-[34px] border border-white/25 shadow-2xl animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div ref={searchBarPreviewBackdropRef} className="absolute inset-0">
              <StageBackdropLayer backdrop={backdrop} />
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={searchBarConfig.mode}
                backdropRef={searchBarPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5">
                  <div>
                    <Typography
                      scale="caption-1"
                      variant="emphasized"
                      color="accent"
                      mode={searchBarConfig.mode}
                    >
                      LIVE COMMAND FILTER
                    </Typography>
                    <Typography
                      scale="title-3"
                      variant="emphasized"
                      mode={searchBarConfig.mode}
                    >
                      Search Slightly iOS
                    </Typography>
                  </div>

                  <SearchBar
                    variant="accessory"
                    value={searchBarPreviewQuery}
                    onChange={setSearchBarPreviewQuery}
                    onDoneClick={() => setSearchBarPreviewOpen(false)}
                    placeholder="Filter 24 components..."
                    mode={searchBarConfig.mode}
                    width={330}
                    showMic={searchBarConfig.showMic}
                    showDoneButton={true}
                    glass={searchBarConfig.glass}
                    backdropRef={searchBarPreviewBackdropRef}
                    backdropRevision={backdrop}
                    ariaLabel="Live component filter"
                  />

                  <div
                    className={`flex max-h-48 flex-col gap-1.5 overflow-y-auto rounded-2xl border p-2.5 ${
                      searchBarConfig.mode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/80'
                    }`}
                  >
                    {catalogItems
                      .filter((item) =>
                        item.label.toLowerCase().includes(searchBarPreviewQuery.trim().toLowerCase())
                      )
                      .map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            handleComponentChange(item.id);
                            setSearchBarPreviewOpen(false);
                          }}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                            searchBarConfig.mode === 'dark'
                              ? 'text-white hover:bg-white/10'
                              : 'text-[#111318] hover:bg-black/5'
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="font-mono text-[11px] opacity-60 tabular-nums">
                            {item.num}
                          </span>
                        </button>
                      ))}
                    {catalogItems.filter((item) =>
                      item.label.toLowerCase().includes(searchBarPreviewQuery.trim().toLowerCase())
                    ).length === 0 && (
                      <div
                        className={`py-4 text-center text-xs ${
                          searchBarConfig.mode === 'dark' ? 'text-white/55' : 'text-[#667085]'
                        }`}
                      >
                        No matching components
                      </div>
                    )}
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Interactive Form & Input Controls Sheet Preview (Components 13-15) */}
      {formPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="form-controls-preview-overlay"
        >
          <div
            onClick={() => setFormPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[460px] animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[34px] border border-white/25 shadow-2xl">
              <div ref={formPreviewBackdropRef} className="absolute inset-0">
                <StageBackdropLayer backdrop={backdrop} />
              </div>
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={formPreviewMode}
                backdropRef={formPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5 pb-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={formPreviewMode}
                      >
                        FORM &amp; INPUT CONTROLS
                      </Typography>
                      <Typography scale="title-3" variant="emphasized" mode={formPreviewMode}>
                        Appearance Preferences
                      </Typography>
                    </div>
                    <Button
                      ariaLabel="Close form controls preview"
                      symbol="check"
                      labelStyle="icon-only"
                      buttonStyle="glass"
                      size="medium"
                      mode={formPreviewMode}
                      backdropRef={formPreviewBackdropRef}
                      backdropRevision={backdrop}
                      onClick={() => setFormPreviewOpen(false)}
                    />
                  </div>

                  <div
                    className={`flex flex-col gap-4 rounded-2xl border p-4 ${
                      formPreviewMode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/84'
                    }`}
                  >
                    {/* Stepper Row */}
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <Typography scale="subheadline" variant="emphasized" mode={formPreviewMode}>
                          Corner Radius
                        </Typography>
                        <Typography scale="footnote" color="secondary" mode={formPreviewMode}>
                          Value: {stepperConfig.value}px
                        </Typography>
                      </div>
                      <Stepper
                        variant={stepperConfig.variant}
                        value={stepperConfig.value}
                        onChange={(value) => setStepperConfig((prev) => ({ ...prev, value }))}
                        min={stepperConfig.min}
                        max={stepperConfig.max}
                        step={stepperConfig.step}
                        wraps={stepperConfig.wraps}
                        editable={stepperConfig.editable}
                        mode={formPreviewMode}
                        surface={stepperConfig.surface}
                        glass={stepperConfig.glass}
                        backdropRef={formPreviewBackdropRef}
                        backdropRevision={backdrop}
                        ariaLabel="Preview corner radius stepper"
                      />
                    </div>

                    {/* Pop-Up Button Row */}
                    <div
                      className={`flex items-center justify-between gap-4 border-t pt-3.5 ${
                        formPreviewMode === 'dark' ? 'border-white/10' : 'border-black/6'
                      }`}
                    >
                      <Typography scale="subheadline" variant="emphasized" mode={formPreviewMode}>
                        Preset Profile
                      </Typography>
                      <PopupButton
                        variant={popupButtonConfig.variant}
                        value={popupButtonConfig.value}
                        onChange={(value) =>
                          setPopupButtonConfig((prev) => ({ ...prev, value }))
                        }
                        options={popupButtonConfig.options}
                        mode={formPreviewMode}
                        menuSurface={popupButtonConfig.menuSurface}
                        glass={popupButtonConfig.glass}
                        backdropRef={formPreviewBackdropRef}
                        backdropRevision={backdrop}
                        ariaLabel="Preview profile pop-up"
                      />
                    </div>

                    {/* Checkboxes & RadioGroup */}
                    <div
                      className={`grid gap-4 border-t pt-3.5 sm:grid-cols-2 ${
                        formPreviewMode === 'dark' ? 'border-white/10' : 'border-black/6'
                      }`}
                    >
                      <div className="flex flex-col items-start gap-2.5">
                        {selectionConfig.checkboxItems.slice(0, 3).map((item) => (
                          <Checkbox
                            key={item.id}
                            label={item.label}
                            checked={Boolean(item.checked)}
                            indeterminate={Boolean(item.indeterminate)}
                            mode={formPreviewMode}
                            accent={selectionConfig.accent}
                            active={selectionConfig.active}
                            spacing={selectionConfig.spacing}
                            onChange={() => handleToggleCheckbox(item.id)}
                          />
                        ))}
                      </div>
                      <RadioGroup
                        value={selectionConfig.radioValue}
                        onChange={(radioValue) =>
                          setSelectionConfig((prev) => ({ ...prev, radioValue }))
                        }
                        options={selectionConfig.radioOptions}
                        mode={formPreviewMode}
                        accent={selectionConfig.accent}
                        active={selectionConfig.active}
                        spacing={selectionConfig.spacing}
                        ariaLabel="Preview surface radio options"
                      />
                    </div>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Interactive SheetModal Preview (Component 21) */}
      <SheetModal
        open={sheetModalOpen}
        onClose={() => setSheetModalOpen(false)}
        onConfirm={() => setSheetModalOpen(false)}
        title={sheetConfig.title}
        subtitle={sheetConfig.subtitle}
        showSubtitle={sheetConfig.showSubtitle}
        showGrabber={sheetConfig.showGrabber}
        showSearch={sheetConfig.showSearch}
        searchQuery={sheetConfig.searchQuery}
        onSearchChange={(searchQuery) => setSheetConfig((prev) => ({ ...prev, searchQuery }))}
        dockedBottom={sheetConfig.dockedBottom}
        mode={sheetConfig.mode}
        width={sheetConfig.width}
        height={sheetConfig.height}
        cornerRadius={sheetConfig.cornerRadius}
      >
        <div className="flex flex-col gap-3 p-5 text-sm">
          <p className="opacity-75">
            Live SheetModal dialog with Escape key, backdrop dismissal, and interactive toolbar
            actions.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {['Export Design Tokens', 'Download Library Bundle', 'Inspect Specs', 'Copy Code'].map(
              (item) => (
                <div
                  key={item}
                  className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                    sheetConfig.mode === 'dark'
                      ? 'border-white/10 bg-white/[0.05]'
                      : 'border-black/8 bg-[#FAFBFD]'
                  }`}
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </SheetModal>

      {/* Live Interactive AlertModal Preview (Component 22) */}
      <AlertModal
        open={alertModalOpen}
        onClose={() => setAlertModalOpen(false)}
        title={alertConfig.title}
        message={alertConfig.message}
        showMessage={alertConfig.showMessage}
        showTextField={alertConfig.showTextField}
        secondField={alertConfig.secondField}
        fields={alertConfig.fields}
        onFieldChange={handleAlertFieldChange}
        buttonLayout={alertConfig.buttonLayout}
        actions={alertConfig.actions}
        mode={alertConfig.mode}
        width={alertConfig.width}
        cornerRadius={alertConfig.cornerRadius}
        glass={alertConfig.glass}
      />

      {/* Live Interactive Overlays & Feedback Preview Sheet (Components 16-20) */}
      {feedbackPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="feedback-preview-overlay"
        >
          <div
            onClick={() => setFeedbackPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[480px] animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[34px] border border-white/25 shadow-2xl">
              <div ref={feedbackPreviewBackdropRef} className="absolute inset-0">
                <StageBackdropLayer backdrop={backdrop} />
              </div>
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={feedbackPreviewMode}
                backdropRef={feedbackPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={feedbackPreviewMode}
                      >
                        OVERLAYS &amp; FEEDBACK
                      </Typography>
                      <Typography scale="title-3" variant="emphasized" mode={feedbackPreviewMode}>
                        Sync Status Center
                      </Typography>
                    </div>
                    <Button
                      ariaLabel="Close overlays preview"
                      symbol="check"
                      labelStyle="icon-only"
                      buttonStyle="glass"
                      size="medium"
                      mode={feedbackPreviewMode}
                      backdropRef={feedbackPreviewBackdropRef}
                      backdropRevision={backdrop}
                      onClick={() => setFeedbackPreviewOpen(false)}
                    />
                  </div>

                  <div className="flex justify-center">
                    <Notification
                      title={notificationConfig.title}
                      message={notificationConfig.message}
                      time={notificationConfig.time}
                      iconPreset={notificationConfig.iconPreset}
                      showImage={notificationConfig.showImage}
                      stack={notificationConfig.stack}
                      mode={feedbackPreviewMode}
                      width={380}
                      backdropRef={feedbackPreviewBackdropRef}
                      backdropRevision={backdrop}
                    />
                  </div>

                  <div
                    className={`flex flex-col gap-3 rounded-2xl border p-4 ${
                      feedbackPreviewMode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/86'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <Spinner
                        size="medium"
                        showLabel
                        label={spinnerConfig.label}
                        mode={feedbackPreviewMode}
                      />
                      <Tooltip
                        label={tooltipConfig.label}
                        shortcut={tooltipConfig.showShortcut ? tooltipConfig.shortcut : undefined}
                        placement="top"
                        mode={feedbackPreviewMode}
                      >
                        <Popover
                          open={feedbackPopoverOpen}
                          onOpenChange={setFeedbackPopoverOpen}
                          edge="top"
                          arrowPosition="center"
                          width={200}
                          height={150}
                          mode={feedbackPreviewMode}
                          anchor={
                            <Button
                              label={feedbackPopoverOpen ? 'Hide Popover' : 'Show Popover'}
                              buttonStyle="bordered"
                              size="small"
                              mode={feedbackPreviewMode}
                              onClick={() => setFeedbackPopoverOpen((o) => !o)}
                            />
                          }
                        >
                          <div className="p-4 text-xs">
                            <div className="font-semibold">{popoverConfig.title}</div>
                            <p className="mt-1 opacity-70">{popoverConfig.subtitle}</p>
                          </div>
                        </Popover>
                      </Tooltip>
                    </div>

                    <ProgressBar
                      value={progressBarConfig.value}
                      max={progressBarConfig.max}
                      indeterminate={progressBarConfig.indeterminate}
                      showLabel
                      label={progressBarConfig.label}
                      showPercent
                      accent={progressBarConfig.accent}
                      mode={feedbackPreviewMode}
                      width="100%"
                    />
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Interactive Color Scheme Theme Preview Sheet (Component 23) */}
      {colorSchemePreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="color-scheme-preview-overlay"
        >
          <div
            onClick={() => setColorSchemePreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[520px] animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[34px] border border-white/25 shadow-2xl">
              <div ref={colorSchemePreviewBackdropRef} className="absolute inset-0">
                <StageBackdropLayer backdrop={backdrop} />
              </div>
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={colorSchemePreviewMode}
                backdropRef={colorSchemePreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={colorSchemePreviewMode}
                      >
                        COLOR SCHEME · 63:3754
                      </Typography>
                      <Typography
                        scale="title-3"
                        variant="emphasized"
                        mode={colorSchemePreviewMode}
                      >
                        Semantic Theme Preview
                      </Typography>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setColorSchemeConfig((prev) => ({
                            ...prev,
                            surface: prev.surface === 'dark' ? 'light' : 'dark',
                          }))
                        }
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          colorSchemePreviewMode === 'dark'
                            ? 'bg-white/14 text-white hover:bg-white/22'
                            : 'bg-black/8 text-[#111318] hover:bg-black/14'
                        }`}
                      >
                        {colorSchemePreviewMode === 'dark' ? 'Dark Mode' : 'Light Mode'}
                      </button>
                      <Button
                        ariaLabel="Close color scheme preview"
                        symbol="check"
                        labelStyle="icon-only"
                        buttonStyle="glass"
                        size="medium"
                        mode={colorSchemePreviewMode}
                        backdropRef={colorSchemePreviewBackdropRef}
                        backdropRevision={backdrop}
                        onClick={() => setColorSchemePreviewOpen(false)}
                      />
                    </div>
                  </div>

                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      backgroundColor:
                        FIGMA_COLOR_SCHEME_PALETTE[colorSchemePreviewMode].backgroundsGrouped
                          .primary,
                      borderColor:
                        FIGMA_COLOR_SCHEME_PALETTE[colorSchemePreviewMode].separators.nonOpaque,
                    }}
                  >
                    <div
                      className="text-xs font-semibold"
                      style={{
                        color: FIGMA_COLOR_SCHEME_PALETTE[colorSchemePreviewMode].labels.primary,
                      }}
                    >
                      12 System Accents
                    </div>
                    <div className="mt-2.5 grid grid-cols-6 gap-2">
                      {FIGMA_COLOR_SCHEME_TOKENS.filter((t) => t.group === 'accents').map(
                        (token) => (
                          <ColorSwatch
                            key={token.id}
                            tokenId={token.id}
                            mode={colorSchemePreviewMode}
                            size={48}
                            showLabel={false}
                            showValue={false}
                            showAlphaCheckerboard={false}
                            showContrastBadge={false}
                            style={{ width: '100%' }}
                            selected={colorSchemeConfig.selectedTokenId === token.id}
                            onSelect={(t) =>
                              setColorSchemeConfig((prev) => ({ ...prev, selectedTokenId: t.id }))
                            }
                          />
                        )
                      )}
                    </div>

                    <div
                      className="mt-4 rounded-xl p-3"
                      style={{
                        backgroundColor:
                          FIGMA_COLOR_SCHEME_PALETTE[colorSchemePreviewMode].backgroundsGrouped
                            .secondary,
                        border: `1px solid ${FIGMA_COLOR_SCHEME_PALETTE[colorSchemePreviewMode].separators.nonOpaque}`,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-xs font-semibold"
                          style={{
                            color:
                              FIGMA_COLOR_SCHEME_PALETTE[colorSchemePreviewMode].labels.primary,
                          }}
                        >
                          {activeColorSchemeToken.figmaVariable}
                        </span>
                        <span
                          className="font-mono text-[11px]"
                          style={{
                            color:
                              FIGMA_COLOR_SCHEME_PALETTE[colorSchemePreviewMode].labels.secondary,
                          }}
                        >
                          {formatColorTokenValue(
                            activeColorSchemeToken,
                            colorSchemePreviewMode,
                            colorSchemeConfig.format
                          )}
                        </span>
                      </div>
                      <p
                        className="mt-1 text-[11px]"
                        style={{
                          color:
                            FIGMA_COLOR_SCHEME_PALETTE[colorSchemePreviewMode].labels.tertiary,
                        }}
                      >
                        CSS var({activeColorSchemeToken.cssVar}) · {activeColorSchemeToken.usage}
                      </p>
                    </div>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Interactive Text Field All-Archetypes Preview Modal (Component 24) */}
      {textFieldPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="text-field-preview-overlay"
        >
          <div
            onClick={() => setTextFieldPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[490px] animate-[siSheetIn_180ms_cubic-bezier(0.16,1,0.3,1)_both]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[34px] border border-white/25 shadow-2xl">
              <div ref={textFieldPreviewBackdropRef} className="absolute inset-0">
                <StageBackdropLayer backdrop={backdrop} />
              </div>
            </div>

            <div className="relative z-10 p-5">
              <LiquidGlassSurface
                cornerRadius={28}
                mode={textFieldConfig.mode}
                backdropRef={textFieldPreviewBackdropRef}
                backdropRevision={backdrop}
              >
                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Typography
                        scale="caption-1"
                        variant="emphasized"
                        color="accent"
                        mode={textFieldConfig.mode}
                      >
                        TEXT FIELDS · 63:3997 · 63:4009 · 63:4014
                      </Typography>
                      <Typography
                        scale="title-3"
                        variant="emphasized"
                        mode={textFieldConfig.mode}
                      >
                        Input Form Archetypes
                      </Typography>
                    </div>
                    <Button
                      ariaLabel="Close text field preview"
                      symbol="check"
                      labelStyle="icon-only"
                      buttonStyle="glass"
                      size="medium"
                      mode={textFieldConfig.mode}
                      backdropRef={textFieldPreviewBackdropRef}
                      backdropRevision={backdrop}
                      onClick={() => setTextFieldPreviewOpen(false)}
                    />
                  </div>

                  <div
                    className={`flex flex-col gap-4 rounded-2xl border p-4 ${
                      textFieldConfig.mode === 'dark'
                        ? 'border-white/12 bg-white/[0.06]'
                        : 'border-black/8 bg-white/85'
                    }`}
                  >
                    <div className="flex flex-col gap-1.5">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wide ${
                          textFieldConfig.mode === 'dark' ? 'text-white/60' : 'text-[#5B6170]'
                        }`}
                      >
                        Grouped Stack (63:3997 · 272×104px)
                      </span>
                      <TextField
                        variant="grouped"
                        mode={textFieldConfig.mode}
                        secondField
                        value={textFieldConfig.value}
                        onChange={(value) => setTextFieldConfig((prev) => ({ ...prev, value }))}
                        placeholder={textFieldConfig.placeholder}
                        secondaryValue={textFieldConfig.secondaryValue}
                        onSecondaryChange={(secondaryValue) =>
                          setTextFieldConfig((prev) => ({ ...prev, secondaryValue }))
                        }
                        secondaryPlaceholder={textFieldConfig.secondaryPlaceholder}
                        width="100%"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wide ${
                          textFieldConfig.mode === 'dark' ? 'text-white/60' : 'text-[#5B6170]'
                        }`}
                      >
                        List Row (63:4009 · 402×52px)
                      </span>
                      <TextField
                        variant="list-row"
                        mode={textFieldConfig.mode}
                        value={textFieldConfig.value}
                        onChange={(value) => setTextFieldConfig((prev) => ({ ...prev, value }))}
                        placeholder="List row value"
                        width="100%"
                      />
                    </div>

                    <div
                      className={`flex items-center justify-between gap-4 border-t pt-3 ${
                        textFieldConfig.mode === 'dark' ? 'border-white/12' : 'border-black/8'
                      }`}
                    >
                      <span
                        className={`text-xs font-medium ${
                          textFieldConfig.mode === 'dark' ? 'text-white/80' : 'text-[#111318]'
                        }`}
                      >
                        Compact Desktop (63:4014 · 120×24px)
                      </span>
                      <TextField
                        variant="compact"
                        mode={textFieldConfig.mode}
                        value={textFieldConfig.value}
                        onChange={(value) => setTextFieldConfig((prev) => ({ ...prev, value }))}
                        placeholder="Value"
                        width={140}
                      />
                    </div>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </div>
      )}

      {/* Live Toolbars Overlay Preview (Component 25) */}
      {toolbarsPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="toolbars-preview-overlay"
        >
          <div
            onClick={() => setToolbarsPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 w-full max-w-[600px] overflow-hidden rounded-[28px] border border-white/25 shadow-2xl">
            <div className="relative p-8">
              <div className="pointer-events-none absolute inset-0">
                <StageBackdropLayer backdrop={backdrop} />
              </div>
              <div className="relative z-10 flex flex-col items-center gap-6">
                <div className="flex w-full items-center justify-between">
                  <span className="rounded-lg bg-white/85 px-3 py-1 text-xs font-semibold text-[#111318] backdrop-blur-md">
                    Toolbars · Size XL (36px)
                  </span>
                  <button
                    type="button"
                    onClick={() => setToolbarsPreviewOpen(false)}
                    aria-label="Close toolbars preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#111318] backdrop-blur-md hover:bg-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <Toolbar
                  mode={toolbarsConfig.mode}
                  buttonSymbol={toolbarsConfig.buttonSymbol}
                  buttonGroupItems={toolbarsConfig.buttonGroupItems}
                  popupValue={toolbarsConfig.popupValue}
                  popupOptions={toolbarsConfig.popupOptions}
                  onPopupChange={(popupValue) =>
                    setToolbarsConfig((prev) => ({ ...prev, popupValue }))
                  }
                  pullDownSymbol={toolbarsConfig.pullDownSymbol}
                  pullDownOptions={toolbarsConfig.pullDownOptions}
                  segmentedValue={toolbarsConfig.segmentedValue}
                  segmentedItems={toolbarsConfig.segmentedItems}
                  onSegmentedChange={(segmentedValue) =>
                    setToolbarsConfig((prev) => ({ ...prev, segmentedValue }))
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Menu Overlay Preview (Component 26) */}
      {menuPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-testid="menu-preview-overlay"
        >
          <div
            onClick={() => setMenuPreviewOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/45 backdrop-blur-[4px]"
          />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuPreviewOpen(false)}
              aria-label="Close menu preview"
              className="self-end flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111318] shadow-md hover:bg-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <Menu
              mode={menuConfig.mode}
              width={menuConfig.width}
              entries={menuConfig.entries}
              onSelect={(event) => {
                setMenuLastSelected(event);
                setMenuPreviewOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
