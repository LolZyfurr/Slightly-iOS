import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Maximize2, Moon, Sun } from 'lucide-react';
import {
  Alert,
  clampAlertRadius,
  clampAlertWidth,
  generateAlertCssTokens,
  generateAlertJsx,
  type AlertAction,
  type AlertConfig,
  type AlertMode,
} from '../design-system/alert';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface AlertStageProps {
  config: AlertConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: AlertMode) => void;
  onFieldChange: (fieldId: string, nextValue: string) => void;
  onOpenModal: () => void;
}

export function AlertStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onFieldChange,
  onOpenModal,
}: AlertStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const [lastEvent, setLastEvent] = useState<string>('Interactive Liquid Glass dialog ready');
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const isDark = config.mode === 'dark';
  const resolvedWidth = clampAlertWidth(config.width);
  const resolvedRadius = clampAlertRadius(config.cornerRadius);

  const tsxCode = useMemo(() => generateAlertJsx(config), [config]);
  const cssCode = useMemo(() => generateAlertCssTokens(config), [config]);
  const activeCode = codeTab === 'tsx' ? tsxCode : cssCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleAction = (action: AlertAction, fieldValues: Record<string, string>) => {
    const fieldCount = Object.keys(fieldValues).length;
    setLastEvent(
      fieldCount > 0
        ? `Tapped "${action.label}" (${action.role}) · ${Object.values(fieldValues)
            .map((v) => v || 'empty')
            .join(' / ')}`
        : `Tapped "${action.label}" (${action.role})`
    );
  };

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
          role="group"
          aria-label="Backdrop scene"
        >
          {STAGE_BACKDROPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onBackdropChange(item.id)}
              aria-pressed={backdrop === item.id}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                backdrop === item.id
                  ? 'bg-[#111318] text-white'
                  : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EE] bg-white p-1"
          role="group"
          aria-label="Alert appearance mode"
        >
          <button
            type="button"
            onClick={() => onModeChange('light')}
            aria-pressed={!isDark}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              !isDark
                ? 'bg-[#111318] text-white'
                : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
            }`}
          >
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            Light
          </button>
          <button
            type="button"
            onClick={() => onModeChange('dark')}
            aria-pressed={isDark}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              isDark
                ? 'bg-[#111318] text-white'
                : 'text-[#4B5565] hover:bg-[#F3F4F8] hover:text-[#111318]'
            }`}
          >
            <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            Dark
          </button>
        </div>
      </div>

      <div
        data-testid="alert-stage"
        className="relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div ref={backdropRef} className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5 px-4 py-10 sm:px-6">
          <Alert
            title={config.title}
            message={config.message}
            showMessage={config.showMessage}
            showTextField={config.showTextField}
            secondField={config.secondField}
            fields={config.fields}
            onFieldChange={onFieldChange}
            buttonLayout={config.buttonLayout}
            actions={config.actions}
            onAction={handleAction}
            mode={config.mode}
            width={resolvedWidth}
            cornerRadius={resolvedRadius}
            glass={config.glass}
            backdropRef={backdropRef}
            backdropRevision={`${backdrop}-${config.mode}-${config.showTextField}-${config.secondField}-${config.buttonLayout}-${config.actions.length}`}
          />

          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#111318] shadow-sm backdrop-blur-md transition-colors hover:bg-white"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Open AlertModal Overlay
          </button>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div
            data-testid="alert-live-status"
            className="rounded-lg bg-white/90 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md"
          >
            {lastEvent}
          </div>
          <div className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums">
            {resolvedWidth}px · r:{resolvedRadius}px · {config.actions.length} actions ·{' '}
            {config.showTextField ? (config.secondField ? '2 fields' : '1 field') : 'no fields'}
          </div>
        </div>
      </div>

      <section
        aria-label="Live code output"
        className="overflow-hidden rounded-2xl border border-[#E5E7EE] bg-white"
      >
        <div className="flex items-center justify-between border-b border-[#EEF0F5] px-4 py-2.5">
          <div className="flex items-center gap-4" role="tablist" aria-label="Export format">
            <button
              type="button"
              role="tab"
              aria-selected={codeTab === 'tsx'}
              onClick={() => setCodeTab('tsx')}
              className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                codeTab === 'tsx'
                  ? 'border-[#111318] text-[#111318]'
                  : 'border-transparent text-[#667085] hover:text-[#111318]'
              }`}
            >
              React TSX
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={codeTab === 'css'}
              onClick={() => setCodeTab('css')}
              className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                codeTab === 'css'
                  ? 'border-[#111318] text-[#111318]'
                  : 'border-transparent text-[#667085] hover:text-[#111318]'
              }`}
            >
              CSS Tokens
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E5EC] px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F5F7FA]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy {codeTab === 'tsx' ? 'TSX' : 'CSS'}
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-[#1E2430]">
          <code>{activeCode}</code>
        </pre>
      </section>
    </div>
  );
}
