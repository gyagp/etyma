import { escapeHtml, ICONS } from './icons.js';
import {
  createReviewWord,
  dueReviewWords,
  gradeReviewWord,
  loadReviewWords,
  saveReviewWords,
} from './review.js';
import { lookupPhonetics, speakText } from './speech.js';

const ROOT_CATEGORIES = ['全部', '拉丁源头', '古诺尔斯与日耳曼', '古希腊源头'];
const QUICK_SUGGESTIONS = [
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

const REVIEW_GRADES = [
  { grade: 1, label: '还没记住', hint: '稍后重来' },
  { grade: 2, label: '有点模糊', hint: '缩短间隔' },
  { grade: 3, label: '顺利想起', hint: '按计划巩固' },
  { grade: 4, label: '非常熟悉', hint: '拉长间隔' },
];

const state = {
  families: [],
  loaded: false,
  loadError: '',
  coverage: {
    familyCount: 0,
    generatedWords: 0,
    coveredCatalogWords: 0,
    totalCatalogWords: 20360,
    coveredCoreWords: 0,
    totalCoreWords: 3328,
  },
  route: { page: 'catalog', slug: null },
  category: '全部',
  filterQuery: '',
  exploreInput: '',
  exploreError: '',
  highlightWord: null,
  quizOpen: false,
  quizIndex: 0,
  quizChoice: null,
  quizCorrect: 0,
  reviewWords: loadReviewWords(),
  reviewRevealed: false,
};

function normalizeWord(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function assetUrl(path) {
  if (!path) return '';
  if (/^(?:https?:|data:|blob:)/i.test(path)) return path;
  return `./${String(path).replace(/^\/+/, '')}`;
}

function isValidSlug(value) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length >= 2 && value.length <= 60;
}

function parseRouteFromHash() {
  const hash = window.location.hash || '';
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  const path = (raw.startsWith('/') ? raw : `/${raw}`).replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/roots' || path === '/index.html') {
    return { page: 'catalog', slug: null };
  }
  if (path === '/review') {
    return { page: 'review', slug: null };
  }
  const parts = path.split('/').slice(1);
  if (parts[0] === 'roots' && parts.length === 2 && isValidSlug(parts[1])) {
    return { page: 'detail', slug: parts[1] };
  }
  return { page: 'not-found', slug: null };
}

function navigate(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const targetHash = normalized === '/' ? '#/' : `#${normalized}`;
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  } else {
    syncRoute();
  }
}

function syncRoute() {
  state.route = parseRouteFromHash();
  state.quizOpen = false;
  state.quizIndex = 0;
  state.quizChoice = null;
  state.quizCorrect = 0;
  state.reviewRevealed = false;
  window.scrollTo(0, 0);
  updateDocumentTitle();
  render();
}

function updateDocumentTitle() {
  if (state.route.page === 'review') {
    document.title = '复习本 · Etyma';
  } else if (state.route.page === 'detail') {
    const family = state.families.find((f) => f.slug === state.route.slug);
    document.title = family ? `${family.root} · ${family.title} · Etyma` : `${state.route.slug} · Etyma`;
  } else {
    document.title = 'Etyma · 寻根溯源词源图鉴';
  }
}

function formatCoverageRatio(covered, total) {
  if (total <= 0 || covered <= 0) return '0%';
  const pct = (covered / total) * 100;
  if (pct < 0.01) return '<0.01%';
  if (pct < 1) return `${pct.toFixed(2)}%`;
  if (pct < 10) return `${pct.toFixed(1)}%`;
  return `${Math.round(pct)}%`;
}

