import { afterEach, describe, expect, it, vi } from 'vitest';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { existsSync, readFileSync } from 'node:fs';
import { curatedWordRoots } from '../src/data/word-roots';
import {
  buildRootQuiz,
  etymologyFamilySchema,
  familyMatchesQuery,
  formatCoverageRatio,
  groupWordsByBranch,
  isValidRootSlug,
} from '../src/lib/word-roots';
import { parseRoute, routePath } from '../src/lib/route';
import {
  exploreWordRoot,
  generateRootWordArt,
  getRootFamily,
  getRootWordArt,
  listRootFamilies,
  wordRootsRoute,
} from '../worker/word-roots';

afterEach(() => vi.unstubAllGlobals());

function createTestEnv(db: DatabaseSync) {
  const wrap = (sql: string, args: unknown[]) => {
    const values = args.map((v) =>
      v instanceof ArrayBuffer ? new Uint8Array(v) : v,
    ) as SQLInputValue[];
    return {
      async first<T = Record<string, unknown>>() {
        return (db.prepare(sql).all(...values)[0] as T) || null;
      },
      async all<T = Record<string, unknown>>() {
        return { results: db.prepare(sql).all(...values) as T[] };
      },
      async run() {
        return db.prepare(sql).run(...values);
      },
      __exec() {
        return db.prepare(sql).run(...values);
      },
    };
  };
  return {
    GOOGLE_API_KEY: 'test-google-key',
    GEMINI_TEXT_MODEL: 'gemini-2.5-flash',
    GEMINI_IMAGE_MODEL: 'gemini-3.1-flash-image',
    ASSETS: {
      async fetch(req: Request) {
        const pathname = new URL(req.url).pathname;
        return new Response(readFileSync('public' + pathname), {
          headers: { 'Content-Type': 'application/json' },
        });
      },
    },
    DB: {
      prepare(sql: string) {
        return {
          bind(...args: unknown[]) {
            return wrap(sql, args);
          },
          async all<T = Record<string, unknown>>() {
            return { results: db.prepare(sql).all() as T[] };
          },
          async first<T = Record<string, unknown>>() {
            return (db.prepare(sql).all()[0] as T) || null;
          },
          async run() {
            return db.prepare(sql).run();
          },
        };
      },
      async batch(statements: Array<{ __exec: () => unknown }>) {
        db.exec('BEGIN');
        try {
          const results = statements.map((s) => s.__exec());
          db.exec('COMMIT');
          return results;
        } catch (error) {
          db.exec('ROLLBACK');
          throw error;
        }
      },
    },
  } as unknown as Env;
}

function setupDb() {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON;');
  db.exec(readFileSync('migrations/0001_initial.sql', 'utf8'));
  return db;
}

describe('Etyma routing & curated word roots', () => {
  it('round trips valid routes and rejects malformed slugs', () => {
    expect(routePath(parseRoute('/'))).toBe('/');
    expect(routePath(parseRoute('/roots'))).toBe('/');
    expect(routePath(parseRoute('/review'))).toBe('/review');
    expect(routePath(parseRoute('/roots/filum-thread'))).toBe('/roots/filum-thread');
    expect(parseRoute('/roots/Bad_Slug!').page).toBe('not-found');
    expect(parseRoute('/unknown').page).toBe('not-found');
  });

  it('validates all 43 curated families and confirms all 234 static illustrations exist', () => {
    expect(curatedWordRoots.length).toBeGreaterThanOrEqual(43);
    const slugs = new Set<string>();
    const uniqueWords = new Set<string>();
    let wordCount = 0;
    for (const family of curatedWordRoots) {
      expect(etymologyFamilySchema.safeParse(family).success, family.slug).toBe(true);
      expect(slugs.has(family.slug)).toBe(false);
      slugs.add(family.slug);
      for (const word of family.words) {
        wordCount++;
        const normalized = word.word.toLowerCase();
        expect(uniqueWords.has(normalized), `duplicate word: ${word.word}`).toBe(false);
        uniqueWords.add(normalized);
        expect(word.imageUrl).toBeTruthy();
        expect(existsSync(`public${word.imageUrl}`), `${family.slug}/${word.word}`).toBe(true);
      }
    }
    expect(wordCount).toBe(234);
    expect(formatCoverageRatio(234, 20360)).toBe('1.1%');
  });

  it('filters families, groups semantic branches, and builds deterministic quizzes', () => {
    const fileFamily = curatedWordRoots.find((f) => f.slug === 'filum-thread')!;
    expect(familyMatchesQuery(fileFamily, 'filament')).toBe(true);
    expect(familyMatchesQuery(fileFamily, '拉丁语')).toBe(true);
    expect(familyMatchesQuery(fileFamily, 'no-match-xyz')).toBe(false);

    const branches = groupWordsByBranch(fileFamily.words);
    expect(branches.length).toBeGreaterThanOrEqual(3);

    const quiz = buildRootQuiz(fileFamily);
    expect(quiz).toHaveLength(fileFamily.words.length);
    for (const q of quiz) {
      expect(q.options.some((o) => o.word === q.target.word)).toBe(true);
    }
    expect(isValidRootSlug('oddr-point')).toBe(true);
    expect(isValidRootSlug('X')).toBe(false);
  });
});

