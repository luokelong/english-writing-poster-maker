import type { PaperSize, ThemeId } from '../types/print';

export type PosterId =
  | 'insteadOfVery1'
  | 'sentenceStarters'
  | 'conjunctions'
  | 'fiveParagraphEssay'
  | 'insteadOfVery2'
  | 'descriptiveWords';

export interface PosterCatalogMeta {
  id: PosterId;
  shortName: string;
  description: string;
}

export const POSTER_CATALOG: PosterCatalogMeta[] = [
  {
    id: 'insteadOfVery1',
    shortName: 'Instead of Very (Part 1)',
    description: '22 vivid adjective upgrades (afraid–nervous)',
  },
  {
    id: 'sentenceStarters',
    shortName: 'Sentence Starters',
    description: '8 academic transition categories',
  },
  {
    id: 'conjunctions',
    shortName: 'Conjunctions',
    description: '6 linking-word reference groups',
  },
  {
    id: 'fiveParagraphEssay',
    shortName: '5 Paragraph Essay',
    description: '5-step essay structure checklist',
  },
  {
    id: 'insteadOfVery2',
    shortName: 'Instead of Very (Part 2)',
    description: '22 vivid adjective upgrades (nice–wise)',
  },
  {
    id: 'descriptiveWords',
    shortName: 'Descriptive Words',
    description: '12 everyday synonym word banks',
  },
];

export const ALL_POSTER_IDS: PosterId[] = POSTER_CATALOG.map((item) => item.id);

export interface VeryPair {
  weak: string;
  strong: string;
}

export interface PhraseSection {
  heading: string;
  items: string[];
}

export interface EssayStep {
  number: string;
  heading: string;
  points: string[];
}

export interface InsteadOfVeryPosterData {
  title: string;
  subtitle: string;
  pairs: VeryPair[];
}

export interface CategorizedPosterData {
  title: string;
  subtitle: string;
  sections: PhraseSection[];
}

export interface EssayPosterData {
  title: string;
  subtitle: string;
  steps: EssayStep[];
}

export interface PosterSetData {
  insteadOfVery1: InsteadOfVeryPosterData;
  sentenceStarters: CategorizedPosterData;
  conjunctions: CategorizedPosterData;
  fiveParagraphEssay: EssayPosterData;
  insteadOfVery2: InsteadOfVeryPosterData;
  descriptiveWords: CategorizedPosterData;
}

export interface PosterFormState extends Record<string, unknown> {
  paperSize: PaperSize;
  themeId: ThemeId;
  selectedPosters: PosterId[];
  classroomFooter: string;
  showPageNumbers: boolean;
  posters: PosterSetData;
}

