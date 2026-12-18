import type { ThemeId, ThemeOption } from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink black & white classroom handouts',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#E5E7EB]', 'bg-[#111111]'],
  },
  {
    id: 'classroom-rainbow',
    name: 'Classroom Rainbow',
    description: 'Vibrant multi-color reference wall charts',
    isPro: true,
    swatchClasses: ['bg-[#2987C2]', 'bg-[#6EC072]', 'bg-[#D85B8E]'],
  },
  {
    id: 'warm-boho',
    name: 'Warm Boho',
    description: 'Warm parchment with muted earthy classroom tones',
    isPro: true,
    swatchClasses: ['bg-[#FAF6F0]', 'bg-[#C46D52]', 'bg-[#64846E]'],
  },
  {
    id: 'classic-academy',
    name: 'Classic Academy',
    description: 'Double-rule navy & gold serif academic posters',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#9B7A3E]'],
  },
];

export interface PairColorToken {
  leftFill: string;
  leftStroke: string | null;
  leftText: string;
  rightFill: string;
  rightStroke: string | null;
  rightText: string;
}

export interface HeaderBarToken {
  fill: string;
  stroke: string | null;
  text: string;
}

export interface EssayBandToken {
  accentFill: string;
  accentStroke: string | null;
  numberText: string;
  cardFill: string;
  cardStroke: string;
  headingText: string;
  bodyText: string;
}

export interface WordBankCardToken {
  headerFill: string;
  headerStroke: string | null;
  headerText: string;
  bodyFill: string;
  bodyStroke: string | null;
  wordText: string;
}

export interface PosterThemePalette {
  pageFill: string;
  outerBorderStroke: string | null;
  outerBorderWidth: number;
  innerBorderStroke: string | null;
  titleFill: string;
  titleRuleStroke: string;
  subtitleFill: string;
  bodyTextFill: string;
  mutedTextFill: string;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
  veryPart1Pairs: PairColorToken[];
  veryPart2Pairs: PairColorToken[];
  sentenceStarterHeaders: HeaderBarToken[];
  conjunctionHeaders: HeaderBarToken[];
  essayBands: EssayBandToken[];
  descriptiveCards: WordBankCardToken[];
}

function makeInkSaverPairs(count: number): PairColorToken[] {
  return Array.from({ length: count }, () => ({
    leftFill: '#FFFFFF',
    leftStroke: '#94A3B8',
    leftText: '#1E293B',
    rightFill: '#F1F5F9',
    rightStroke: '#111111',
    rightText: '#111111',
  }));
}

function makeColorPairs(
  entries: ReadonlyArray<readonly [string, string]>,
  leftText = '#171C28'
): PairColorToken[] {
  return entries.map(([leftFill, rightFill]) => ({
    leftFill,
    leftStroke: null,
    leftText,
    rightFill,
    rightStroke: null,
    rightText: '#FFFFFF',
  }));
}

const RAINBOW_VERY_1_PAIRS = makeColorPairs([
  // Column 1: indigo -> azure -> teal -> mint
  ['#AEB4DA', '#282E63'],
  ['#9DB1D8', '#2C4278'],
  ['#93B3DA', '#2C568E'],
  ['#8DBCDD', '#296CA2'],
  ['#8AC5DF', '#2381B3'],
  ['#8BCFE2', '#1F94BA'],
  ['#90D6E2', '#20A4B8'],
  ['#97DDD9', '#25AEAA'],
  ['#A1E1D1', '#32B69C'],
  ['#AEE4C8', '#45BC8F'],
  ['#BCE6BF', '#59C184'],
  // Column 2: sage -> green -> lime -> gold -> amber -> coral
  ['#BBE2C4', '#5EB488'],
  ['#C2E4BC', '#6FBC7F'],
  ['#CBE6B5', '#82BE74'],
  ['#D6E6AE', '#99BF68'],
  ['#E2E4A8', '#B3BC5A'],
  ['#EDE0A4', '#C9AE45'],
  ['#F5D6A0', '#D99E3D'],
  ['#FACC9E', '#E38E43'],
  ['#FCC29C', '#E87F49'],
  ['#FDB99C', '#E7744E'],
  ['#FBB19F', '#E26955'],
]);

