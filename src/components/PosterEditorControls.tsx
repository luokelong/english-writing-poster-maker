import React from 'react';
import { Check, ChevronDown, RotateCcw } from 'lucide-react';
import type { ThemeId } from '../types/print';
import {
  ALL_POSTER_IDS,
  POSTER_CATALOG,
  type CategorizedPosterData,
  type EssayPosterData,
  type InsteadOfVeryPosterData,
  type PosterFormState,
  type PosterId,
} from '../data/posterDefaults';
import { THEME_OPTIONS } from '../data/posterThemes';

export interface PosterEditorControlsProps {
  formState: PosterFormState;
  activeEditorPoster: PosterId;
  onSelectEditorPoster: (posterId: PosterId) => void;
  onTogglePoster: (posterId: PosterId) => void;
  onSelectAllPosters: () => void;
  onUpdateClassroomFooter: (value: string) => void;
  onTogglePageNumbers: (show: boolean) => void;
  onUpdateTheme: (themeId: ThemeId) => void;
  onUpdateInsteadOfVery: (
    posterId: 'insteadOfVery1' | 'insteadOfVery2',
    next: InsteadOfVeryPosterData
  ) => void;
  onUpdateCategorizedPoster: (
    posterId: 'sentenceStarters' | 'conjunctions' | 'descriptiveWords',
    next: CategorizedPosterData
  ) => void;
  onUpdateEssayPoster: (next: EssayPosterData) => void;
  onResetPoster: (posterId: PosterId) => void;
  onResetAll: () => void;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

const COMPACT_INPUT_CLASS =
  'w-full min-h-[36px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-lg placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

const TEXTAREA_CLASS =
  'w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-y leading-relaxed';

export function PosterEditorControls({
  formState,
  activeEditorPoster,
  onSelectEditorPoster,
  onTogglePoster,
  onSelectAllPosters,
  onUpdateClassroomFooter,
  onTogglePageNumbers,
  onUpdateTheme,
  onUpdateInsteadOfVery,
  onUpdateCategorizedPoster,
  onUpdateEssayPoster,
  onResetPoster,
  onResetAll,
}: PosterEditorControlsProps) {
  const { selectedPosters, classroomFooter, showPageNumbers, themeId, posters } = formState;
  const selectedSet = new Set(selectedPosters);
  const allSelected = selectedPosters.length === ALL_POSTER_IDS.length;

  const activePosterData = posters[activeEditorPoster];
  const activeMeta =
    POSTER_CATALOG.find((item) => item.id === activeEditorPoster) ?? POSTER_CATALOG[0];

  const handleTitleChange = (value: string) => {
    const trimmed = value.slice(0, 48);
    if (activeEditorPoster === 'insteadOfVery1' || activeEditorPoster === 'insteadOfVery2') {
      onUpdateInsteadOfVery(activeEditorPoster, {
        ...posters[activeEditorPoster],
        title: trimmed,
      });
    } else if (activeEditorPoster === 'fiveParagraphEssay') {
      onUpdateEssayPoster({
        ...posters.fiveParagraphEssay,
        title: trimmed,
      });
    } else {
      onUpdateCategorizedPoster(activeEditorPoster, {
        ...posters[activeEditorPoster],
        title: trimmed,
      });
    }
  };

  const handleSubtitleChange = (value: string) => {
    const trimmed = value.slice(0, 80);
    if (activeEditorPoster === 'insteadOfVery1' || activeEditorPoster === 'insteadOfVery2') {
      onUpdateInsteadOfVery(activeEditorPoster, {
        ...posters[activeEditorPoster],
        subtitle: trimmed,
      });
    } else if (activeEditorPoster === 'fiveParagraphEssay') {
      onUpdateEssayPoster({
        ...posters.fiveParagraphEssay,
        subtitle: trimmed,
      });
    } else {
      onUpdateCategorizedPoster(activeEditorPoster, {
        ...posters[activeEditorPoster],
        subtitle: trimmed,
      });
    }
  };

  return (
    <>
      {/* 1. Poster Set Selection */}
      <section aria-labelledby="section-poster-set" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <h2 id="section-poster-set" className="text-xs font-semibold text-slate-900">
              1. Poster Set
            </h2>
            <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
              {selectedPosters.length} of {ALL_POSTER_IDS.length} selected
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!allSelected ? (
              <button
                type="button"
                onClick={onSelectAllPosters}
                className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
              >
                Select All
              </button>
            ) : null}
            <button
              type="button"
              onClick={onResetAll}
              className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="space-y-1.5" role="group" aria-label="Included posters">
          {POSTER_CATALOG.map((meta) => {
            const isIncluded = selectedSet.has(meta.id);
            const isOnlySelected = isIncluded && selectedPosters.length === 1;
            const isEditing = activeEditorPoster === meta.id;

            return (
              <div
                key={meta.id}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl border transition-colors ${
                  isIncluded
                    ? 'border-slate-200 bg-slate-50/70'
                    : 'border-slate-200/70 bg-white opacity-70'
                }`}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isIncluded}
                  disabled={isOnlySelected}
                  onClick={() => onTogglePoster(meta.id)}
                  title={
                    isOnlySelected
                      ? 'Keep at least one poster selected'
                      : isIncluded
                        ? `Exclude ${meta.shortName}`
                        : `Include ${meta.shortName}`
                  }
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isIncluded
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white border-slate-300 text-transparent hover:border-slate-500'
                  } ${isOnlySelected ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectEditorPoster(meta.id)}
                  className="min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                >
                  <span className="block text-xs font-semibold text-slate-900 truncate">
                    {meta.shortName}
                  </span>
                  <span className="block text-[11px] text-slate-500 truncate">
                    {meta.description}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectEditorPoster(meta.id)}
                  aria-pressed={isEditing}
                  className={`text-[11px] font-medium px-2 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isEditing
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {isEditing ? 'Editing' : 'Edit'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Poster Content Editor */}
      <section aria-labelledby="section-content" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            2. Poster Content
          </h2>
          <button
            type="button"
            onClick={() => onResetPoster(activeEditorPoster)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset Poster</span>
          </button>
        </div>

        {/* Shared Classroom Footer & Page Numbers */}
        <div className="space-y-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="classroom-footer" className="text-xs font-medium text-slate-700">
                Classroom Footer (Optional)
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {classroomFooter.length}/70
              </span>
            </div>
            <input
              id="classroom-footer"
              type="text"
              value={classroomFooter}
              maxLength={70}
              onChange={(e) => onUpdateClassroomFooter(e.target.value)}
              placeholder="e.g., Ms. Carter's ELA Classroom"
              className={INPUT_CLASS}
            />
          </div>

          <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showPageNumbers}
              onChange={(e) => onTogglePageNumbers(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
            <span>Show page numbers in bottom-right footer</span>
          </label>
        </div>

        <div className="border-t border-slate-100 pt-3 space-y-3.5">
          {/* Active Poster Selector */}
          <div className="space-y-1.5">
            <label htmlFor="active-poster-select" className="text-xs font-medium text-slate-700">
              Editing Poster
            </label>
            <div className="relative">
              <select
                id="active-poster-select"
                value={activeEditorPoster}
                onChange={(e) => onSelectEditorPoster(e.target.value as PosterId)}
                className={`${INPUT_CLASS} appearance-none pr-9 font-medium`}
              >
                {POSTER_CATALOG.map((meta) => (
                  <option key={meta.id} value={meta.id}>
                    {meta.shortName}
                    {selectedSet.has(meta.id) ? '' : ' (Hidden from export)'}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Poster Title & Optional Subtitle */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="poster-title" className="text-xs font-medium text-slate-700">
                Poster Heading
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {activePosterData.title.length}/48
              </span>
            </div>
            <input
              id="poster-title"
              type="text"
              value={activePosterData.title}
              maxLength={48}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder={activeMeta.shortName.toUpperCase()}
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="poster-subtitle" className="text-xs font-medium text-slate-700">
                Subtitle (Optional)
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {activePosterData.subtitle.length}/80
              </span>
            </div>
            <input
              id="poster-subtitle"
              type="text"
              value={activePosterData.subtitle}
              maxLength={80}
              onChange={(e) => handleSubtitleChange(e.target.value)}
              placeholder="Optional subheading below the title"
              className={INPUT_CLASS}
            />
          </div>

          {/* Poster-Specific Structured Entries */}
          {activeEditorPoster === 'insteadOfVery1' || activeEditorPoster === 'insteadOfVery2' ? (
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Word Pairs (22 entries)
                </span>
                <span className="text-[11px] text-slate-400">Weak → Strong</span>
              </div>
              <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
                {posters[activeEditorPoster].pairs.map((pair, idx) => (
                  <div key={idx} className="grid grid-cols-[20px_1fr_1fr] items-center gap-1.5">
                    <span className="text-[11px] text-slate-400 font-mono font-tabular text-right">
                      {idx + 1}.
                    </span>
                    <input
                      type="text"
                      aria-label={`Pair ${idx + 1} weak phrase`}
                      value={pair.weak}
                      maxLength={28}
                      onChange={(e) => {
                        const current = posters[activeEditorPoster];
                        const nextPairs = current.pairs.map((p, pIdx) =>
                          pIdx === idx ? { ...p, weak: e.target.value.slice(0, 28) } : p
                        );
                        onUpdateInsteadOfVery(activeEditorPoster, {
                          ...current,
                          pairs: nextPairs,
                        });
                      }}
                      className={COMPACT_INPUT_CLASS}
                    />
                    <input
                      type="text"
                      aria-label={`Pair ${idx + 1} strong synonym`}
                      value={pair.strong}
                      maxLength={28}
                      onChange={(e) => {
                        const current = posters[activeEditorPoster];
                        const nextPairs = current.pairs.map((p, pIdx) =>
                          pIdx === idx ? { ...p, strong: e.target.value.slice(0, 28) } : p
                        );
                        onUpdateInsteadOfVery(activeEditorPoster, {
                          ...current,
                          pairs: nextPairs,
                        });
                      }}
                      className={`${COMPACT_INPUT_CLASS} uppercase`}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : activeEditorPoster === 'fiveParagraphEssay' ? (
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Essay Paragraphs (5 steps)
                </span>
                <span className="text-[11px] text-slate-400">1 point per line</span>
              </div>
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {posters.fiveParagraphEssay.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className={idx > 0 ? 'border-t border-slate-100 pt-3 space-y-1.5' : 'space-y-1.5'}
                  >
                    <label
                      htmlFor={`essay-heading-${idx}`}
                      className="text-[11px] font-medium text-slate-600 block"
                    >
                      Step {idx + 1} Heading &amp; Guidance
                    </label>
                    <input
                      id={`essay-heading-${idx}`}
                      type="text"
                      value={step.heading}
                      maxLength={42}
                      onChange={(e) => {
                        const nextSteps = posters.fiveParagraphEssay.steps.map((s, sIdx) =>
                          sIdx === idx ? { ...s, heading: e.target.value.slice(0, 42) } : s
                        );
                        onUpdateEssayPoster({
                          ...posters.fiveParagraphEssay,
                          steps: nextSteps,
                        });
                      }}
                      className={COMPACT_INPUT_CLASS}
                    />
                    <textarea
                      aria-label={`Step ${idx + 1} guidance lines`}
                      rows={3}
                      value={step.points.join('\n')}
                      onChange={(e) => {
                        const lines = e.target.value
                          .split('\n')
                          .slice(0, 5)
                          .map((line) => line.slice(0, 130));
                        const nextSteps = posters.fiveParagraphEssay.steps.map((s, sIdx) =>
                          sIdx === idx ? { ...s, points: lines } : s
                        );
                        onUpdateEssayPoster({
                          ...posters.fiveParagraphEssay,
                          steps: nextSteps,
                        });
                      }}
                      className={TEXTAREA_CLASS}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Category Lists ({posters[activeEditorPoster].sections.length} groups)
                </span>
                <span className="text-[11px] text-slate-400">1 entry per line</span>
              </div>
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {posters[activeEditorPoster].sections.map((section, idx) => {
                  const maxItems =
                    activeEditorPoster === 'sentenceStarters'
                      ? 14
                      : activeEditorPoster === 'conjunctions'
                        ? 12
                        : 10;
                  const maxLen =
                    activeEditorPoster === 'sentenceStarters'
                      ? 54
                      : activeEditorPoster === 'conjunctions'
                        ? 36
                        : 26;

                  return (
                    <div
                      key={idx}
                      className={
                        idx > 0 ? 'border-t border-slate-100 pt-3 space-y-1.5' : 'space-y-1.5'
                      }
                    >
                      <label
                        htmlFor={`cat-heading-${activeEditorPoster}-${idx}`}
                        className="text-[11px] font-medium text-slate-600 block"
                      >
                        Group {idx + 1} Heading &amp; Entries
                      </label>
                      <input
                        id={`cat-heading-${activeEditorPoster}-${idx}`}
                        type="text"
                        value={section.heading}
                        maxLength={42}
                        onChange={(e) => {
                          const current = posters[activeEditorPoster];
                          const nextSections = current.sections.map((s, sIdx) =>
                            sIdx === idx ? { ...s, heading: e.target.value.slice(0, 42) } : s
                          );
                          onUpdateCategorizedPoster(activeEditorPoster, {
                            ...current,
                            sections: nextSections,
                          });
                        }}
                        className={COMPACT_INPUT_CLASS}
                      />
                      <textarea
                        aria-label={`Group ${idx + 1} entries`}
                        rows={activeEditorPoster === 'descriptiveWords' ? 4 : 5}
                        value={section.items.join('\n')}
                        onChange={(e) => {
                          const lines = e.target.value
                            .split('\n')
                            .slice(0, maxItems)
                            .map((line) => line.slice(0, maxLen));
                          const current = posters[activeEditorPoster];
                          const nextSections = current.sections.map((s, sIdx) =>
                            sIdx === idx ? { ...s, items: lines } : s
                          );
                          onUpdateCategorizedPoster(activeEditorPoster, {
                            ...current,
                            sections: nextSections,
                          });
                        }}
                        className={TEXTAREA_CLASS}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">Live preview</span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onUpdateTheme(option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