export function createDefaultPosters(): PosterSetData {
  return {
    insteadOfVery1: {
      title: 'INSTEAD OF VERY',
      subtitle: '',
      pairs: [
        { weak: 'very afraid', strong: 'TERRIFIED' },
        { weak: 'very accurate', strong: 'EXACT' },
        { weak: 'very bad', strong: 'ATROCIOUS' },
        { weak: 'very beautiful', strong: 'EXQUISITE' },
        { weak: 'very big', strong: 'IMMENSE' },
        { weak: 'very boring', strong: 'DULL' },
        { weak: 'very calm', strong: 'SERENE' },
        { weak: 'very clever', strong: 'BRILLIANT' },
        { weak: 'very cold', strong: 'FREEZING' },
        { weak: 'very colorful', strong: 'VIBRANT' },
        { weak: 'very cute', strong: 'ADORABLE' },
        { weak: 'very detailed', strong: 'METICULOUS' },
        { weak: 'very evil', strong: 'WICKED' },
        { weak: 'very exciting', strong: 'EXHILARATING' },
        { weak: 'very fast', strong: 'QUICK' },
        { weak: 'very good', strong: 'EXCELLENT' },
        { weak: 'very happy', strong: 'ECSTATIC' },
        { weak: 'very hard', strong: 'DIFFICULT' },
        { weak: 'very large', strong: 'HUGE' },
        { weak: 'very little', strong: 'TINY' },
        { weak: 'very necessary', strong: 'ESSENTIAL' },
        { weak: 'very nervous', strong: 'APPREHENSIVE' },
      ],
    },
    sentenceStarters: {
      title: 'SENTENCE STARTERS',
      subtitle: '',
      sections: [
        {
          heading: 'INTRODUCTION',
          items: [
            'In this essay...',
            'The central theme...',
            'The essay discusses...',
            'The issue focused on...',
            'The key aspect discussed...',
            'The theme of this essay/article...',
            'We will be discussing...',
          ],
        },
        {
          heading: 'COMPARISON AND CONTRAST',
          items: [
            'Although...',
            'However...',
            'Complementary to this...',
            'In comparison...',
            'Likewise...',
            'Nevertheless...',
            'On the contrary...',
            'On the one hand...',
            'Other than...',
            'Outside of...',
            'Rather...',
            'Whereas...',
          ],
        },
        {
          heading: 'CAUSE AND RESULT',
          items: [
            'As a result...',
            'Because...',
            'Due to the fact that...',
            'For this purpose...',
            'For this reason...',
            'Otherwise...',
            'Since...',
            'Subsequently...',
            'That is why...',
            'Therefore...',
            'This means that...',
            'With regard to...',
          ],
        },
        {
          heading: 'TO EMPHASISE',
          items: [
            'Above all...',
            'As a rule...',
            'As usual...',
            'Certainly...',
            'Especially...',
            'For the most part...',
            'Generally speaking...',
            'In this situation...',
            'Namely...',
            'No doubt...',
            'Obviously...',
            'Of course...',
          ],
        },
        {
          heading: 'COMMON AND UNCOMMON IDEAS',
          items: [
            'A few...',
            'Not many...',
            'On occasion...',
            'Rarely...',
            'Seldom...',
            'Unusually...',
            'Almost all...',
            'Commonly...',
            'Numerous...',
            'Quite often...',
            'Significant...',
            'The majority...',
          ],
        },
        {
          heading: 'TO SHOW EXAMPLES',
          items: [
            'As an example...',
            'As an illustration...',
            'Especially...',
            'For example...',
            'For instance...',
            'In this case...',
            'Markedly...',
            'Specifically...',
            'Such as...',
            'This can be seen...',
            'To illustrate this...',
            'You might consider...',
          ],
        },
        {
          heading: 'TO SHOW TIME AND ORDER',
          items: [
            'Additionally...',
            'After this...',
            'Afterwards...',
            'Earlier...',
            'Finally...',
            'First of all...',
            'Firstly, secondly, thirdly...',
            'In the first instance...',
            'To begin with...',
            'With this in mind...',
          ],
        },
        {
          heading: 'CONCLUSION',
          items: [
            'Hence...',
            'In conclusion...',
            'In summary...',
            'To conclude...',
            'To review...',
            'It has been demonstrated that...',
            'To sum up...',
            'To summarise...',
            'We have seen that...',
          ],
        },
      ],
    },
    conjunctions: {
      title: 'CONJUNCTIONS',
      subtitle: '',
      sections: [
        {
          heading: 'ADDITION',
          items: [
            'Additionally',
            'Also',
            'Besides',
            'Finally',
            'Further',
            'In addition',
            'Last',
            'Then',
            'Too',
          ],
        },
        {
          heading: 'SUMMARY',
          items: [
            'After all',
            'Anyway',
            'Clearly',
            'In brief',
            'In general',
            'In other words',
            'In short',
            'In sum',
            'It seems',
          ],
        },
        {
          heading: 'PLACE',
          items: [
            'Adjacent to',
            'At that point',
            'Beyond',
            'Here',
            'In the back',
            'Near',
            'Next to',
            'Opposite to',
            'There',
          ],
        },
        {
          heading: 'EXAMPLE',
          items: [
            'For example',
            'For instance',
            'For one thing',
            'Illustrated by',
            'In particular',
            'Namely',
            'Specifically',
            'Such as',
            'That is',
          ],
        },
        {
          heading: 'COMPARISON',
          items: [
            'A similar',
            'Another ... like',
            'As with',
            'Comparable',
            'Equally',
            'In the same way',
            'Just like',
            'Likewise',
            'Similarly',
          ],
        },
        {
          heading: 'TIME',
          items: [
            'At last',
            'Currently',
            'Eventually',
            'Finally',
            'Immediately',
            'In the meantime',
            'In the past',
            'Meanwhile',
            'Presently',
          ],
        },
      ],
    },
    fiveParagraphEssay: {
      title: '5 PARAGRAPH ESSAY',
      subtitle: '',
      steps: [
        {
          number: '1',
          heading: 'INTRODUCTION',
          points: [
            'Start your essay with a hook (fascinating statement, anecdote, statistics, etc.).',
            'State the thesis (main idea + supporting details).',
          ],
        },
        {
          number: '2',
          heading: 'BODY PARAGRAPH #1',
          points: [
            'Write a topic sentence that summarizes your point.',
            'Use at least two examples to further explain the topic sentence.',
            'Use examples that validate the claim before concluding the paragraph.',
          ],
        },
        {
          number: '3',
          heading: 'BODY PARAGRAPH #2',
          points: [
            'Repeat steps in body paragraph #1 with your second supporting point.',
          ],
        },
        {
          number: '4',
          heading: 'BODY PARAGRAPH #3',
          points: [
            'Repeat steps in body paragraphs #1 and #2 with your third supporting point.',
          ],
        },
        {
          number: '5',
          heading: 'CONCLUSION',
          points: [
            'Summarize your main points and re-assert your main claim (from your thesis sentence).',
            'Restate the thesis and connect it with the body of the essay.',
          ],
        },
      ],
    },
    insteadOfVery2: {
      title: 'INSTEAD OF VERY',
      subtitle: '',
      pairs: [
        { weak: 'very nice', strong: 'KIND' },
        { weak: 'very often', strong: 'FREQUENTLY' },
        { weak: 'very old', strong: 'ANCIENT' },
        { weak: 'very poor', strong: 'DESTITUTE' },
        { weak: 'very quiet', strong: 'SILENT' },
        { weak: 'very rainy', strong: 'POURING' },
        { weak: 'very rich', strong: 'WEALTHY' },
        { weak: 'very roomy', strong: 'SPACIOUS' },
        { weak: 'very scared', strong: 'PETRIFIED' },
        { weak: 'very serious', strong: 'GRAVE' },
        { weak: 'very shiny', strong: 'GLEAMING' },
        { weak: 'very short', strong: 'BRIEF' },
        { weak: 'very shy', strong: 'TIMID' },
        { weak: 'very simple', strong: 'BASIC' },
        { weak: 'very smart', strong: 'INTELLIGENT' },
        { weak: 'very strong', strong: 'UNYIELDING' },
        { weak: 'very tall', strong: 'TOWERING' },
        { weak: 'very tired', strong: 'EXHAUSTED' },
        { weak: 'very ugly', strong: 'HIDEOUS' },
        { weak: 'very upset', strong: 'DISTRAUGHT' },
        { weak: 'very weak', strong: 'FRAIL' },
        { weak: 'very wise', strong: 'SAGACIOUS' },
      ],
    },
    descriptiveWords: {
      title: 'DESCRIPTIVE WORDS',
      subtitle: '',
      sections: [
        {
          heading: 'AMAZING',
          items: [
            'astonishing',
            'awesome',
            'breathtaking',
            'extraordinary',
            'fantastic',
            'incredible',
            'marvelous',
          ],
        },
        {
          heading: 'EASY',
          items: [
            'apparent',
            'carefree',
            'effortless',
            'manageable',
            'obvious',
            'simple',
            'uncomplicated',
          ],
        },
        {
          heading: 'FAST',
          items: [
            'active',
            'agile',
            'brisk',
            'nimble',
            'quick',
            'speedy',
            'swift',
          ],
        },
        {
          heading: 'FUNNY',
          items: [
            'amusing',
            'comical',
            'entertaining',
            'gleeful',
            'goofy',
            'hilarious',
            'humorous',
          ],
        },
        {
          heading: 'GOOD',
          items: [
            'excellent',
            'great',
            'marvelous',
            'outstanding',
            'pleasant',
            'splendid',
            'superior',
          ],
        },
        {
          heading: 'HAPPY',
          items: [
            'amused',
            'blissful',
            'cheerful',
            'contented',
            'delighted',
            'eager',
            'enthusiastic',
          ],
        },
        {
          heading: 'HARD',
          items: [
            'challenging',
            'complicated',
            'demanding',
            'puzzling',
            'rigid',
            'tough',
            'tricky',
          ],
        },
        {
          heading: 'KIND',
          items: [
            'considerate',
            'courteous',
            'helpful',
            'loving',
            'patient',
            'sweet',
            'thoughtful',
          ],
        },
        {
          heading: 'LARGE',
          items: [
            'big',
            'colossal',
            'enormous',
            'gigantic',
            'huge',
            'massive',
            'tremendous',
          ],
        },
        {
          heading: 'SAD',
          items: [
            'depressed',
            'disheartened',
            'gloomy',
            'heartbroken',
            'joyless',
            'melancholy',
            'miserable',
          ],
        },
        {
          heading: 'SMALL',
          items: [
            'little',
            'mini',
            'miniature',
            'microscopic',
            'petite',
            'slight',
            'tiny',
          ],
        },
        {
          heading: 'SMART',
          items: [
            'brainy',
            'bright',
            'brilliant',
            'clever',
            'intelligent',
            'wise',
            'witty',
          ],
        },
      ],
    },
  };
}