const RAINBOW_VERY_2_PAIRS = makeColorPairs([
  // Column 1: blush rose -> orchid -> berry -> violet
  ['#EBB6C8', '#D85E8F'],
  ['#E6ABC2', '#D2538A'],
  ['#E1A1BC', '#CA4B86'],
  ['#DC98B7', '#C14684'],
  ['#D690B2', '#B74484'],
  ['#D089AD', '#AD4385'],
  ['#CA84A9', '#A34387'],
  ['#C47FA5', '#994389'],
  ['#BE7BA1', '#90428A'],
  ['#B8789D', '#87418A'],
  ['#B27499', '#7E3F89'],
  // Column 2: crimson -> magenta -> plum -> burgundy
  ['#DE93AE', '#C42E6B'],
  ['#D58BA9', '#B32E6C'],
  ['#CC84A4', '#A12F6D'],
  ['#C27E9F', '#8F306C'],
  ['#B8799A', '#7E306A'],
  ['#AE7595', '#6F3066'],
  ['#A67190', '#632E60'],
  ['#9E6D8B', '#5D2B57'],
  ['#976985', '#5D284E'],
  ['#916680', '#622446'],
  ['#8B637A', '#69213E'],
]);

const BOHO_VERY_1_PAIRS = makeColorPairs(
  [
    ['#E8D5CB', '#B86248'],
    ['#EBD9CC', '#C16E4F'],
    ['#EEDDCE', '#C87C53'],
    ['#F0E1CE', '#C98A4E'],
    ['#F1E5CF', '#C49547'],
    ['#ECE5CE', '#B49A4B'],
    ['#E4E4CE', '#9B9A53'],
    ['#DCE2CE', '#82955B'],
    ['#D5E0D0', '#6E8F64'],
    ['#CFE0D4', '#5F876D'],
    ['#CCE0D9', '#537E76'],
    ['#CDE0DC', '#4F777E'],
    ['#D0DFDF', '#527386'],
    ['#D5DDE1', '#596F8A'],
    ['#DBDCE2', '#646D8A'],
    ['#E0DBE0', '#736B86'],
    ['#E4DADD', '#846880'],
    ['#E8D9DA', '#966678'],
    ['#EBD8D6', '#A76670'],
    ['#EDD7D2', '#B46665'],
    ['#ECD6CE', '#BB685A'],
    ['#EAD4CB', '#BE6A51'],
  ],
  '#2E231D'
);

const BOHO_VERY_2_PAIRS = makeColorPairs(
  [
    ['#EAD6D7', '#AD6770'],
    ['#E8D3D6', '#A5616D'],
    ['#E5D0D5', '#9C5C6B'],
    ['#E1CDD5', '#93596A'],
    ['#DDD0D7', '#89586B'],
    ['#D8D1D9', '#7E596E'],
    ['#D4D3DB', '#725C72'],
    ['#D1D5DC', '#666076'],
    ['#CFD7DC', '#5C6679'],
    ['#CED9DA', '#556E7A'],
    ['#CEDAD7', '#527677'],
    ['#E6D5CC', '#B86852'],
    ['#E8D8CC', '#BC714F'],
    ['#EBDBCC', '#BF7C4C'],
    ['#EDDDCB', '#BD8648'],
    ['#ECE0CB', '#B28D49'],
    ['#E7E1CC', '#A1904E'],
    ['#E0E1CD', '#8D8E55'],
    ['#D9E0CE', '#7B8B5D'],
    ['#D3DFD1', '#6B8666'],
    ['#CEDED4', '#5E806E'],
    ['#CCDCD8', '#567874'],
  ],
  '#2E231D'
);