describe('Etyma Worker API & Gemini exploration caching', () => {
  it('returns curated families directly for file & odd without external calls', async () => {
    const db = setupDb();
    const env = createTestEnv(db);
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    try {
      const fileHit = await exploreWordRoot(env, 'local', 'FILE');
      expect(fileHit.cached).toBe(true);
      expect(fileHit.family.slug).toBe('filum-thread');

      const oddHit = await exploreWordRoot(env, 'local', 'oddity');
      expect(oddHit.cached).toBe(true);
      expect(oddHit.family.slug).toBe('oddr-point');

      expect(fetchSpy).not.toHaveBeenCalled();
    } finally {
      db.close();
    }
  });

  it('explores a new word via Gemini, caches across words, computes coverage, and caches word art', async () => {
    const db = setupDb();
    const env = createTestEnv(db);
    const generatedPayload = {
      slug: 'aqua-water',
      title: '清澈流淌的生命之水',
      root: 'aqua',
      originLanguage: '拉丁语 Latin',
      category: '拉丁源头',
      coreMeaning: '水（water）',
      coreImage: '盛满游鱼的水族箱、栖居水中的动植物与如海水般澄澈的宝石',
      story:
        '拉丁语 aqua 意为“水”。在室内养鱼观赏的透明玻璃箱是 aquarium（水族馆）；栖息在水中的动植物叫 aquatic（水生的）；海蓝色如清澈海水的宝石称作 aquamarine。',
      words: [
        {
          word: 'aquarium',
          partOfSpeech: 'n.',
          meaning: '水族馆；养鱼缸',
          literal: 'aqua（水）+ -arium（场所）',
          branch: '水之空间',
          connection: '把一片微型海洋请进透明玻璃空间，便成了 aquarium。',
          example: 'We spent the afternoon watching rays at the aquarium.',
          exampleZh: '我们花了一整个下午在水族馆看鳐鱼。',
          scenePrompt:
            'A sunlit modern glass aquarium tank framed in forest green wood with glowing coral pebbles and tiny orange fish.',
        },
        {
          word: 'aquatic',
          partOfSpeech: 'adj.',
          meaning: '水生的；水中的',
          literal: 'aqua（水）+ -atic',
          branch: '自然生态',
          connection: '从荷花、水獭到水上运动，离不开水的都可用 aquatic 形容。',
          example: 'Lotus leaves are classic floating aquatic plants.',
          exampleZh: '荷叶是经典的漂浮水生植物。',
          scenePrompt:
            'A calm sunlit pond corner with lush mint lily pads and a blooming coral lotus flower.',
        },
        {
          word: 'aquamarine',
          partOfSpeech: 'n. / adj.',
          meaning: '海蓝宝石；碧海蓝绿色',
          literal: 'aqua（水）+ marine（海）',
          branch: '色彩与矿物',
          connection: '透亮清爽如地中海海水般的蓝绿色宝石。',
          example: 'The sunlit cove glowed in a vivid shade of aquamarine.',
          exampleZh: '阳光照耀的海湾泛着明丽的海蓝宝石色。',
          scenePrompt:
            'A faceted translucent pale blue-green aquamarine crystal resting on warm sandstone beside a seashell.',
        },
      ],
    };

    const sampleImage = readFileSync('public/images/roots/filum-thread/file.webp');
    let textCalls = 0;
    let imageCalls = 0;

    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (url.includes('gemini-2.5-flash')) {
          textCalls++;
          return Response.json({
            candidates: [{ content: { parts: [{ text: JSON.stringify(generatedPayload) }] } }],
          });
        }
        if (url.includes('gemini-3.1-flash-image')) {
          imageCalls++;
          return Response.json({
            candidates: [
              {
                content: {
                  parts: [
                    { inlineData: { mimeType: 'image/webp', data: sampleImage.toString('base64') } },
                  ],
                },
              },
            ],
          });
        }
        throw new Error('Unexpected fetch: ' + url);
      }),
    );

    try {
      const first = await exploreWordRoot(env, 'ip-1', 'aquarium');
      expect(first.cached).toBe(false);
      expect(first.family.slug).toBe('aqua-water');
      expect(textCalls).toBe(1);

      const second = await exploreWordRoot(env, 'ip-2', 'aquatic');
      expect(second.cached).toBe(true);
      expect(second.family.slug).toBe('aqua-water');
      expect(textCalls).toBe(1);

      const list = await listRootFamilies(env);
      expect(list.families.some((f) => f.slug === 'aqua-water')).toBe(true);
      expect(list.coverage.familyCount).toBe(curatedWordRoots.length + 1);
      expect(list.coverage.generatedWords).toBe(237);
      expect(list.coverage.totalCatalogWords).toBe(20360);

      const art1 = await generateRootWordArt(env, 'ip-1', 'aqua-water', 'aquarium');
      expect(art1.cached).toBe(false);
      expect(imageCalls).toBe(1);

      const art2 = await generateRootWordArt(env, 'ip-2', 'aqua-water', 'aquarium');
      expect(art2.cached).toBe(true);
      expect(art2.artId).toBe(art1.artId);
      expect(imageCalls).toBe(1);

      const loaded = await getRootFamily(env, 'aqua-water');
      expect(loaded.words.find((w) => w.word === 'aquarium')?.artId).toBe(art1.artId);

      const imgRes = await getRootWordArt(env, art1.artId);
      expect(imgRes.headers.get('Content-Type')).toBe('image/webp');
      expect(Buffer.from(await imgRes.arrayBuffer())).toEqual(sampleImage);

      await expect(
        wordRootsRoute(
          new Request('https://etyma.test/api/word-roots/explore', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ word: '1234!' }),
          }),
          env,
        ),
      ).rejects.toMatchObject({ status: 400 });
    } finally {
      db.close();
    }
  });
});