export function createDefaultFormState(): PosterFormState {
  return {
    paperSize: 'letter',
    themeId: 'ink-saver',
    selectedPosters: [...ALL_POSTER_IDS],
    classroomFooter: '',
    showPageNumbers: true,
    posters: createDefaultPosters(),
  };
}

const VALID_THEME_IDS = new Set<ThemeId>([
  'ink-saver',
  'classroom-rainbow',
  'warm-boho',
  'classic-academy',
]);

const VALID_POSTER_IDS = new Set<PosterId>(ALL_POSTER_IDS);

function sanitizeString(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') {
    return fallback;
  }
  return value.slice(0, maxLen);
}

function sanitizeStringList(
  value: unknown,
  fallback: string[],
  maxItems: number,
  maxItemLen: number
): string[] {
  if (!Array.isArray(value)) {
    return [...fallback];
  }
  const cleaned = value
    .filter((entry): entry is string => typeof entry === 'string')
    .slice(0, maxItems)
    .map((entry) => entry.slice(0, maxItemLen));
  return cleaned.length > 0 ? cleaned : [...fallback];
}

function sanitizeInsteadOfVery(
  raw: unknown,
  fallback: InsteadOfVeryPosterData
): InsteadOfVeryPosterData {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ...fallback,
      pairs: fallback.pairs.map((pair) => ({ ...pair })),
    };
  }
  const obj = raw as Record<string, unknown>;
  const rawPairs = Array.isArray(obj.pairs) ? obj.pairs : null;
  const pairs: VeryPair[] = fallback.pairs.map((defPair, idx) => {
    const candidate = rawPairs?.[idx];
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
      return { ...defPair };
    }
    const pairObj = candidate as Record<string, unknown>;
    return {
      weak: sanitizeString(pairObj.weak, defPair.weak, 28),
      strong: sanitizeString(pairObj.strong, defPair.strong, 28),
    };
  });

  return {
    title: sanitizeString(obj.title, fallback.title, 48),
    subtitle: sanitizeString(obj.subtitle, fallback.subtitle, 80),
    pairs,
  };
}

