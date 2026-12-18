import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { PosterCanvas } from './components/PosterCanvas';
import { PosterEditorControls } from './components/PosterEditorControls';
import type { HostContext, HostTier, PaperSize, ThemeId, ToastNotice } from './types/print';
import {
  ALL_POSTER_IDS,
  createDefaultFormState,
  createDefaultPosters,
  sanitizePosterFormState,
  type CategorizedPosterData,
  type EssayPosterData,
  type InsteadOfVeryPosterData,
  type PosterFormState,
  type PosterId,
} from './data/posterDefaults';
import { THEME_OPTIONS } from './data/posterThemes';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'english-writing-poster-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

function toSafeFilename(rawName: string): string {
  const slug = rawName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const defaultFormState = useMemo(() => createDefaultFormState(), []);
  const [formState, setFormState] = usePersistedFormState<PosterFormState>(
    FORM_STORAGE_KEY,
    defaultFormState,
    sanitizePosterFormState
  );
  const { paperSize, themeId, selectedPosters, classroomFooter, showPageNumbers, posters } =
    formState;
  const pageCount = selectedPosters.length;

  const [activeEditorPoster, setActiveEditorPoster] = useState<PosterId>('insteadOfVery1');
  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly when selected poster count changes
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'poster' : 'posters';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleUpdatePaperSize = useCallback(
    (nextSize: PaperSize) => {
      setFormState((prev) =>
        prev.paperSize === nextSize ? prev : { ...prev, paperSize: nextSize }
      );
    },
    [setFormState]
  );

  const handleUpdateTheme = useCallback(
    (nextTheme: ThemeId) => {
      setFormState((prev) =>
        prev.themeId === nextTheme ? prev : { ...prev, themeId: nextTheme }
      );
    },
    [setFormState]
  );

  const handleTogglePoster = useCallback(
    (posterId: PosterId) => {
      setFormState((prev) => {
        const exists = prev.selectedPosters.includes(posterId);
        if (exists && prev.selectedPosters.length <= 1) {
          return prev;
        }
        const nextSet = new Set(prev.selectedPosters);
        if (exists) {
          nextSet.delete(posterId);
        } else {
          nextSet.add(posterId);
        }
        const ordered = ALL_POSTER_IDS.filter((id) => nextSet.has(id));
        return { ...prev, selectedPosters: ordered };
      });
    },
    [setFormState]
  );

  const handleSelectAllPosters = useCallback(() => {
    setFormState((prev) => ({
      ...prev,
      selectedPosters: [...ALL_POSTER_IDS],
    }));
  }, [setFormState]);

  const handleUpdateClassroomFooter = useCallback(
    (value: string) => {
      const next = value.slice(0, 70);
      setFormState((prev) =>
        prev.classroomFooter === next ? prev : { ...prev, classroomFooter: next }
      );
    },
    [setFormState]
  );

  const handleTogglePageNumbers = useCallback(
    (show: boolean) => {
      setFormState((prev) =>
        prev.showPageNumbers === show ? prev : { ...prev, showPageNumbers: show }
      );
    },
    [setFormState]
  );

  const handleUpdateInsteadOfVery = useCallback(
    (posterId: 'insteadOfVery1' | 'insteadOfVery2', next: InsteadOfVeryPosterData) => {
      setFormState((prev) => ({
        ...prev,
        posters: {
          ...prev.posters,
          [posterId]: next,
        },
      }));
    },
    [setFormState]
  );

  const handleUpdateCategorizedPoster = useCallback(
    (
      posterId: 'sentenceStarters' | 'conjunctions' | 'descriptiveWords',
      next: CategorizedPosterData
    ) => {
      setFormState((prev) => ({
        ...prev,
        posters: {
          ...prev.posters,
          [posterId]: next,
        },
      }));
    },
    [setFormState]
  );

  const handleUpdateEssayPoster = useCallback(
    (next: EssayPosterData) => {
      setFormState((prev) => ({
        ...prev,
        posters: {
          ...prev.posters,
          fiveParagraphEssay: next,
        },
      }));
    },
    [setFormState]
  );

  const handleResetPoster = useCallback(
    (posterId: PosterId) => {
      const freshPosters = createDefaultPosters();
      setFormState((prev) => ({
        ...prev,
        posters: {
          ...prev.posters,
          [posterId]: freshPosters[posterId],
        },
      }));
      showToast({
        tone: 'info',
        title: 'Poster restored',
        detail: `Restored default wording and entries for ${freshPosters[posterId].title}.`,
      });
    },
    [setFormState, showToast]
  );

  const handleResetAll = useCallback(() => {
    setFormState(createDefaultFormState());
    setActiveEditorPoster('insteadOfVery1');
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored all 6 English writing posters, US Letter size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const rawFilenameSeed =
      selectedPosters.length === 1
        ? posters[selectedPosters[0]].title
        : classroomFooter.trim() || TOOL_SLUG;
    const filename = toSafeFilename(rawFilenameSeed);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    // Wait two frames so the loading spinner and disabled button paint before synchronous
    // SVG serialization or window.print() runs.
    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector posters for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable posters found',
            detail: 'Select at least one poster to export a vector PDF.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'poster' : 'posters';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleUpdatePaperSize(sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <PosterEditorControls
      formState={formState}
      activeEditorPoster={activeEditorPoster}
      onSelectEditorPoster={setActiveEditorPoster}
      onTogglePoster={handleTogglePoster}
      onSelectAllPosters={handleSelectAllPosters}
      onUpdateClassroomFooter={handleUpdateClassroomFooter}
      onTogglePageNumbers={handleTogglePageNumbers}
      onUpdateTheme={handleUpdateTheme}
      onUpdateInsteadOfVery={handleUpdateInsteadOfVery}
      onUpdateCategorizedPoster={handleUpdateCategorizedPoster}
      onUpdateEssayPoster={handleUpdateEssayPoster}
      onResetPoster={handleResetPoster}
      onResetAll={handleResetAll}
    />
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Classroom Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) cardstock for wall posters
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Choose &ldquo;Actual Size&rdquo; in your PDF viewer so all 36 pt (0.5 in) classroom
          margins align cleanly across every poster in the 6-sheet set.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Wall Display or Student Binders
          </strong>
          Print full color themes on matte cardstock and laminate for bulletin boards, or use Ink
          Saver on standard 24 lb paper for student writing folders.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Scale Up Without Blur
          </strong>
          Every poster exports as 100% vector geometry and typography, so print shops can enlarge
          sheets to 11 × 17 in or 18 × 24 in wall posters with razor-sharp text.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="English Writing Poster Maker"
      toolSubtitle="6-poster printable classroom reference set"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <PosterCanvas
          selectedPosters={selectedPosters}
          posters={posters}
          classroomFooter={classroomFooter}
          showPageNumbers={showPageNumbers}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
