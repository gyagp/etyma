import { escapeHtml, ICONS } from './icons.js';
import { lookupPhonetics, speakText } from './speech.js';
import {
  buildWordIndex,
  getFamilyTotalWordCount,
  getLinksForSlug,
  getWordLinksForWord,
  renderFamilyWordGalaxy,
  renderStarMap,
  shortRootLabel,
} from './starmap.js';

const ROOT_CATEGORIES = ['全部', '拉丁源头', '古诺尔斯与日耳曼', '古希腊源头'];
const QUICK_SUGGESTIONS = [
  'knowledge',
  'president',
  'believe',
  'effect',
  'make sense',
  'rule of thumb',
  'by chance',
  'companion',
  'cabbage',
  'cosmetic',
  'holiday',
  'skirt',
  'energy',
  'universe',
];

const state = {
  families: [],
  atlas: null,
  membership: null,
  domainBySlug: new Map(),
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
  listDomain: 'all',
  filterQuery: '',
  visibleLimit: 48,
  phraseQuery: '',
  phraseDomain: 'all',
  exploreInput: '',
  exploreError: '',
  highlightWord: null,
  // Star Map navigation & focus state
  mapMode: 'roots',
  mapSelectedSlug: 'kard-heart',
  mapSelectedWord: null,
  mapDomain: 'all',
  mapRelation: 'all',
  mapWordRelation: 'all',
  mapPieId: null,
  mapHighlightPair: null,
  mapZoom: 1,
  mapSearch: '',
  mapHistory: ['kard-heart'],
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
  if (path === '/atlas' || path === '/starmap') {
    return { page: 'atlas', slug: null };
  }
  if (path === '/phrases') {
    return { page: 'phrases', slug: null };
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

function pushMapHistory(slug) {
  if (!slug) return;
  const last = state.mapHistory[state.mapHistory.length - 1];
  if (last !== slug) {
    state.mapHistory = [...state.mapHistory.slice(-14), slug];
  }
}

function syncRoute() {
  state.route = parseRouteFromHash();
  if (state.route.page === 'detail' && state.route.slug) {
    state.mapSelectedSlug = state.route.slug;
    state.mapHighlightPair = null;
    pushMapHistory(state.route.slug);
  }
  window.scrollTo(0, 0);
  updateDocumentTitle();
  render();
}

function updateDocumentTitle() {
  if (state.route.page === 'atlas') {
    document.title = '词源关系星图 · Etyma';
  } else if (state.route.page === 'phrases') {
    document.title = '词源常用词组 · Etyma';
  } else if (state.route.page === 'detail') {
    const family = state.families.find((f) => f.slug === state.route.slug);
    document.title = family ? `${family.root} · ${family.title} · Etyma` : `${state.route.slug} · Etyma`;
  } else {
    document.title = 'Etyma · 寻根溯源词源星图';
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
  const domain = state.domainBySlug.get(family.slug);
  const hay = [
    family.slug,
    family.title,
    family.root,
    family.originLanguage,
    family.coreMeaning,
    family.coreImage,
    family.story,
    domain ? `${domain.name} ${domain.en}` : '',
    ...(family.words || []).flatMap((w) => [w.word, w.meaning, w.literal, w.branch, w.connection]),
    ...(family.extendedWords || []),
    ...(family.phrases || []).flatMap((p) => [p.phrase, p.meaning, p.origin]),
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

function getVisibleFamilies() {
  return state.families.filter((family) => {
    const domain = state.domainBySlug.get(family.slug);
    const domainOk = state.listDomain === 'all' || domain?.id === state.listDomain;
    const catOk = state.category === '全部' || family.category === state.category;
    return domainOk && catOk && familyMatchesQuery(family, state.filterQuery);
  });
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

function findFamilyByWord(rawWord) {
  const normalized = normalizeWord(rawWord);
  if (!normalized) return null;
  for (const family of state.families) {
    const exact = (family.words || []).find((w) => normalizeWord(w.word) === normalized);
    if (exact) return { family, word: normalized };
  }
  for (const family of state.families) {
    const ext = (family.extendedWords || []).find((w) => normalizeWord(w) === normalized);
    if (ext) return { family, word: normalized };
  }
  for (const family of state.families) {
    const exactPhrase = (family.phrases || []).find(
      (p) => normalizeWord(p.phrase) === normalized,
    );
    if (exactPhrase) return { family, word: null, phrase: exactPhrase.phrase };
  }
  return null;
}

function getAllPhrases() {
  const list = [];
  for (const family of state.families) {
    const domain = state.domainBySlug.get(family.slug);
    for (const p of family.phrases || []) {
      list.push({ ...p, family, domain });
    }
  }
  return list;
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
    state.listDomain = 'all';
    state.filterQuery = raw;
    render();
    document.querySelector('.roots-controls')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  state.exploreError = `当前星图已连接 ${state.families.length} 组词族、${state.coverage.generatedWords.toLocaleString()} 个常见词，暂未收录 “${raw}”，试试点击下方热门词或在星图中漫游。`;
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
  const isCatalog = state.route.page === 'catalog' || state.route.page === 'detail';
  const isAtlas = state.route.page === 'atlas';
  const isPhrases = state.route.page === 'phrases';
  const phraseCount = getAllPhrases().length;
  return `
    <header class="etyma-header">
      <div class="etyma-header-inner">
        <a href="#/" class="etyma-brand">
          <span class="etyma-brand-mark">${ICONS.gitBranch}</span>
          <span>etyma<span class="etyma-brand-dot">.</span></span>
          <small>Visual Etymology Atlas</small>
        </a>
        <nav class="etyma-nav" aria-label="主导航">
          <a href="#/" class="${isCatalog ? 'active' : ''}">
            ${ICONS.gitBranch}
            <span>词源图鉴</span>
          </a>
          <a href="#/atlas" class="${isAtlas ? 'active' : ''}">
            ${ICONS.compass}
            <span>关系星图</span>
          </a>
          <a href="#/phrases" class="${isPhrases ? 'active' : ''}">
            ${ICONS.quote}
            <span>常用词组${phraseCount ? ` (${phraseCount})` : ''}</span>
          </a>
        </nav>
      </div>
    </header>
  `;
}

function renderStarMapProps(fullView) {
  return {
    atlas: state.atlas,
    families: state.families,
    mode: state.mapMode,
    selectedSlug: state.mapSelectedSlug,
    selectedWord: state.mapSelectedWord,
    activeDomain: state.mapDomain,
    activeRelation: state.mapRelation,
    activeWordRelation: state.mapWordRelation,
    activePieId: state.mapPieId,
    highlightPair: state.mapHighlightPair,
    mapZoom: state.mapZoom,
    mapSearch: state.mapSearch,
    mapHistory: state.mapHistory,
    fullView,
  };
}

function renderAtlasPage() {
  return `
    <div class="word-roots atlas-page">
      <div class="root-detail-nav">
        <button type="button" class="text-button back-link" data-nav="/">
          ${ICONS.arrowLeft} 返回词源图鉴首页
        </button>
        <span class="small muted">6 大星域 · ${state.families.length} 词源 · ${state.coverage.generatedWords.toLocaleString()} 同源常见词 · ${state.atlas?.links.length || 0} 词根桥</span>
      </div>

      ${renderStarMap(renderStarMapProps(true))}

      ${renderDomainOverviewCards()}
    </div>
  `;
}

function renderPhrasesPage() {
  const all = getAllPhrases();
  const q = String(state.phraseQuery || '').trim().toLowerCase();
  const visible = all.filter((item) => {
    const domainOk = state.phraseDomain === 'all' || item.domain?.id === state.phraseDomain;
    if (!domainOk) return false;
    if (!q) return true;
    return [
      item.phrase,
      item.meaning,
      item.origin,
      item.example,
      item.exampleZh,
      item.family.root,
      item.family.title,
      item.domain?.name || '',
    ]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  return `
    <div class="word-roots phrases-page">
      <div class="root-detail-nav">
        <button type="button" class="text-button back-link" data-nav="/">
          ${ICONS.arrowLeft} 返回词源图鉴
        </button>
        <span class="small muted">共收录 ${all.length} 条高频词源词组与习语 · 点击直达所属词族</span>
      </div>

      <div class="page-heading">
        <p class="eyebrow">EVERYDAY PHRASES & IDIOMS BY ROOT</p>
        <h1>词源里的常用词组</h1>
        <p>为什么「讲得通」叫 <strong>make sense</strong>、「顺其自然」叫 <strong>of course</strong>、「经验法则」叫 <strong>rule of thumb</strong>？看懂背后的词根画面，整串搭配一眼就记牢。</p>
      </div>

      <div class="roots-controls">
        ${
          state.atlas
            ? `
          <div class="roots-domain-tabs" role="tablist" aria-label="按认知星域筛选词组">
            <button
              type="button"
              role="tab"
              aria-selected="${state.phraseDomain === 'all' ? 'true' : 'false'}"
              class="${state.phraseDomain === 'all' ? 'active' : ''}"
              data-phrase-domain="all"
            >全部星域（${all.length}）</button>
            ${state.atlas.domains
              .map(
                (d) => `
              <button
                type="button"
                role="tab"
                aria-selected="${state.phraseDomain === d.id ? 'true' : 'false'}"
                class="${state.phraseDomain === d.id ? 'active' : ''}"
                data-phrase-domain="${escapeHtml(d.id)}"
              ><i class="domain-chip-dot" style="background:${d.color}"></i>${escapeHtml(d.name)}</button>`,
              )
              .join('')}
          </div>`
            : ''
        }
        <label class="roots-filter-box">
          ${ICONS.search}
          <input
            id="phrase-filter-input"
            aria-label="筛选常用词组"
            placeholder="搜索词组、中文意思或词根…"
            value="${escapeHtml(state.phraseQuery)}"
          />
        </label>
      </div>

      ${renderPhraseCardsGrid(visible, true)}
    </div>
  `;
}

function renderPhraseCardsGrid(items, showFamilyBadge = false) {
  if (!items.length) {
    return `
      <div class="roots-empty" id="phrases-list-area">
        ${ICONS.bookMarked}
        <h2>没有匹配的词组</h2>
        <p>试试换个关键词，或清空筛选查看全部常用词组。</p>
        <button type="button" class="button outline" data-action="clear-phrase-filter">查看全部词组</button>
      </div>
    `;
  }
  return `
    <div class="phrases-grid" id="phrases-list-area">
      ${items
        .map(
          (p) => `
        <article class="phrase-card">
          <div class="phrase-card-head">
            <h3>${escapeHtml(p.phrase)}</h3>
            ${renderAudioButton(p.phrase, '朗读词组')}
          </div>
          <p class="phrase-card-meaning">${escapeHtml(p.meaning)}</p>
          <div class="phrase-card-origin">
            <span>词源画面</span>
            <strong>${escapeHtml(p.origin)}</strong>
          </div>
          <div class="root-word-example">
            <div>
              <p>${escapeHtml(p.example)}</p>
              <small>${escapeHtml(p.exampleZh)}</small>
            </div>
            ${renderAudioButton(p.example, '朗读例句')}
          </div>
          ${
            showFamilyBadge && p.family
              ? `
            <div class="phrase-card-footer">
              ${
                p.domain
                  ? `<span class="phrase-domain-badge"><i style="background:${p.domain.color}"></i>${escapeHtml(p.domain.name)}</span>`
                  : ''
              }
              <a class="text-button" href="#/roots/${escapeHtml(p.family.slug)}">
                词根 ${escapeHtml(shortRootLabel(p.family.root))} ${ICONS.arrowRight}
              </a>
            </div>`
              : ''
          }
        </article>`,
        )
        .join('')}
    </div>
  `;
}

function renderDomainOverviewCards() {
  if (!state.atlas) return '';
  const familyBySlug = new Map(state.families.map((f) => [f.slug, f]));
  return `
    <section class="domain-atlas-section" aria-label="六大具身认知领域总览">
      <div class="section-heading">
        <h2>六大具身认知星域</h2>
        <span class="small muted">从身体器官到宇宙秩序，看人类抽象词汇怎样由具体画面生长而出</span>
      </div>
      <div class="domain-atlas-grid">
        ${state.atlas.domains
          .map((d) => {
            const items = d.slugs.map((s) => familyBySlug.get(s)).filter(Boolean);
            const wordTotal = items.reduce((sum, f) => sum + getFamilyTotalWordCount(f), 0);
            return `
            <article class="domain-atlas-card" style="--domain-color:${d.color}">
              <div class="domain-atlas-head">
                <span class="domain-atlas-dot" style="background:${d.color}"></span>
                <div>
                  <small>${escapeHtml(d.en)}</small>
                  <h3>${escapeHtml(d.name)}</h3>
                </div>
                <b>${items.length} 族 · ${wordTotal} 词</b>
              </div>
              <p>${escapeHtml(d.subtitle)}</p>
              <div class="domain-atlas-chips">
                ${items
                  .map(
                    (f) => `
                  <a href="#/roots/${escapeHtml(f.slug)}" class="domain-atlas-chip">
                    <strong>${escapeHtml(shortRootLabel(f.root))}</strong>
                    <span>${escapeHtml(f.coreMeaning.split('（')[0])}</span>
                  </a>`,
                  )
                  .join('')}
              </div>
            </article>`;
          })
          .join('')}
      </div>
    </section>
  `;
}

function renderCatalog() {
  const visibleFamilies = getVisibleFamilies();
  const c = state.coverage;
  const pctWidth = Math.min(
    100,
    Math.max(1.8, (c.coveredCoreWords / Math.max(1, c.totalCoreWords)) * 100),
  );

  return `
    <div class="word-roots">
      <div class="page-heading">
        <p class="eyebrow">TRACE EVERY WORD BACK TO ITS IMAGE</p>
        <h1>寻根溯源</h1>
        <p>把同出一源的词织进一张星空图谱，用直观血缘和视觉意象看清数千常见英语词的共同源头。</p>
      </div>

      ${renderStarMap(renderStarMapProps(false))}

      <section class="roots-explorer-hero">
        <div class="roots-explorer-copy">
          <span class="roots-hero-badge">
            ${ICONS.sparkles} 搜索任意已连接单词或常用词组，一键直达它的词源家族
          </span>
          <h2>想知道一个词真正的“老家”在哪？</h2>
          <p>
            试试输入 <strong>knowledge</strong>、<strong>president</strong>、<strong>believe</strong>、<strong>make sense</strong>
            或 <strong>rule of thumb</strong>。当前已把 <strong>${c.generatedWords.toLocaleString()} 个常见英文词</strong> 与 <strong>${getAllPhrases().length} 条常用词组</strong> 连进 <strong>${c.familyCount} 组</strong>词源网络。
          </p>
          <form class="roots-explore-form" id="explore-form">
            <label class="sr-only" for="root-explore-input">输入英文单词或常用词组查找词源</label>
            <input
              id="root-explore-input"
              value="${escapeHtml(state.exploreInput)}"
              placeholder="输入英文单词或词组，例如 knowledge、president、believe、make sense…"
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
            <img src="${assetUrl('images/roots/regere-rule/right.webp')}" alt="" />
            <span>*h₃reǵ-（拉直）→ right · rule · royal · direct</span>
          </div>
        </div>
      </section>

      <section class="roots-coverage-bar" aria-label="寻根溯源词库覆盖进度">
        <div class="roots-coverage-main">
          <div class="roots-coverage-stat">
            <span class="roots-coverage-label">核心常用词覆盖进度（Core 3,328）</span>
            <div class="roots-coverage-numbers">
              <strong>${c.coveredCoreWords.toLocaleString()}</strong>
              <span>/ ${c.totalCoreWords.toLocaleString()} 核心词</span>
              <b>${formatCoverageRatio(c.coveredCoreWords, c.totalCoreWords)}</b>
            </div>
            <div class="roots-coverage-track" aria-hidden="true">
              <i style="width: ${pctWidth}%"></i>
            </div>
          </div>

          <div class="roots-coverage-meta">
            <div>
              <span>已连接词源家族</span>
              <strong>${c.familyCount} 组 · ${getAllPhrases().length} 词组</strong>
            </div>
            <div>
              <span>已连接总词库</span>
              <strong>${c.coveredCatalogWords.toLocaleString()} / ${c.totalCatalogWords.toLocaleString()}（${formatCoverageRatio(c.coveredCatalogWords, c.totalCatalogWords)}）</strong>
            </div>
            <div>
              <span>跨词源 / 词间连线</span>
              <strong>${state.atlas?.links.length || 0} 词根桥 · ${state.atlas?.wordLinks?.length || 0} 词桥</strong>
            </div>
          </div>
        </div>
        <p class="roots-coverage-hint">
          纯原生零构建词源星图 · 收录 ${c.familyCount} 组词源家族、${c.generatedWords.toLocaleString()} 个常见同源词与 353 张原创词源插画。
        </p>
      </section>

      <div class="roots-controls">
        <div class="roots-filter-stack">
          ${
            state.atlas
              ? `
            <div class="roots-domain-tabs" role="tablist" aria-label="按认知星域筛选">
              <button
                type="button"
                role="tab"
                aria-selected="${state.listDomain === 'all' ? 'true' : 'false'}"
                class="${state.listDomain === 'all' ? 'active' : ''}"
                data-list-domain="all"
              >全部星域（${state.families.length}）</button>
              ${state.atlas.domains
                .map(
                  (d) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${state.listDomain === d.id ? 'true' : 'false'}"
                  class="${state.listDomain === d.id ? 'active' : ''}"
                  data-list-domain="${escapeHtml(d.id)}"
                ><i class="domain-chip-dot" style="background:${d.color}"></i>${escapeHtml(d.name)}</button>`,
                )
                .join('')}
            </div>`
              : ''
          }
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
        </div>
        <label class="roots-filter-box">
          ${ICONS.search}
          <input
            id="root-filter-input"
            aria-label="筛选已有词族或单词"
            placeholder="筛选词根、星域、中文含义或任意已连单词…"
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
        <h2>当前筛选条件下没有匹配的词族</h2>
        <p>试试换一个关键词，或清空筛选查看全部 ${state.families.length} 组词族。</p>
        <button type="button" class="button outline" data-action="clear-filter">查看全部词族</button>
      </div>
    `;
  }
  const hasFilter = Boolean(
    state.filterQuery.trim() || state.category !== '全部' || state.listDomain !== 'all',
  );
  const showing = hasFilter
    ? visibleFamilies
    : visibleFamilies.slice(0, state.visibleLimit);
  const remaining = visibleFamilies.length - showing.length;
  return `
    <div id="roots-list-area">
      <div class="roots-family-grid">
      ${showing
        .map((family) => {
          const lead = family.words?.[0];
          const domain = state.domainBySlug.get(family.slug);
          const totalCount = getFamilyTotalWordCount(family);
          const hasImage = Boolean(lead?.imageUrl);
          return `
          <article class="root-family-card" data-open-family="${escapeHtml(family.slug)}">
            <div class="root-family-thumb">
              ${
                hasImage
                  ? `
                <div class="root-art-frame">
                  <img
                    src="${assetUrl(lead.imageUrl)}"
                    alt="${escapeHtml(`${lead.word}：${lead.literal}`)}"
                    loading="lazy"
                    decoding="async"
                  />
                </div>`
                  : `
                <div class="root-art-frame root-art-emblem" style="--domain-color:${domain?.color || '#cef579'}">
                  <div class="root-emblem-inner">
                    <small>${escapeHtml(domain?.en || 'ETYMON')}</small>
                    <strong>${escapeHtml(shortRootLabel(family.root))}</strong>
                    <span>${escapeHtml(family.coreMeaning.split('（')[0])}</span>
                  </div>
                </div>`
              }
              <span class="root-family-origin">${escapeHtml(family.originLanguage)}</span>
              ${
                domain
                  ? `<span class="root-family-domain-pill" style="--domain-color:${domain.color}"><i style="background:${domain.color}"></i>${escapeHtml(domain.name)}</span>`
                  : ''
              }
            </div>
            <div class="root-family-content">
              <div class="root-family-etymon">
                <strong>${escapeHtml(family.root)}</strong>
                <span>${escapeHtml(family.coreMeaning)}</span>
              </div>
              <h3>${escapeHtml(family.title)}</h3>
              <p>${escapeHtml(family.coreImage)}</p>
              <div class="root-family-words">
                ${(family.words || [])
                  .slice(0, 6)
                  .map((w) => `<span>${escapeHtml(w.word)}</span>`)
                  .join('')}
                ${
                  family.extendedWords?.length
                    ? `<span class="is-more">+${family.extendedWords.length} 词</span>`
                    : ''
                }
              </div>
              <div class="root-family-footer">
                <span>共 ${totalCount} 词${
                  family.phrases?.length ? ` · ${family.phrases.length} 常用词组` : ''
                }</span>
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
      ${
        remaining > 0
          ? `
        <div class="roots-load-more">
          <button type="button" class="button outline" data-action="load-more-families">
            展开更多词源家族（剩余 ${remaining} 组）
          </button>
          <button type="button" class="text-button" data-action="load-all-families">
            显示全部 ${visibleFamilies.length} 组
          </button>
        </div>`
          : ''
      }
    </div>
  `;
}

function renderWordCardLinks(word, currentSlug) {
  if (!state.atlas?.wordLinks) return '';
  const links = getWordLinksForWord(state.atlas, word);
  if (!links.length) return '';
  const wordIndex = buildWordIndex(state.families);
  return `
    <div class="word-card-links">
      <span class="word-card-links-label">${ICONS.link} 词间溯源关联</span>
      <div class="word-card-links-chips">
        ${links
          .map((l) => {
            const info = wordIndex.get(normalizeWord(l.otherWord));
            const meta = state.atlas.wordRelationTypes[l.type];
            if (!info) return '';
            const cross = info.family.slug !== currentSlug;
            return `
            <button
              type="button"
              class="word-card-link-chip ${cross ? 'is-cross' : ''}"
              data-jump-word="${escapeHtml(info.item.word)}"
              data-jump-slug="${escapeHtml(info.family.slug)}"
              title="${escapeHtml(`${meta.label}：${l.label} — ${l.detail}`)}"
            >
              <i style="background:${meta.color}"></i>
              <strong>${escapeHtml(info.item.word)}</strong>
              <span>${escapeHtml(meta.short)}</span>
            </button>`;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderExtendedCognatesSection(family) {
  const list = family.extendedWords || [];
  if (!list.length) return '';
  const coreSet = state.membership
    ? new Set(list.filter((w) => state.membership[w]?.includes('core')))
    : new Set();
  return `
    <section class="root-cognates-section" aria-label="延伸常见同源词网络">
      <div class="section-heading">
        <h2>${ICONS.sparkles} 延伸常见同源词云（+${list.length} 词）</h2>
        <span class="small muted">点按任意单词即可听美式朗读 · 带星标为 3,328 核心高频词</span>
      </div>
      <div class="root-cognates-cloud">
        ${list
          .map((word) => {
            const isCore = coreSet.has(word);
            const focused = state.highlightWord === normalizeWord(word);
            return `
            <button
              type="button"
              id="root-word-${escapeHtml(normalizeWord(word))}"
              class="cognate-pill ${isCore ? 'is-core' : ''} ${focused ? 'is-focused' : ''}"
              data-speak="${escapeHtml(word)}"
              title="点击朗读 ${escapeHtml(word)}"
            >
              ${isCore ? '<b>★</b>' : ''}
              <span>${escapeHtml(word)}</span>
            </button>`;
          })
          .join('')}
      </div>
    </section>
  `;
}

function renderRelatedBridges(family) {
  if (!state.atlas) return '';
  const links = getLinksForSlug(state.atlas, family.slug);
  if (!links.length) return '';
  const familyBySlug = new Map(state.families.map((f) => [f.slug, f]));
  return `
    <section class="root-bridges-section" aria-label="血缘与跨词族关联">
      <div class="section-heading">
        <h2>${ICONS.link} 跨词族血缘与语义桥</h2>
        <button type="button" class="text-button" data-open-in-atlas="${escapeHtml(family.slug)}">
          在星图中查看它的位置 ${ICONS.arrowRight}
        </button>
      </div>
      <div class="root-bridges-grid">
        ${links
          .map((l) => {
            const other = familyBySlug.get(l.otherSlug);
            const otherDomain = state.domainBySlug.get(l.otherSlug);
            const meta = state.atlas.relationTypes[l.type];
            if (!other) return '';
            const thumb = other.words?.[0]?.imageUrl;
            return `
            <article class="root-bridge-card" data-open-family="${escapeHtml(other.slug)}">
              <div class="root-bridge-head">
                <span class="root-bridge-type" style="--rel-color:${meta.color}">
                  <i style="background:${meta.color}"></i>${escapeHtml(meta.label)}
                </span>
                ${
                  otherDomain
                    ? `<span class="root-bridge-domain">${escapeHtml(otherDomain.name)}</span>`
                    : ''
                }
              </div>
              <div class="root-bridge-target">
                ${
                  thumb
                    ? `<img src="${assetUrl(thumb)}" alt="${escapeHtml(other.words[0].word)}" loading="lazy" />`
                    : `<div class="root-bridge-emblem" style="border-color:${otherDomain?.color || '#183d35'}">${escapeHtml(shortRootLabel(other.root))}</div>`
                }
                <div>
                  <strong>${escapeHtml(other.root)}</strong>
                  <span>${escapeHtml(other.title)}</span>
                  <small>${escapeHtml(other.coreMeaning)} · ${getFamilyTotalWordCount(other)} 词</small>
                </div>
              </div>
              <div class="root-bridge-key">${escapeHtml(l.bridge)}</div>
              <p>${escapeHtml(l.detail)}</p>
              <div class="root-bridge-words">
                ${(other.words || [])
                  .slice(0, 5)
                  .map((w) => `<span>${escapeHtml(w.word)}</span>`)
                  .join('')}
              </div>
            </article>`;
          })
          .join('')}
      </div>
    </section>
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

  const domain = state.domainBySlug.get(family.slug);
  const branches = groupWordsByBranch(family.words || []);
  const totalCount = getFamilyTotalWordCount(family);
  const hasIllustratedCards = (family.words || []).some((w) => w.imageUrl);

  return `
    <div class="word-roots root-detail-page">
      <div class="root-detail-nav">
        <button type="button" class="text-button back-link" data-nav="/">
          ${ICONS.arrowLeft} 返回全部词族
        </button>
        <div class="root-detail-actions">
          <button
            type="button"
            class="button outline"
            data-open-in-atlas="${escapeHtml(family.slug)}"
          >
            ${ICONS.compass} 在星图中定位并放大
          </button>
        </div>
      </div>

      <section class="root-hero-card">
        <div class="root-hero-meta">
          <span class="root-origin-pill">${escapeHtml(family.originLanguage)}</span>
          <span class="root-category-pill">${escapeHtml(family.category)}</span>
          ${
            domain
              ? `<span class="root-domain-hero-pill" style="border-color:${domain.color}66;color:${domain.color}">✦ 星域：${escapeHtml(domain.name)}</span>`
              : ''
          }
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
            <strong>${totalCount}</strong>
            <span>个同源常见词</span>
          </div>
        </div>
        <p class="root-story">${escapeHtml(family.story)}</p>
        ${family.note ? `<p class="root-note">${escapeHtml(family.note)}</p>` : ''}
      </section>

      ${renderFamilyWordGalaxy({
        atlas: state.atlas,
        families: state.families,
        family,
        focusedWord: state.highlightWord,
      })}

      <section class="root-tree-section" aria-label="词源演化脉络">
        <div class="section-heading">
          <h2>${ICONS.gitBranch} 语义演化树</h2>
          <span class="small muted">点击单词可快速定位到下方详解卡片</span>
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

      <section class="root-words-section" aria-label="核心同源词详解">
        <div class="section-heading">
          <h2>${hasIllustratedCards ? '同源词图解' : '核心代表词'}</h2>
          <span class="small muted">展示每个代表词如何从「${escapeHtml(family.coreMeaning)}」生长出来</span>
        </div>
        <div class="root-word-grid ${hasIllustratedCards ? '' : 'is-compact'}">
          ${(family.words || [])
            .map((item) => {
              const norm = normalizeWord(item.word);
              const focused = state.highlightWord === norm;
              return `
              <article id="root-word-${escapeHtml(norm)}" class="root-word-card ${focused ? 'is-focused' : ''}">
                ${
                  item.imageUrl
                    ? `
                  <div class="root-art-frame">
                    <img
                      src="${assetUrl(item.imageUrl)}"
                      alt="${escapeHtml(`${item.word}：${item.literal}`)}"
                      loading="eager"
                      decoding="async"
                    />
                  </div>`
                    : ''
                }
                <div class="root-word-body">
                  <div class="root-word-top">
                    <div>
                      <span class="root-word-branch">${escapeHtml(item.branch)}</span>
                      <h3>
                        ${escapeHtml(item.word)}
                        <small>${escapeHtml(item.partOfSpeech)}</small>
                      </h3>
                    </div>
                  </div>

                  ${renderPronunciation(item.word)}

                  <p class="root-word-meaning">${escapeHtml(item.meaning)}</p>

                  <div class="root-literal-box">
                    <span>字面拆解</span>
                    <strong>${escapeHtml(item.literal)}</strong>
                  </div>

                  <p class="root-word-connection">${escapeHtml(item.connection)}</p>

                  ${renderWordCardLinks(item.word, family.slug)}

                  ${
                    item.example
                      ? `
                    <div class="root-word-example">
                      <div>
                        <p>${escapeHtml(item.example)}</p>
                        <small>${escapeHtml(item.exampleZh)}</small>
                      </div>
                      ${renderAudioButton(item.example, `朗读 ${item.word} 例句`)}
                    </div>`
                      : ''
                  }
                </div>
              </article>`;
            })
            .join('')}
        </div>
      </section>

      ${renderExtendedCognatesSection(family)}

      ${
        family.phrases?.length
          ? `
        <section class="root-phrases-section" aria-label="本词族高频词组与习语">
          <div class="section-heading">
            <h2>${ICONS.quote} 本词族高频词组与习语</h2>
            <span class="small muted">这些日常地道搭配同样由「${escapeHtml(family.coreMeaning)}」生长而来</span>
          </div>
          ${renderPhraseCardsGrid(family.phrases, false)}
        </section>`
          : ''
      }

      ${renderRelatedBridges(family)}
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
    return `<div class="word-roots"><div class="roots-loading"><span>正在载入词源星图…</span></div></div>`;
  }
  if (state.loadError) {
    return `<div class="word-roots"><div class="error">${escapeHtml(state.loadError)}</div></div>`;
  }
  if (state.route.page === 'atlas') return renderAtlasPage();
  if (state.route.page === 'phrases') return renderPhrasesPage();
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

function updateStarMapOnly(preserveSearchFocus = false) {
  const obs = document.querySelector('.starmap-observatory');
  if (!obs || !state.atlas) {
    render();
    return;
  }
  const activeId = document.activeElement?.id;
  const selStart = document.activeElement?.selectionStart;
  obs.outerHTML = renderStarMap(renderStarMapProps(state.route.page === 'atlas'));
  if (preserveSearchFocus && activeId === 'starmap-jump-input') {
    const input = document.getElementById('starmap-jump-input');
    if (input) {
      input.focus();
      if (typeof selStart === 'number') input.setSelectionRange(selStart, selStart);
    }
  }
}

function updateCatalogListOnly() {
  const area = document.getElementById('roots-list-area');
  if (!area) {
    render();
    return;
  }
  area.outerHTML = renderFamilyGrid(getVisibleFamilies());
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
    } else if (target.id === 'starmap-jump-input') {
      state.mapSearch = target.value;
      updateStarMapOnly(true);
    } else if (target.id === 'root-filter-input') {
      state.filterQuery = target.value;
      updateCatalogListOnly();
    } else if (target.id === 'phrase-filter-input') {
      state.phraseQuery = target.value;
      const area = document.getElementById('phrases-list-area');
      if (area) {
        const q = state.phraseQuery.trim().toLowerCase();
        const visible = getAllPhrases().filter((item) => {
          const domainOk = state.phraseDomain === 'all' || item.domain?.id === state.phraseDomain;
          if (!domainOk) return false;
          if (!q) return true;
          return [item.phrase, item.meaning, item.origin, item.example, item.exampleZh, item.family.root]
            .join(' ')
            .toLowerCase()
            .includes(q);
        });
        area.outerHTML = renderPhraseCardsGrid(visible, true);
      }
    }
  });

  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const interactive = event.target.closest(
      '[data-map-node], [data-map-sat-word], [data-word-node], [data-focus-word], [data-open-family]',
    );
    if (interactive) {
      event.preventDefault();
      interactive.click();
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

    const openAtlasBtn = event.target.closest('[data-open-in-atlas]');
    if (openAtlasBtn) {
      event.stopPropagation();
      const targetSlug = openAtlasBtn.getAttribute('data-open-in-atlas') || '';
      state.mapMode = 'roots';
      state.mapSelectedSlug = targetSlug;
      state.mapSelectedWord = null;
      state.mapDomain = 'all';
      state.mapRelation = 'all';
      state.mapPieId = null;
      state.mapHighlightPair = null;
      state.mapZoom = 1.65;
      pushMapHistory(targetSlug);
      navigate('/atlas');
      return;
    }

    const jumpStarBtn = event.target.closest('[data-jump-star-slug]');
    if (jumpStarBtn) {
      event.stopPropagation();
      const slug = jumpStarBtn.getAttribute('data-jump-star-slug') || '';
      const word = jumpStarBtn.getAttribute('data-jump-star-word') || null;
      state.mapMode = 'roots';
      state.mapSelectedSlug = slug;
      state.mapSelectedWord = word;
      state.mapDomain = 'all';
      state.mapPieId = null;
      state.mapHighlightPair = null;
      state.mapSearch = '';
      state.mapZoom = Math.max(state.mapZoom, 1.55);
      pushMapHistory(slug);
      updateStarMapOnly();
      return;
    }

    const zoomBtn = event.target.closest('[data-map-zoom]');
    if (zoomBtn) {
      event.stopPropagation();
      const dir = zoomBtn.getAttribute('data-map-zoom');
      state.mapZoom =
        dir === 'in'
          ? Math.min(3.1, Number((state.mapZoom + 0.45).toFixed(2)))
          : Math.max(1, Number((state.mapZoom - 0.45).toFixed(2)));
      updateStarMapOnly();
      return;
    }

    const pieBtn = event.target.closest('[data-map-pie]');
    if (pieBtn) {
      event.stopPropagation();
      const id = pieBtn.getAttribute('data-map-pie') || '';
      state.mapMode = 'roots';
      state.mapPieId = state.mapPieId === id ? null : id;
      state.mapDomain = 'all';
      state.mapSelectedSlug = null;
      state.mapSelectedWord = null;
      state.mapHighlightPair = null;
      state.mapZoom = 1;
      updateStarMapOnly();
      return;
    }

    const mapModeBtn = event.target.closest('[data-map-mode]');
    if (mapModeBtn) {
      event.stopPropagation();
      state.mapMode = mapModeBtn.getAttribute('data-map-mode') || 'roots';
      state.mapZoom = 1;
      if (state.mapMode === 'words' && !state.mapSelectedWord) {
        state.mapSelectedWord = 'chief';
      }
      updateStarMapOnly();
      return;
    }

    const wordRelBtn = event.target.closest('[data-word-relation]');
    if (wordRelBtn) {
      event.stopPropagation();
      state.mapWordRelation = wordRelBtn.getAttribute('data-word-relation') || 'all';
      updateStarMapOnly();
      return;
    }

    const wordNodeEl = event.target.closest('[data-word-node]');
    if (wordNodeEl) {
      event.stopPropagation();
      state.mapSelectedWord = wordNodeEl.getAttribute('data-word-node') || null;
      updateStarMapOnly();
      return;
    }

    const satWordEl = event.target.closest('[data-map-sat-word]');
    if (satWordEl) {
      event.stopPropagation();
      state.mapSelectedWord = satWordEl.getAttribute('data-map-sat-word') || null;
      updateStarMapOnly();
      return;
    }

    const jumpWordEl = event.target.closest('[data-jump-word]');
    if (jumpWordEl) {
      event.stopPropagation();
      const targetWord = jumpWordEl.getAttribute('data-jump-word') || '';
      const targetSlug = jumpWordEl.getAttribute('data-jump-slug') || '';
      if (state.route.page === 'detail') {
        state.highlightWord = normalizeWord(targetWord);
        if (targetSlug && targetSlug !== state.route.slug) {
          navigate(`/roots/${targetSlug}`);
        } else {
          render();
          document
            .getElementById(`root-word-${normalizeWord(targetWord)}`)
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else {
        state.mapSelectedSlug = targetSlug;
        state.mapSelectedWord = targetWord;
        state.mapPieId = null;
        state.mapHighlightPair = null;
        pushMapHistory(targetSlug);
        updateStarMapOnly();
      }
      return;
    }

    const mapNode = event.target.closest('[data-map-node]');
    if (mapNode) {
      event.stopPropagation();
      const slug = mapNode.getAttribute('data-map-node') || '';
      const isSvgNode = mapNode.tagName.toLowerCase() === 'g';
      if (isSvgNode && state.mapSelectedSlug === slug && !state.mapSelectedWord) {
        state.highlightWord = null;
        navigate(`/roots/${slug}`);
        return;
      }
      state.mapSelectedSlug = slug;
      state.mapSelectedWord = null;
      state.mapPieId = null;
      state.mapHighlightPair = null;
      pushMapHistory(slug);
      updateStarMapOnly();
      return;
    }

    const mapDomainEl = event.target.closest('[data-map-domain]');
    if (mapDomainEl) {
      event.stopPropagation();
      const nextDomain = mapDomainEl.getAttribute('data-map-domain') || 'all';
      state.mapDomain =
        state.mapDomain === nextDomain && nextDomain !== 'all' ? 'all' : nextDomain;
      state.mapPieId = null;
      state.mapSelectedSlug = null;
      state.mapSelectedWord = null;
      state.mapHighlightPair = null;
      state.mapZoom = state.mapDomain === 'all' ? 1 : 1.45;
      updateStarMapOnly();
      return;
    }

    const mapRelEl = event.target.closest('[data-map-relation]');
    if (mapRelEl) {
      event.stopPropagation();
      state.mapRelation = mapRelEl.getAttribute('data-map-relation') || 'all';
      state.mapHighlightPair = null;
      updateStarMapOnly();
      return;
    }

    const featuredEl = event.target.closest('[data-featured-from]');
    if (featuredEl) {
      event.stopPropagation();
      const from = featuredEl.getAttribute('data-featured-from') || '';
      const to = featuredEl.getAttribute('data-featured-to') || '';
      state.mapMode = 'roots';
      state.mapDomain = 'all';
      state.mapRelation = 'all';
      state.mapPieId = null;
      state.mapSelectedSlug = from;
      state.mapSelectedWord = null;
      state.mapHighlightPair = { from, to };
      state.mapZoom = 1;
      pushMapHistory(from);
      updateStarMapOnly();
      return;
    }

    const edgeEl = event.target.closest('[data-edge-from]');
    if (edgeEl) {
      event.stopPropagation();
      const from = edgeEl.getAttribute('data-edge-from') || '';
      const to = edgeEl.getAttribute('data-edge-to') || '';
      state.mapSelectedSlug = from;
      state.mapSelectedWord = null;
      state.mapHighlightPair = { from, to };
      pushMapHistory(from);
      updateStarMapOnly();
      return;
    }

    const quickBtn = event.target.closest('[data-quick-word]');
    if (quickBtn) {
      handleLookup(quickBtn.getAttribute('data-quick-word') || '');
      return;
    }

    const phraseDomainBtn = event.target.closest('[data-phrase-domain]');
    if (phraseDomainBtn) {
      state.phraseDomain = phraseDomainBtn.getAttribute('data-phrase-domain') || 'all';
      render();
      return;
    }

    const listDomainBtn = event.target.closest('[data-list-domain]');
    if (listDomainBtn) {
      state.listDomain = listDomainBtn.getAttribute('data-list-domain') || 'all';
      render();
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

    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.getAttribute('data-action');
      if (action === 'clear-filter') {
        state.category = '全部';
        state.listDomain = 'all';
        state.filterQuery = '';
        render();
      } else if (action === 'load-more-families') {
        state.visibleLimit += 60;
        updateCatalogListOnly();
      } else if (action === 'load-all-families') {
        state.visibleLimit = state.families.length;
        updateCatalogListOnly();
      } else if (action === 'clear-phrase-filter') {
        state.phraseDomain = 'all';
        state.phraseQuery = '';
        render();
      } else if (action === 'clear-map-search') {
        state.mapSearch = '';
        updateStarMapOnly();
      } else if (action === 'reset-map-view') {
        state.mapDomain = 'all';
        state.mapRelation = 'all';
        state.mapWordRelation = 'all';
        state.mapPieId = null;
        state.mapSelectedSlug = null;
        state.mapSelectedWord = null;
        state.mapHighlightPair = null;
        state.mapSearch = '';
        state.mapZoom = 1;
        updateStarMapOnly();
      } else if (action === 'map-back') {
        if (state.mapHistory.length > 1) {
          state.mapHistory = state.mapHistory.slice(0, -1);
          state.mapSelectedSlug = state.mapHistory[state.mapHistory.length - 1];
          state.mapSelectedWord = null;
          state.mapPieId = null;
          state.mapHighlightPair = null;
          updateStarMapOnly();
        }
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
    for (const item of family.words || []) uniqueWords.add(normalizeWord(item.word));
    for (const ext of family.extendedWords || []) uniqueWords.add(normalizeWord(ext));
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
    state.membership = membership;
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
    const [rootsRes, atlasRes] = await Promise.all([
      fetch('./data/word-roots.json'),
      fetch('./data/atlas.json'),
    ]);
    if (!rootsRes.ok) throw new Error(`词源数据加载失败（HTTP ${rootsRes.status}）`);
    const families = await rootsRes.json();
    state.families = Array.isArray(families) ? families : [];
    if (atlasRes.ok) {
      state.atlas = await atlasRes.json();
      state.domainBySlug = new Map();
      for (const domain of state.atlas.domains || []) {
        for (const slug of domain.slugs || []) {
          state.domainBySlug.set(slug, domain);
        }
      }
    }
    state.loaded = true;
    const uniqueWords = buildWordIndex(state.families);
    state.coverage.familyCount = state.families.length;
    state.coverage.generatedWords = uniqueWords.size;
    state.coverage.coveredCatalogWords = uniqueWords.size;
    if (state.route.page === 'detail' && state.route.slug) {
      state.mapSelectedSlug = state.route.slug;
      pushMapHistory(state.route.slug);
    }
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
