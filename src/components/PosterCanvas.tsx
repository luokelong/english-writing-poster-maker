import React from 'react';
import type { HostTier, PaperConfig, ThemeId } from '../types/print';
import type {
  CategorizedPosterData,
  EssayPosterData,
  InsteadOfVeryPosterData,
  PosterId,
  PosterSetData,
} from '../data/posterDefaults';
import {
  THEME_OPTIONS,
  THEME_PALETTES,
  type PairColorToken,
  type PosterThemePalette,
} from '../data/posterThemes';

export interface PosterCanvasProps {
  selectedPosters: PosterId[];
  posters: PosterSetData;
  classroomFooter: string;
  showPageNumbers: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

/**
 * Estimate horizontal advance width in PDF points for Helvetica / Times.
 */
function estimateTextWidth(text: string, fontSize: number, bold = false): number {
  let units = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === ' ') {
      units += 0.28;
    } else if ('ijlI1.,!|:\';`'.includes(ch)) {
      units += 0.27;
    } else if ('ftJr()[]-'.includes(ch)) {
      units += 0.35;
    } else if ('mwMW@#%&'.includes(ch)) {
      units += 0.86;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += bold ? 0.72 : 0.67;
    } else {
      units += bold ? 0.58 : 0.54;
    }
  }
  return units * fontSize;
}

function fitFontSize(
  text: string,
  maxWidth: number,
  baseSize: number,
  minSize: number,
  bold = false
): number {
  const cleaned = text.trim();
  if (!cleaned) {
    return baseSize;
  }
  const estimated = estimateTextWidth(cleaned, baseSize, bold);
  if (estimated <= maxWidth) {
    return baseSize;
  }
  const scaled = (baseSize * maxWidth) / estimated;
  return Math.max(minSize, Math.round(scaled * 10) / 10);
}

function clampSingleLine(
  text: string,
  maxWidth: number,
  fontSize: number,
  bold = false
): string {
  const cleaned = text.trim();
  if (estimateTextWidth(cleaned, fontSize, bold) <= maxWidth) {
    return cleaned;
  }
  let end = cleaned.length - 1;
  while (end > 1 && estimateTextWidth(`${cleaned.slice(0, end)}...`, fontSize, bold) > maxWidth) {
    end -= 1;
  }
  return `${cleaned.slice(0, end).trimEnd()}...`;
}

function wrapTextLines(
  text: string,
  maxWidth: number,
  fontSize: number,
  maxLines: number,
  bold = false
): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return [];
  }
  if (estimateTextWidth(cleaned, fontSize, bold) <= maxWidth || maxLines <= 1) {
    return [clampSingleLine(cleaned, maxWidth, fontSize, bold)];
  }

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (estimateTextWidth(candidate, fontSize, bold) <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        lines.push(clampSingleLine(word, maxWidth, fontSize, bold));
        current = '';
      }
      if (lines.length === maxLines - 1) {
        const remaining = [current, ...words.slice(i + 1)].filter(Boolean).join(' ');
        if (remaining) {
          lines.push(clampSingleLine(remaining, maxWidth, fontSize, bold));
        }
        return lines;
      }
    }
  }

  if (current) {
    lines.push(clampSingleLine(current, maxWidth, fontSize, bold));
  }
  return lines.slice(0, maxLines);
}

/**
 * Pure vector rounded-left-corners rectangle path (no clip-path needed for svg2pdf.js).
 */
function leftRoundedRectPath(x: number, y: number, w: number, h: number, r: number): string {
  const radius = Math.min(r, w / 2, h / 2);
  return [
    `M ${x + radius} ${y}`,
    `L ${x + w} ${y}`,
    `L ${x + w} ${y + h}`,
    `L ${x + radius} ${y + h}`,
    `Q ${x} ${y + h} ${x} ${y + h - radius}`,
    `L ${x} ${y + radius}`,
    `Q ${x} ${y} ${x + radius} ${y}`,
    'Z',
  ].join(' ');
}

/**
 * Pure vector rounded-top-corners rectangle path (no clip-path needed for svg2pdf.js).
 */
