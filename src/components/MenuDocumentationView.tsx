const MENU_PROPS = [
  {
    name: 'mode',
    type: "'light' | 'dark'",
    defaultVal: "'light'",
    description: 'Selects Figma BG Light/Dark fill, vibrant text hierarchy, and glass rim layers.',
  },
  {
    name: 'width',
    type: 'number',
    defaultVal: '244',
    description: 'Fixed width of the Menu container in CSS pixels (clamped 196..360).',
  },
  {
    name: 'entries',
    type: 'MenuEntry[]',
    defaultVal: '13 Figma rows',
    description: 'Ordered entries supporting item, separator (11px), header (25px), and submenu.',
  },
  {
    name: 'onSelect',
    type: '(event: MenuSelectionEvent) => void',
    defaultVal: 'undefined',
    description: 'Callback fired when an enabled menu item or submenu child is activated.',
  },
];

interface MenuDocumentationViewProps {
  onOpenPreview: () => void;
}

export function MenuDocumentationView({ onOpenPreview }: MenuDocumentationViewProps) {
  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-16">
      <section className="space-y-3">
        <div className="text-xs font-medium text-[#5B6170]">
          Component 26 · Figma Node 65:723 · macOS Pull-Down Menu
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#111318]">Menu</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[#4B5262]">
          Compact 244px macOS-style Liquid Glass menu featuring 12px continuous radius,{' '}
          <code className="text-xs">blur(25px)</code> surface refraction, 24px action rows, 11px
          overhanging separators, 25px bold section headers, symbol slots, right-aligned shortcut
          cells, disabled styling, and overhanging 8px-radius hover pills.
        </p>
        <div>
          <button
            type="button"
            onClick={onOpenPreview}
            className="text-xs font-semibold text-[#0A84FF] underline decoration-[#0A84FF]/30 underline-offset-4 hover:decoration-[#0A84FF]"
          >
            Open interactive menu preview
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-[#111318]">Props Reference</h2>
        <div className="overflow-x-auto rounded-xl border border-[#E4E7EE] bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#ECEEF2] bg-[#FAFBFD] font-semibold text-[#5B6170]">
                <th className="px-4 py-3">Prop</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Default</th>
                <th className="px-4 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEF2]">
              {MENU_PROPS.map((row) => (
                <tr key={row.name} className="hover:bg-[#FAFBFD]">
                  <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-[#111318]">
                    {row.name}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[#0A84FF]">
                    {row.type}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-[#5B6170]">
                    {row.defaultVal}
                  </td>
                  <td className="px-4 py-3 leading-relaxed text-[#4B5262]">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
