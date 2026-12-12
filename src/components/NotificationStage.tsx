import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Moon, RotateCcw, Sun } from 'lucide-react';
import {
  Notification,
  clampNotificationRadius,
  clampNotificationWidth,
  generateNotificationCssTokens,
  generateNotificationJsx,
  type NotificationConfig,
  type NotificationMode,
  type NotificationStackCount,
} from '../design-system/notification';
import {
  STAGE_BACKDROPS,
  StageBackdropLayer,
  type StageBackdropId,
} from './StageBackdrops';

interface NotificationStageProps {
  config: NotificationConfig;
  backdrop: StageBackdropId;
  onBackdropChange: (backdrop: StageBackdropId) => void;
  onModeChange: (mode: NotificationMode) => void;
  onStackChange: (stack: NotificationStackCount) => void;
}

export function NotificationStage({
  config,
  backdrop,
  onBackdropChange,
  onModeChange,
  onStackChange,
}: NotificationStageProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'css'>('tsx');
  const [copied, setCopied] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [lastEvent, setLastEvent] = useState<string>('Clear Glass banner ready');
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const isDark = config.mode === 'dark';
  const resolvedWidth = clampNotificationWidth(config.width);
  const resolvedRadius = clampNotificationRadius(config.cornerRadius);

  const tsxCode = useMemo(() => generateNotificationJsx(config), [config]);
  const cssCode = useMemo(() => generateNotificationCssTokens(config), [config]);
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

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5">
      {/* Stage Controls Toolbar */}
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
          aria-label="Notification appearance mode"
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

      {/* Main Optical Stage */}
      <div
        data-testid="notification-stage"
        className="relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EE]"
      >
        <div ref={backdropRef} className="pointer-events-none absolute inset-0">
          <StageBackdropLayer backdrop={backdrop} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-7 px-4 py-10 sm:px-6">
          {dismissed ? (
            <button
              type="button"
              onClick={() => {
                setDismissed(false);
                setLastEvent('Notification restored');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#111318] shadow-md backdrop-blur-md transition-colors hover:bg-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Restore Dismissed Notification
            </button>
          ) : (
            <Notification
              title={config.title}
              message={config.message}
              time={config.time}
              iconPreset={config.iconPreset}
              showImage={config.showImage}
              stack={config.stack}
              mode={config.mode}
              width={resolvedWidth}
              cornerRadius={resolvedRadius}
              dismissible={config.dismissible}
              glass={config.glass}
              backdropRef={backdropRef}
              backdropRevision={`${backdrop}-${config.mode}-${config.stack}-${config.showImage}`}
              onClick={() => setLastEvent(`Tapped "${config.title}" banner`)}
              onDismiss={() => {
                setDismissed(true);
                setLastEvent('Dismissed notification banner');
              }}
            />
          )}

          {/* Quick Stack Selector (1, 2, 3) */}
          <div
            className={`inline-flex items-center gap-1 rounded-xl border p-1 backdrop-blur-md ${
              isDark ? 'border-white/15 bg-[#12141A]/75' : 'border-black/8 bg-white/88'
            }`}
            role="group"
            aria-label="Notification stack count"
          >
            {([1, 2, 3] as const).map((count) => {
              const active = config.stack === count;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => {
                    onStackChange(count);
                    setLastEvent(`Stack count set to ${count}`);
                  }}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                    active
                      ? isDark
                        ? 'bg-white text-[#111318]'
                        : 'bg-[#111318] text-white'
                      : isDark
                        ? 'text-white/75 hover:bg-white/10'
                        : 'text-[#344054] hover:bg-black/5'
                  }`}
                >
                  Stack {count}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Status Readout */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
          <div className="rounded-lg bg-white/88 px-3 py-1.5 text-xs text-[#344054] shadow-xs backdrop-blur-md">
            {lastEvent}
          </div>
          <div className="rounded-lg bg-[#111318] px-3 py-1.5 font-mono text-xs text-white tabular-nums">
            {resolvedWidth}px · r:{resolvedRadius}px · stack {config.stack} · Clear Glass
          </div>
        </div>
      </div>

      {/* Live Code Export */}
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