function sanitizeCategorized(
  raw: unknown,
  fallback: CategorizedPosterData,
  maxItemsPerSection: number,
  maxItemLen: number
): CategorizedPosterData {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ...fallback,
      sections: fallback.sections.map((section) => ({
        heading: section.heading,
        items: [...section.items],
      })),
    };
  }
  const obj = raw as Record<string, unknown>;
  const rawSections = Array.isArray(obj.sections) ? obj.sections : null;
  const sections: PhraseSection[] = fallback.sections.map((defSection, idx) => {
    const candidate = rawSections?.[idx];
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
      return { heading: defSection.heading, items: [...defSection.items] };
    }
    const secObj = candidate as Record<string, unknown>;
    return {
      heading: sanitizeString(secObj.heading, defSection.heading, 42),
      items: sanitizeStringList(
        secObj.items,
        defSection.items,
        maxItemsPerSection,
        maxItemLen
      ),
    };
  });

  return {
    title: sanitizeString(obj.title, fallback.title, 48),
    subtitle: sanitizeString(obj.subtitle, fallback.subtitle, 80),
    sections,
  };
}

function sanitizeEssayPoster(
  raw: unknown,
  fallback: EssayPosterData
): EssayPosterData {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ...fallback,
      steps: fallback.steps.map((step) => ({
        ...step,
        points: [...step.points],
      })),
    };
  }
  const obj = raw as Record<string, unknown>;
  const rawSteps = Array.isArray(obj.steps) ? obj.steps : null;
  const steps: EssayStep[] = fallback.steps.map((defStep, idx) => {
    const candidate = rawSteps?.[idx];
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
      return { ...defStep, points: [...defStep.points] };
    }
    const stepObj = candidate as Record<string, unknown>;
    return {
      number: sanitizeString(stepObj.number, defStep.number, 4) || defStep.number,
      heading: sanitizeString(stepObj.heading, defStep.heading, 42),
      points: sanitizeStringList(stepObj.points, defStep.points, 5, 130),
    };
  });

  return {
    title: sanitizeString(obj.title, fallback.title, 48),
    subtitle: sanitizeString(obj.subtitle, fallback.subtitle, 80),
    steps,
  };
}

