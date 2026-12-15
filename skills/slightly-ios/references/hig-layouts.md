# Slightly iOS — Apple Human Interface Guidelines (HIG) Layout Architecture

> Grounded in **Apple Human Interface Guidelines** (`https://developer.apple.com/design/human-interface-guidelines`) across **Layout**, **Materials**, **Split Views**, **Toolbars**, **Lists & Tables**, **Modality**, and **Typography**, mapped directly to Slightly iOS components and `--si-color-*` semantic tokens.

---

## 1. Core Apple HIG Principles

1. **Hierarchy:** Elevate primary content and primary actions clearly using SF Pro scale contrast (`large-title` / `headline` / `footnote`), semantic ink (`--si-color-labels-primary`, `secondary`, `tertiary`), and accent tinting (`--si-color-accents-blue`).
2. **Harmony & Clarity:** Keep controls lightweight over content. Place navigation chrome (`TabBar`, `toolbar`, `sidebar`) on translucent glass/vibrant layers while keeping core reading/editing workspaces clean, high-contrast, and uncluttered.
3. **Consistency:** Use Slightly iOS components directly for all interactive controls. Never invent duplicate custom buttons, toggles, or card frames when the library already provides Figma-calibrated primitives.

---

## 2. Canonical Page & Window Layouts

### A. Desktop Split-View Workspace (`Window` + `Sidebar` + `Toolbar`)
Ideal for macOS/Electron studio apps, settings hubs, and multi-pane tools:

```tsx
import {
  Window,
  SegmentedControl,
  SearchBar,
  Typography,
  ToggleSwitch,
  Slider,
} from 'slightly-ios';
import { getSlightlyWindowHandlers } from 'slightly-ios/electron';

export function SplitWorkspace() {
  return (
    <Window
      title="Studio"
      mode="dark"
      windowType="sidebar"
      surface="solid"
      {...getSlightlyWindowHandlers()}
      sidebarContent={
        <div className="flex flex-col gap-3">
          <SearchBar variant="sidebar" mode="dark" placeholder="Search settings" />
          <nav className="flex flex-col gap-1">
            {/* Active sidebar row uses --si-color-fills-secondary; inactive rows are transparent */}
          </nav>
        </div>
      }
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Typography scale="title-1" variant="emphasized" mode="dark">
            General
          </Typography>
          <SegmentedControl
            size="small"
            mode="dark"
            value="audio"
            onChange={() => {}}
            options={[
              { id: 'audio', label: 'Audio' },
              { id: 'video', label: 'Video' },
              { id: 'network', label: 'Network' },
            ]}
          />
        </header>

        {/* Grouped Inset Settings Section (Section 3 below) */}
      </div>
    </Window>
  );
}
```

### B. Grouped Inset List / Settings Form (HIG Signature Layout)
Apple Settings, macOS System Settings, and iOS forms use **Grouped Inset Sections** — NEVER nested bordered boxes around every single slider or toggle:

```
Canvas Background:   --si-color-bg-grouped-primary    (#F2F2F7 light / #000000 dark)
Section Card Surface: --si-color-bg-grouped-secondary  (#FFFFFF light / #1C1C1E dark) · border-radius: 16px (mobile) or 12px (desktop)
Internal Row Divider: 0.5px–1px solid --si-color-separators-non-opaque · inset left/right 16px
Minimum Row Height:   44px (touch-safe HIG hit target)
Horizontal Padding:   16px inside grouped cards · 20px–24px page outer margin
```

```tsx
export function HigGroupedSection({ title, footer, children }: {
  title?: string;
  footer?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2">
      {title && (
        <div className="px-4">
          <Typography scale="footnote" variant="emphasized" color="secondary" mode="dark">
            {title.toUpperCase()}
          </Typography>
        </div>
      )}
      <div
        className="overflow-hidden rounded-[16px]"
        style={{ backgroundColor: 'var(--si-color-bg-grouped-secondary)' }}
      >
        {children}
      </div>
      {footer && (
        <div className="px-4">
          <Typography scale="footnote" color="secondary" mode="dark">
            {footer}
          </Typography>
        </div>
      )}
    </section>
  );
}

export function HigSettingsRow({ label, subtitle, control, divided = false }: {
  label: string;
  subtitle?: string;
  control: React.ReactNode;
  divided?: boolean;
}) {
  return (
    <div
      className="flex min-h-[44px] items-center justify-between gap-4 px-4 py-2.5"
      style={
        divided
          ? { borderTop: '0.5px solid var(--si-color-separators-non-opaque)' }
          : undefined
      }
    >
      <div className="min-w-0 flex-1">
        <Typography scale="body" mode="dark">{label}</Typography>
        {subtitle && (
          <Typography scale="footnote" color="secondary" mode="dark">{subtitle}</Typography>
        )}
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  );
}
```

