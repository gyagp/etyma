import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  GitBranch,
  HelpCircle,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { curatedWordRoots } from '../data/word-roots';
import { api } from '../lib/api';
import { assetUrl } from '../lib/assets';
import {
  buildRootQuiz,
  countUniqueRootWords,
  familyMatchesQuery,
  formatCoverageRatio,
  groupWordsByBranch,
  normalizeRootWord,
  rootCategories,
  totalCatalogWordsFallback,
  totalCoreWordsFallback,
  type EtymologyFamily,
  type EtymologyWord,
  type RootCategory,
  type RootCoverage,
} from '../lib/word-roots';
import { RootWordImage } from './RootWordImage';
import { AudioButton, Spinner } from './UI';
import { WordPronunciation } from './WordPronunciation';

const quickSuggestions = [
  'file',
  'odd',
  'salary',
  'disaster',
  'bankrupt',
  'courage',
  'wardrobe',
  'companion',
  'cabbage',
  'cosmetic',
  'holiday',
  'skirt',
  'guest',
  'metaphor',
];

export function WordRoots({
  slug,
  savedWordIds,
  onSaveWord,
  go,
}: {
  slug: string | null;
  savedWordIds: Set<string>;
  onSaveWord: (family: EtymologyFamily, item: EtymologyWord) => void;
  go: (path: string) => void;
}) {
  const [families, setFamilies] = useState<EtymologyFamily[]>(curatedWordRoots);
  const [coverage, setCoverage] = useState<RootCoverage | null>(null);
  const [activeFamily, setActiveFamily] = useState<EtymologyFamily | null>(
    slug ? curatedWordRoots.find((f) => f.slug === slug) || null : null,
  );
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [category, setCategory] = useState<RootCategory>('全部');
  const [filterQuery, setFilterQuery] = useState('');
  const [exploreInput, setExploreInput] = useState('');
  const [exploring, setExploring] = useState(false);
  const [exploreError, setExploreError] = useState('');
  const [highlightWord, setHighlightWord] = useState<string | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    void api<{ families: EtymologyFamily[]; coverage?: RootCoverage }>(
      '/word-roots',
      undefined,
      controller.signal,
    )
      .then((res) => {
        if (!controller.signal.aborted && Array.isArray(res.families) && res.families.length) {
          setFamilies(res.families);
          if (res.coverage) setCoverage(res.coverage);
        }
      })
      .catch(async () => {
        // Curated families remain available on static hosting (e.g. GitHub Pages) without Worker API.
        try {
          const response = await fetch(assetUrl('/data/membership.json'), {
            signal: controller.signal,
          });
          if (!response.ok || controller.signal.aborted) return;
          const membership = (await response.json()) as Record<string, string[]>;
          const keys = Object.keys(membership);
          const uniqueWords = countUniqueRootWords(curatedWordRoots);
          let coveredCatalogWords = 0;
          let coveredCoreWords = 0;
          for (const word of uniqueWords) {
            const decks = membership[word];
            if (decks) {
              coveredCatalogWords++;
              if (decks.includes('core')) coveredCoreWords++;
            }
          }
          if (!controller.signal.aborted) {
            setCoverage({
              familyCount: curatedWordRoots.length,
              generatedWords: uniqueWords.size,
              coveredCatalogWords,
              totalCatalogWords: keys.length,
              coveredCoreWords,
              totalCoreWords: keys.filter((k) => membership[k]?.includes('core')).length,
            });
          }
        } catch {
          // Keep fallback coverage counts.
        }
      });
    return () => controller.abort();
  }, [families.length]);

  useEffect(() => {
    setQuizOpen(false);
    setQuizIndex(0);
    setQuizChoice(null);
    setQuizCorrect(0);
    setDetailError('');
    if (!slug) {
      setActiveFamily(null);
      setLoadingDetail(false);
      return;
    }
    const local = families.find((f) => f.slug === slug);
    if (local) {
      setActiveFamily(local);
      setLoadingDetail(false);
      if (local.curated) return;
    }
    const controller = new AbortController();
    if (!local) setLoadingDetail(true);
    void api<{ family: EtymologyFamily }>(`/word-roots/${slug}`, undefined, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        setActiveFamily(res.family);
        setFamilies((prev) =>
          prev.some((f) => f.slug === res.family.slug)
            ? prev.map((f) => (f.slug === res.family.slug ? res.family : f))
            : [...prev, res.family],
        );
      })
      .catch((error) => {
        if (!controller.signal.aborted && !local) {
          setActiveFamily(null);
          setDetailError(error instanceof Error ? error.message : '暂时无法加载这个词源家族。');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingDetail(false);
      });
    return () => controller.abort();
  }, [slug]);

  const visibleFamilies = useMemo(
    () =>
      families.filter(
        (family) =>
          (category === '全部' || family.category === category) &&
          familyMatchesQuery(family, filterQuery),
      ),
    [families, category, filterQuery],
  );

  const liveCoverage = useMemo<RootCoverage>(() => {
    const uniqueCount = countUniqueRootWords(families).size;
    if (coverage && coverage.familyCount === families.length) return coverage;
    return {
      familyCount: families.length,
      generatedWords: uniqueCount,
      coveredCatalogWords: coverage?.coveredCatalogWords ?? uniqueCount,
      totalCatalogWords: coverage?.totalCatalogWords ?? totalCatalogWordsFallback,
      coveredCoreWords: coverage?.coveredCoreWords ?? 0,
      totalCoreWords: coverage?.totalCoreWords ?? totalCoreWordsFallback,
    };
  }, [coverage, families]);

  const handleExplore = async (event?: FormEvent, forcedWord?: string) => {
    event?.preventDefault();
    const raw = (forcedWord ?? exploreInput).trim();
    if (!raw) return;
    if (!/^[a-zA-Z]+(?:-[a-zA-Z]+)*$/.test(raw) || raw.length < 2 || raw.length > 36) {
      setExploreError('请输入一个 2–36 字母的英文单词（如 file、odd、bicycle）。');
      return;
    }
    const normalized = normalizeRootWord(raw);
    const existing = families.find((f) =>
      f.words.some((w) => normalizeRootWord(w.word) === normalized),
    );
    if (existing) {
      setExploreError('');
      setHighlightWord(normalized);
      go(`/roots/${existing.slug}`);
      return;
    }

    setExploring(true);
    setExploreError('');
    try {
      const res = await api<{ family: EtymologyFamily; cached: boolean }>('/word-roots/explore', {
        word: normalized,
      });
      setFamilies((prev) =>
        prev.some((f) => f.slug === res.family.slug)
          ? prev.map((f) => (f.slug === res.family.slug ? res.family : f))
          : [res.family, ...prev],
      );
      setActiveFamily(res.family);
      setHighlightWord(normalized);
      setExploreInput('');
      go(`/roots/${res.family.slug}`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : '寻根未完成，请稍后重试。';
      setExploreError(
        msg.includes('服务暂时无法连接')
          ? '当前静态站点暂不支持在线 AI 寻根；请在下方直接浏览或筛选已收录的 43 组词源家族（234 个同源词）。'
          : msg,
      );
    } finally {
      setExploring(false);
    }
  };

  const handleArtReady = (familySlug: string, word: string, artId: string) => {
    const target = normalizeRootWord(word);
    const patch = (family: EtymologyFamily): EtymologyFamily =>
      family.slug !== familySlug
        ? family
        : {
            ...family,
            words: family.words.map((w) =>
              normalizeRootWord(w.word) === target ? { ...w, artId } : w,
            ),
          };
    setActiveFamily((prev) => (prev ? patch(prev) : prev));
    setFamilies((prev) => prev.map(patch));
  };

  if (slug) {
    if (loadingDetail && !activeFamily) {
      return (
        <div className="word-roots">
          <button type="button" className="text-button back-link" onClick={() => go('/')}>
            <ArrowLeft size={16} /> 返回全部词族
          </button>
          <div className="roots-loading">
            <Spinner />
            <span>正在追溯词源脉络…</span>
          </div>
        </div>
      );
    }
    if (!activeFamily) {
      return (
        <div className="word-roots">
          <button type="button" className="text-button back-link" onClick={() => go('/')}>
            <ArrowLeft size={16} /> 返回全部词族
          </button>
          <div className="page-heading">
            <h1>暂时找不到这个词源家族</h1>
            <p>{detailError || '你可以返回词根库，或直接输入一个英文单词开始寻根。'}</p>
          </div>
        </div>
      );
    }

    const branches = groupWordsByBranch(activeFamily.words);
    const quizQuestions = buildRootQuiz(activeFamily);
    const currentQuiz = quizQuestions[quizIndex];
    const quizFinished = quizOpen && quizIndex >= quizQuestions.length;

    return (
      <div className="word-roots root-detail-page">
        <div className="root-detail-nav">
          <button type="button" className="text-button back-link" onClick={() => go('/')}>
            <ArrowLeft size={16} /> 返回全部词族
          </button>
          <div className="root-detail-actions">
            {quizQuestions.length >= 3 && (
              <button
                type="button"
                className={`button ${quizOpen ? 'primary' : 'outline'}`}
                onClick={() => {
                  setQuizOpen((open) => !open);
                  setQuizIndex(0);
                  setQuizChoice(null);
                  setQuizCorrect(0);
                }}
              >
                <HelpCircle size={16} />
                {quizOpen ? '返回词族图谱' : '看图识源小测'}
              </button>
            )}
          </div>
        </div>

        <section className="root-hero-card">
          <div className="root-hero-meta">
            <span className="root-origin-pill">{activeFamily.originLanguage}</span>
            <span className="root-category-pill">{activeFamily.category}</span>
            {!activeFamily.curated && <span className="root-ai-pill">✦ AI 探索收录</span>}
          </div>
          <div className="root-hero-main">
            <div>
              <p className="root-etymon-label">词源之根 · ETYMON</p>
              <h1>
                <span className="root-etymon">{activeFamily.root}</span>
                <span className="root-hero-sep">·</span>
                <span>{activeFamily.title}</span>
              </h1>
              <p className="root-core-meaning">
                核心原意：<strong>{activeFamily.coreMeaning}</strong>
              </p>
              <p className="root-core-image">核心意象：{activeFamily.coreImage}</p>
            </div>
            <div className="root-hero-count">
              <strong>{activeFamily.words.length}</strong>
              <span>个同源家族词</span>
            </div>
          </div>
          <p className="root-story">{activeFamily.story}</p>
          {activeFamily.note && <p className="root-note">{activeFamily.note}</p>}
        </section>

        {quizOpen ? (
          <section className="root-quiz-card" aria-label="看图识源小测">
            {quizFinished ? (
              <div className="root-quiz-done">
                <p className="eyebrow">ETYMOLOGY CHECK COMPLETE</p>
                <h2>
                  答对 {quizCorrect} / {quizQuestions.length} 题
                </h2>
                <p>
                  记住了「{activeFamily.root}（{activeFamily.coreMeaning}
                  ）」的画面，这组同源词以后再见就能一眼认出！
                </p>
                <div className="root-quiz-done-actions">
                  <button
                    type="button"
                    className="button primary"
                    onClick={() => {
                      setQuizIndex(0);
                      setQuizChoice(null);
                      setQuizCorrect(0);
                    }}
                  >
                    <RotateCcw size={16} /> 再测一次
                  </button>
                  <button
                    type="button"
                    className="button outline"
                    onClick={() => setQuizOpen(false)}
                  >
                    回到词族图谱
                  </button>
                </div>
              </div>
            ) : currentQuiz ? (
              <div className="root-quiz-body">
                <div className="root-quiz-head">
                  <span className="eyebrow">
                    看图识源 · 第 {quizIndex + 1} / {quizQuestions.length} 题
                  </span>
                  <span className="small muted">根据画面和字面意象，选出对应的同源词</span>
                </div>
                <div className="root-quiz-grid">
                  <div className="root-quiz-visual">
                    <RootWordImage
                      slug={activeFamily.slug}
                      item={currentQuiz.target}
                      eager
                      onArtReady={(w, id) => handleArtReady(activeFamily.slug, w, id)}
                    />
                  </div>
                  <div className="root-quiz-prompt">
                    <p className="root-quiz-clue-label">语义线索</p>
                    <h3>{currentQuiz.target.literal}</h3>
                    <p className="root-quiz-connection">{currentQuiz.target.meaning}</p>
                    <div className="root-quiz-options">
                      {currentQuiz.options.map((opt) => {
                        const chosen = quizChoice === opt.word;
                        const isAnswer = opt.word === currentQuiz.target.word;
                        const stateClass = quizChoice
                          ? isAnswer
                            ? 'is-correct'
                            : chosen
                              ? 'is-wrong'
                              : ''
                          : '';
                        return (
                          <button
                            key={opt.word}
                            type="button"
                            disabled={!!quizChoice}
                            className={`root-quiz-option ${stateClass}`}
                            onClick={() => {
                              setQuizChoice(opt.word);
                              if (isAnswer) setQuizCorrect((n) => n + 1);
                            }}
                          >
                            <strong>{opt.word}</strong>
                            <span>{opt.partOfSpeech}</span>
                          </button>
                        );
                      })}
                    </div>
                    {quizChoice && (
                      <div className="root-quiz-feedback">
                        <p>
                          <strong>
                            {quizChoice === currentQuiz.target.word
                              ? '回答正确！'
                              : `正确答案是 ${currentQuiz.target.word}。`}
                          </strong>{' '}
                          {currentQuiz.target.connection}
                        </p>
                        <button
                          type="button"
                          className="button primary"
                          onClick={() => {
                            setQuizIndex((i) => i + 1);
                            setQuizChoice(null);
                          }}
                        >
                          {quizIndex + 1 >= quizQuestions.length ? '查看成绩' : '下一题'}{' '}
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : null}
          </section>
        ) : (
          <>
            <section className="root-tree-section" aria-label="词源演化脉络">
              <div className="section-heading">
                <h2>
                  <GitBranch size={19} /> 语义演化树
                </h2>
                <span className="small muted">点击单词可快速定位到下方插图卡片</span>
              </div>
              <div className="root-tree">
                <div className="root-tree-origin">
                  <span>{activeFamily.originLanguage}</span>
                  <strong>{activeFamily.root}</strong>
                  <small>{activeFamily.coreMeaning}</small>
                </div>
                <div className="root-tree-branches">
                  {branches.map(({ branch, items }) => (
                    <div className="root-tree-branch" key={branch}>
                      <span className="root-branch-tag">{branch}</span>
                      <div className="root-branch-words">
                        {items.map((item) => (
                          <button
                            key={item.word}
                            type="button"
                            className={`root-branch-chip ${
                              highlightWord === normalizeRootWord(item.word) ? 'is-focused' : ''
                            }`}
                            onClick={() => {
                              setHighlightWord(normalizeRootWord(item.word));
                              document
                                .getElementById(`root-word-${normalizeRootWord(item.word)}`)
                                ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }}
                          >
                            <strong>{item.word}</strong>
                            <span>{item.meaning.split('；')[0]}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="root-words-section" aria-label="同源词插图卡片">
              <div className="section-heading">
                <h2>同源词图解</h2>
                <span className="small muted">
                  每张插图展示这个词如何从「{activeFamily.coreMeaning}」生长出来
                </span>
              </div>
              <div className="root-word-grid">
                {activeFamily.words.map((item) => {
                  const normalized = normalizeRootWord(item.word);
                  const saved = savedWordIds.has(normalized);
                  const focused = highlightWord === normalized;
                  return (
                    <article
                      id={`root-word-${normalized}`}
                      key={item.word}
                      className={`root-word-card ${focused ? 'is-focused' : ''}`}
                    >
                      <RootWordImage
                        slug={activeFamily.slug}
                        item={item}
                        eager
                        onArtReady={(w, id) => handleArtReady(activeFamily.slug, w, id)}
                      />
                      <div className="root-word-body">
                        <div className="root-word-top">
                          <div>
                            <span className="root-word-branch">{item.branch}</span>
                            <h3>
                              {item.word}
                              <small>{item.partOfSpeech}</small>
                            </h3>
                          </div>
                          <button
                            type="button"
                            className={`root-save-btn ${saved ? 'is-saved' : ''}`}
                            disabled={saved}
                            onClick={() => onSaveWord(activeFamily, item)}
                          >
                            {saved ? (
                              <>
                                <Check size={14} /> 已在复习本
                              </>
                            ) : (
                              <>
                                <Plus size={14} /> 加入复习
                              </>
                            )}
                          </button>
                        </div>

                        <WordPronunciation word={item.word} />

                        <p className="root-word-meaning">{item.meaning}</p>

                        <div className="root-literal-box">
                          <span>字面拆解</span>
                          <strong>{item.literal}</strong>
                        </div>

                        <p className="root-word-connection">{item.connection}</p>

                        <div className="root-word-example">
                          <div>
                            <p>{item.example}</p>
                            <small>{item.exampleZh}</small>
                          </div>
                          <AudioButton text={item.example} label={`朗读 ${item.word} 例句`} />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="word-roots">
      <div className="page-heading">
        <p className="eyebrow">TRACE EVERY WORD BACK TO ITS IMAGE</p>
        <h1>寻根溯源</h1>
        <p>把同出一源的词放在一起，用画面看见它们怎样从同一个古老词根长出枝叶。</p>
      </div>

      <section className="roots-explorer-hero">
        <div className="roots-explorer-copy">
          <span className="roots-hero-badge">
            <Sparkles size={15} /> 输入任意英文单词，追溯它的词源家族
          </span>
          <h2>想知道一个词真正的“老家”在哪？</h2>
          <p>
            试试输入 <strong>file</strong>、<strong>odd</strong>
            ，或任何让你好奇的英文词。Etyma 会找到它的原始语源、整理同源家族词，并为每个词配上形象插图。
          </p>
          <form className="roots-explore-form" onSubmit={(e) => void handleExplore(e)}>
            <label className="sr-only" htmlFor="root-explore-input">
              输入英文单词开始寻根
            </label>
            <input
              id="root-explore-input"
              value={exploreInput}
              onChange={(e) => {
                setExploreInput(e.target.value);
                if (exploreError) setExploreError('');
              }}
              placeholder="输入英文单词，例如 file、odd、aquarium、companion…"
              disabled={exploring}
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="submit"
              className="button primary"
              disabled={exploring || !exploreInput.trim()}
            >
              {exploring ? (
                <>
                  <Spinner /> 正在溯源…
                </>
              ) : (
                <>
                  <Sparkles size={16} /> 寻根溯源
                </>
              )}
            </button>
          </form>
          {exploreError && (
            <p className="error roots-explore-error" role="alert">
              {exploreError}
            </p>
          )}
          <div className="roots-quick-chips">
            <span>热门试一试：</span>
            {quickSuggestions.map((word) => (
              <button
                key={word}
                type="button"
                className="root-quick-chip"
                disabled={exploring}
                onClick={() => void handleExplore(undefined, word)}
              >
                {word}
              </button>
            ))}
          </div>
        </div>
        <div className="roots-hero-preview" aria-hidden="true">
          <div className="roots-preview-card">
            <img src={assetUrl('/images/roots/filum-thread/file.webp')} alt="" />
            <span>filum（细线）→ file · profile · filament</span>
          </div>
          <div className="roots-preview-card">
            <img src={assetUrl('/images/roots/oddr-point/odd.webp')} alt="" />
            <span>oddr（尖角）→ odd · odds · oddity</span>
          </div>
        </div>
      </section>

      <section className="roots-coverage-bar" aria-label="寻根溯源词库覆盖进度">
        <div className="roots-coverage-main">
          <div className="roots-coverage-stat">
            <span className="roots-coverage-label">已生成溯源词 / 全部词库</span>
            <div className="roots-coverage-numbers">
              <strong>{liveCoverage.generatedWords.toLocaleString()}</strong>
              <span>/ {liveCoverage.totalCatalogWords.toLocaleString()} 词</span>
              <b>
                {formatCoverageRatio(liveCoverage.generatedWords, liveCoverage.totalCatalogWords)}
              </b>
            </div>
            <div className="roots-coverage-track" aria-hidden="true">
              <i
                style={{
                  width: `${Math.min(100, Math.max(1.2, (liveCoverage.generatedWords / Math.max(1, liveCoverage.totalCatalogWords)) * 100))}%`,
                }}
              />
            </div>
          </div>

          <div className="roots-coverage-meta">
            <div>
              <span>已连接词源家族</span>
              <strong>{liveCoverage.familyCount} 组</strong>
            </div>
            <div>
              <span>命中总词库</span>
              <strong>
                {liveCoverage.coveredCatalogWords.toLocaleString()} 词（
                {formatCoverageRatio(
                  liveCoverage.coveredCatalogWords,
                  liveCoverage.totalCatalogWords,
                )}
                ）
              </strong>
            </div>
            {liveCoverage.coveredCoreWords > 0 && (
              <div>
                <span>核心常用词覆盖</span>
                <strong>
                  {liveCoverage.coveredCoreWords.toLocaleString()} /{' '}
                  {liveCoverage.totalCoreWords.toLocaleString()}（
                  {formatCoverageRatio(liveCoverage.coveredCoreWords, liveCoverage.totalCoreWords)}
                  ）
                </strong>
              </div>
            )}
          </div>
        </div>
        <p className="roots-coverage-hint">
          每探索一个新单词，整个同源家族都会沉淀下来、不断点亮英语词汇网络。
        </p>
      </section>

      <div className="roots-controls">
        <div className="roots-category-tabs" role="tablist" aria-label="按语源筛选">
          {rootCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={category === cat ? 'active' : ''}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <label className="roots-filter-box">
          <Search size={16} />
          <input
            aria-label="筛选已有词族或单词"
            placeholder="筛选词根、中文含义或单词…"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
          />
        </label>
      </div>

      {visibleFamilies.length === 0 ? (
        <div className="roots-empty">
          <BookMarked size={28} />
          <h2>当前词库中还没有匹配“{filterQuery}”的词族</h2>
          <p>
            {/^[a-zA-Z]+(?:-[a-zA-Z]+)*$/.test(filterQuery.trim())
              ? `可以直接用上方 AI 寻根为 “${filterQuery.trim()}” 生成完整同源词族和插图。`
              : '试试换一个关键词，或在上方输入英文单词动态探索。'}
          </p>
          {/^[a-zA-Z]+(?:-[a-zA-Z]+)*$/.test(filterQuery.trim()) && (
            <button
              type="button"
              className="button primary"
              disabled={exploring}
              onClick={() => void handleExplore(undefined, filterQuery.trim())}
            >
              <Sparkles size={16} /> 为 “{filterQuery.trim()}” 寻根溯源
            </button>
          )}
        </div>
      ) : (
        <div className="roots-family-grid">
          {visibleFamilies.map((family) => {
            const lead = family.words[0];
            return (
              <article
                key={family.slug}
                className="root-family-card"
                onClick={() => {
                  setHighlightWord(null);
                  go(`/roots/${family.slug}`);
                }}
              >
                <div className="root-family-thumb">
                  <RootWordImage slug={family.slug} item={lead} autoGenerate={false} />
                  <span className="root-family-origin">{family.originLanguage}</span>
                  {!family.curated && <span className="root-family-badge">AI 收录</span>}
                </div>
                <div className="root-family-content">
                  <div className="root-family-etymon">
                    <strong>{family.root}</strong>
                    <span>{family.coreMeaning}</span>
                  </div>
                  <h3>{family.title}</h3>
                  <p>{family.coreImage}</p>
                  <div className="root-family-words">
                    {family.words.map((w) => (
                      <span key={w.word}>{w.word}</span>
                    ))}
                  </div>
                  <div className="root-family-footer">
                    <span>共 {family.words.length} 个同源词 · 含逐词插图</span>
                    <button
                      type="button"
                      className="text-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHighlightWord(null);
                        go(`/roots/${family.slug}`);
                      }}
                    >
                      探索图谱 <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