export function sanitizePosterFormState(
  raw: Record<string, unknown>,
  defaults: PosterFormState
): PosterFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  let selectedPosters: PosterId[] = [...defaults.selectedPosters];
  if (Array.isArray(raw.selectedPosters)) {
    const seen = new Set<PosterId>();
    const validIds: PosterId[] = [];
    for (const item of raw.selectedPosters) {
      if (typeof item === 'string' && VALID_POSTER_IDS.has(item as PosterId)) {
        const id = item as PosterId;
        if (!seen.has(id)) {
          seen.add(id);
          validIds.push(id);
        }
      }
    }
    // Preserve canonical poster ordering and guarantee at least 1 selected poster
    if (validIds.length > 0) {
      selectedPosters = ALL_POSTER_IDS.filter((id) => seen.has(id));
    }
  }

  const classroomFooter = sanitizeString(
    raw.classroomFooter,
    defaults.classroomFooter,
    70
  );
  const showPageNumbers =
    typeof raw.showPageNumbers === 'boolean'
      ? raw.showPageNumbers
      : defaults.showPageNumbers;

  const rawPosters =
    raw.posters && typeof raw.posters === 'object' && !Array.isArray(raw.posters)
      ? (raw.posters as Record<string, unknown>)
      : {};

  const posters: PosterSetData = {
    insteadOfVery1: sanitizeInsteadOfVery(
      rawPosters.insteadOfVery1,
      defaults.posters.insteadOfVery1
    ),
    sentenceStarters: sanitizeCategorized(
      rawPosters.sentenceStarters,
      defaults.posters.sentenceStarters,
      14,
      54
    ),
    conjunctions: sanitizeCategorized(
      rawPosters.conjunctions,
      defaults.posters.conjunctions,
      12,
      36
    ),
    fiveParagraphEssay: sanitizeEssayPoster(
      rawPosters.fiveParagraphEssay,
      defaults.posters.fiveParagraphEssay
    ),
    insteadOfVery2: sanitizeInsteadOfVery(
      rawPosters.insteadOfVery2,
      defaults.posters.insteadOfVery2
    ),
    descriptiveWords: sanitizeCategorized(
      rawPosters.descriptiveWords,
      defaults.posters.descriptiveWords,
      10,
      26
    ),
  };

  return {
    paperSize,
    themeId,
    selectedPosters,
    classroomFooter,
    showPageNumbers,
    posters,
  };
}