function topRoundedRectPath(x: number, y: number, w: number, h: number, r: number): string {
  const radius = Math.min(r, w / 2, h / 2);
  return [
    `M ${x + radius} ${y}`,
    `L ${x + w - radius} ${y}`,
    `Q ${x + w} ${y} ${x + w} ${y + radius}`,
    `L ${x + w} ${y + h}`,
    `L ${x} ${y + h}`,
    `L ${x} ${y + radius}`,
    `Q ${x} ${y} ${x + radius} ${y}`,
    'Z',
  ].join(' ');
}

function splitWeakPhrase(weak: string): [string, string] | [string] {
  const trimmed = weak.trim();
  const match = trimmed.match(/^(very)\s+(.+)$/i);
  if (match) {
    return [match[1].toLowerCase(), match[2]];
  }
  const spaceIdx = trimmed.indexOf(' ');
  if (spaceIdx > 0 && trimmed.length > 10) {
    return [trimmed.slice(0, spaceIdx), trimmed.slice(spaceIdx + 1)];
  }
  return [trimmed];
}

interface BodyBounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

function renderInsteadOfVeryBody(
  data: InsteadOfVeryPosterData,
  pairColors: PairColorToken[],
  bounds: BodyBounds,
  palette: PosterThemePalette
) {
  const colGap = 15;
  const colW = (bounds.w - colGap) / 2;
  const rowsPerCol = 11;
  const rowGap = 6;
  const rowH = (bounds.h - rowGap * (rowsPerCol - 1)) / rowsPerCol;
  const pillGap = 5;
  const leftW = Math.round((colW - pillGap) * 0.415);
  const rightW = colW - pillGap - leftW;
  const radius = 6.5;

  return (
    <g>
      {data.pairs.slice(0, 22).map((pair, idx) => {
        const colIdx = idx < rowsPerCol ? 0 : 1;
        const rowIdx = idx % rowsPerCol;
        const cellX = bounds.x + colIdx * (colW + colGap);
        const cellY = bounds.y + rowIdx * (rowH + rowGap);
        const token = pairColors[idx % pairColors.length];

        const weakLines = splitWeakPhrase(pair.weak);
        const strongLabel = pair.strong.trim().toUpperCase();
        const strongFontSize = fitFontSize(strongLabel, rightW - 14, 12.2, 8.6, true);
        const strongText = clampSingleLine(strongLabel, rightW - 12, strongFontSize, true);

        const leftCenterX = cellX + leftW / 2;
        const rightCenterX = cellX + leftW + pillGap + rightW / 2;
        const rowCenterY = cellY + rowH / 2;

        return (
          <g key={`pair-${idx}`}>
            {/* Left pill: weak phrase */}
            <rect
              x={cellX}
              y={cellY}
              width={leftW}
              height={rowH}
              rx={radius}
              fill={token.leftFill}
              stroke={token.leftStroke ?? 'none'}
              strokeWidth={token.leftStroke ? 0.75 : 0}
            />
            {weakLines.length === 2 ? (
              <>
                <text
                  x={leftCenterX}
                  y={rowCenterY - 4.2}
                  fill={token.leftText}
                  fontFamily={palette.bodyFont}
                  fontSize={fitFontSize(weakLines[0], leftW - 10, 10.2, 8, false)}
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {weakLines[0]}
                </text>
                <text
                  x={leftCenterX}
                  y={rowCenterY + 11.2}
                  fill={token.leftText}
                  fontFamily={palette.bodyFont}
                  fontSize={fitFontSize(weakLines[1], leftW - 10, 11.8, 8.2, true)}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {clampSingleLine(
                    weakLines[1],
                    leftW - 10,
                    fitFontSize(weakLines[1], leftW - 10, 11.8, 8.2, true),
                    true
                  )}
                </text>
              </>
            ) : (
              <text
                x={leftCenterX}
                y={rowCenterY + 3.8}
                fill={token.leftText}
                fontFamily={palette.bodyFont}
                fontSize={fitFontSize(weakLines[0], leftW - 10, 11, 8, true)}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {clampSingleLine(
                  weakLines[0],
                  leftW - 10,
                  fitFontSize(weakLines[0], leftW - 10, 11, 8, true),
                  true
                )}
              </text>
            )}

            {/* Right pill: strong synonym */}
            <rect
              x={cellX + leftW + pillGap}
              y={cellY}
              width={rightW}
              height={rowH}
              rx={radius}
              fill={token.rightFill}
              stroke={token.rightStroke ?? 'none'}
              strokeWidth={token.rightStroke ? 1 : 0}
            />
            <text
              x={rightCenterX}
              y={rowCenterY + strongFontSize * 0.35}
              fill={token.rightText}
              fontFamily={palette.bodyFont}
              fontSize={strongFontSize}
              fontWeight={700}
              letterSpacing={0.35}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {strongText}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function renderSentenceStartersBody(
  data: CategorizedPosterData,
  bounds: BodyBounds,
  palette: PosterThemePalette
) {
  const colGap = 14;
  const rowGap = 10;
  const cols = 2;
  const rows = 4;
  const cellW = (bounds.w - colGap) / cols;
  const cellH = (bounds.h - rowGap * (rows - 1)) / rows;
  const headerH = 27;

  return (
    <g>
      {data.sections.slice(0, 8).map((section, idx) => {
        const colIdx = idx % cols;
        const rowIdx = Math.floor(idx / cols);
        const cellX = bounds.x + colIdx * (cellW + colGap);
        const cellY = bounds.y + rowIdx * (cellH + rowGap);
        const headerToken =
          palette.sentenceStarterHeaders[idx % palette.sentenceStarterHeaders.length];

        const headingUpper = section.heading.trim().toUpperCase();
        const headingLines =
          estimateTextWidth(headingUpper, 10.8, true) <= cellW - 18
            ? [headingUpper]
            : wrapTextLines(headingUpper, cellW - 18, 9.2, 2, true);
        const headingFontSize = headingLines.length > 1 ? 9.1 : 10.8;

        const cleanItems = section.items.map((item) => item.trim()).filter(Boolean);
        const useTwoSubCols = cleanItems.length > 7;
        const listTopY = cellY + headerH + 8;
        const listAvailH = cellH - headerH - 10;

        const leftItems = useTwoSubCols
          ? cleanItems.slice(0, Math.ceil(cleanItems.length / 2))
          : cleanItems;
        const rightItems = useTwoSubCols
          ? cleanItems.slice(Math.ceil(cleanItems.length / 2))
          : [];
        const maxRowsInList = Math.max(leftItems.length, rightItems.length, 1);
        const lineStep = Math.min(16.2, listAvailH / maxRowsInList);
        const blockHeight = lineStep * maxRowsInList;
        const startOffsetY = listTopY + Math.max(0, (listAvailH - blockHeight) / 2);

        const subColGap = 8;
        const subColW = useTwoSubCols ? (cellW - subColGap) / 2 : cellW - 8;
        const baseItemFont = useTwoSubCols ? 8.3 : 9.2;

        return (
          <g key={`starter-sec-${idx}`}>
            {/* Rounded category header bar */}
            <rect
              x={cellX}
              y={cellY}
              width={cellW}
              height={headerH}
              rx={5.5}
              fill={headerToken.fill}
              stroke={headerToken.stroke ?? 'none'}
              strokeWidth={headerToken.stroke ? 1 : 0}
            />
            {headingLines.length === 1 ? (
              <text
                x={cellX + cellW / 2}
                y={cellY + headerH / 2 + headingFontSize * 0.35}
                fill={headerToken.text}
                fontFamily={palette.titleFont}
                fontSize={headingFontSize}
                fontWeight={700}
                letterSpacing={0.35}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {headingLines[0]}
              </text>
            ) : (
              headingLines.map((line, lineIdx) => (
                <text
                  key={lineIdx}
                  x={cellX + cellW / 2}
                  y={cellY + 11.5 + lineIdx * 10.5}
                  fill={headerToken.text}
                  fontFamily={palette.titleFont}
                  fontSize={headingFontSize}
                  fontWeight={700}
                  letterSpacing={0.25}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {line}
                </text>
              ))
            )}

            {/* Phrases */}
            {useTwoSubCols ? (
              <>
                {leftItems.map((item, itemIdx) => {
                  const fs = fitFontSize(item, subColW - 4, baseItemFont, 6.8, false);
                  return (
                    <text
                      key={`l-${itemIdx}`}
                      x={cellX + subColW / 2}
                      y={startOffsetY + itemIdx * lineStep + lineStep * 0.65}
                      fill={palette.bodyTextFill}
                      fontFamily={palette.bodyFont}
                      fontSize={fs}
                      fontWeight={500}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {clampSingleLine(item, subColW - 2, fs, false)}
                    </text>
                  );
                })}
                {rightItems.map((item, itemIdx) => {
                  const fs = fitFontSize(item, subColW - 4, baseItemFont, 6.8, false);
                  return (
                    <text
                      key={`r-${itemIdx}`}
                      x={cellX + subColW + subColGap + subColW / 2}
                      y={startOffsetY + itemIdx * lineStep + lineStep * 0.65}
                      fill={palette.bodyTextFill}
                      fontFamily={palette.bodyFont}
                      fontSize={fs}
                      fontWeight={500}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {clampSingleLine(item, subColW - 2, fs, false)}
                    </text>
                  );
                })}
              </>
            ) : (
              leftItems.map((item, itemIdx) => {
                const fs = fitFontSize(item, subColW - 4, baseItemFont, 7.2, false);
                return (
                  <text
                    key={`s-${itemIdx}`}
                    x={cellX + cellW / 2}
                    y={startOffsetY + itemIdx * lineStep + lineStep * 0.65}
                    fill={palette.bodyTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={fs}
                    fontWeight={500}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {clampSingleLine(item, subColW - 2, fs, false)}
                  </text>
                );
              })
            )}
          </g>
        );
      })}
    </g>
  );
}

function renderConjunctionsBody(
  data: CategorizedPosterData,
  bounds: BodyBounds,
  palette: PosterThemePalette
) {
  const colGap = 16;
  const rowGap = 12;
  const cols = 2;
  const rows = 3;
  const cellW = (bounds.w - colGap) / cols;
  const cellH = (bounds.h - rowGap * (rows - 1)) / rows;
  const headerH = 34;

  return (
    <g>
      {data.sections.slice(0, 6).map((section, idx) => {
        const colIdx = idx % cols;
        const rowIdx = Math.floor(idx / cols);
        const cellX = bounds.x + colIdx * (cellW + colGap);
        const cellY = bounds.y + rowIdx * (cellH + rowGap);
        const headerToken =
          palette.conjunctionHeaders[idx % palette.conjunctionHeaders.length];

        const headingUpper = section.heading.trim().toUpperCase();
        const headingFontSize = fitFontSize(headingUpper, cellW - 20, 13.5, 9.5, true);

        const cleanItems = section.items.map((item) => item.trim()).filter(Boolean);
        const listTopY = cellY + headerH + 10;
        const listAvailH = cellH - headerH - 14;
        const count = Math.max(cleanItems.length, 1);
        const lineStep = Math.min(17.5, listAvailH / count);
        const totalListH = lineStep * count;
        const startY = listTopY + Math.max(0, (listAvailH - totalListH) / 2);

        return (
          <g key={`conj-sec-${idx}`}>
            <rect
              x={cellX}
              y={cellY}
              width={cellW}
              height={headerH}
              rx={6}
              fill={headerToken.fill}
              stroke={headerToken.stroke ?? 'none'}
              strokeWidth={headerToken.stroke ? 1 : 0}
            />
            <text
              x={cellX + cellW / 2}
              y={cellY + headerH / 2 + headingFontSize * 0.35}
              fill={headerToken.text}
              fontFamily={palette.titleFont}
              fontSize={headingFontSize}
              fontWeight={700}
              letterSpacing={0.5}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {clampSingleLine(headingUpper, cellW - 18, headingFontSize, true)}
            </text>

            {cleanItems.map((word, wordIdx) => {
              const fs = fitFontSize(word, cellW - 18, 10.8, 8.2, false);
              return (
                <text
                  key={`word-${wordIdx}`}
                  x={cellX + cellW / 2}
                  y={startY + wordIdx * lineStep + lineStep * 0.65}
                  fill={palette.bodyTextFill}
                  fontFamily={palette.bodyFont}
                  fontSize={fs}
                  fontWeight={500}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {clampSingleLine(word, cellW - 14, fs, false)}
                </text>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

function renderFiveParagraphEssayBody(
  data: EssayPosterData,
  bounds: BodyBounds,
  palette: PosterThemePalette
) {
  const stepGap = 11;
  const stepsCount = 5;
  const bandH = (bounds.h - stepGap * (stepsCount - 1)) / stepsCount;
  const numberColW = 94;
  const radius = 7.5;

  return (
    <g>
      {data.steps.slice(0, stepsCount).map((step, idx) => {
        const bandY = bounds.y + idx * (bandH + stepGap);
        const token = palette.essayBands[idx % palette.essayBands.length];

        const contentAreaX = bounds.x + numberColW + 16;
        const contentAreaW = bounds.w - numberColW - 32;
        const contentCenterX = contentAreaX + contentAreaW / 2;

        const headingUpper = step.heading.trim().toUpperCase();
        const headingFs = fitFontSize(headingUpper, contentAreaW - 8, 14, 10.5, true);

        const cleanPoints = step.points.map((pt) => pt.trim()).filter(Boolean);
        const bodyFs = cleanPoints.length >= 3 ? 9.4 : 10.2;
        const lineH = bodyFs * 1.32;
        const paragraphGap = cleanPoints.length >= 3 ? 4.5 : 7;

        const wrappedPoints = cleanPoints.map((pt) =>
          wrapTextLines(pt, contentAreaW - 10, bodyFs, 3, false)
        );
        const totalLines = wrappedPoints.reduce((acc, lines) => acc + lines.length, 0);
        const totalTextBlockH =
          totalLines * lineH + Math.max(0, wrappedPoints.length - 1) * paragraphGap;

        const headingY = bandY + 23;
        const bodyZoneTop = headingY + 9;
        const bodyZoneH = bandY + bandH - 8 - bodyZoneTop;
        let cursorY = bodyZoneTop + Math.max(0, (bodyZoneH - totalTextBlockH) / 2);

        return (
          <g key={`essay-step-${idx}`}>
            {/* Outer card border */}
            <rect
              x={bounds.x}
              y={bandY}
              width={bounds.w}
              height={bandH}
              rx={radius}
              fill={token.cardFill}
              stroke={token.cardStroke}
              strokeWidth={1.75}
            />

            {/* Left accent step-number block */}
            <path
              d={leftRoundedRectPath(bounds.x, bandY, numberColW, bandH, radius)}
              fill={token.accentFill}
              stroke={token.accentStroke ?? 'none'}
              strokeWidth={token.accentStroke ? 1 : 0}
            />

            {/* Large centered step number */}
            <text
              x={bounds.x + numberColW / 2}
              y={bandY + bandH / 2 + 16}
              fill={token.numberText}
              fontFamily={palette.titleFont}
              fontSize={46}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {step.number.trim() || String(idx + 1)}
            </text>

            {/* Step Heading */}
            <text
              x={contentCenterX}
              y={headingY}
              fill={token.headingText}
              fontFamily={palette.titleFont}
              fontSize={headingFs}
              fontWeight={700}
              letterSpacing={0.4}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {clampSingleLine(headingUpper, contentAreaW - 6, headingFs, true)}
            </text>

            {/* Wrapped instructional points */}
            {wrappedPoints.map((lines, ptIdx) => {
              const rendered = lines.map((line, lineIdx) => {
                const baselineY = cursorY + bodyFs * 0.88;
                cursorY += lineH;
                return (
                  <text
                    key={`pt-${ptIdx}-ln-${lineIdx}`}
                    x={contentCenterX}
                    y={baselineY}
                    fill={token.bodyText}
                    fontFamily={palette.bodyFont}
                    fontSize={bodyFs}
                    fontWeight={lineIdx === 0 && cleanPoints.length <= 2 ? 600 : 400}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {line}
                  </text>
                );
              });
              cursorY += paragraphGap;
              return <g key={`pt-group-${ptIdx}`}>{rendered}</g>;
            })}
          </g>
        );
      })}
    </g>
  );
}

function renderDescriptiveWordsBody(
  data: CategorizedPosterData,
  bounds: BodyBounds,
  palette: PosterThemePalette
) {
  const cols = 4;
  const rows = 3;
  const colGap = 9;
  const rowGap = 10;
  const cardW = (bounds.w - colGap * (cols - 1)) / cols;
  const cardH = (bounds.h - rowGap * (rows - 1)) / rows;
  const headerH = 29;
  const radius = 7;

  return (
    <g>
      {data.sections.slice(0, 12).map((section, idx) => {
        const colIdx = idx % cols;
        const rowIdx = Math.floor(idx / cols);
        const cardX = bounds.x + colIdx * (cardW + colGap);
        const cardY = bounds.y + rowIdx * (cardH + rowGap);
        const token = palette.descriptiveCards[idx % palette.descriptiveCards.length];

        const headingUpper = section.heading.trim().toUpperCase();
        const headingFs = fitFontSize(headingUpper, cardW - 14, 13, 9.2, true);

        const cleanWords = section.items.map((w) => w.trim()).filter(Boolean);
        const listTopY = cardY + headerH + 8;
        const listAvailH = cardH - headerH - 12;
        const count = Math.max(cleanWords.length, 1);
        const lineStep = Math.min(20.5, listAvailH / count);
        const totalListH = lineStep * count;
        const startY = listTopY + Math.max(0, (listAvailH - totalListH) / 2);

        return (
          <g key={`desc-card-${idx}`}>
            {/* Card body */}
            <rect
              x={cardX}
              y={cardY}
              width={cardW}
              height={cardH}
              rx={radius}
              fill={token.bodyFill}
              stroke={token.bodyStroke ?? 'none'}
              strokeWidth={token.bodyStroke ? 0.85 : 0}
            />

            {/* Header cap with rounded top corners */}
            <path
              d={topRoundedRectPath(cardX, cardY, cardW, headerH, radius)}
              fill={token.headerFill}
              stroke={token.headerStroke ?? 'none'}
              strokeWidth={token.headerStroke ? 0.9 : 0}
            />

            <text
              x={cardX + cardW / 2}
              y={cardY + headerH / 2 + headingFs * 0.36}
              fill={token.headerText}
              fontFamily={palette.titleFont}
              fontSize={headingFs}
              fontWeight={700}
              letterSpacing={0.4}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {clampSingleLine(headingUpper, cardW - 12, headingFs, true)}
            </text>

            {/* Synonym list */}
            {cleanWords.map((word, wordIdx) => {
              const fs = fitFontSize(word, cardW - 14, 10.8, 7.8, true);
              return (
                <text
                  key={`dw-${wordIdx}`}
                  x={cardX + cardW / 2}
                  y={startY + wordIdx * lineStep + lineStep * 0.66}
                  fill={token.wordText}
                  fontFamily={palette.bodyFont}
                  fontSize={fs}
                  fontWeight={600}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {clampSingleLine(word, cardW - 12, fs, true)}
                </text>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

export function PosterCanvas({
  selectedPosters,
  posters,
  classroomFooter,
  showPageNumbers,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: PosterCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;

  const hasOuterFrame = Boolean(palette.outerBorderStroke);
  const padX = hasOuterFrame ? 14 : 2;
  const padTop = hasOuterFrame ? 12 : 2;
  const padBottom = hasOuterFrame ? 10 : 2;

  const contentX = innerX + padX;
  const contentY = innerY + padTop;
  const contentW = innerW - padX * 2;
  const centerX = widthPt / 2;

  const footerBaselineY = innerY + innerH - padBottom - 2;
  const footerReservedH =
    classroomFooter.trim() || showPageNumbers || showFreeWatermark ? 18 : 6;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';
  const totalPages = selectedPosters.length;

  return (
    <>
      {selectedPosters.map((posterId, pageIndex) => {
        const pageNumber = pageIndex + 1;
        const posterData = posters[posterId];
        const rawTitle = posterData.title.trim() || 'ENGLISH WRITING POSTER';
        const displayTitle = rawTitle.toUpperCase();
        const displaySubtitle = posterData.subtitle.trim();

        const titleFs = fitFontSize(displayTitle, contentW - 16, 27, 16, true);
        const titleBaselineY = contentY + titleFs + 2;
        const titleUnderlineY = titleBaselineY + 6;
        const titleTextWidth = Math.min(
          contentW - 8,
          estimateTextWidth(displayTitle, titleFs, true) + 12
        );

        let bodyTopY = titleUnderlineY + 13;
        if (displaySubtitle) {
          bodyTopY = titleUnderlineY + 26;
        }

        const bodyBottomY = footerBaselineY - footerReservedH;
        const bodyBounds: BodyBounds = {
          x: contentX,
          y: bodyTopY,
          w: contentW,
          h: Math.max(200, bodyBottomY - bodyTopY),
        };

        return (
          <div
            key={`${paper.id}-${posterId}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${displayTitle} - Page ${pageNumber} of ${totalPages}`}
            >
              {/* Full-bleed flat page background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Optional theme outer safe-margin frame */}
              {palette.outerBorderStroke ? (
                <rect
                  x={innerX}
                  y={innerY}
                  width={innerW}
                  height={innerH}
                  fill="none"
                  stroke={palette.outerBorderStroke}
                  strokeWidth={palette.outerBorderWidth}
                />
              ) : null}

              {/* Classic Academy double-rule inset border */}
              {palette.innerBorderStroke ? (
                <rect
                  x={innerX + 4}
                  y={innerY + 4}
                  width={innerW - 8}
                  height={innerH - 8}
                  fill="none"
                  stroke={palette.innerBorderStroke}
                  strokeWidth={0.7}
                />
              ) : null}

              {/* Poster Header */}
              <text
                x={centerX}
                y={titleBaselineY}
                fill={palette.titleFill}
                fontFamily={palette.titleFont}
                fontSize={titleFs}
                fontWeight={700}
                letterSpacing={0.6}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {clampSingleLine(displayTitle, contentW - 8, titleFs, true)}
              </text>

              <line
                x1={centerX - titleTextWidth / 2}
                y1={titleUnderlineY}
                x2={centerX + titleTextWidth / 2}
                y2={titleUnderlineY}
                stroke={palette.titleRuleStroke}
                strokeWidth={2}
              />

              {displaySubtitle ? (
                <text
                  x={centerX}
                  y={titleUnderlineY + 15}
                  fill={palette.subtitleFill}
                  fontFamily={palette.bodyFont}
                  fontSize={fitFontSize(displaySubtitle, contentW - 20, 10.5, 8, false)}
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {clampSingleLine(
                    displaySubtitle,
                    contentW - 16,
                    fitFontSize(displaySubtitle, contentW - 20, 10.5, 8, false),
                    false
                  )}
                </text>
              ) : null}

              {/* Poster-Specific Pure Vector Body */}
              {posterId === 'insteadOfVery1'
                ? renderInsteadOfVeryBody(
                    posters.insteadOfVery1,
                    palette.veryPart1Pairs,
                    bodyBounds,
                    palette
                  )
                : posterId === 'insteadOfVery2'
                  ? renderInsteadOfVeryBody(
                      posters.insteadOfVery2,
                      palette.veryPart2Pairs,
                      bodyBounds,
                      palette
                    )
                  : posterId === 'sentenceStarters'
                    ? renderSentenceStartersBody(
                        posters.sentenceStarters,
                        bodyBounds,
                        palette
                      )
                    : posterId === 'conjunctions'
                      ? renderConjunctionsBody(posters.conjunctions, bodyBounds, palette)
                      : posterId === 'fiveParagraphEssay'
                        ? renderFiveParagraphEssayBody(
                            posters.fiveParagraphEssay,
                            bodyBounds,
                            palette
                          )
                        : renderDescriptiveWordsBody(
                            posters.descriptiveWords,
                            bodyBounds,
                            palette
                          )}

              {/* Footer: Left Classroom Credit, Conditional Centered Free Watermark, Right Page Number */}
              {classroomFooter.trim() ? (
                <text
                  x={contentX}
                  y={footerBaselineY}
                  fill={palette.mutedTextFill}
                  fontFamily={palette.metaFont}
                  fontSize={8}
                  fontWeight={400}
                  textAnchor="start"
                  dominantBaseline="alphabetic"
                >
                  {clampSingleLine(classroomFooter.trim(), contentW * 0.42, 8, false)}
                </text>
              ) : null}

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerBaselineY}
                  fill="#999999"
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              {showPageNumbers ? (
                <text
                  x={contentX + contentW}
                  y={footerBaselineY}
                  fill={palette.mutedTextFill}
                  fontFamily={palette.metaFont}
                  fontSize={8}
                  fontWeight={600}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  {`Page ${pageNumber} of ${totalPages}`}
                </text>
              ) : null}
            </svg>
          </div>
        );
      })}
    </>
  );
}