const ACADEMY_VERY_1_PAIRS = makeColorPairs(
  [
    ['#E3E8F0', '#1B365D'],
    ['#E3E8F0', '#1F3E68'],
    ['#E3EAF1', '#234672'],
    ['#E3ECF1', '#284E7B'],
    ['#E3EEF0', '#2B5680'],
    ['#E3EFF0', '#2A5D80'],
    ['#E3F0EE', '#27627A'],
    ['#E3F0EC', '#256470'],
    ['#E3EFE9', '#256263'],
    ['#E4EEE6', '#265E55'],
    ['#E6EDE4', '#285849'],
    ['#E6EDE4', '#2C5644'],
    ['#E8EDE3', '#355A44'],
    ['#EBEDE3', '#425E44'],
    ['#EFECE3', '#546141'],
    ['#F3ECE3', '#6A623C'],
    ['#F5EBE3', '#7F6136'],
    ['#F6EAE4', '#8E5B34'],
    ['#F5E8E5', '#934F37'],
    ['#F3E6E7', '#8F423B'],
    ['#F0E5E8', '#85383E'],
    ['#ECE4E9', '#7A2E3F'],
  ],
  '#17253B'
);

const ACADEMY_VERY_2_PAIRS = makeColorPairs(
  [
    ['#F0E4E7', '#7A2E3F'],
    ['#EFE4E8', '#752F45'],
    ['#EDE4E9', '#6F314C'],
    ['#EBE4EA', '#683453'],
    ['#E8E4EC', '#603759'],
    ['#E6E5ED', '#573A5F'],
    ['#E4E6EE', '#4D3D63'],
    ['#E3E7EF', '#413F65'],
    ['#E2E8F0', '#353F65'],
    ['#E2E8F0', '#293D63'],
    ['#E2E9F0', '#1E395F'],
    ['#F3ECE2', '#8E6B32'],
    ['#F3EBE2', '#896232'],
    ['#F2EAE3', '#845833'],
    ['#F1E8E4', '#7F4E35'],
    ['#EFE6E5', '#7B4438'],
    ['#EDE5E6', '#763B3B'],
    ['#EAE4E7', '#6E3540'],
    ['#E8E4E9', '#633348'],
    ['#E5E4EB', '#543451'],
    ['#E3E6ED', '#423659'],
    ['#E2E7EF', '#2D375D'],
  ],
  '#17253B'
);

