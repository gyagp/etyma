import { z } from 'zod';

export const rootCategories = ['全部', '拉丁源头', '古诺尔斯与日耳曼', '古希腊源头'] as const;
export type RootCategory = (typeof rootCategories)[number];

export const etymologyWordSchema = z.object({
  word: z
    .string()
    .trim()
    .min(2)
    .max(40)
    .regex(/^[a-zA-Z][a-zA-Z -]*$/),
  partOfSpeech: z.string().trim().min(1).max(24),
  meaning: z.string().trim().min(1).max(120),
  literal: z.string().trim().min(1).max(120),
  branch: z.string().trim().min(1).max(40),
  connection: z.string().trim().min(4).max(260),
  example: z.string().trim().min(6).max(220),
  exampleZh: z.string().trim().min(2).max(200),
  scenePrompt: z.string().trim().min(12).max(500),
  imageUrl: z.string().trim().max(260).optional(),
  artId: z.string().uuid().optional(),
});

export const etymologyFamilySchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(2).max(80),
  root: z.string().trim().min(1).max(80),
  originLanguage: z.string().trim().min(2).max(40),
  category: z.enum(['拉丁源头', '古诺尔斯与日耳曼', '古希腊源头']),
  coreMeaning: z.string().trim().min(1).max(80),
  coreImage: z.string().trim().min(4).max(220),
  story: z.string().trim().min(12).max(520),
  note: z.string().trim().max(260).optional(),
  curated: z.boolean().optional(),
  queryWord: z.string().trim().max(40).optional(),
  words: z.array(etymologyWordSchema).min(3).max(8),
});

export type EtymologyWord = z.infer<typeof etymologyWordSchema>;
export type EtymologyFamily = z.infer<typeof etymologyFamilySchema>;

export const exploreRootInputSchema = z.object({
  word: z
    .string()
    .trim()
    .min(2)
    .max(36)
    .regex(/^[a-zA-Z]+(?:-[a-zA-Z]+)*$/),
});

export const rootArtInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  word: z
    .string()
    .trim()
    .min(2)
    .max(40)
    .regex(/^[a-zA-Z][a-zA-Z -]*$/),
});

export type RootCoverage = {
  familyCount: number;
  generatedWords: number;
  coveredCatalogWords: number;
  totalCatalogWords: number;
  coveredCoreWords: number;
  totalCoreWords: number;
};

export const totalCatalogWordsFallback = 20360;
export const totalCoreWordsFallback = 3328;

export function countUniqueRootWords(families: EtymologyFamily[]) {
  const seen = new Set<string>();
  for (const family of families) {
    for (const item of family.words) {
      seen.add(normalizeRootWord(item.word));
    }
  }
  return seen;
}

export function formatCoverageRatio(covered: number, total: number) {
  if (total <= 0 || covered <= 0) return '0%';
  const pct = (covered / total) * 100;
  if (pct < 0.01) return '<0.01%';
  if (pct < 1) return `${pct.toFixed(2)}%`;
  if (pct < 10) return `${pct.toFixed(1)}%`;
  return `${Math.round(pct)}%`;
}

export function normalizeRootWord(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function slugifyRoot(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
}

export function isValidRootSlug(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length >= 2 && value.length <= 60;
}

export function familyMatchesQuery(family: EtymologyFamily, rawQuery: string) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const hay = [
    family.slug,
    family.title,
    family.root,
    family.originLanguage,
    family.coreMeaning,
    family.coreImage,
    family.story,
    ...family.words.flatMap((w) => [w.word, w.meaning, w.literal, w.branch, w.connection]),
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

export function groupWordsByBranch(words: EtymologyWord[]) {
  const map = new Map<string, EtymologyWord[]>();
  for (const item of words) {
    const list = map.get(item.branch) || [];
    list.push(item);
    map.set(item.branch, list);
  }
  return Array.from(map.entries()).map(([branch, items]) => ({ branch, items }));
}

export type RootQuizQuestion = {
  id: string;
  target: EtymologyWord;
  options: EtymologyWord[];
};

export function buildRootQuiz(family: EtymologyFamily): RootQuizQuestion[] {
  if (family.words.length < 3) return [];
  return family.words.map((target, index) => {
    const others = family.words.filter((item) => item.word !== target.word);
    const distractors = [
      others[index % others.length],
      others[(index + 1) % others.length],
      ...(others.length >= 3 ? [others[(index + 2) % others.length]] : []),
    ].filter((item, i, arr) => arr.findIndex((x) => x.word === item.word) === i);
    const pool = [target, ...distractors];
    const rotated = pool.map((_, i) => pool[(i + index) % pool.length]);
    return {
      id: `${family.slug}:${target.word.toLowerCase()}`,
      target,
      options: rotated,
    };
  });
}
