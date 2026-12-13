import { escapeHtml, ICONS } from './icons.js';
import { lookupPhonetics, speakText } from './speech.js';
import {
  buildWordIndex,
  findSubConstellationForSlug,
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

function readInitialSidebarCollapsed() {
  try {
    const saved = localStorage.getItem('etyma.sidebar.collapsed');
    if (saved === '1') return true;
    if (saved === '0') return false;
  } catch {
    // ignore
  }
  return typeof window !== 'undefined' && window.innerWidth <= 960;
}

const state = {
  families: [],
  atlas: null,
  membership: null,
  wordStatus: null,
  wordSenses: {},
  wordIndex: new Map(),
  allCatalogWords: [],
  coreCatalogWords: [],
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
  sidebarCollapsed: readInitialSidebarCollapsed(),
  route: { page: 'atlas', slug: null },
  // Roots catalog filters
  category: '全部',
  listDomain: 'all',
  filterQuery: '',
  visibleLimit: 48,
  // Phrases filters
  phraseQuery: '',
  phraseDomain: 'all',
  // All words ledger filters
  wordsScope: 'core', // 'core' | 'all'
  wordsStatusFilter: 'all', // 'all' | 'in-map' | 'excluded' | 'pending' | specific reason code
  wordsLetter: 'ALL',
  wordsQuery: '',
  wordsPage: 1,
  // Quick lookup
  exploreInput: '',
  exploreError: '',
  highlightWord: null,
  // Star Map 4-Lens navigation & semantic zoom state
  mapMode: 'galaxy', // 'galaxy' | 'strata' | 'matrix' | 'words'
  mapDomain: 'all',
  mapSubId: null,
  mapSelectedSlug: null,
  mapSelectedWord: null,
  mapStrataId: 'strata-per',
  mapPrefixId: 're',
  mapWordRelation: 'all',
  mapSearch: '',
  mapHistory: [],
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
  if (path === '/' || path === '/atlas' || path === '/starmap' || path === '/index.html') {
    return { page: 'atlas', slug: null };
  }
  if (path === '/roots') {
    return { page: 'roots', slug: null };
  }
  if (path === '/words') {
    return { page: 'words', slug: null };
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
  if (typeof window !== 'undefined' && window.innerWidth <= 960) {
    state.sidebarCollapsed = true;
  }
  window.scrollTo(0, 0);
  updateDocumentTitle();
  render();
}

function updateDocumentTitle() {
  if (state.route.page === 'roots') {
    document.title = '全部词源家族 · Etyma';
  } else if (state.route.page === 'words') {
    document.title = '单词总表与覆盖状态 · Etyma';
  } else if (state.route.page === 'phrases') {
    document.title = '常用词源词组 · Etyma';
  } else if (state.route.page === 'detail') {
    const family = state.families.find((f) => f.slug === state.route.slug);
    document.title = family ? `${family.root} · ${family.title} · Etyma` : `${state.route.slug} · Etyma`;
  } else {
    document.title = 'Etyma · 英语词源关系星图';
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
  const hit = state.wordIndex.get(normalized);
  if (hit) return { family: hit.family, word: normalized };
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

function getWordStatusInfo(word) {
  const norm = normalizeWord(word);
  const hit = state.wordIndex.get(norm);
  if (hit) {
    return {
      status: 'in-map',
      code: 'in-map',
      badge: '已在星图',
      label: shortRootLabel(hit.family.root),
      family: hit.family,
      domain: state.domainBySlug.get(hit.family.slug),
      reason: `归属「${hit.family.root}（${hit.family.coreMeaning}）」词源家族`,
    };
  }
  const exCode = state.wordStatus?.exclusions?.[norm];
  if (exCode && state.wordStatus?.reasons?.[exCode]) {
    const r = state.wordStatus.reasons[exCode];
    return {
      status: 'excluded',
      code: exCode,
      badge: r.badge,
      label: r.label,
      family: null,
      domain: null,
      reason: r.reason,
    };
  }
  const pendingMeta = state.wordStatus?.reasons?.pending || {
    badge: '待处理',
    label: '待补充词源',
    reason: '具备真实历史词源，尚未在当前批次建族；后续可继续扩展纳入星图。',
  };
  return {
    status: 'pending',
    code: 'pending',
    badge: pendingMeta.badge,
    label: pendingMeta.label,
    family: null,
    domain: null,
    reason: pendingMeta.reason,
  };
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
    navigate('/roots');
    return;
  }
  // If it exists in catalog (either excluded or pending), jump right to All Words ledger to explain why!
  const norm = normalizeWord(raw);
  if (state.membership?.[norm]) {
    state.exploreError = '';
    state.exploreInput = '';
    state.wordsScope = state.membership[norm].includes('core') ? 'core' : 'all';
    state.wordsStatusFilter = 'all';
    state.wordsLetter = 'ALL';
    state.wordsQuery = norm;
    state.wordsPage = 1;
    navigate('/words');
    return;
  }
  state.exploreError = `未在当前 ${state.coverage.totalCatalogWords.toLocaleString()} 词库中找到 “${raw}”。`;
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

/* ============================================================================
   Collapsible Left Sidebar Navigation
   ============================================================================ */
function renderSidebar() {
  const page = state.route.page;
  const c = state.coverage;
  const phraseCount = getAllPhrases().length;
  const coreSum = state.wordStatus?.summary?.core;
  const coreExcl = coreSum
    ? coreSum.func + coreSum.abbrev + coreSum.onomat + coreSum.proper + coreSum.loan + coreSum.obscure
    : 0;
  const coreDone = (coreSum?.inMap || c.coveredCoreWords) + coreExcl;

  return `
    <aside class="etyma-sidebar ${state.sidebarCollapsed ? 'is-collapsed' : ''}" aria-label="主侧边导航">
      <div class="sidebar-top">
        <a href="#/" class="sidebar-brand">
          <span class="etyma-brand-mark">${ICONS.gitBranch}</span>
          <span class="sidebar-brand-text">
            <strong>etyma<span class="etyma-brand-dot">.</span></strong>
            <small>Visual Etymology Atlas</small>
          </span>
        </a>
        <button
          type="button"
          class="sidebar-toggle-btn"
          data-action="toggle-sidebar"
          aria-label="收起左侧导航"
          title="隐藏菜单"
        >
          ${ICONS.panelLeftClose}
        </button>
      </div>

      <nav class="sidebar-nav" aria-label="站点导航">
        <a href="#/" class="sidebar-link ${page === 'atlas' ? 'active' : ''}">
          ${ICONS.compass}
          <span>关系星图</span>
          <b>${state.families.length || 381}</b>
        </a>
        <a href="#/roots" class="sidebar-link ${page === 'roots' || page === 'detail' ? 'active' : ''}">
          ${ICONS.gitBranch}
          <span>词源家族</span>
          <b>${state.families.length || 381}</b>
        </a>
        <a href="#/words" class="sidebar-link ${page === 'words' ? 'active' : ''}">
          ${ICONS.list}
          <span>全部单词</span>
          <b>${c.totalCoreWords.toLocaleString()}</b>
        </a>
        <a href="#/phrases" class="sidebar-link ${page === 'phrases' ? 'active' : ''}">
          ${ICONS.quote}
          <span>常用词组</span>
          <b>${phraseCount}</b>
        </a>
      </nav>

      ${
        state.atlas
          ? `
        <div class="sidebar-section">
          <p class="sidebar-section-title">六大认知星域</p>
          <div class="sidebar-domains">
            ${state.atlas.domains
              .map(
                (d) => `
              <button
                type="button"
                class="sidebar-domain-btn ${page === 'atlas' && state.mapDomain === d.id ? 'is-active' : ''}"
                data-sidebar-domain="${escapeHtml(d.id)}"
              >
                <i style="background:${d.color}"></i>
                <span>${escapeHtml(d.name)}</span>
                <small>${d.slugs.length}</small>
              </button>`,
              )
              .join('')}
          </div>
        </div>`
          : ''
      }

      <div class="sidebar-coverage-card">
        <div class="sidebar-cov-row">
          <span>常见核心词入图</span>
          <strong>${c.coveredCoreWords.toLocaleString()} / ${c.totalCoreWords.toLocaleString()}</strong>
        </div>
        <div class="sidebar-cov-bar">
          <i class="cov-in" style="width:${((c.coveredCoreWords / Math.max(1, c.totalCoreWords)) * 100).toFixed(1)}%"></i>
          <i class="cov-ex" style="width:${((coreExcl / Math.max(1, c.totalCoreWords)) * 100).toFixed(1)}%"></i>
        </div>
        <small>
          入图 ${formatCoverageRatio(c.coveredCoreWords, c.totalCoreWords)} · 不适合入图 ${coreExcl} · 已说明 ${formatCoverageRatio(coreDone, c.totalCoreWords)}
        </small>
        <a href="#/words" class="sidebar-cov-link">查看未入图原因与待处理词 →</a>
      </div>
    </aside>

    ${
      !state.sidebarCollapsed
        ? `<div class="sidebar-backdrop" data-action="toggle-sidebar" aria-hidden="true"></div>`
        : ''
    }

    <button
      type="button"
      class="sidebar-floating-open ${state.sidebarCollapsed ? 'is-visible' : ''}"
      data-action="toggle-sidebar"
      aria-label="展开左侧导航菜单"
      title="展开菜单"
    >
      ${ICONS.panelLeftOpen}
      <span>菜单</span>
    </button>
  `;
}

function renderStarMapProps(fullView) {
  return {
    atlas: state.atlas,
    families: state.families,
    wordSenses: state.wordSenses,
    mode: state.mapMode,
    activeDomain: state.mapDomain,
    activeSubId: state.mapSubId,
    selectedSlug: state.mapSelectedSlug,
    selectedWord: state.mapSelectedWord,
    activeStrataId: state.mapStrataId,
    activePrefixId: state.mapPrefixId,
    activeWordRelation: state.mapWordRelation,
    mapSearch: state.mapSearch,
    mapHistory: state.mapHistory,
    fullView,
  };
}

/* ============================================================================
   Page 1 (Home): Single Deduplicated Interactive Constellation Star Map
   ============================================================================ */
function renderAtlasHomePage() {
  const c = state.coverage;
  const coreSum = state.wordStatus?.summary?.core;
  const coreExcl = coreSum
    ? coreSum.func + coreSum.abbrev + coreSum.onomat + coreSum.proper + coreSum.loan + coreSum.obscure
    : 0;
  const corePending = coreSum ? coreSum.pending : Math.max(0, c.totalCoreWords - c.coveredCoreWords);

  return `
    <div class="word-roots atlas-page">
      <div class="page-heading page-heading-compact">
        <p class="eyebrow">VISUAL ETYMOLOGY CONSTELLATION</p>
        <h1>英语词源关系星图</h1>
        <p>一张全景星空图把 <strong>${c.familyCount} 组词源</strong>、<strong>${c.generatedWords.toLocaleString()} 个常见同源词</strong> 与 <strong>${state.atlas?.links.length || 0} 条跨族血缘连线</strong> 连成完整网络。</p>
      </div>

      ${renderStarMap(renderStarMapProps(true))}

      <section class="roots-coverage-bar" aria-label="核心与全量词库覆盖台账">
        <div class="roots-coverage-main">
          <div class="roots-coverage-stat">
            <span class="roots-coverage-label">常见核心词（Core ${c.totalCoreWords.toLocaleString()}）台账进度</span>
            <div class="roots-coverage-numbers">
              <strong>${c.coveredCoreWords.toLocaleString()}</strong>
              <span>已在星图（${formatCoverageRatio(c.coveredCoreWords, c.totalCoreWords)}）</span>
              <b>不适合入图 ${coreExcl} · 待处理 ${corePending}</b>
            </div>
            <div class="roots-coverage-track is-segmented" aria-hidden="true">
              <i class="seg-in" style="width:${((c.coveredCoreWords / Math.max(1, c.totalCoreWords)) * 100).toFixed(2)}%"></i>
              <i class="seg-ex" style="width:${((coreExcl / Math.max(1, c.totalCoreWords)) * 100).toFixed(2)}%"></i>
            </div>
          </div>

          <div class="roots-coverage-meta">
            <div>
              <span>全量词库已入图</span>
              <strong>${c.coveredCatalogWords.toLocaleString()} / ${c.totalCatalogWords.toLocaleString()}（${formatCoverageRatio(c.coveredCatalogWords, c.totalCatalogWords)}）</strong>
            </div>
            <div>
              <span>常用词源词组</span>
              <strong>${getAllPhrases().length} 条地道搭配</strong>
            </div>
            <div>
              <span>完整单词审计</span>
              <a class="text-button" href="#/words">打开全部单词台账 ${ICONS.arrowRight}</a>
            </div>
          </div>
        </div>
      </section>

      ${renderDomainOverviewCards()}
    </div>
  `;
}

/* ============================================================================
   Page 2: Roots Family Directory (No duplicate Star Map!)
   ============================================================================ */
function renderRootsDirectoryPage() {
  const visibleFamilies = getVisibleFamilies();
  const c = state.coverage;

  return `
    <div class="word-roots">
      <div class="page-heading">
        <p class="eyebrow">CURATED ROOT FAMILIES</p>
        <h1>全部词源家族</h1>
        <p>共收录 <strong>${c.familyCount} 组词源家族</strong>（含 353 张逐词原创插画与 ${c.generatedWords.toLocaleString()} 个常见同源词），可按认知星域、语源或任意英文词快速检索。</p>
      </div>

      <section class="roots-explorer-hero">
        <div class="roots-explorer-copy">
          <span class="roots-hero-badge">
            ${ICONS.sparkles} 输入任意英文词或常用词组，直达它的词源家族或状态说明
          </span>
          <h2>想知道一个词的“老家”在哪？</h2>
          <p>
            试试输入 <strong>knowledge</strong>、<strong>president</strong>、<strong>believe</strong>、<strong>make sense</strong> 或 <strong>coffee</strong>（如暂未入图，将自动为你展示原因说明）。
          </p>
          <form class="roots-explore-form" id="explore-form">
            <label class="sr-only" for="root-explore-input">输入英文单词或常用词组查找词源</label>
            <input
              id="root-explore-input"
              value="${escapeHtml(state.exploreInput)}"
              placeholder="输入英文单词或词组，例如 knowledge、president、believe、coffee…"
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

/* ============================================================================
   Page 3: All Words Ledger (Common Core 3,328 vs Full 20,360 + Status & Reasons)
   ============================================================================ */
function getFilteredLedgerWords() {
  const pool = state.wordsScope === 'core' ? state.coreCatalogWords : state.allCatalogWords;
  const q = normalizeWord(state.wordsQuery);
  const letter = state.wordsLetter;
  const sf = state.wordsStatusFilter;

  const out = [];
  for (const word of pool) {
    if (letter !== 'ALL' && word[0]?.toUpperCase() !== letter) continue;
    const info = getWordStatusInfo(word);
    if (sf === 'in-map' && info.status !== 'in-map') continue;
    if (sf === 'excluded' && info.status !== 'excluded') continue;
    if (sf === 'pending' && info.status !== 'pending') continue;
    if (sf === 'multi-origin' && !state.wordSenses[word]?.multiOrigin) continue;
    if (
      sf !== 'all' &&
      sf !== 'in-map' &&
      sf !== 'excluded' &&
      sf !== 'pending' &&
      sf !== 'multi-origin' &&
      info.code !== sf
    ) {
      continue;
    }
    if (q) {
      const hay = `${word} ${info.label} ${info.reason}`.toLowerCase();
      if (!hay.includes(q)) continue;
    }
    out.push({ word, info, isCore: Boolean(state.membership?.[word]?.includes('core')) });
  }
  return out;
}

function renderWordsLedgerPage() {
  const sum =
    state.wordsScope === 'core'
      ? state.wordStatus?.summary?.core
      : state.wordStatus?.summary?.all;
  const totalPool =
    state.wordsScope === 'core' ? state.coreCatalogWords.length : state.allCatalogWords.length;
  const inMapCount = sum?.inMap || 0;
  const excludedCount = sum
    ? sum.func + sum.abbrev + sum.onomat + sum.proper + sum.loan + sum.obscure
    : 0;
  const pendingCount = sum?.pending || Math.max(0, totalPool - inMapCount - excludedCount);
  const reasons = state.wordStatus?.reasons || {};
  const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

  return `
    <div class="word-roots words-ledger-page">
      <div class="page-heading">
        <p class="eyebrow">COMPLETE VOCABULARY COVERAGE LEDGER</p>
        <h1>全部单词与星图覆盖台账</h1>
        <p>完整列出词库中每一个单词：已入星图的可一键定位词根，不适合入图的明确标注语言学原因，其余归入「待处理」清单，进度透明可查。</p>
      </div>

      <!-- Scope Switch: Common Core vs Full Catalog -->
      <div class="ledger-scope-row">
        <div class="ledger-scope-tabs" role="tablist" aria-label="切换常见词或全量词库">
          <button
            type="button"
            role="tab"
            aria-selected="${state.wordsScope === 'core' ? 'true' : 'false'}"
            class="${state.wordsScope === 'core' ? 'active' : ''}"
            data-words-scope="core"
          >常见核心词（${state.coreCatalogWords.length.toLocaleString()}）</button>
          <button
            type="button"
            role="tab"
            aria-selected="${state.wordsScope === 'all' ? 'true' : 'false'}"
            class="${state.wordsScope === 'all' ? 'active' : ''}"
            data-words-scope="all"
          >全量词库（${state.allCatalogWords.length.toLocaleString()}）</button>
        </div>

        <label class="roots-filter-box">
          ${ICONS.search}
          <input
            id="words-ledger-search"
            aria-label="搜索任意单词或未入图原因"
            placeholder="搜索单词、词根或原因（如 coffee、dog、click…）"
            value="${escapeHtml(state.wordsQuery)}"
          />
        </label>
      </div>

      <!-- 3-Part Coverage Breakdown Cards -->
      <div class="ledger-summary-grid">
        <button
          type="button"
          class="ledger-stat-card is-in ${state.wordsStatusFilter === 'in-map' ? 'is-selected' : ''}"
          data-words-status="in-map"
        >
          <span>已在星图</span>
          <strong>${inMapCount.toLocaleString()}</strong>
          <small>${formatCoverageRatio(inMapCount, totalPool)} · 点击筛选查看</small>
        </button>
        <button
          type="button"
          class="ledger-stat-card is-ex ${state.wordsStatusFilter === 'excluded' ? 'is-selected' : ''}"
          data-words-status="excluded"
        >
          <span>不适合入星图（已说明原因）</span>
          <strong>${excludedCount.toLocaleString()}</strong>
          <small>${formatCoverageRatio(excludedCount, totalPool)} · 功能词/缩写/拟声/外来借词等</small>
        </button>
        <button
          type="button"
          class="ledger-stat-card is-pending ${state.wordsStatusFilter === 'pending' ? 'is-selected' : ''}"
          data-words-status="pending"
        >
          <span>待补充词源（尚未处理）</span>
          <strong>${pendingCount.toLocaleString()}</strong>
          <small>${formatCoverageRatio(pendingCount, totalPool)} · 后续可继续建族扩充</small>
        </button>
        <button
          type="button"
          class="ledger-stat-card is-all ${state.wordsStatusFilter === 'all' ? 'is-selected' : ''}"
          data-words-status="all"
        >
          <span>当前词库总计</span>
          <strong>${totalPool.toLocaleString()}</strong>
          <small>已定性 ${formatCoverageRatio(inMapCount + excludedCount, totalPool)}</small>
        </button>
      </div>

      <!-- Fine-grained Exclusion Reason Filter Chips -->
      <div class="ledger-reason-bar" aria-label="按未入图原因或一词多源筛选">
        <span class="small muted">快捷筛选：</span>
        <button
          type="button"
          class="ledger-reason-chip is-multi-chip ${state.wordsStatusFilter === 'multi-origin' ? 'is-active' : ''}"
          data-words-status="multi-origin"
          title="展示不同历史来源碰巧同形的多源词（如 file / bank / case / bear / date / ring）"
        >
          ✦ 一词多源辨析（${Object.values(state.wordSenses).filter((e) => e.multiOrigin).length}）
        </button>
        ${['func', 'abbrev', 'onomat', 'proper', 'loan', 'obscure']
          .map((code) => {
            const meta = reasons[code];
            const cnt = sum?.[code] || 0;
            if (!meta) return '';
            return `
            <button
              type="button"
              class="ledger-reason-chip ${state.wordsStatusFilter === code ? 'is-active' : ''}"
              data-words-status="${code}"
              title="${escapeHtml(meta.reason)}"
            >
              ${escapeHtml(meta.label)}（${cnt}）
            </button>`;
          })
          .join('')}
      </div>

      <!-- A-Z Quick Index -->
      <div class="ledger-alpha-bar" role="navigation" aria-label="按首字母索引">
        ${letters
          .map(
            (ch) => `
          <button
            type="button"
            class="ledger-alpha-btn ${state.wordsLetter === ch ? 'is-active' : ''}"
            data-words-letter="${ch}"
          >${ch === 'ALL' ? '全部' : ch}</button>`,
          )
          .join('')}
      </div>

      ${renderWordsLedgerTable()}
    </div>
  `;
}

function renderWordsLedgerTable() {
  const PAGE_SIZE = 120;
  const rows = getFilteredLedgerWords();
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = Math.min(state.wordsPage, totalPages);
  const slice = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (!rows.length) {
    return `
      <div class="roots-empty" id="words-ledger-area">
        ${ICONS.bookMarked}
        <h2>当前筛选条件下没有匹配的单词</h2>
        <button type="button" class="button outline" data-action="clear-words-filter">重置筛选条件</button>
      </div>
    `;
  }

  return `
    <div id="words-ledger-area">
      <div class="ledger-meta-bar">
        <span>共匹配 <strong>${rows.length.toLocaleString()}</strong> 个单词（第 ${page} / ${totalPages} 页）</span>
        ${
          totalPages > 1
            ? `
          <div class="ledger-pager">
            <button type="button" class="button outline" data-words-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>上一页</button>
            <button type="button" class="button outline" data-words-page="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>下一页</button>
          </div>`
            : ''
        }
      </div>

      <div class="ledger-table-wrap">
        <table class="ledger-table">
          <thead>
            <tr>
              <th>单词</th>
              <th>词库层级</th>
              <th>星图状态</th>
              <th>归属词源 / 未入图原因说明</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${slice
              .map(({ word, info, isCore }) => {
                const statusClass =
                  info.status === 'in-map'
                    ? 'badge-in'
                    : info.status === 'excluded'
                      ? 'badge-ex'
                      : 'badge-pending';
                return `
                <tr>
                  <td class="ledger-word-cell">
                    <strong>${escapeHtml(word)}</strong>
                    <button
                      type="button"
                      class="ledger-speak-btn"
                      data-speak="${escapeHtml(word)}"
                      aria-label="朗读 ${escapeHtml(word)}"
                      title="浏览器朗读"
                    >${ICONS.volume}</button>
                  </td>
                  <td>
                    <span class="ledger-tier ${isCore ? 'is-core' : ''}">${isCore ? '常见核心词' : '全量扩展词'}</span>
                  </td>
                  <td>
                    <span class="ledger-status-badge ${statusClass}">${escapeHtml(info.badge)}</span>
                    ${
                      info.status !== 'in-map'
                        ? `<small class="ledger-sub-label">${escapeHtml(info.label)}</small>`
                        : ''
                    }
                  </td>
                  <td class="ledger-reason-cell">
                    ${
                      info.family
                        ? `
                      <div>
                        <span class="ledger-root-tag" style="--dom-color:${info.domain?.color || '#183d35'}">${escapeHtml(info.family.root)}</span>
                        ${escapeHtml(info.family.coreMeaning)}
                        ${
                          state.wordSenses[word]?.multiOrigin
                            ? `<span class="multi-origin-pill" title="该拼写来自多个独立历史词源">多源同形 (${state.wordSenses[word].origins.length} 源)</span>`
                            : ''
                        }
                      </div>
                      ${renderCompactLedgerSenses(word)}`
                        : escapeHtml(info.reason)
                    }
                  </td>
                  <td class="ledger-action-cell">
                    ${
                      info.family
                        ? `
                      <div class="ledger-action-links">
                        <a class="text-button" href="#/roots/${escapeHtml(info.family.slug)}">看词族</a>
                        <button
                          type="button"
                          class="text-button"
                          data-locate-word-slug="${escapeHtml(info.family.slug)}"
                          data-locate-word="${escapeHtml(word)}"
                        >星图定位</button>
                      </div>`
                        : `<span class="small muted">—</span>`
                    }
                  </td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>

      ${
        totalPages > 1
          ? `
        <div class="ledger-meta-bar bottom">
          <span>第 ${page} / ${totalPages} 页 · 每页 ${PAGE_SIZE} 词</span>
          <div class="ledger-pager">
            <button type="button" class="button outline" data-words-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>上一页</button>
            <button type="button" class="button outline" data-words-page="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>下一页</button>
          </div>
        </div>`
          : ''
      }
    </div>
  `;
}

/* ============================================================================
   Page 4: Common Phrases Page
   ============================================================================ */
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
      <div class="page-heading">
        <p class="eyebrow">EVERYDAY PHRASES & IDIOMS BY ROOT</p>
        <h1>常用词源词组</h1>
        <p>精选 <strong>${all.length} 条高频日常词组与习语</strong>——只聚焦最高频实用的地道表达，拆解它们背后的词根画面，整串搭配一眼记牢。</p>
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
        <span class="small muted">从身体器官到宇宙秩序，点击任意星辰进入对应词源图解</span>
      </div>
      <div class="domain-atlas-grid">
        ${state.atlas.domains
          .map((d) => {
            const items = d.slugs.map((s) => familyBySlug.get(s)).filter(Boolean);
            const wordTotal = items.reduce((sum, f) => sum + getFamilyTotalWordCount(f), 0);
            const topItems = [...items]
              .sort((a, b) => getFamilyTotalWordCount(b) - getFamilyTotalWordCount(a))
              .slice(0, 14);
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
                ${topItems
                  .map(
                    (f) => `
                  <a href="#/roots/${escapeHtml(f.slug)}" class="domain-atlas-chip">
                    <strong>${escapeHtml(shortRootLabel(f.root))}</strong>
                    <span>${escapeHtml(f.coreMeaning.split('（')[0])}</span>
                  </a>`,
                  )
                  .join('')}
                ${
                  items.length > topItems.length
                    ? `<button type="button" class="domain-atlas-chip is-more" data-open-domain-roots="${escapeHtml(d.id)}">查看全部 ${items.length} 组 →</button>`
                    : ''
                }
              </div>
            </article>`;
          })
          .join('')}
      </div>
    </section>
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

function renderCompactLedgerSenses(word) {
  const entry = state.wordSenses[normalizeWord(word)];
  if (!entry || !entry.origins?.length) return '';
  if (entry.multiOrigin) {
    return `
      <div class="ledger-senses-list">
        ${entry.origins
          .map(
            (o, idx) => `
          <div class="ledger-sense-row">
            <b>源 ${idx + 1}</b>
            <em>${escapeHtml(o.root)}</em>
            <span>→ ${escapeHtml(o.senses.map((s) => s.meaning).join('；'))}</span>
          </div>`,
          )
          .join('')}
      </div>
    `;
  }
  const primary = entry.origins[0];
  return `<div class="ledger-sense-single">常见义：${escapeHtml(primary.senses.map((s) => s.meaning).join('；'))}</div>`;
}

function renderOriginGroupedSenses(item, family) {
  const lw = normalizeWord(item.word);
  const entry = item.origins
    ? { multiOrigin: Boolean(item.multiOrigin), origins: item.origins }
    : state.wordSenses[lw];

  if (entry && entry.origins?.length) {
    return `
      <div class="origin-senses-panel ${entry.multiOrigin ? 'is-multi-origin' : ''}">
        <div class="origin-senses-header">
          <span>${
            entry.multiOrigin
              ? `✦ 一词多源辨析（共 ${entry.origins.length} 个独立词源）`
              : '✦ 同源多义脉络（按本源引申归类）'
          }</span>
        </div>
        <div class="origin-groups">
          ${entry.origins
            .map(
              (orig, idx) => `
            <div class="origin-group ${orig.slug === family.slug ? 'is-current-root' : orig.slug ? 'is-other-root' : 'is-unlinked-root'}">
              <div class="origin-group-head">
                <span class="origin-index">${entry.multiOrigin ? `词源 ${idx + 1}` : '本源'}</span>
                <strong>${escapeHtml(orig.root)}</strong>
                ${
                  orig.slug && orig.slug !== family.slug
                    ? `<a class="origin-jump-link" href="#/roots/${escapeHtml(orig.slug)}">前往该词族 →</a>`
                    : ''
                }
              </div>
              <ul class="origin-sense-items">
                ${orig.senses
                  .map(
                    (s) => `
                  <li>
                    <b>${escapeHtml(s.meaning)}</b>
                    <span>${escapeHtml(s.path)}</span>
                  </li>`,
                  )
                  .join('')}
              </ul>
            </div>`,
            )
            .join('')}
        </div>
      </div>
    `;
  }

  return `
    <p class="root-word-meaning">${escapeHtml(item.meaning)}</p>
    <div class="root-literal-box">
      <span>同源构词拆解</span>
      <strong>${escapeHtml(item.literal)}</strong>
    </div>
  `;
}

function renderWordCardLinks(word, currentSlug) {
  if (!state.atlas?.wordLinks) return '';
  const links = getWordLinksForWord(state.atlas, word);
  if (!links.length) return '';
  return `
    <div class="word-card-links">
      <span class="word-card-links-label">${ICONS.link} 词间溯源关联</span>
      <div class="word-card-links-chips">
        ${links
          .map((l) => {
            const info = state.wordIndex.get(normalizeWord(l.otherWord));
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
        <span class="small muted">点按任意单词即可听美式朗读 · 带星标为常见核心词</span>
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
        <button type="button" class="text-button back-link" data-nav="/roots">
          ${ICONS.arrowLeft} 返回词源家族
        </button>
        <div class="page-heading">
          <h1>暂时找不到这个词源家族</h1>
          <p>你可以返回词源家族列表浏览全部 ${state.families.length} 组词源家族。</p>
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
        <button type="button" class="text-button back-link" data-nav="/roots">
          ${ICONS.arrowLeft} 返回全部词源家族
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

                  ${renderOriginGroupedSenses(item, family)}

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
      <button type="button" class="button primary" data-nav="/">返回关系星图</button>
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
  if (state.route.page === 'roots') return renderRootsDirectoryPage();
  if (state.route.page === 'words') return renderWordsLedgerPage();
  if (state.route.page === 'phrases') return renderPhrasesPage();
  if (state.route.page === 'detail') return renderDetail(state.route.slug);
  if (state.route.page === 'not-found') return renderNotFound();
  return renderAtlasHomePage();
}

function render() {
  const root = document.getElementById('root');
  if (!root) return;
  root.innerHTML = `
    <div class="etyma-layout ${state.sidebarCollapsed ? 'sidebar-collapsed' : ''}">
      ${renderSidebar()}
      <div class="etyma-content-shell">
        <main class="etyma-main" id="main">
          ${renderMain()}
        </main>
        <footer class="etyma-footer">
          <p>Etyma · Visual English Etymology Constellation · 零构建原生静态站点</p>
        </footer>
      </div>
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
  obs.outerHTML = renderStarMap(renderStarMapProps(true));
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

function updateWordsLedgerOnly() {
  const area = document.getElementById('words-ledger-area');
  if (!area) {
    render();
    return;
  }
  area.outerHTML = renderWordsLedgerTable();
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
    } else if (target.id === 'words-ledger-search') {
      state.wordsQuery = target.value;
      state.wordsPage = 1;
      updateWordsLedgerOnly();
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
      '[data-enter-sub], [data-map-node], [data-map-sat-word], [data-word-node], [data-focus-word], [data-open-family]',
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

    const sidebarDomainBtn = event.target.closest('[data-sidebar-domain]');
    if (sidebarDomainBtn) {
      event.stopPropagation();
      const domId = sidebarDomainBtn.getAttribute('data-sidebar-domain') || 'all';
      state.mapMode = 'galaxy';
      state.mapDomain = domId;
      state.mapSubId = null;
      state.mapSelectedSlug = null;
      state.mapSelectedWord = null;
      navigate('/');
      return;
    }

    const openDomainRootsBtn = event.target.closest('[data-open-domain-roots]');
    if (openDomainRootsBtn) {
      event.stopPropagation();
      state.listDomain = openDomainRootsBtn.getAttribute('data-open-domain-roots') || 'all';
      state.category = '全部';
      state.filterQuery = '';
      navigate('/roots');
      return;
    }

    const locateWordBtn = event.target.closest('[data-locate-word-slug]');
    if (locateWordBtn) {
      event.stopPropagation();
      const slug = locateWordBtn.getAttribute('data-locate-word-slug') || '';
      const word = locateWordBtn.getAttribute('data-locate-word') || null;
      const loc = findSubConstellationForSlug(state.atlas, slug);
      state.mapMode = 'galaxy';
      state.mapDomain = loc?.domain.id || 'all';
      state.mapSubId = loc?.sub.id || null;
      state.mapSelectedSlug = slug;
      state.mapSelectedWord = word;
      pushMapHistory(slug);
      navigate('/');
      return;
    }

    const openAtlasBtn = event.target.closest('[data-open-in-atlas]');
    if (openAtlasBtn) {
      event.stopPropagation();
      const targetSlug = openAtlasBtn.getAttribute('data-open-in-atlas') || '';
      const loc = findSubConstellationForSlug(state.atlas, targetSlug);
      state.mapMode = 'galaxy';
      state.mapDomain = loc?.domain.id || 'all';
      state.mapSubId = loc?.sub.id || null;
      state.mapSelectedSlug = targetSlug;
      state.mapSelectedWord = null;
      pushMapHistory(targetSlug);
      navigate('/');
      return;
    }

    // All Words Ledger controls
    const scopeBtn = event.target.closest('[data-words-scope]');
    if (scopeBtn) {
      state.wordsScope = scopeBtn.getAttribute('data-words-scope') || 'core';
      state.wordsPage = 1;
      render();
      return;
    }

    const statusBtn = event.target.closest('[data-words-status]');
    if (statusBtn) {
      const next = statusBtn.getAttribute('data-words-status') || 'all';
      state.wordsStatusFilter = state.wordsStatusFilter === next && next !== 'all' ? 'all' : next;
      state.wordsPage = 1;
      render();
      return;
    }

    const letterBtn = event.target.closest('[data-words-letter]');
    if (letterBtn) {
      state.wordsLetter = letterBtn.getAttribute('data-words-letter') || 'ALL';
      state.wordsPage = 1;
      render();
      return;
    }

    const pageBtn = event.target.closest('[data-words-page]');
    if (pageBtn && !pageBtn.disabled) {
      state.wordsPage = Math.max(1, Number(pageBtn.getAttribute('data-words-page')) || 1);
      updateWordsLedgerOnly();
      document.getElementById('words-ledger-area')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    // Star Map 4-Lens & Semantic Zoom Controls
    const enterSubBtn = event.target.closest('[data-enter-sub]');
    if (enterSubBtn) {
      event.stopPropagation();
      const subId = enterSubBtn.getAttribute('data-enter-sub') || null;
      state.mapMode = 'galaxy';
      state.mapSubId = subId;
      for (const d of state.atlas?.domains || []) {
        const sc = (d.subConstellations || []).find((x) => x.id === subId);
        if (sc) {
          state.mapDomain = d.id;
          state.mapSelectedSlug = sc.slugs[0] || null;
          state.mapSelectedWord = null;
          if (state.mapSelectedSlug) pushMapHistory(state.mapSelectedSlug);
          break;
        }
      }
      updateStarMapOnly();
      return;
    }

    const strataBtn = event.target.closest('[data-strata-id]');
    if (strataBtn) {
      event.stopPropagation();
      state.mapStrataId = strataBtn.getAttribute('data-strata-id') || 'strata-per';
      updateStarMapOnly();
      return;
    }

    const matrixPrefBtn = event.target.closest('[data-matrix-prefix]');
    if (matrixPrefBtn) {
      event.stopPropagation();
      state.mapPrefixId = matrixPrefBtn.getAttribute('data-matrix-prefix') || 're';
      updateStarMapOnly();
      return;
    }

    const jumpStarBtn = event.target.closest('[data-jump-star-slug]');
    if (jumpStarBtn) {
      event.stopPropagation();
      const slug = jumpStarBtn.getAttribute('data-jump-star-slug') || '';
      const word = jumpStarBtn.getAttribute('data-jump-star-word') || null;
      const loc = findSubConstellationForSlug(state.atlas, slug);
      state.mapMode = 'galaxy';
      state.mapDomain = loc?.domain.id || 'all';
      state.mapSubId = loc?.sub.id || null;
      state.mapSelectedSlug = slug;
      state.mapSelectedWord = word || null;
      state.mapSearch = '';
      pushMapHistory(slug);
      updateStarMapOnly();
      return;
    }

    const mapModeBtn = event.target.closest('[data-map-mode]');
    if (mapModeBtn) {
      event.stopPropagation();
      state.mapMode = mapModeBtn.getAttribute('data-map-mode') || 'galaxy';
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
        const loc = findSubConstellationForSlug(state.atlas, targetSlug);
        state.mapMode = 'galaxy';
        state.mapDomain = loc?.domain.id || 'all';
        state.mapSubId = loc?.sub.id || null;
        state.mapSelectedSlug = targetSlug;
        state.mapSelectedWord = targetWord;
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
      const loc = findSubConstellationForSlug(state.atlas, slug);
      if (loc) {
        state.mapDomain = loc.domain.id;
        state.mapSubId = loc.sub.id;
      }
      state.mapSelectedSlug = slug;
      state.mapSelectedWord = null;
      pushMapHistory(slug);
      updateStarMapOnly();
      return;
    }

    const mapDomainEl = event.target.closest('[data-map-domain]');
    if (mapDomainEl) {
      event.stopPropagation();
      const nextDomain = mapDomainEl.getAttribute('data-map-domain') || 'all';
      state.mapMode = 'galaxy';
      state.mapDomain =
        state.mapDomain === nextDomain && nextDomain !== 'all' ? 'all' : nextDomain;
      state.mapSubId = null;
      state.mapSelectedSlug = null;
      state.mapSelectedWord = null;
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
      if (action === 'toggle-sidebar') {
        state.sidebarCollapsed = !state.sidebarCollapsed;
        try {
          localStorage.setItem('etyma.sidebar.collapsed', state.sidebarCollapsed ? '1' : '0');
        } catch {
          // ignore
        }
        render();
      } else if (action === 'clear-filter') {
        state.category = '全部';
        state.listDomain = 'all';
        state.filterQuery = '';
        render();
      } else if (action === 'clear-words-filter') {
        state.wordsStatusFilter = 'all';
        state.wordsLetter = 'ALL';
        state.wordsQuery = '';
        state.wordsPage = 1;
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
      } else if (action === 'exit-sub') {
        state.mapSubId = null;
        state.mapSelectedSlug = null;
        state.mapSelectedWord = null;
        updateStarMapOnly();
      } else if (action === 'clear-map-search') {
        state.mapSearch = '';
        updateStarMapOnly();
      } else if (action === 'reset-map-view') {
        state.mapDomain = 'all';
        state.mapSubId = null;
        state.mapWordRelation = 'all';
        state.mapSelectedSlug = null;
        state.mapSelectedWord = null;
        state.mapSearch = '';
        updateStarMapOnly();
      } else if (action === 'map-back') {
        if (state.mapHistory.length > 1) {
          state.mapHistory = state.mapHistory.slice(0, -1);
          const prevSlug = state.mapHistory[state.mapHistory.length - 1];
          const loc = findSubConstellationForSlug(state.atlas, prevSlug);
          state.mapMode = 'galaxy';
          state.mapDomain = loc?.domain.id || 'all';
          state.mapSubId = loc?.sub.id || null;
          state.mapSelectedSlug = prevSlug;
          state.mapSelectedWord = null;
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

async function boot() {
  bindEvents();
  state.route = parseRouteFromHash();
  window.addEventListener('hashchange', syncRoute);
  render();

  try {
    const [rootsRes, atlasRes, statusRes, memberRes, sensesRes] = await Promise.all([
      fetch('./data/word-roots.json'),
      fetch('./data/atlas.json'),
      fetch('./data/word-status.json'),
      fetch('./data/membership.json'),
      fetch('./data/word-senses.json'),
    ]);
    if (!rootsRes.ok) throw new Error(`词源数据加载失败（HTTP ${rootsRes.status}）`);
    const families = await rootsRes.json();
    state.families = Array.isArray(families) ? families : [];
    state.wordIndex = buildWordIndex(state.families);

    if (sensesRes.ok) {
      state.wordSenses = await sensesRes.json();
    }

    if (atlasRes.ok) {
      state.atlas = await atlasRes.json();
      state.domainBySlug = new Map();
      for (const domain of state.atlas.domains || []) {
        for (const slug of domain.slugs || []) {
          state.domainBySlug.set(slug, domain);
        }
      }
    }
    if (statusRes.ok) {
      state.wordStatus = await statusRes.json();
    }
    if (memberRes.ok) {
      const membership = await memberRes.json();
      state.membership = membership;
      const keys = Object.keys(membership).sort();
      state.allCatalogWords = keys;
      state.coreCatalogWords = keys.filter((k) => membership[k]?.includes('core'));

      let coveredCatalogWords = 0;
      let coveredCoreWords = 0;
      for (const word of state.wordIndex.keys()) {
        const decks = membership[word];
        if (decks) {
          coveredCatalogWords += 1;
          if (decks.includes('core')) coveredCoreWords += 1;
        }
      }
      state.coverage = {
        familyCount: state.families.length,
        generatedWords: state.wordIndex.size,
        coveredCatalogWords,
        totalCatalogWords: keys.length,
        coveredCoreWords,
        totalCoreWords: state.coreCatalogWords.length,
      };
    } else {
      state.coverage.familyCount = state.families.length;
      state.coverage.generatedWords = state.wordIndex.size;
      state.coverage.coveredCatalogWords = state.wordIndex.size;
    }

    state.loaded = true;
    if (state.route.page === 'detail' && state.route.slug) {
      state.mapSelectedSlug = state.route.slug;
      pushMapHistory(state.route.slug);
    }
    updateDocumentTitle();
    render();
  } catch (error) {
    state.loaded = true;
    state.loadError = error instanceof Error ? error.message : '词源数据加载失败，请刷新重试。';
    render();
  }
}

void boot();