export const THEME_PALETTES: Record<ThemeId, PosterThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    outerBorderStroke: null,
    outerBorderWidth: 0,
    innerBorderStroke: null,
    titleFill: '#111111',
    titleRuleStroke: '#111111',
    subtitleFill: '#475569',
    bodyTextFill: '#1E293B',
    mutedTextFill: '#64748B',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    veryPart1Pairs: makeInkSaverPairs(22),
    veryPart2Pairs: makeInkSaverPairs(22),
    sentenceStarterHeaders: Array.from({ length: 8 }, () => ({
      fill: '#F1F5F9',
      stroke: '#111111',
      text: '#111111',
    })),
    conjunctionHeaders: Array.from({ length: 6 }, () => ({
      fill: '#F1F5F9',
      stroke: '#111111',
      text: '#111111',
    })),
    essayBands: Array.from({ length: 5 }, () => ({
      accentFill: '#F1F5F9',
      accentStroke: '#111111',
      numberText: '#111111',
      cardFill: '#FFFFFF',
      cardStroke: '#111111',
      headingText: '#111111',
      bodyText: '#1E293B',
    })),
    descriptiveCards: Array.from({ length: 12 }, () => ({
      headerFill: '#E2E8F0',
      headerStroke: '#111111',
      headerText: '#111111',
      bodyFill: '#FFFFFF',
      bodyStroke: '#94A3B8',
      wordText: '#1E293B',
    })),
  },

  'classroom-rainbow': {
    pageFill: '#FFFFFF',
    outerBorderStroke: null,
    outerBorderWidth: 0,
    innerBorderStroke: null,
    titleFill: '#111111',
    titleRuleStroke: '#111111',
    subtitleFill: '#475569',
    bodyTextFill: '#18181B',
    mutedTextFill: '#64748B',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    veryPart1Pairs: RAINBOW_VERY_1_PAIRS,
    veryPart2Pairs: RAINBOW_VERY_2_PAIRS,
    sentenceStarterHeaders: [
      { fill: '#273267', stroke: null, text: '#FFFFFF' },
      { fill: '#2587C1', stroke: null, text: '#FFFFFF' },
      { fill: '#35AEA8', stroke: null, text: '#FFFFFF' },
      { fill: '#61B768', stroke: null, text: '#FFFFFF' },
      { fill: '#C99522', stroke: null, text: '#FFFFFF' },
      { fill: '#DF8B36', stroke: null, text: '#FFFFFF' },
      { fill: '#D4578C', stroke: null, text: '#FFFFFF' },
      { fill: '#7B2550', stroke: null, text: '#FFFFFF' },
    ],
    conjunctionHeaders: [
      { fill: '#2387BE', stroke: null, text: '#FFFFFF' },
      { fill: '#37B0A4', stroke: null, text: '#FFFFFF' },
      { fill: '#5BB662', stroke: null, text: '#FFFFFF' },
      { fill: '#DE9D32', stroke: null, text: '#FFFFFF' },
      { fill: '#D46090', stroke: null, text: '#FFFFFF' },
      { fill: '#C2246D', stroke: null, text: '#FFFFFF' },
    ],
    essayBands: [
      {
        accentFill: '#273267',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#273267',
        headingText: '#273267',
        bodyText: '#1E293B',
      },
      {
        accentFill: '#2287C1',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#2287C1',
        headingText: '#1B6E9E',
        bodyText: '#1E293B',
      },
      {
        accentFill: '#60B764',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#60B764',
        headingText: '#3E8742',
        bodyText: '#1E293B',
      },
      {
        accentFill: '#DF9B35',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#DF9B35',
        headingText: '#AD721A',
        bodyText: '#1E293B',
      },
      {
        accentFill: '#D4588C',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#D4588C',
        headingText: '#A83868',
        bodyText: '#1E293B',
      },
    ],
    descriptiveCards: [
      { headerFill: '#273267', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#ADB4DB', bodyStroke: null, wordText: '#151933' },
      { headerFill: '#2387BE', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#A3D2EA', bodyStroke: null, wordText: '#10293A' },
      { headerFill: '#35AEA8', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#A8E1DC', bodyStroke: null, wordText: '#103130' },
      { headerFill: '#54B78B', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#B8E5CE', bodyStroke: null, wordText: '#133325' },
      { headerFill: '#6BB864', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#C7E7BE', bodyStroke: null, wordText: '#183316' },
      { headerFill: '#C99B24', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#F4E5A8', bodyStroke: null, wordText: '#33270A' },
      { headerFill: '#DA8839', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#F8D1A8', bodyStroke: null, wordText: '#3A210B' },
      { headerFill: '#D87283', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#F4C5CE', bodyStroke: null, wordText: '#3B1820' },
      { headerFill: '#C8528C', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#ECB4D2', bodyStroke: null, wordText: '#381427' },
      { headerFill: '#B92B6B', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#E5A3C4', bodyStroke: null, wordText: '#381124' },
      { headerFill: '#8F367E', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#D2A9D0', bodyStroke: null, wordText: '#2E132A' },
      { headerFill: '#69244D', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#BF9AB3', bodyStroke: null, wordText: '#2A1020' },
    ],
  },

  'warm-boho': {
    pageFill: '#FAF6F0',
    outerBorderStroke: '#DFD2C3',
    outerBorderWidth: 1,
    innerBorderStroke: null,
    titleFill: '#322620',
    titleRuleStroke: '#C46D52',
    subtitleFill: '#786357',
    bodyTextFill: '#3A2E28',
    mutedTextFill: '#8A7569',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    veryPart1Pairs: BOHO_VERY_1_PAIRS,
    veryPart2Pairs: BOHO_VERY_2_PAIRS,
    sentenceStarterHeaders: [
      { fill: '#54728A', stroke: null, text: '#FAF6F0' },
      { fill: '#64846E', stroke: null, text: '#FAF6F0' },
      { fill: '#BD8D3E', stroke: null, text: '#FAF6F0' },
      { fill: '#C46D52', stroke: null, text: '#FAF6F0' },
      { fill: '#A8707A', stroke: null, text: '#FAF6F0' },
      { fill: '#7B8557', stroke: null, text: '#FAF6F0' },
      { fill: '#9E6352', stroke: null, text: '#FAF6F0' },
      { fill: '#6E5A6E', stroke: null, text: '#FAF6F0' },
    ],
    conjunctionHeaders: [
      { fill: '#C46D52', stroke: null, text: '#FAF6F0' },
      { fill: '#64846E', stroke: null, text: '#FAF6F0' },
      { fill: '#BD8D3E', stroke: null, text: '#FAF6F0' },
      { fill: '#54728A', stroke: null, text: '#FAF6F0' },
      { fill: '#A8707A', stroke: null, text: '#FAF6F0' },
      { fill: '#7F5B6E', stroke: null, text: '#FAF6F0' },
    ],
    essayBands: [
      {
        accentFill: '#54728A',
        accentStroke: null,
        numberText: '#FAF6F0',
        cardFill: '#FFFFFF',
        cardStroke: '#54728A',
        headingText: '#3E576B',
        bodyText: '#3A2E28',
      },
      {
        accentFill: '#64846E',
        accentStroke: null,
        numberText: '#FAF6F0',
        cardFill: '#FFFFFF',
        cardStroke: '#64846E',
        headingText: '#496652',
        bodyText: '#3A2E28',
      },
      {
        accentFill: '#BD8D3E',
        accentStroke: null,
        numberText: '#FAF6F0',
        cardFill: '#FFFFFF',
        cardStroke: '#BD8D3E',
        headingText: '#8F6725',
        bodyText: '#3A2E28',
      },
      {
        accentFill: '#C46D52',
        accentStroke: null,
        numberText: '#FAF6F0',
        cardFill: '#FFFFFF',
        cardStroke: '#C46D52',
        headingText: '#9B4F38',
        bodyText: '#3A2E28',
      },
      {
        accentFill: '#9B6572',
        accentStroke: null,
        numberText: '#FAF6F0',
        cardFill: '#FFFFFF',
        cardStroke: '#9B6572',
        headingText: '#784854',
        bodyText: '#3A2E28',
      },
    ],
    descriptiveCards: [
      { headerFill: '#54728A', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#E1E8ED', bodyStroke: null, wordText: '#263440' },
      { headerFill: '#64846E', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#E2ECE5', bodyStroke: null, wordText: '#25362B' },
      { headerFill: '#7B8557', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#E8ECDD', bodyStroke: null, wordText: '#303620' },
      { headerFill: '#BD8D3E', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#F4EAD6', bodyStroke: null, wordText: '#3E2D12' },
      { headerFill: '#C46D52', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#F2DFD8', bodyStroke: null, wordText: '#3E2118' },
      { headerFill: '#A8707A', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#EEDFE2', bodyStroke: null, wordText: '#3B2328' },
      { headerFill: '#7F5B6E', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#E6DCE2', bodyStroke: null, wordText: '#31212A' },
      { headerFill: '#527B7D', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#DDEAE9', bodyStroke: null, wordText: '#1F3334' },
      { headerFill: '#9E6352', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#ECDDD8', bodyStroke: null, wordText: '#3A221C' },
      { headerFill: '#8B795E', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#EAE4DA', bodyStroke: null, wordText: '#352D22' },
      { headerFill: '#6B778D', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#E2E6EE', bodyStroke: null, wordText: '#272E3B' },
      { headerFill: '#8F5B63', headerStroke: null, headerText: '#FAF6F0', bodyFill: '#EBDCDE', bodyStroke: null, wordText: '#382024' },
    ],
  },

  'classic-academy': {
    pageFill: '#FFFFFF',
    outerBorderStroke: '#1B365D',
    outerBorderWidth: 1.25,
    innerBorderStroke: '#A48446',
    titleFill: '#1B365D',
    titleRuleStroke: '#A48446',
    subtitleFill: '#495D7A',
    bodyTextFill: '#1E293B',
    mutedTextFill: '#64748B',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Times", Georgia, serif',
    veryPart1Pairs: ACADEMY_VERY_1_PAIRS,
    veryPart2Pairs: ACADEMY_VERY_2_PAIRS,
    sentenceStarterHeaders: [
      { fill: '#1B365D', stroke: null, text: '#FFFFFF' },
      { fill: '#2B537A', stroke: null, text: '#FFFFFF' },
      { fill: '#255347', stroke: null, text: '#FFFFFF' },
      { fill: '#3A6351', stroke: null, text: '#FFFFFF' },
      { fill: '#8E6D30', stroke: null, text: '#FFFFFF' },
      { fill: '#7E5433', stroke: null, text: '#FFFFFF' },
      { fill: '#7A2E3A', stroke: null, text: '#FFFFFF' },
      { fill: '#553555', stroke: null, text: '#FFFFFF' },
    ],
    conjunctionHeaders: [
      { fill: '#1B365D', stroke: null, text: '#FFFFFF' },
      { fill: '#255347', stroke: null, text: '#FFFFFF' },
      { fill: '#8E6D30', stroke: null, text: '#FFFFFF' },
      { fill: '#2E567C', stroke: null, text: '#FFFFFF' },
      { fill: '#7A2E3A', stroke: null, text: '#FFFFFF' },
      { fill: '#553555', stroke: null, text: '#FFFFFF' },
    ],
    essayBands: [
      {
        accentFill: '#1B365D',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#1B365D',
        headingText: '#1B365D',
        bodyText: '#1E293B',
      },
      {
        accentFill: '#2E567C',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#2E567C',
        headingText: '#234666',
        bodyText: '#1E293B',
      },
      {
        accentFill: '#255347',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#255347',
        headingText: '#1D443A',
        bodyText: '#1E293B',
      },
      {
        accentFill: '#8E6D30',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#8E6D30',
        headingText: '#6F5422',
        bodyText: '#1E293B',
      },
      {
        accentFill: '#7A2E3A',
        accentStroke: null,
        numberText: '#FFFFFF',
        cardFill: '#FFFFFF',
        cardStroke: '#7A2E3A',
        headingText: '#6B2430',
        bodyText: '#1E293B',
      },
    ],
    descriptiveCards: [
      { headerFill: '#1B365D', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#E6ECF4', bodyStroke: null, wordText: '#15253E' },
      { headerFill: '#2B537A', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#E5EEF5', bodyStroke: null, wordText: '#162D42' },
      { headerFill: '#255B63', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#E4F0F1', bodyStroke: null, wordText: '#153237' },
      { headerFill: '#255347', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#E5EFEA', bodyStroke: null, wordText: '#163029' },
      { headerFill: '#416143', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#E9F0E8', bodyStroke: null, wordText: '#1E311F' },
      { headerFill: '#8E6D30', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#F4EFE3', bodyStroke: null, wordText: '#352811' },
      { headerFill: '#855333', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#F3EAE4', bodyStroke: null, wordText: '#352013' },
      { headerFill: '#7A2E3A', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#F2E6E8', bodyStroke: null, wordText: '#35141A' },
      { headerFill: '#6B344D', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#EFE6EB', bodyStroke: null, wordText: '#311723' },
      { headerFill: '#553555', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#ECE6EE', bodyStroke: null, wordText: '#2A182B' },
      { headerFill: '#3D446B', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#E8EAF2', bodyStroke: null, wordText: '#1E2238' },
      { headerFill: '#2E435A', headerStroke: null, headerText: '#FFFFFF', bodyFill: '#E7ECF0', bodyStroke: null, wordText: '#192635' },
    ],
  },
};