function familyMatchesQuery(family, rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase();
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

function groupWordsByBranch(words) {
  const map = new Map();
  for (const item of words) {
    const list = map.get(item.branch) || [];
    list.push(item);
    map.set(item.branch, list);
  }
  return Array.from(map.entries()).map(([branch, items]) => ({ branch, items }));
}

function buildRootQuiz(family) {
  if (!family || family.words.length < 3) return [];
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

function findFamilyByWord(rawWord) {
  const normalized = normalizeWord(rawWord);
  if (!normalized) return null;
  for (const family of state.families) {
    const exact = family.words.find((w) => normalizeWord(w.word) === normalized);
    if (exact) return { family, word: normalized };
  }
  return null;
}

function handleLookup(rawInput) {
  const raw = String(rawInput ?? state.exploreInput).trim();
  if (!raw) return;
  const exact = findFamilyByWord(raw);
  if (exact) {
    state.exploreError = '';
    state.exploreInput = '';
    state.highlightWord = exact.word;
    navigate(`/roots/${exact.family.slug}`);
    return;
  }
  const matches = state.families.filter((f) => familyMatchesQuery(f, raw));
  if (matches.length === 1) {
    state.exploreError = '';
    state.exploreInput = '';
    state.highlightWord = null;
    navigate(`/roots/${matches[0].slug}`);
    return;
  }
  if (matches.length > 1) {
    state.exploreError = '';
    state.category = '全部';
    state.filterQuery = raw;
    render();
    document.querySelector('.roots-controls')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  state.exploreError = `当前离线图鉴已收录 ${state.families.length} 组词族（${state.coverage.generatedWords} 个词），暂未收录 “${raw}”，试试点击下方热门词或输入词根/中文关键词筛选。`;
  render();
}

function renderAudioButton(text, label) {
  return `
    <button
      type="button"
      class="audio-button"
      data-speak="${escapeHtml(text)}"
      aria-label="${escapeHtml(label)}"
      title="${escapeHtml(label)}"
    >
      ${ICONS.volume}
      <span>${escapeHtml(label)}</span>
    </button>
  `;
}

function renderPronunciation(word) {
  return `
    <div class="word-pronunciation">
      <p class="word-phonetic" aria-label="单词音标" data-phonetic-word="${escapeHtml(word)}">…</p>
      ${renderAudioButton(word, '单词发音')}
    </div>
  `;
}

function hydratePhonetics(rootEl) {
  const nodes = rootEl.querySelectorAll('[data-phonetic-word]');
  for (const node of nodes) {
    const word = node.getAttribute('data-phonetic-word') || '';
    void lookupPhonetics(word).then((list) => {
      if (!node.isConnected) return;
      node.textContent = list.length ? list.join(' · ') : '美式发音';
    });
  }
}

function renderHeader() {
  const dueCount = dueReviewWords(state.reviewWords).length;
  const catalogActive = state.route.page === 'catalog' || state.route.page === 'detail';
  const reviewActive = state.route.page === 'review';
  return `
    <header class="etyma-header">
      <div class="etyma-header-inner">
        <a href="#/" class="etyma-brand">
          <span class="etyma-brand-mark">${ICONS.gitBranch}</span>
          <span>etyma<span class="etyma-brand-dot">.</span></span>
          <small>Visual Etymology Atlas</small>
        </a>
        <nav class="etyma-nav" aria-label="主导航">
          <a href="#/" class="${catalogActive ? 'active' : ''}">
            ${ICONS.gitBranch}
            <span>寻根溯源</span>
          </a>
          <a href="#/review" class="${reviewActive ? 'active' : ''}">
            ${ICONS.brain}
            <span>复习本</span>
            ${dueCount > 0 ? `<b class="nav-badge">${dueCount}</b>` : ''}
          </a>
        </nav>
      </div>
    </header>
  `;
}

function renderCatalog() {
  const visibleFamilies = state.families.filter(
    (family) =>
      (state.category === '全部' || family.category === state.category) &&
      familyMatchesQuery(family, state.filterQuery),
  );
  const c = state.coverage;
  const pctWidth = Math.min(
    100,
    Math.max(1.2, (c.generatedWords / Math.max(1, c.totalCatalogWords)) * 100),
  );

  return `
    <div class="word-roots">
      <div class="page-heading">
        <p class="eyebrow">TRACE EVERY WORD BACK TO ITS IMAGE</p>
        <h1>寻根溯源</h1>
        <p>把同出一源的词放在一起，用画面看见它们怎样从同一个古老词根长出枝叶。</p>
      </div>

      <section class="roots-explorer-hero">
        <div class="roots-explorer-copy">
          <span class="roots-hero-badge">
            ${ICONS.sparkles} 搜索任意已收录英文词，直达它的词源家族
          </span>
          <h2>想知道一个词真正的“老家”在哪？</h2>
          <p>
            试试输入 <strong>file</strong>、<strong>odd</strong>、<strong>companion</strong>、<strong>cabbage</strong>
            或 <strong>holiday</strong>。Etyma 把出自同一语源的单词连成可视化家族，并为每个词配上逐词原创插图。
          </p>
          <form class="roots-explore-form" id="explore-form">
            <label class="sr-only" for="root-explore-input">输入英文单词或关键词查找词源</label>
            <input
              id="root-explore-input"
              value="${escapeHtml(state.exploreInput)}"
              placeholder="输入英文单词或词根，例如 file、odd、companion、holiday…"
              autocomplete="off"
              spellcheck="false"
            />
            <button type="submit" class="button primary" id="explore-submit">
              ${ICONS.sparkles} 寻根溯源
            </button>
          </form>
          ${
            state.exploreError
              ? `<p class="error roots-explore-error" role="alert">${escapeHtml(state.exploreError)}</p>`
              : ''
          }
          <div class="roots-quick-chips">
            <span>热门试一试：</span>
            ${QUICK_SUGGESTIONS.map(
              (word) =>
                `<button type="button" class="root-quick-chip" data-quick-word="${escapeHtml(word)}">${escapeHtml(word)}</button>`,
            ).join('')}
          </div>
        </div>
        <div class="roots-hero-preview" aria-hidden="true">
          <div class="roots-preview-card">
            <img src="${assetUrl('images/roots/filum-thread/file.webp')}" alt="" />
            <span>filum（细线）→ file · profile · filament</span>
          </div>
          <div class="roots-preview-card">
            <img src="${assetUrl('images/roots/oddr-point/odd.webp')}" alt="" />
            <span>oddr（尖角）→ odd · odds · oddity</span>
          </div>
        </div>
      </section>

      <section class="roots-coverage-bar" aria-label="寻根溯源词库覆盖进度">
        <div class="roots-coverage-main">
          <div class="roots-coverage-stat">
            <span class="roots-coverage-label">已连接溯源词 / 全部词库</span>
            <div class="roots-coverage-numbers">
              <strong>${c.generatedWords.toLocaleString()}</strong>
              <span>/ ${c.totalCatalogWords.toLocaleString()} 词</span>
              <b>${formatCoverageRatio(c.generatedWords, c.totalCatalogWords)}</b>
            </div>
            <div class="roots-coverage-track" aria-hidden="true">
              <i style="width: ${pctWidth}%"></i>
            </div>
          </div>

          <div class="roots-coverage-meta">
            <div>
              <span>已连接词源家族</span>
              <strong>${c.familyCount} 组</strong>
            </div>
            <div>
              <span>命中总词库</span>
              <strong>${c.coveredCatalogWords.toLocaleString()} 词（${formatCoverageRatio(c.coveredCatalogWords, c.totalCatalogWords)}）</strong>
            </div>
            ${
              c.coveredCoreWords > 0
                ? `
              <div>
                <span>核心常用词覆盖</span>
                <strong>${c.coveredCoreWords.toLocaleString()} / ${c.totalCoreWords.toLocaleString()}（${formatCoverageRatio(c.coveredCoreWords, c.totalCoreWords)}）</strong>
              </div>`
                : ''
            }
          </div>
        </div>
        <p class="roots-coverage-hint">
          纯静态离线图鉴 · 收录 ${c.familyCount} 组词源家族与 ${c.generatedWords} 张逐词原创插图，所有词源均可在 data/word-roots.json 直接扩展。
        </p>
      </section>

      <div class="roots-controls">
        <div class="roots-category-tabs" role="tablist" aria-label="按语源筛选">
          ${ROOT_CATEGORIES.map(
            (cat) => `
            <button
              type="button"
              role="tab"
              aria-selected="${state.category === cat ? 'true' : 'false'}"
              class="${state.category === cat ? 'active' : ''}"
              data-category="${escapeHtml(cat)}"
            >${escapeHtml(cat)}</button>`,
          ).join('')}
        </div>
        <label class="roots-filter-box">
          ${ICONS.search}
          <input
            id="root-filter-input"
            aria-label="筛选已有词族或单词"
            placeholder="筛选词根、中文含义或单词…"
            value="${escapeHtml(state.filterQuery)}"
          />
        </label>
      </div>

      ${renderFamilyGrid(visibleFamilies)}
    </div>
  `;
}

function renderFamilyGrid(visibleFamilies) {
  if (!visibleFamilies.length) {
    return `
      <div class="roots-empty" id="roots-list-area">
        ${ICONS.bookMarked}
        <h2>当前词库中还没有匹配“${escapeHtml(state.filterQuery)}”的词族</h2>
        <p>试试换一个词根、中文含义或清空筛选条件查看全部 ${state.families.length} 组词族。</p>
        <button type="button" class="button outline" data-action="clear-filter">查看全部词族</button>
      </div>
    `;
  }
  return `
    <div class="roots-family-grid" id="roots-list-area">
      ${visibleFamilies
        .map((family) => {
          const lead = family.words[0];
          return `
          <article class="root-family-card" data-open-family="${escapeHtml(family.slug)}">
            <div class="root-family-thumb">
              <div class="root-art-frame">
                <img
                  src="${assetUrl(lead.imageUrl)}"
                  alt="${escapeHtml(`${lead.word}：${lead.literal}`)}"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span class="root-family-origin">${escapeHtml(family.originLanguage)}</span>
            </div>
            <div class="root-family-content">
              <div class="root-family-etymon">
                <strong>${escapeHtml(family.root)}</strong>
                <span>${escapeHtml(family.coreMeaning)}</span>
              </div>
              <h3>${escapeHtml(family.title)}</h3>
              <p>${escapeHtml(family.coreImage)}</p>
              <div class="root-family-words">
                ${family.words.map((w) => `<span>${escapeHtml(w.word)}</span>`).join('')}
              </div>
              <div class="root-family-footer">
                <span>共 ${family.words.length} 个同源词 · 含逐词插图</span>
                <a class="text-button" href="#/roots/${escapeHtml(family.slug)}">
                  探索图谱 ${ICONS.arrowRight}
                </a>
              </div>
            </div>
          </article>
        `;
        })
        .join('')}
    </div>
  `;
}

function renderDetail(slug) {
  const family = state.families.find((f) => f.slug === slug);
  if (!family) {
    return `
      <div class="word-roots">
        <button type="button" class="text-button back-link" data-nav="/">
          ${ICONS.arrowLeft} 返回全部词族
        </button>
        <div class="page-heading">
          <h1>暂时找不到这个词源家族</h1>
          <p>你可以返回词根图鉴浏览全部 ${state.families.length} 组词源家族。</p>
        </div>
      </div>
    `;
  }

  const branches = groupWordsByBranch(family.words);
  const quizQuestions = buildRootQuiz(family);
  const currentQuiz = quizQuestions[state.quizIndex];
  const quizFinished = state.quizOpen && state.quizIndex >= quizQuestions.length;
  const savedIds = new Set(state.reviewWords.map((w) => w.id.toLowerCase()));

  return `
    <div class="word-roots root-detail-page">
      <div class="root-detail-nav">
        <button type="button" class="text-button back-link" data-nav="/">
          ${ICONS.arrowLeft} 返回全部词族
        </button>
        <div class="root-detail-actions">
          ${
            quizQuestions.length >= 3
              ? `
            <button
              type="button"
              class="button ${state.quizOpen ? 'primary' : 'outline'}"
              data-action="toggle-quiz"
            >
              ${ICONS.helpCircle}
              ${state.quizOpen ? '返回词族图谱' : '看图识源小测'}
            </button>`
              : ''
          }
        </div>
      </div>

      <section class="root-hero-card">
        <div class="root-hero-meta">
          <span class="root-origin-pill">${escapeHtml(family.originLanguage)}</span>
          <span class="root-category-pill">${escapeHtml(family.category)}</span>
        </div>
        <div class="root-hero-main">
          <div>
            <p class="root-etymon-label">词源之根 · ETYMON</p>
            <h1>
              <span class="root-etymon">${escapeHtml(family.root)}</span>
              <span class="root-hero-sep">·</span>
              <span>${escapeHtml(family.title)}</span>
            </h1>
            <p class="root-core-meaning">
              核心原意：<strong>${escapeHtml(family.coreMeaning)}</strong>
            </p>
            <p class="root-core-image">核心意象：${escapeHtml(family.coreImage)}</p>
          </div>
          <div class="root-hero-count">
            <strong>${family.words.length}</strong>
            <span>个同源家族词</span>
          </div>
        </div>
        <p class="root-story">${escapeHtml(family.story)}</p>
        ${family.note ? `<p class="root-note">${escapeHtml(family.note)}</p>` : ''}
      </section>

      ${
        state.quizOpen
          ? renderQuizSection(family, quizQuestions, currentQuiz, quizFinished)
          : `
        <section class="root-tree-section" aria-label="词源演化脉络">
          <div class="section-heading">
            <h2>${ICONS.gitBranch} 语义演化树</h2>
            <span class="small muted">点击单词可快速定位到下方插图卡片</span>
          </div>
          <div class="root-tree">
            <div class="root-tree-origin">
              <span>${escapeHtml(family.originLanguage)}</span>
              <strong>${escapeHtml(family.root)}</strong>
              <small>${escapeHtml(family.coreMeaning)}</small>
            </div>
            <div class="root-tree-branches">
              ${branches
                .map(
                  ({ branch, items }) => `
                <div class="root-tree-branch">
                  <span class="root-branch-tag">${escapeHtml(branch)}</span>
                  <div class="root-branch-words">
                    ${items
                      .map((item) => {
                        const norm = normalizeWord(item.word);
                        const focused = state.highlightWord === norm;
                        return `
                        <button
                          type="button"
                          class="root-branch-chip ${focused ? 'is-focused' : ''}"
                          data-focus-word="${escapeHtml(norm)}"
                        >
                          <strong>${escapeHtml(item.word)}</strong>
                          <span>${escapeHtml(item.meaning.split('；')[0])}</span>
                        </button>`;
                      })
                      .join('')}
                  </div>
                </div>`,
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="root-words-section" aria-label="同源词插图卡片">
          <div class="section-heading">
            <h2>同源词图解</h2>
            <span class="small muted">每张插图展示这个词如何从「${escapeHtml(family.coreMeaning)}」生长出来</span>
          </div>
          <div class="root-word-grid">
            ${family.words
              .map((item) => {
                const norm = normalizeWord(item.word);
                const saved = savedIds.has(norm);
                const focused = state.highlightWord === norm;
                return `
                <article id="root-word-${escapeHtml(norm)}" class="root-word-card ${focused ? 'is-focused' : ''}">
                  <div class="root-art-frame">
                    <img
                      src="${assetUrl(item.imageUrl)}"
                      alt="${escapeHtml(`${item.word}：${item.literal}`)}"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <div class="root-word-body">
                    <div class="root-word-top">
                      <div>
                        <span class="root-word-branch">${escapeHtml(item.branch)}</span>
                        <h3>
                          ${escapeHtml(item.word)}
                          <small>${escapeHtml(item.partOfSpeech)}</small>
                        </h3>
                      </div>
                      <button
                        type="button"
                        class="root-save-btn ${saved ? 'is-saved' : ''}"
                        ${saved ? 'disabled' : ''}
                        data-save-family="${escapeHtml(family.slug)}"
                        data-save-word="${escapeHtml(item.word)}"
                      >
                        ${saved ? `${ICONS.check} 已在复习本` : `${ICONS.plus} 加入复习`}
                      </button>
                    </div>

                    ${renderPronunciation(item.word)}

                    <p class="root-word-meaning">${escapeHtml(item.meaning)}</p>

                    <div class="root-literal-box">
                      <span>字面拆解</span>
                      <strong>${escapeHtml(item.literal)}</strong>
                    </div>

                    <p class="root-word-connection">${escapeHtml(item.connection)}</p>

                    <div class="root-word-example">
                      <div>
                        <p>${escapeHtml(item.example)}</p>
                        <small>${escapeHtml(item.exampleZh)}</small>
                      </div>
                      ${renderAudioButton(item.example, `朗读 ${item.word} 例句`)}
                    </div>
                  </div>
                </article>`;
              })
              .join('')}
          </div>
        </section>
      `
      }
    </div>
  `;
}

function renderQuizSection(family, quizQuestions, currentQuiz, quizFinished) {
  if (quizFinished) {
    return `
      <section class="root-quiz-card" aria-label="看图识源小测">
        <div class="root-quiz-done">
          <p class="eyebrow">ETYMOLOGY CHECK COMPLETE</p>
          <h2>答对 ${state.quizCorrect} / ${quizQuestions.length} 题</h2>
          <p>
            记住了「${escapeHtml(family.root)}（${escapeHtml(family.coreMeaning)}）」的画面，这组同源词以后再见就能一眼认出！
          </p>
          <div class="root-quiz-done-actions">
            <button type="button" class="button primary" data-action="restart-quiz">
              ${ICONS.rotateCcw} 再测一次
            </button>
            <button type="button" class="button outline" data-action="close-quiz">
              回到词族图谱
            </button>
          </div>
        </div>
      </section>
    `;
  }
  if (!currentQuiz) return '';
  return `
    <section class="root-quiz-card" aria-label="看图识源小测">
      <div class="root-quiz-body">
        <div class="root-quiz-head">
          <span class="eyebrow">看图识源 · 第 ${state.quizIndex + 1} / ${quizQuestions.length} 题</span>
          <span class="small muted">根据画面和字面意象，选出对应的同源词</span>
        </div>
        <div class="root-quiz-grid">
          <div class="root-quiz-visual">
            <div class="root-art-frame">
              <img
                src="${assetUrl(currentQuiz.target.imageUrl)}"
                alt="${escapeHtml(`${currentQuiz.target.word}：${currentQuiz.target.literal}`)}"
              />
            </div>
          </div>
          <div class="root-quiz-prompt">
            <p class="root-quiz-clue-label">语义线索</p>
            <h3>${escapeHtml(currentQuiz.target.literal)}</h3>
            <p class="root-quiz-connection">${escapeHtml(currentQuiz.target.meaning)}</p>
            <div class="root-quiz-options">
              ${currentQuiz.options
                .map((opt) => {
                  const chosen = state.quizChoice === opt.word;
                  const isAnswer = opt.word === currentQuiz.target.word;
                  const stateClass = state.quizChoice
                    ? isAnswer
                      ? 'is-correct'
                      : chosen
                        ? 'is-wrong'
                        : ''
                    : '';
                  return `
                  <button
                    type="button"
                    class="root-quiz-option ${stateClass}"
                    ${state.quizChoice ? 'disabled' : ''}
                    data-quiz-option="${escapeHtml(opt.word)}"
                    data-quiz-answer="${escapeHtml(currentQuiz.target.word)}"
                  >
                    <strong>${escapeHtml(opt.word)}</strong>
                    <span>${escapeHtml(opt.partOfSpeech)}</span>
                  </button>`;
                })
                .join('')}
            </div>
            ${
              state.quizChoice
                ? `
              <div class="root-quiz-feedback">
                <p>
                  <strong>${
                    state.quizChoice === currentQuiz.target.word
                      ? '回答正确！'
                      : `正确答案是 ${escapeHtml(currentQuiz.target.word)}。`
                  }</strong>
                  ${escapeHtml(currentQuiz.target.connection)}
                </p>
                <button type="button" class="button primary" data-action="next-quiz">
                  ${state.quizIndex + 1 >= quizQuestions.length ? '查看成绩' : '下一题'}
                  ${ICONS.arrowRight}
                </button>
              </div>`
                : ''
            }
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderReview() {
  const words = state.reviewWords;
  const due = dueReviewWords(words);
  const current = due[0] || null;

  return `
    <div class="word-roots review-page">
      <div class="root-detail-nav">
        <button type="button" class="text-button back-link" data-nav="/">
          ${ICONS.arrowLeft} 返回词源图鉴
        </button>
        <span class="small muted">
          已收藏 ${words.length} 词 · 当前到期 ${due.length} 词（本地间隔复习）
        </span>
      </div>

      <div class="page-heading">
        <p class="eyebrow">SPACED REPETITION BY ROOT IMAGE</p>
        <h1>词源复习本</h1>
        <p>看词想画面，用词根意象把记住的词连成牢固的记忆网络。</p>
      </div>

      ${
        words.length === 0
          ? `
        <div class="roots-empty">
          ${ICONS.brain}
          <h2>复习本还是空的</h2>
          <p>逛逛词源图谱，点击任意单词卡片上的「加入复习」即可在这里按科学节奏回顾。</p>
          <button type="button" class="button primary" data-nav="/">去探索词源家族</button>
        </div>`
          : current
            ? `
        <section class="review-card">
          <div class="review-card-top">
            <span class="root-word-branch">词根：${escapeHtml(current.root)}</span>
            <button type="button" class="text-button" data-nav="/roots/${escapeHtml(current.slug)}">
              查看所属词族 →
            </button>
          </div>
          <h2>${escapeHtml(current.word)}</h2>
          ${renderPronunciation(current.word)}

          ${
            !state.reviewRevealed
              ? `
            <div class="review-prompt-box">
              <p>先在脑海里回想：它和词根「${escapeHtml(current.root)}」之间的画面是什么？</p>
              <button type="button" class="button primary" data-action="reveal-review">
                ${ICONS.eye} 翻开词源与插图
              </button>
            </div>`
              : `
            <div class="review-answer">
              ${
                current.imageUrl
                  ? `
                <div class="review-answer-art">
                  <img src="${assetUrl(current.imageUrl)}" alt="${escapeHtml(current.word)}" />
                </div>`
                  : ''
              }
              <div class="review-answer-copy">
                <p class="root-word-meaning">${escapeHtml(current.meaning)}</p>
                <div class="root-literal-box">
                  <span>字面拆解</span>
                  <strong>${escapeHtml(current.literal)}</strong>
                </div>
                <div class="root-word-example">
                  <div>
                    <p>${escapeHtml(current.example)}</p>
                    <small>${escapeHtml(current.exampleZh)}</small>
                  </div>
                  ${renderAudioButton(current.example, '朗读例句')}
                </div>
              </div>
              <div class="review-grades">
                ${REVIEW_GRADES.map(
                  (g) => `
                  <button
                    type="button"
                    class="review-grade-btn grade-${g.grade}"
                    data-grade-id="${escapeHtml(current.id)}"
                    data-grade-value="${g.grade}"
                  >
                    <strong>${g.label}</strong>
                    <span>${g.hint}</span>
                  </button>`,
                ).join('')}
              </div>
            </div>`
          }
        </section>`
            : `
        <div class="roots-empty">
          ${ICONS.checkCircle}
          <h2>本轮到期词已全部复习完！</h2>
          <p>所有收藏的词源卡片都已安排好下一次最佳复习时间。</p>
          <button type="button" class="button primary" data-nav="/">继续探索新词族</button>
        </div>`
      }

      ${
        words.length > 0
          ? `
        <section class="review-list-section">
          <div class="section-heading">
            <h2>已收藏词条（${words.length}）</h2>
          </div>
          <div class="review-saved-list">
            ${words
              .map(
                (item) => `
              <div class="review-saved-item">
                <div>
                  <strong>${escapeHtml(item.word)}</strong>
                  <span>${escapeHtml(item.meaning)}</span>
                  <small>
                    词根 ${escapeHtml(item.root)} · 下次复习：${escapeHtml(new Date(item.card.due).toLocaleDateString())}
                  </small>
                </div>
                <div class="review-saved-actions">
                  <button type="button" class="text-button" data-nav="/roots/${escapeHtml(item.slug)}">
                    看图谱
                  </button>
                  <button
                    type="button"
                    class="icon-button"
                    aria-label="移出 ${escapeHtml(item.word)}"
                    data-remove-review="${escapeHtml(item.id)}"
                  >
                    ${ICONS.trash}
                  </button>
                </div>
              </div>`,
              )
              .join('')}
          </div>
        </section>`
          : ''
      }
    </div>
  `;
}

function renderNotFound() {
  return `
    <div class="word-roots">
      <div class="page-heading">
        <h1>页面未找到</h1>
        <p>这个地址没有对应的词源页面。</p>
      </div>
      <button type="button" class="button primary" data-nav="/">返回 Etyma 首页</button>
    </div>
  `;
}

function renderMain() {
  if (!state.loaded) {
    return `<div class="word-roots"><div class="roots-loading"><span>正在载入词源图鉴…</span></div></div>`;
  }
  if (state.loadError) {
    return `<div class="word-roots"><div class="error">${escapeHtml(state.loadError)}</div></div>`;
  }
  if (state.route.page === 'review') return renderReview();
  if (state.route.page === 'detail') return renderDetail(state.route.slug);
  if (state.route.page === 'not-found') return renderNotFound();
  return renderCatalog();
}

function render() {
  const root = document.getElementById('root');
  if (!root) return;
  root.innerHTML = `
    <div class="etyma-shell">
      ${renderHeader()}
      <main class="etyma-main" id="main">
        ${renderMain()}
      </main>
      <footer class="etyma-footer">
        <p>Etyma · Trace words back to their shared roots with visual stories.</p>
      </footer>
    </div>
  `;
  hydratePhonetics(root);
}

function updateCatalogListOnly() {
  const area = document.getElementById('roots-list-area');
  if (!area) {
    render();
    return;
  }
  const visibleFamilies = state.families.filter(
    (family) =>
      (state.category === '全部' || family.category === state.category) &&
      familyMatchesQuery(family, state.filterQuery),
  );
  area.outerHTML = renderFamilyGrid(visibleFamilies);
}

function bindEvents() {
  const root = document.getElementById('root');
  if (!root) return;

  root.addEventListener('submit', (event) => {
    const form = event.target.closest('#explore-form');
    if (!form) return;
    event.preventDefault();
    handleLookup(state.exploreInput);
  });

  root.addEventListener('input', (event) => {
    const target = event.target;
    if (target.id === 'root-explore-input') {
      state.exploreInput = target.value;
      if (state.exploreError) {
        state.exploreError = '';
        const err = root.querySelector('.roots-explore-error');
        if (err) err.remove();
      }
    } else if (target.id === 'root-filter-input') {
      state.filterQuery = target.value;
      updateCatalogListOnly();
    }
  });

  root.addEventListener('click', (event) => {
    const speakBtn = event.target.closest('[data-speak]');
    if (speakBtn) {
      event.stopPropagation();
      speakText(speakBtn.getAttribute('data-speak') || '', speakBtn);
      return;
    }

    const navBtn = event.target.closest('[data-nav]');
    if (navBtn) {
      event.stopPropagation();
      state.highlightWord = null;
      navigate(navBtn.getAttribute('data-nav') || '/');
      return;
    }

    const quickBtn = event.target.closest('[data-quick-word]');
    if (quickBtn) {
      handleLookup(quickBtn.getAttribute('data-quick-word') || '');
      return;
    }

    const catBtn = event.target.closest('[data-category]');
    if (catBtn) {
      state.category = catBtn.getAttribute('data-category') || '全部';
      render();
      return;
    }

    const focusBtn = event.target.closest('[data-focus-word]');
    if (focusBtn) {
      const targetWord = focusBtn.getAttribute('data-focus-word') || '';
      state.highlightWord = targetWord;
      render();
      document
        .getElementById(`root-word-${targetWord}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const saveBtn = event.target.closest('[data-save-word]');
    if (saveBtn) {
      event.stopPropagation();
      const slug = saveBtn.getAttribute('data-save-family');
      const word = saveBtn.getAttribute('data-save-word');
      const family = state.families.find((f) => f.slug === slug);
      const item = family?.words.find((w) => w.word === word);
      if (family && item) {
        const id = item.word.trim().toLowerCase();
        if (!state.reviewWords.some((w) => w.id === id)) {
          state.reviewWords = [createReviewWord(family, item), ...state.reviewWords];
          saveReviewWords(state.reviewWords);
          render();
        }
      }
      return;
    }

    const quizOpt = event.target.closest('[data-quiz-option]');
    if (quizOpt && !state.quizChoice) {
      const chosen = quizOpt.getAttribute('data-quiz-option') || '';
      const answer = quizOpt.getAttribute('data-quiz-answer') || '';
      state.quizChoice = chosen;
      if (chosen === answer) state.quizCorrect += 1;
      render();
      return;
    }

    const gradeBtn = event.target.closest('[data-grade-id]');
    if (gradeBtn) {
      const id = gradeBtn.getAttribute('data-grade-id');
      const grade = Number(gradeBtn.getAttribute('data-grade-value'));
      state.reviewWords = state.reviewWords.map((w) =>
        w.id === id ? gradeReviewWord(w, grade) : w,
      );
      saveReviewWords(state.reviewWords);
      state.reviewRevealed = false;
      render();
      return;
    }

    const removeBtn = event.target.closest('[data-remove-review]');
    if (removeBtn) {
      const id = removeBtn.getAttribute('data-remove-review');
      state.reviewWords = state.reviewWords.filter((w) => w.id !== id);
      saveReviewWords(state.reviewWords);
      render();
      return;
    }

    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.getAttribute('data-action');
      if (action === 'clear-filter') {
        state.category = '全部';
        state.filterQuery = '';
        render();
      } else if (action === 'toggle-quiz') {
        state.quizOpen = !state.quizOpen;
        state.quizIndex = 0;
        state.quizChoice = null;
        state.quizCorrect = 0;
        render();
      } else if (action === 'restart-quiz') {
        state.quizIndex = 0;
        state.quizChoice = null;
        state.quizCorrect = 0;
        render();
      } else if (action === 'close-quiz') {
        state.quizOpen = false;
        render();
      } else if (action === 'next-quiz') {
        state.quizIndex += 1;
        state.quizChoice = null;
        render();
      } else if (action === 'reveal-review') {
        state.reviewRevealed = true;
        render();
      }
      return;
    }

    const card = event.target.closest('[data-open-family]');
    if (card && !event.target.closest('a, button')) {
      state.highlightWord = null;
      navigate(`/roots/${card.getAttribute('data-open-family')}`);
    }
  });
}

async function computeCoverage(families) {
  const uniqueWords = new Set();
  for (const family of families) {
    for (const item of family.words) {
      uniqueWords.add(normalizeWord(item.word));
    }
  }
  state.coverage = {
    ...state.coverage,
    familyCount: families.length,
    generatedWords: uniqueWords.size,
    coveredCatalogWords: uniqueWords.size,
  };
  try {
    const res = await fetch('./data/membership.json');
    if (!res.ok) return;
    const membership = await res.json();
    const keys = Object.keys(membership);
    let coveredCatalogWords = 0;
    let coveredCoreWords = 0;
    for (const word of uniqueWords) {
      const decks = membership[word];
      if (decks) {
        coveredCatalogWords += 1;
        if (decks.includes('core')) coveredCoreWords += 1;
      }
    }
    state.coverage = {
      familyCount: families.length,
      generatedWords: uniqueWords.size,
      coveredCatalogWords,
      totalCatalogWords: keys.length,
      coveredCoreWords,
      totalCoreWords: keys.filter((k) => membership[k]?.includes('core')).length,
    };
    render();
  } catch {
    // Keep fallback counts if membership.json is unavailable
  }
}

async function boot() {
  bindEvents();
  state.route = parseRouteFromHash();
  window.addEventListener('hashchange', syncRoute);
  render();

  try {
    const res = await fetch('./data/word-roots.json');
    if (!res.ok) throw new Error(`词源数据加载失败（HTTP ${res.status}）`);
    const families = await res.json();
    state.families = Array.isArray(families) ? families : [];
    state.loaded = true;
    const uniqueWords = new Set(
      state.families.flatMap((f) => f.words.map((w) => normalizeWord(w.word))),
    );
    state.coverage.familyCount = state.families.length;
    state.coverage.generatedWords = uniqueWords.size;
    state.coverage.coveredCatalogWords = uniqueWords.size;
    updateDocumentTitle();
    render();
    void computeCoverage(state.families);
  } catch (error) {
    state.loaded = true;
    state.loadError = error instanceof Error ? error.message : '词源数据加载失败，请刷新重试。';
    render();
  }
}

void boot();