> **Rule:** Notice there are **zero** borders around each control row, no box-in-a-box outlines around sliders/toggles, consistent left label + right control alignment, and clean hairline dividers between rows.

---

## 3. Navigation & Toolbar Patterns

- **Primary Tab Navigation:** Use `<TabBar orientation="horizontal" />` (bottom floating capsule on compact/mobile viewports) or `<TabBar orientation="vertical" />` (compact 48px icon rail). Avoid cramming >5 tabs into a horizontal bar.
- **Window Toolbars:** Use `<Window windowType="toolbar" toolbarContent={...} />` (`44px` height) with right-aligned compact actions (`<Button size="small" />`, `<SegmentedControl size="small" />`, `<SearchBar variant="toolbar-glass" />`), or place XL (`36px`) floating toolbar clusters using `<ToolbarButton />`, `<ToolbarButtonGroup />`, `<ToolbarPopupButton />`, `<ToolbarPullDownButton />`, and `<ToolbarSegmentedControl />`.
- **macOS Pull-Down Menus:** Use `<Menu />` (`244px`, `12px` radius, `24px` compact rows with `13px` SF Pro and right-aligned `⌘` shortcuts) for toolbar pull-downs and editor command menus.
- **Picker Controls:**
  - 2–4 mutually exclusive views: `<SegmentedControl />` (or `<ToolbarSegmentedControl />` in XL floating toolbars)
  - 4–12 discrete choices: `<PopupButton />` (or `<ToolbarPopupButton />`)
  - Editable + searchable suggestions: `<ComboBox />`
  - Numeric fine tuning: `<Stepper />`
  - Continuous analog values: `<Slider />`

---

## 4. Materials & Native CSS Blur Layering

Slightly iOS implements Liquid Glass surfaces using hardware-accelerated native CSS `backdrop-filter: blur(...) saturate(...)` + translucent Figma fills and specular edge highlights. Follow Apple's two-layer discipline:

1. **Content Layer (Opaque / Grouped Surfaces):**
   - Scrolling lists, settings forms, tables, and media canvases use opaque tokens (`--si-color-bg-primary`, `--si-color-bg-grouped-secondary`, `--si-color-bg-elevated-secondary`).
   - Do **not** wrap regular scrolling content cards in heavy blur or glass borders.
2. **Control / Overlay Layer (Floating Liquid Glass):**
   - Floating chrome (`TabBar`, `ActionSheet`, `ContextMenu`, `Menu`, `Toolbar*`, `Popover`, `Alert`, glass `Button`s, `Notification`) floats **above** content so underlying colors softly bleed through. Note that `Toolbar*` and `Menu` already encapsulate their own exact Figma fill/glass stacks and must not be double-wrapped inside `LiquidGlassSurface`.

---

## 5. Modality Guidelines (Sheets, Alerts, Action Sheets, Popovers)

- **`SheetModal`:** Secondary workflows, forms, inspectors, or editors that keep parent context partially visible (`showGrabber`, optional `showSearch`). Avoid opening modals on top of modals.
- **`ActionSheetModal`:** Contextual confirmation lists anchored to a destructive or branching user action (`role="destructive"` first or clearly separated).
- **`AlertModal`:** Urgent system decisions only — short title + concise sentence + 2 buttons (`side-by-side` for short binary choices like Cancel/Delete, `stacked` for >2 choices).
- **`Popover`:** Compact contextual controls anchored directly to a triggering toolbar/button (`edge` + `arrowPosition`).

---

## 6. Spacing, Grid & Accessibility Checklist

- **8pt Spatial Rhythm:** Use `4px` (tight icon-text gap), `8px` (button stack gap), `12px–16px` (section / card padding), `20px–24px` (window workspace margin).
- **Interactive Hit Targets:** Ensure every tappable control is at least `44×44px` on touch or comfortably padded in desktop rows (`min-h-[44px]`).
- **SF Pro Scale Discipline:**
  - `large-title` (`34px`): Main view headers
  - `title-2` / `title-3` (`22px` / `20px`): Sub-panels & dialogs
  - `headline` (`17px 590`): Card titles & modal titles
  - `body` (`17px 400`): Standard row labels
  - `subheadline` / `footnote` (`15px` / `13px`): Secondary descriptions, section headers, and footers
  - Use `tabularNums` on all live counters, percentages, Hz, and multipliers.
- **Do Not Style-Override:** Always build with props, slot children, and `--si-color-*` CSS variables—never override Slightly iOS component stylesheets locally.
