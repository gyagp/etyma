import { escapeHtml, ICONS } from './icons.js';

const VIEW_W = 1180;
const VIEW_H = 740;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2 + 6;

const DOMAIN_RX = 370;
const DOMAIN_RY = 224;

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function normWord(w) {
  return String(w || '')
    .trim()
    .toLowerCase();
}

export function shortRootLabel(root) {
  return String(root || '')
    .split('/')[0]
    .replace(/\(.*?\)/g, '')
    .trim();
}

export function getFamilyTotalWordCount(family) {
  return (family.words?.length || 0) + (family.extendedWords?.length || 0);
}

function buildStarfield(count, w, h, seedInit) {
  let seed = seedInit;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const stars = [];
  for (let i = 0; i < count; i++) {
    const x = Math.round(next() * w * 10) / 10;
    const y = Math.round(next() * h * 10) / 10;
    const r = (0.55 + next() * 1.35).toFixed(2);
    const o = (0.14 + next() * 0.52).toFixed(2);
    const delay = (next() * 5).toFixed(2);
    stars.push({ x, y, r, o, delay, twinkle: i % 4 === 0 });
  }
  return stars;
}

const STARFIELD = buildStarfield(120, VIEW_W, VIEW_H, 42071);
const STRATA_STARS = buildStarfield(90, 1080, 720, 61027);
const WORD_STARFIELD = buildStarfield(95, 1180, 740, 91307);
const FAMILY_STARFIELD = buildStarfield(75, 1080, 580, 77123);

export function buildWordIndex(families) {
  const map = new Map();
  for (const family of families) {
    for (const item of family.words || []) {
      map.set(normWord(item.word), { family, item, featured: true });
    }
    for (const ext of family.extendedWords || []) {
      const k = normWord(ext);
      if (!map.has(k)) {
        map.set(k, {
          family,
          featured: false,
          item: {
            word: ext,
            partOfSpeech: '同源衍生',
            meaning: `源自 ${shortRootLabel(family.root)}（${family.coreMeaning.split('（')[0]}）`,
            literal: `${shortRootLabel(family.root)} → ${family.coreMeaning}`,
            branch: '同源家族',
            connection: `属于「${family.root}」词族的高频同源成员，共享「${family.coreImage}」的底层画面。`,
            imageUrl: family.words?.[0]?.imageUrl || '',
          },
        });
      }
    }
  }
  return map;
}

export function getWordLinksForWord(atlas, word) {
  if (!atlas?.wordLinks || !word) return [];
  const key = normWord(word);
  return atlas.wordLinks
    .filter((l) => normWord(l.from) === key || normWord(l.to) === key)
    .map((l) => ({
      ...l,
      otherWord: normWord(l.from) === key ? l.to : l.from,
    }));
}

export function getWordLinksForFamily(atlas, family) {
  if (!atlas?.wordLinks || !family) return [];
  const set = new Set([
    ...(family.words || []).map((w) => normWord(w.word)),
    ...(family.extendedWords || []).map((w) => normWord(w)),
  ]);
  return atlas.wordLinks.filter(
    (l) => set.has(normWord(l.from)) || set.has(normWord(l.to)),
  );
}

export function getLinksForSlug(atlas, slug) {
  if (!atlas || !slug) return [];
  return atlas.links
    .filter((l) => l.from === slug || l.to === slug)
    .map((l) => ({
      ...l,
      otherSlug: l.from === slug ? l.to : l.from,
    }));
}

export function findSubConstellationForSlug(atlas, slug) {
  if (!atlas || !slug) return null;
  for (const d of atlas.domains || []) {
    for (const sc of d.subConstellations || []) {
      if (sc.slugs.includes(slug)) return { domain: d, sub: sc };
    }
  }
  return null;
}

// Legacy-compatible layout helper (used for verification & domainBySlug lookup)
export function computeAtlasLayout(atlas, families) {
  const familyBySlug = new Map(families.map((f) => [f.slug, f]));
  const domainBySlug = new Map();
  const nodes = new Map();
  for (const d of atlas.domains || []) {
    for (const s of d.slugs || []) {
      const f = familyBySlug.get(s);
      if (!f) continue;
      domainBySlug.set(s, d);
      nodes.set(s, { slug: s, family: f, domain: d, wordTotal: getFamilyTotalWordCount(f) });
    }
  }
  return { domainCenters: atlas.domains, nodes, domainBySlug };
}

function linkCurvePath(a, b, cx = CX, cy = CY) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const pull = Math.min(0.28, 95 / (dist + 180));
  const qx = mx + (cx - mx) * pull;
  const qy = my + (cy - my) * pull;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

/* ============================================================================
   Unified, Uncluttered 4-Lens Observatory:
   1. 'galaxy'  -> Semantic Zoom (24 Sub-Constellations -> 12-26 Roots -> Word Satellites)
   2. 'strata'  -> Historical Time Astrolabe (PIE -> Germanic/Norse -> Latin/French -> Greek)
   3. 'matrix'  -> Prefix × Root Combinatorial Star Matrix (12 Super-Prefixes × 16 Core Roots)
   4. 'words'   -> Word-to-Word Relationship Web (Doublets / Cross-Root Compounds / Semantic Shifts)
   ============================================================================ */
export function renderStarMap({
  atlas,
  families,
  wordSenses = {},
  mode = 'galaxy',
  activeDomain = 'all',
  activeSubId = null,
  selectedSlug = null,
  selectedWord = null,
  activeStrataId = null,
  activePrefixId = 're',
  activeWordRelation = 'all',
  mapSearch = '',
  mapHistory = [],
  fullView = true,
}) {
  if (!atlas || !families.length) return '';

  const wordIndex = buildWordIndex(families);
  const totalWords = wordIndex.size;

  // Quick-jump live search suggestions inside the Star Map HUD
  const q = normWord(mapSearch);
  const searchMatches = [];
  if (q.length >= 2) {
    const exactHit = wordIndex.get(q);
    if (exactHit) {
      searchMatches.push({
        word: exactHit.item.word,
        slug: exactHit.family.slug,
        root: shortRootLabel(exactHit.family.root),
        meaning: exactHit.family.coreMeaning.split('（')[0],
      });
    }
    for (const f of families) {
      if (searchMatches.length >= 7) break;
      if (searchMatches.some((m) => m.slug === f.slug)) continue;
      const hay = [
        f.root,
        f.title,
        f.coreMeaning,
        ...(f.words || []).map((w) => w.word),
        ...(f.extendedWords || []),
      ]
        .join(' ')
        .toLowerCase();
      if (hay.includes(q)) {
        const mw =
          (f.words || []).find((w) => normWord(w.word).includes(q))?.word ||
          (f.extendedWords || []).find((w) => normWord(w).includes(q)) ||
          f.words?.[0]?.word ||
          '';
        searchMatches.push({
          word: mw,
          slug: f.slug,
          root: shortRootLabel(f.root),
          meaning: f.coreMeaning.split('（')[0],
        });
      }
    }
  }

  // Locate current breadcrumb context in galaxy mode
  const familyBySlug = new Map(families.map((f) => [f.slug, f]));
  const selectedFamily = selectedSlug ? familyBySlug.get(selectedSlug) : null;
  let currentSub = null;
  let currentDomain = null;
  if (activeSubId) {
    for (const d of atlas.domains) {
      const found = (d.subConstellations || []).find((sc) => sc.id === activeSubId);
      if (found) {
        currentSub = found;
        currentDomain = d;
        break;
      }
    }
  } else if (activeDomain !== 'all') {
    currentDomain = atlas.domains.find((d) => d.id === activeDomain) || null;
  }

  return `
    <section class="starmap-observatory ${fullView ? 'is-full' : ''}" aria-label="英语词源关系星图观测台">
      <!-- Clean Top Header: Only 4 Projection Lenses (No Clutter!) -->
      <div class="starmap-top">
        <div class="starmap-title-block">
          <div class="starmap-kicker-row">
            <span class="starmap-kicker">
              ${ICONS.compass} ${families.length} 词源 · ${totalWords.toLocaleString()} 同源词 · 4 种视图投影
            </span>
          </div>
          <h2>${
            mode === 'strata'
              ? '历史年代星盘：一颗古印欧种子怎样跨越五千年'
              : mode === 'matrix'
                ? '前缀 × 词根 构词星盘：横纵打通高频大词'
                : mode === 'words'
                  ? '单词关系网：双生同源、跨族拼合与意象反转'
                  : currentSub
                    ? `${currentSub.name} · 星座内部星图（${currentSub.slugs.length} 词源）`
                    : '银河星域总览：6 大星域 · 24 座清爽星座'
          }</h2>
        </div>

        <div class="starmap-lens-tabs" role="tablist" aria-label="切换星图观察视角">
          <button
            type="button"
            role="tab"
            aria-selected="${mode === 'galaxy' ? 'true' : 'false'}"
            class="starmap-lens-btn ${mode === 'galaxy' ? 'is-active' : ''}"
            data-map-mode="galaxy"
          >
            <strong>星域缩放</strong>
            <span>24 座星座</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="${mode === 'strata' ? 'true' : 'false'}"
            class="starmap-lens-btn ${mode === 'strata' ? 'is-active' : ''}"
            data-map-mode="strata"
          >
            <strong>历史星盘</strong>
            <span>PIE → 现代</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="${mode === 'matrix' ? 'true' : 'false'}"
            class="starmap-lens-btn ${mode === 'matrix' ? 'is-active' : ''}"
            data-map-mode="matrix"
          >
            <strong>构词矩阵</strong>
            <span>前缀 × 词根</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="${mode === 'words' ? 'true' : 'false'}"
            class="starmap-lens-btn ${mode === 'words' ? 'is-active' : ''}"
            data-map-mode="words"
          >
            <strong>单词词桥</strong>
            <span>${atlas.wordLinks?.length || 0} 对</span>
          </button>
        </div>
      </div>

      <!-- Single Slim Navigation Bar: Search + Breadcrumb + Back/Reset -->
      <div class="starmap-nav-hud" aria-label="星图导航栏">
        <div class="starmap-nav-search-wrap">
          <label class="starmap-nav-search">
            ${ICONS.search}
            <input
              id="starmap-jump-input"
              value="${escapeHtml(mapSearch)}"
              placeholder="输入任意词直接飞入所属星座（如 muscle、knowledge、money、transport…）"
              autocomplete="off"
              spellcheck="false"
            />
            ${
              mapSearch
                ? `<button type="button" class="starmap-clear-search" data-action="clear-map-search" aria-label="清空">×</button>`
                : ''
            }
          </label>
          ${
            searchMatches.length
              ? `
            <div class="starmap-jump-results" role="listbox">
              ${searchMatches
                .map(
                  (m) => `
                <button
                  type="button"
                  class="starmap-jump-item"
                  data-jump-star-slug="${escapeHtml(m.slug)}"
                  data-jump-star-word="${escapeHtml(m.word)}"
                >
                  <strong>${escapeHtml(m.word)}</strong>
                  <span>→ ${escapeHtml(m.root)}（${escapeHtml(m.meaning)}）</span>
                </button>`,
                )
                .join('')}
            </div>`
              : q.length >= 2
                ? `<div class="starmap-jump-results"><span class="starmap-jump-empty">未在星图找到 “${escapeHtml(mapSearch)}”，可去左侧「全部单词」查看原因</span></div>`
                : ''
          }
        </div>

        <nav class="starmap-breadcrumb" aria-label="当前星图层级">
          ${
            mode === 'galaxy'
              ? `
            <button type="button" class="crumb-btn ${!currentSub && !currentDomain ? 'is-current' : ''}" data-action="reset-map-view">
              全银河（24 星座）
            </button>
            ${
              currentDomain
                ? `<i>›</i><button type="button" class="crumb-btn ${!currentSub ? 'is-current' : ''}" data-map-domain="${escapeHtml(currentDomain.id)}">${escapeHtml(currentDomain.name)}</button>`
                : ''
            }
            ${
              currentSub
                ? `<i>›</i><button type="button" class="crumb-btn ${!selectedFamily ? 'is-current' : ''}" data-enter-sub="${escapeHtml(currentSub.id)}">${escapeHtml(currentSub.name)}</button>`
                : ''
            }
            ${
              selectedFamily
                ? `<i>›</i><span class="crumb-active">${escapeHtml(shortRootLabel(selectedFamily.root))}${selectedWord ? ` · ${escapeHtml(selectedWord)}` : ''}</span>`
                : ''
            }`
              : mode === 'strata'
                ? `<span class="crumb-active">同心圆历史星盘 · 5,000 年语音分叉</span>`
                : mode === 'matrix'
                  ? `<span class="crumb-active">构词星盘 · 12 超级前缀 × 16 核心拉丁词根</span>`
                  : `<span class="crumb-active">单词关系星网 · 双生同源 × 跨族拼合 × 意象跳变</span>`
          }
        </nav>

        <div class="starmap-zoom-controls">
          ${
            mode === 'galaxy' && currentSub
              ? `<button type="button" class="starmap-hud-btn is-accent" data-action="exit-sub">↑ 返回全银河</button>`
              : ''
          }
          ${
            mapHistory.length > 1 && mode === 'galaxy'
              ? `<button type="button" class="starmap-hud-btn" data-action="map-back">← 上一颗星</button>`
              : ''
          }
          <button type="button" class="starmap-hud-btn" data-action="reset-map-view">${ICONS.maximize} 重置</button>
        </div>
      </div>

      <!-- Active Lens Canvas -->
      ${
        mode === 'strata'
          ? renderHistoricalStrataLens({ atlas, families, wordIndex, activeStrataId })
          : mode === 'matrix'
            ? renderPrefixMatrixLens({ atlas, families, activePrefixId })
            : mode === 'words'
              ? renderWordNetworkBody({ atlas, families, selectedWord, activeWordRelation })
              : currentSub
                ? renderSubConstellationZoom({
                    atlas,
                    families,
                    wordSenses,
                    wordIndex,
                    domain: currentDomain,
                    sub: currentSub,
                    selectedSlug,
                    selectedWord,
                  })
                : renderMacroGalaxyOverview({
                    atlas,
                    families,
                    activeDomain,
                  })
      }
    </section>
  `;
}

/* ============================================================================
   LENS 1A: Macro Galaxy Overview (ONLY 24 clean Sub-Constellation Orbs!)
   Zero visual clutter: 6 glowing domain nebulae + 24 clearly labeled orbs.
   ============================================================================ */
function renderMacroGalaxyOverview({ atlas, families, activeDomain }) {
  const familyBySlug = new Map(families.map((f) => [f.slug, f]));
  const subCenters = new Map();
  const domainMeta = [];

  for (const d of atlas.domains) {
    const baseAngle = rad(d.angle);
    const dcx = CX + Math.cos(baseAngle) * DOMAIN_RX;
    const dcy = CY + Math.sin(baseAngle) * DOMAIN_RY;
    const lx = CX + Math.cos(baseAngle) * (DOMAIN_RX + 148);
    const ly = CY + Math.sin(baseAngle) * (DOMAIN_RY + 114);

    const subs = d.subConstellations || [];
    const totalWords = d.slugs.reduce(
      (sum, s) => sum + (familyBySlug.get(s) ? getFamilyTotalWordCount(familyBySlug.get(s)) : 0),
      0,
    );

    domainMeta.push({
      ...d,
      cx: dcx,
      cy: dcy,
      lx: Math.max(108, Math.min(VIEW_W - 108, lx)),
      ly: Math.max(32, Math.min(VIEW_H - 24, ly)),
      totalWords,
    });

    // Arrange the 4 sub-constellations per domain in a crisp balanced diamond around (dcx, dcy)
    const offsets = [
      { dx: -76, dy: -46 },
      { dx: 76, dy: -46 },
      { dx: -76, dy: 48 },
      { dx: 76, dy: 48 },
    ];
    subs.forEach((sc, idx) => {
      const off = offsets[idx % 4];
      const x = Math.max(76, Math.min(VIEW_W - 76, dcx + off.dx));
      const y = Math.max(66, Math.min(VIEW_H - 54, dcy + off.dy));
      const wordCount = sc.slugs.reduce(
        (sum, s) => sum + (familyBySlug.get(s) ? getFamilyTotalWordCount(familyBySlug.get(s)) : 0),
        0,
      );
      const topRoots = [...sc.slugs]
        .map((s) => familyBySlug.get(s))
        .filter(Boolean)
        .sort((a, b) => getFamilyTotalWordCount(b) - getFamilyTotalWordCount(a))
        .slice(0, 3);
      subCenters.set(sc.id, { ...sc, domain: d, x, y, wordCount, topRoots });
    });
  }

  // Aggregate cross-constellation links so we draw only strong clean celestial arcs between the 24 orbs
  const slugToSubId = new Map();
  for (const sc of subCenters.values()) {
    for (const s of sc.slugs) slugToSubId.set(s, sc.id);
  }
  const pairWeights = new Map();
  for (const l of atlas.links) {
    const a = slugToSubId.get(l.from);
    const b = slugToSubId.get(l.to);
    if (!a || !b || a === b) continue;
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    const prev = pairWeights.get(key) || { a, b, count: 0, hasPie: false };
    prev.count += 1;
    if (l.type === 'pie') prev.hasPie = true;
    pairWeights.set(key, prev);
  }
  const macroEdges = [...pairWeights.values()].filter((e) => e.count >= 2 || e.hasPie);

  const focusedDomain =
    activeDomain !== 'all' ? domainMeta.find((d) => d.id === activeDomain) : null;

  return `
    <div class="starmap-domain-bar" role="tablist" aria-label="按六大星域聚焦">
      <button
        type="button"
        role="tab"
        aria-selected="${activeDomain === 'all' ? 'true' : 'false'}"
        class="starmap-domain-pill ${activeDomain === 'all' ? 'is-active' : ''}"
        data-map-domain="all"
      ><span>全部 6 星域（24 星座）</span></button>
      ${domainMeta
        .map(
          (d) => `
        <button
          type="button"
          role="tab"
          aria-selected="${activeDomain === d.id ? 'true' : 'false'}"
          class="starmap-domain-pill ${activeDomain === d.id ? 'is-active' : ''}"
          data-map-domain="${escapeHtml(d.id)}"
          style="--domain-color:${d.color}"
        >
          <b style="background:${d.color}"></b>
          <span>${escapeHtml(d.name)}</span>
          <small>${d.slugs.length} 根</small>
        </button>`,
        )
        .join('')}
    </div>

    <div class="starmap-stage-grid">
      <div class="starmap-canvas-wrap">
        <svg class="starmap-svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="6 大认知星域与 24 座词源星座总览图">
          <defs>
            <radialGradient id="macro-sky" cx="50%" cy="48%" r="66%">
              <stop offset="0%" stop-color="#1a4038" />
              <stop offset="56%" stop-color="#0f2823" />
              <stop offset="100%" stop-color="#081714" />
            </radialGradient>
            ${domainMeta
              .map(
                (d) => `
              <radialGradient id="mneb-${d.id}" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="${d.color}" stop-opacity="0.22" />
                <stop offset="60%" stop-color="${d.color}" stop-opacity="0.06" />
                <stop offset="100%" stop-color="${d.color}" stop-opacity="0" />
              </radialGradient>`,
              )
              .join('')}
          </defs>

          <rect x="0" y="0" width="${VIEW_W}" height="${VIEW_H}" rx="20" fill="url(#macro-sky)" />

          <g fill="none" stroke="rgba(206, 245, 121, 0.08)">
            <ellipse cx="${CX}" cy="${CY}" rx="150" ry="92" stroke-dasharray="3 6" />
            <ellipse cx="${CX}" cy="${CY}" rx="370" ry="224" stroke-dasharray="2 8" />
            <ellipse cx="${CX}" cy="${CY}" rx="515" ry="316" stroke="rgba(255,254,249,0.05)" />
          </g>

          <g>
            ${STARFIELD.map(
              (s) =>
                `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" ${
                  s.twinkle ? `class="starmap-twinkle" style="animation-delay:${s.delay}s"` : ''
                } />`,
            ).join('')}
          </g>

          <!-- 6 Domain Nebulae -->
          <g>
            ${domainMeta
              .map((d) => {
                const dim = activeDomain !== 'all' && activeDomain !== d.id;
                return `
                <g class="starmap-nebula ${dim ? 'is-dimmed' : ''}" data-map-domain="${escapeHtml(d.id)}">
                  <ellipse cx="${d.cx.toFixed(1)}" cy="${d.cy.toFixed(1)}" rx="168" ry="118" fill="url(#mneb-${d.id})" />
                  <ellipse cx="${d.cx.toFixed(1)}" cy="${d.cy.toFixed(1)}" rx="146" ry="102" fill="none" stroke="${d.color}" stroke-opacity="${activeDomain === d.id ? '0.45' : '0.15'}" stroke-dasharray="4 6" />
                </g>`;
              })
              .join('')}
          </g>

          <!-- Clean Macro Edges between 24 Sub-Constellations -->
          <g fill="none">
            ${macroEdges
              .map((e) => {
                const a = subCenters.get(e.a);
                const b = subCenters.get(e.b);
                const touches =
                  activeDomain === 'all' ||
                  a.domain.id === activeDomain ||
                  b.domain.id === activeDomain;
                return `
                <path
                  d="${linkCurvePath(a, b)}"
                  stroke="${e.hasPie ? '#f5c76b' : '#8fd8c2'}"
                  stroke-opacity="${touches ? (e.hasPie ? '0.44' : '0.18') : '0.04'}"
                  stroke-width="${Math.min(2.4, 0.9 + e.count * 0.25).toFixed(1)}"
                  ${e.hasPie ? '' : 'stroke-dasharray="4 5"'}
                />`;
              })
              .join('')}
          </g>

          <!-- Center ETYMON Emblem -->
          <g pointer-events="none">
            <circle cx="${CX}" cy="${CY}" r="50" fill="rgba(10, 29, 25, 0.86)" stroke="rgba(206, 245, 121, 0.36)" stroke-width="1.4" />
            <circle cx="${CX}" cy="${CY}" r="41" fill="none" stroke="rgba(245, 199, 107, 0.24)" stroke-dasharray="2 4" />
            <text x="${CX}" y="${CY - 9}" text-anchor="middle" fill="#cef579" font-size="12" font-weight="800" letter-spacing="1.8">ETYMA</text>
            <text x="${CX}" y="${CY + 8}" text-anchor="middle" fill="#d3e6da" font-size="10.5">24 座词源星座</text>
            <text x="${CX}" y="${CY + 22}" text-anchor="middle" fill="#92b4a2" font-size="9.5">点击任意星座进入</text>
          </g>

          <!-- Domain Titles -->
          <g>
            ${domainMeta
              .map((d) => {
                const dim = activeDomain !== 'all' && activeDomain !== d.id;
                return `
                <g class="starmap-domain-label ${dim ? 'is-dimmed' : ''}" data-map-domain="${escapeHtml(d.id)}" style="cursor:pointer">
                  <text x="${d.lx.toFixed(1)}" y="${(d.ly - 3).toFixed(1)}" text-anchor="middle" fill="${d.color}" font-size="13.5" font-weight="800">${escapeHtml(d.name)}</text>
                  <text x="${d.lx.toFixed(1)}" y="${(d.ly + 11).toFixed(1)}" text-anchor="middle" fill="rgba(220,236,224,0.58)" font-size="9" font-weight="700" letter-spacing="1.2">${escapeHtml(d.en)}</text>
                </g>`;
              })
              .join('')}
          </g>

          <!-- 24 Crisp Clickable Sub-Constellation Orbs -->
          <g>
            ${Array.from(subCenters.values())
              .map((sc) => {
                const dim = activeDomain !== 'all' && activeDomain !== sc.domain.id;
                const r = Math.min(26, 15 + Math.sqrt(sc.slugs.length) * 1.9);
                return `
                <g
                  class="macro-sub-orb ${dim ? 'is-dimmed' : ''}"
                  data-enter-sub="${escapeHtml(sc.id)}"
                  tabindex="0"
                  role="button"
                  aria-label="${escapeHtml(`进入星座「${sc.name}」，包含 ${sc.slugs.length} 组词源、${sc.wordCount} 个词`)}"
                >
                  <title>${escapeHtml(`${sc.name}（${sc.slugs.length} 词源 · ${sc.wordCount} 词）— ${sc.desc}`)}</title>
                  <circle class="macro-orb-halo" cx="${sc.x.toFixed(1)}" cy="${sc.y.toFixed(1)}" r="${(r + 8).toFixed(1)}" fill="${sc.domain.color}" />
                  <circle cx="${sc.x.toFixed(1)}" cy="${sc.y.toFixed(1)}" r="${r.toFixed(1)}" fill="rgba(12, 34, 29, 0.92)" stroke="${sc.domain.color}" stroke-width="2" />
                  <text x="${sc.x.toFixed(1)}" y="${(sc.y + 4).toFixed(1)}" text-anchor="middle" fill="#fffef9" font-size="11.5" font-weight="800">${sc.slugs.length}</text>
                  <text class="starmap-node-label" x="${sc.x.toFixed(1)}" y="${(sc.y + r + 14).toFixed(1)}" text-anchor="middle">${escapeHtml(sc.name)}</text>
                </g>`;
              })
              .join('')}
          </g>
        </svg>

        <div class="starmap-canvas-legend">
          <span><i class="legend-line solid" style="border-color:#f5c76b"></i> 金色实线：含远古 PIE 同源星桥</span>
          <span class="starmap-canvas-tip">点击任意星座球体即可“飞入”查看内部 10–28 颗词源主星</span>
        </div>
      </div>

      <aside class="starmap-inspector" aria-label="星座导览面板">
        ${
          focusedDomain
            ? `
          <div class="inspector-domain-head">
            <span class="inspector-badge" style="color:${focusedDomain.color};border-color:${focusedDomain.color}66">
              ${escapeHtml(focusedDomain.en)} · ${focusedDomain.slugs.length} 词源 · ${focusedDomain.totalWords} 词
            </span>
            <h3>${escapeHtml(focusedDomain.name)}</h3>
            <p>${escapeHtml(focusedDomain.subtitle)}</p>
          </div>
          <div class="inspector-domain-list">
            ${(focusedDomain.subConstellations || [])
              .map((sc) => {
                const info = subCenters.get(sc.id);
                return `
                <button type="button" class="inspector-sub-card" data-enter-sub="${escapeHtml(sc.id)}">
                  <div class="inspector-sub-top">
                    <strong>${escapeHtml(sc.name)}</strong>
                    <small>${sc.slugs.length} 词源 · ${info.wordCount} 词</small>
                  </div>
                  <p>${escapeHtml(sc.desc)}</p>
                  <div class="inspector-sub-roots">
                    ${info.topRoots.map((f) => `<span>${escapeHtml(shortRootLabel(f.root))}</span>`).join('')}
                  </div>
                </button>`;
              })
              .join('')}
          </div>
          <button type="button" class="button outline inspector-reset-btn" data-map-domain="all">显示全部 6 大星域</button>`
            : `
          <div class="inspector-intro">
            <span class="inspector-badge">SEMANTIC ZOOM · 三级清爽缩放</span>
            <h3>告别拥挤，像逛天文馆一样探索词源</h3>
            <p>
              440 组词源已按人类具身经验整理为 <strong>6 大星域 → 24 座清爽星座</strong>。每次只呈现最舒适的 10–25 颗星，点击左侧任意圆球即可平滑飞入该星座！
            </p>
            <div class="inspector-stat-grid">
              <div><strong>24</strong><span>二级星座</span></div>
              <div><strong>${families.length}</strong><span>词源星辰</span></div>
              <div><strong>100%</strong><span>核心词盘点</span></div>
            </div>
            <p class="inspector-subhead">直接进入热门星座：</p>
            <div class="inspector-hub-chips">
              ${['body-breath-heart', 'perc-sight', 'mind-know-think', 'mot-carry-send', 'craft-tie-weave', 'ord-trade-hearth']
                .map((id) => subCenters.get(id))
                .filter(Boolean)
                .map(
                  (sc) => `
                <button type="button" class="inspector-hub-chip" data-enter-sub="${escapeHtml(sc.id)}">
                  <i style="background:${sc.domain.color}"></i>
                  <strong>${escapeHtml(sc.name)}</strong>
                  <span>${sc.slugs.length}</span>
                </button>`,
                )
                .join('')}
            </div>
          </div>`
        }
      </aside>
    </div>
  `;
}

/* ============================================================================
   LENS 1B: Inside a Sub-Constellation (10-26 Roots + Orbiting Word Satellites!)
   Every root label is crisp and readable with zero overlap.
   ============================================================================ */
function renderSubConstellationZoom({
  atlas,
  families,
  wordSenses = {},
  wordIndex,
  domain,
  sub,
  selectedSlug,
  selectedWord,
}) {
  const familyBySlug = new Map(families.map((f) => [f.slug, f]));
  const subSet = new Set(sub.slugs);
  const sortedSlugs = [...sub.slugs]
    .filter((s) => familyBySlug.has(s))
    .sort(
      (a, b) =>
        getFamilyTotalWordCount(familyBySlug.get(b)) -
        getFamilyTotalWordCount(familyBySlug.get(a)),
    );

  // Place roots in 1 or 2 spacious concentric ellipses so EVERY label is completely readable
  const nodes = new Map();
  const n = sortedSlugs.length;
  const innerN = n <= 12 ? n : Math.min(8, Math.ceil(n * 0.36));
  const outerN = n - innerN;

  sortedSlugs.forEach((slug, idx) => {
    const f = familyBySlug.get(slug);
    let x = CX;
    let y = CY;
    if (n <= 12) {
      const a = (idx / n) * Math.PI * 2 - Math.PI / 2;
      x = CX + Math.cos(a) * 330;
      y = CY + Math.sin(a) * 215;
    } else if (idx < innerN) {
      const a = (idx / innerN) * Math.PI * 2 - Math.PI / 2;
      x = CX + Math.cos(a) * 225;
      y = CY + Math.sin(a) * 145;
    } else {
      const j = idx - innerN;
      const a = (j / Math.max(1, outerN)) * Math.PI * 2 - Math.PI / 2 + 0.14;
      x = CX + Math.cos(a) * 440;
      y = CY + Math.sin(a) * 278;
    }
    nodes.set(slug, {
      slug,
      family: f,
      domain,
      x,
      y,
      label: shortRootLabel(f.root),
      wordTotal: getFamilyTotalWordCount(f),
    });
  });

  const activeSlug = selectedSlug && nodes.has(selectedSlug) ? selectedSlug : sortedSlugs[0];
  const selectedNode = activeSlug ? nodes.get(activeSlug) : null;

  // Intra-constellation links
  const intraLinks = atlas.links.filter((l) => subSet.has(l.from) && subSet.has(l.to));
  // All links touching selected node (including cross-constellation jumps!)
  const selectedLinks = selectedNode ? getLinksForSlug(atlas, selectedNode.slug) : [];
  const intraNeighbors = new Set([selectedNode?.slug]);
  for (const l of intraLinks) {
    if (l.from === selectedNode?.slug) intraNeighbors.add(l.to);
    if (l.to === selectedNode?.slug) intraNeighbors.add(l.from);
  }

  // Orbiting satellites around selected root
  const satellites = [];
  if (selectedNode) {
    const primary = selectedNode.family.words || [];
    const extra = (selectedNode.family.extendedWords || [])
      .slice(0, Math.max(0, 7 - primary.length))
      .map((w) => wordIndex.get(normWord(w))?.item)
      .filter(Boolean);
    const orbitWords = [...primary, ...extra].slice(0, 7);
    const orbitR = 72;
    const inwardAngle = Math.atan2(CY - selectedNode.y, CX - selectedNode.x);
    orbitWords.forEach((w, idx) => {
      const a = inwardAngle + (idx / orbitWords.length) * Math.PI * 2;
      satellites.push({
        word: w.word,
        item: w,
        x: Math.max(58, Math.min(VIEW_W - 58, selectedNode.x + Math.cos(a) * orbitR)),
        y: Math.max(40, Math.min(VIEW_H - 30, selectedNode.y + Math.sin(a) * (orbitR * 0.8))),
      });
    });
  }

  return `
    <!-- Quick Sibling Constellation Switcher within same domain -->
    <div class="starmap-domain-bar" role="tablist" aria-label="切换同星域子星座">
      <button type="button" class="starmap-domain-pill" data-action="exit-sub">← 全银河</button>
      ${(domain.subConstellations || [])
        .map(
          (sc) => `
        <button
          type="button"
          role="tab"
          aria-selected="${sc.id === sub.id ? 'true' : 'false'}"
          class="starmap-domain-pill ${sc.id === sub.id ? 'is-active' : ''}"
          data-enter-sub="${escapeHtml(sc.id)}"
          style="--domain-color:${domain.color}"
        >
          <b style="background:${domain.color}"></b>
          <span>${escapeHtml(sc.name)}</span>
          <small>${sc.slugs.length}</small>
        </button>`,
        )
        .join('')}
    </div>

    <div class="starmap-stage-grid">
      <div class="starmap-canvas-wrap">
        <svg class="starmap-svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="${escapeHtml(sub.name)} 星座词源星图">
          <defs>
            <radialGradient id="sub-sky" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stop-color="#1c453c" />
              <stop offset="56%" stop-color="#0f2823" />
              <stop offset="100%" stop-color="#081714" />
            </radialGradient>
            <radialGradient id="sub-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${domain.color}" stop-opacity="0.24" />
              <stop offset="100%" stop-color="${domain.color}" stop-opacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="${VIEW_W}" height="${VIEW_H}" rx="20" fill="url(#sub-sky)" />
          <ellipse cx="${CX}" cy="${CY}" rx="340" ry="220" fill="url(#sub-glow)" pointer-events="none" />

          <g fill="none" stroke="rgba(206,245,121,0.09)">
            <ellipse cx="${CX}" cy="${CY}" rx="225" ry="145" stroke-dasharray="3 6" />
            <ellipse cx="${CX}" cy="${CY}" rx="440" ry="278" stroke-dasharray="2 8" />
          </g>

          <g>
            ${STARFIELD.map((s) => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" />`).join('')}
          </g>

          <!-- Constellation Center Emblem -->
          <g pointer-events="none">
            <circle cx="${CX}" cy="${CY}" r="58" fill="rgba(10, 29, 25, 0.8)" stroke="${domain.color}" stroke-opacity="0.45" stroke-width="1.4" />
            <text x="${CX}" y="${CY - 12}" text-anchor="middle" fill="${domain.color}" font-size="10" font-weight="800" letter-spacing="1.2">${escapeHtml(sub.en)}</text>
            <text x="${CX}" y="${CY + 6}" text-anchor="middle" fill="#fffef9" font-size="13" font-weight="800">${escapeHtml(sub.name)}</text>
            <text x="${CX}" y="${CY + 22}" text-anchor="middle" fill="#9ebcb0" font-size="10">${sortedSlugs.length} 组词源</text>
          </g>

          <!-- Intra-constellation links -->
          <g fill="none">
            ${intraLinks
              .map((l) => {
                const a = nodes.get(l.from);
                const b = nodes.get(l.to);
                const meta = atlas.relationTypes[l.type];
                const hi = l.from === selectedNode?.slug || l.to === selectedNode?.slug;
                return `
                <path
                  class="starmap-edge ${hi ? 'is-highlighted' : ''}"
                  d="${linkCurvePath(a, b)}"
                  stroke="${meta.color}"
                  ${l.type === 'pie' ? '' : l.type === 'compound' ? 'stroke-dasharray="6 4"' : 'stroke-dasharray="3 4"'}
                >
                  <title>${escapeHtml(`${a.label} ⟷ ${b.label}｜${l.bridge}`)}</title>
                </path>`;
              })
              .join('')}
          </g>

          <!-- Root Stars (All clearly labeled!) -->
          <g>
            ${Array.from(nodes.values())
              .map((node) => {
                const isSel = selectedNode && node.slug === selectedNode.slug;
                const isNb = intraNeighbors.has(node.slug);
                const r = isSel ? 10 : Math.min(8.5, 4.8 + Math.log2(Math.max(2, node.wordTotal)) * 0.7);
                return `
                <g
                  class="starmap-node ${isSel ? 'is-selected' : isNb ? 'is-connected' : ''}"
                  data-map-node="${escapeHtml(node.slug)}"
                  tabindex="0"
                  role="button"
                >
                  <circle class="starmap-node-halo" cx="${node.x.toFixed(1)}" cy="${node.y.toFixed(1)}" r="${(r + 6).toFixed(1)}" fill="${domain.color}" />
                  <circle cx="${node.x.toFixed(1)}" cy="${node.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${isSel ? '#fffef9' : domain.color}" stroke="${isSel ? '#cef579' : '#0b221c'}" stroke-width="${isSel ? '3' : '1.5'}" />
                  ${
                    !isSel
                      ? `<text class="starmap-node-label" x="${node.x.toFixed(1)}" y="${(node.y + r + 14).toFixed(1)}" text-anchor="middle">${escapeHtml(node.label)}</text>`
                      : ''
                  }
                </g>`;
              })
              .join('')}
          </g>

          <!-- Orbiting Word Satellites around Selected Root -->
          ${
            selectedNode
              ? `
            <g class="starmap-satellites">
              <circle cx="${selectedNode.x.toFixed(1)}" cy="${selectedNode.y.toFixed(1)}" r="70" fill="rgba(8,23,20,0.45)" stroke="${domain.color}" stroke-opacity="0.55" stroke-dasharray="3 4" pointer-events="none" />
              ${satellites
                .map((sat) => {
                  const isW = selectedWord && normWord(selectedWord) === normWord(sat.word);
                  const hw = Math.max(28, sat.word.length * 4.2 + 12);
                  return `
                  <line x1="${selectedNode.x.toFixed(1)}" y1="${selectedNode.y.toFixed(1)}" x2="${sat.x.toFixed(1)}" y2="${sat.y.toFixed(1)}" stroke="${isW ? '#cef579' : domain.color}" stroke-opacity="0.65" stroke-width="${isW ? '1.8' : '1.1'}" pointer-events="none" />
                  <g class="starmap-sat-node" data-map-sat-word="${escapeHtml(sat.word)}" tabindex="0" role="button">
                    <rect x="${(sat.x - hw).toFixed(1)}" y="${(sat.y - 10).toFixed(1)}" width="${(hw * 2).toFixed(1)}" height="20" rx="10" fill="${isW ? '#cef579' : 'rgba(11,31,26,0.95)'}" stroke="${isW ? '#fffef9' : domain.color}" stroke-width="1.2" />
                    <text x="${sat.x.toFixed(1)}" y="${(sat.y + 3.8).toFixed(1)}" text-anchor="middle" fill="${isW ? '#102922' : '#f4f8ec'}" font-size="11" font-weight="700">${escapeHtml(sat.word)}</text>
                  </g>`;
                })
                .join('')}
              <text class="starmap-node-label" x="${selectedNode.x.toFixed(1)}" y="${(selectedNode.y - 16).toFixed(1)}" text-anchor="middle" style="fill:#cef579;font-size:14px;font-weight:800">${escapeHtml(selectedNode.label)}</text>
            </g>`
              : ''
          }
        </svg>
      </div>

      <aside class="starmap-inspector" aria-label="当前词源与跨星座连线">
        ${renderZoomedRootInspector({ atlas, families, wordSenses, wordIndex, selectedNode, selectedWord, selectedLinks })}
      </aside>
    </div>
  `;
}

function renderZoomedRootInspector({ atlas, families, wordSenses = {}, wordIndex, selectedNode, selectedWord, selectedLinks }) {
  if (!selectedNode) return '';
  const familyBySlug = new Map(families.map((f) => [f.slug, f]));
  const family = selectedNode.family;
  const satLookup = selectedWord ? wordIndex.get(normWord(selectedWord)) : null;
  const satEntry = satLookup && satLookup.family.slug === family.slug ? satLookup.item : null;

  if (satEntry) {
    const wLinks = getWordLinksForWord(atlas, satEntry.word);
    const senseInfo = satEntry.origins
      ? { multiOrigin: Boolean(satEntry.multiOrigin), origins: satEntry.origins }
      : wordSenses[normWord(satEntry.word)];
    return `
      <div class="inspector-selected">
        ${
          satEntry.imageUrl
            ? `<div class="inspector-thumb"><img src="./${escapeHtml(satEntry.imageUrl)}" alt="${escapeHtml(satEntry.word)}" /><button type="button" class="inspector-back-root" data-map-node="${escapeHtml(family.slug)}">← 回到 ${escapeHtml(selectedNode.label)}</button></div>`
            : `<div class="inspector-no-thumb"><span class="inspector-domain-pill-inline" style="background:${selectedNode.domain.color}">${escapeHtml(satEntry.branch)}</span><button type="button" class="inspector-back-root-inline" data-map-node="${escapeHtml(family.slug)}">← 回到 ${escapeHtml(selectedNode.label)}</button></div>`
        }
        <div class="inspector-body">
          <div class="inspector-root-row"><h3>${escapeHtml(satEntry.word)}</h3><span>${escapeHtml(satEntry.partOfSpeech)}</span></div>
          ${
            senseInfo && senseInfo.origins?.length
              ? `
            <div class="inspector-origins-box ${senseInfo.multiOrigin ? 'is-multi' : ''}">
              <span class="inspector-origins-title">${
                senseInfo.multiOrigin
                  ? `✦ 一词多源（${senseInfo.origins.length} 个独立词源）`
                  : '✦ 同源多义（按本源归类）'
              }</span>
              ${senseInfo.origins
                .map(
                  (o, idx) => `
                <div class="inspector-origin-item">
                  <strong>${senseInfo.multiOrigin ? `源 ${idx + 1} · ` : ''}${escapeHtml(o.root)}</strong>
                  <ul>
                    ${o.senses
                      .map(
                        (s) =>
                          `<li><b>${escapeHtml(s.meaning)}</b><span> — ${escapeHtml(s.path)}</span></li>`,
                      )
                      .join('')}
                  </ul>
                </div>`,
                )
                .join('')}
            </div>`
              : `
            <p class="inspector-title">${escapeHtml(satEntry.meaning)}</p>
            <div class="inspector-word-literal">${escapeHtml(satEntry.literal)}</div>`
          }
          <p class="inspector-word-conn">${escapeHtml(satEntry.connection)}</p>
          <a class="button primary inspector-open-btn" href="#/roots/${escapeHtml(family.slug)}">查看完整词族（${selectedNode.wordTotal} 词） ${ICONS.arrowRight}</a>
          ${
            wLinks.length
              ? `
            <div class="inspector-links-section">
              <div class="inspector-links-head"><span>词间溯源桥</span><strong>${wLinks.length} 条</strong></div>
              <div class="inspector-links-list">
                ${wLinks
                  .map((wl) => {
                    const other = wordIndex.get(normWord(wl.otherWord));
                    const meta = atlas.wordRelationTypes[wl.type];
                    if (!other) return '';
                    return `
                    <button type="button" class="inspector-link-card" data-jump-star-slug="${escapeHtml(other.family.slug)}" data-jump-star-word="${escapeHtml(other.item.word)}">
                      <div class="inspector-link-top"><span class="inspector-rel-tag" style="color:${meta.color};border-color:${meta.color}55">${escapeHtml(meta.short)}</span><strong>${escapeHtml(other.item.word)}</strong></div>
                      <div class="inspector-link-bridge">${escapeHtml(wl.label)}</div>
                      <p>${escapeHtml(wl.detail)}</p>
                    </button>`;
                  })
                  .join('')}
              </div>
            </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  const lead = family.words?.[0];
  const extPreview = (family.extendedWords || []).slice(0, 10);
  const extMore = Math.max(0, (family.extendedWords?.length || 0) - extPreview.length);

  return `
    <div class="inspector-selected">
      ${
        lead?.imageUrl
          ? `<div class="inspector-thumb"><img src="./${escapeHtml(lead.imageUrl)}" alt="${escapeHtml(lead.word)}" /><span class="inspector-domain-tag" style="background:${selectedNode.domain.color}">${escapeHtml(selectedNode.domain.name)}</span><span class="inspector-origin-tag">${escapeHtml(family.originLanguage)}</span></div>`
          : `<div class="inspector-no-thumb"><span class="inspector-domain-pill-inline" style="background:${selectedNode.domain.color}">${escapeHtml(selectedNode.domain.name)}</span><span class="inspector-origin-inline">${escapeHtml(family.originLanguage)}</span></div>`
      }
      <div class="inspector-body">
        <div class="inspector-root-row"><h3>${escapeHtml(family.root)}</h3><span>${escapeHtml(family.coreMeaning)}</span></div>
        <p class="inspector-title">${escapeHtml(family.title)}</p>
        <div class="inspector-words">
          ${(family.words || []).map((w) => `<button type="button" class="inspector-word-btn" data-map-sat-word="${escapeHtml(w.word)}">${escapeHtml(w.word)}</button>`).join('')}
          ${extPreview.map((w) => `<button type="button" class="inspector-word-btn is-ext" data-map-sat-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`).join('')}
          ${extMore > 0 ? `<span class="inspector-word-more">+${extMore} 词</span>` : ''}
        </div>
        <a class="button primary inspector-open-btn" href="#/roots/${escapeHtml(family.slug)}">进入词族完整图解（${selectedNode.wordTotal} 词） ${ICONS.arrowRight}</a>
        <div class="inspector-links-section">
          <div class="inspector-links-head"><span>关联词源（点击可跨星座飞行）</span><strong>${selectedLinks.length} 条</strong></div>
          <div class="inspector-links-list">
            ${selectedLinks
              .map((l) => {
                const other = familyBySlug.get(l.otherSlug);
                const meta = atlas.relationTypes[l.type];
                if (!other) return '';
                return `
                <button type="button" class="inspector-link-card" data-jump-star-slug="${escapeHtml(other.slug)}" data-jump-star-word="">
                  <div class="inspector-link-top"><span class="inspector-rel-tag" style="color:${meta.color};border-color:${meta.color}55">${escapeHtml(meta.short)}</span><strong>${escapeHtml(other.root)}</strong></div>
                  <div class="inspector-link-bridge">${escapeHtml(l.bridge)}</div>
                  <p>${escapeHtml(l.detail)}</p>
                </button>`;
              })
              .join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
   LENS 2: Historical Strata Astrolabe (PIE -> Germanic -> Latin/French -> Greek)
   Shows how ONE 5,000-year-old PIE seed radiates across 3 historical layers of English!
   ============================================================================ */
function renderHistoricalStrataLens({ atlas, families, activeStrataId }) {
  const strataList = atlas.historicalStrata || [];
  if (!strataList.length) return '';
  const active = strataList.find((s) => s.id === activeStrataId) || strataList[0];
  const familyBySlug = new Map(families.map((f) => [f.slug, f]));

  const W = 1080;
  const H = 680;
  const cx = W / 2;
  const cy = H / 2;

  const rings = [
    { key: 'germanic', label: '日耳曼 / 古英语 & 维京层', color: '#cef579', rx: 195, ry: 128, words: active.germanic },
    { key: 'latin', label: '古典拉丁 & 诺曼法语层', color: '#f5c76b', rx: 325, ry: 210, words: active.latin },
    { key: 'greek', label: '古希腊 & 现代科学层', color: '#73e2c8', rx: 445, ry: 288, words: active.greek },
  ];

  // Lay out words neatly along each concentric historical ring
  const placed = [];
  rings.forEach((ring, rIdx) => {
    const n = ring.words.length;
    ring.words.forEach((word, i) => {
      const a = (i / Math.max(1, n)) * Math.PI * 2 - Math.PI / 2 + rIdx * 0.42;
      placed.push({
        word,
        ring,
        x: cx + Math.cos(a) * ring.rx,
        y: cy + Math.sin(a) * ring.ry,
      });
    });
  });

  const linkedFamilies = (active.slugs || []).map((s) => familyBySlug.get(s)).filter(Boolean);

  return `
    <!-- Clean horizontal PIE selector -->
    <div class="starmap-domain-bar" role="tablist" aria-label="选择远古 PIE 超词根">
      ${strataList
        .map(
          (st) => `
        <button
          type="button"
          role="tab"
          aria-selected="${st.id === active.id ? 'true' : 'false'}"
          class="starmap-domain-pill ${st.id === active.id ? 'is-active' : ''}"
          data-strata-id="${escapeHtml(st.id)}"
          style="--domain-color:#f5c76b"
        >
          <strong>${escapeHtml(st.pie)}</strong>
          <span>${escapeHtml(st.meaning.split('→')[0].trim())}</span>
        </button>`,
        )
        .join('')}
    </div>

    <div class="starmap-stage-grid">
      <div class="starmap-canvas-wrap">
        <svg class="starmap-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(active.pie)} 历史年代同心圆星盘">
          <defs>
            <radialGradient id="strata-sky" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stop-color="#1d4a40" />
              <stop offset="56%" stop-color="#0f2923" />
              <stop offset="100%" stop-color="#081613" />
            </radialGradient>
            <radialGradient id="pie-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#f5c76b" stop-opacity="0.38" />
              <stop offset="100%" stop-color="#f5c76b" stop-opacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="${W}" height="${H}" rx="20" fill="url(#strata-sky)" />
          <g>${STRATA_STARS.map((s) => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" />`).join('')}</g>
          <circle cx="${cx}" cy="${cy}" r="128" fill="url(#pie-sun)" pointer-events="none" />

          <!-- 3 Historical Rings -->
          <g fill="none">
            ${rings
              .map(
                (ring) => `
              <ellipse cx="${cx}" cy="${cy}" rx="${ring.rx}" ry="${ring.ry}" stroke="${ring.color}" stroke-opacity="0.35" stroke-width="1.4" stroke-dasharray="5 5" />
              <text x="${cx}" y="${(cy - ring.ry + 16).toFixed(1)}" text-anchor="middle" fill="${ring.color}" font-size="10.5" font-weight="700" opacity="0.88">${escapeHtml(ring.label)}</text>`,
              )
              .join('')}
          </g>

          <!-- Radiant Lines from PIE Core -->
          <g fill="none">
            ${placed
              .map(
                (p) => `
              <line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${p.ring.color}" stroke-opacity="0.28" stroke-width="1.2" />`,
              )
              .join('')}
          </g>

          <!-- PIE Core Sun -->
          <g pointer-events="none">
            <circle cx="${cx}" cy="${cy}" r="66" fill="#13342c" stroke="#f5c76b" stroke-width="2.5" />
            <circle cx="${cx}" cy="${cy}" r="56" fill="none" stroke="rgba(255,254,249,0.22)" stroke-dasharray="2 4" />
            <text x="${cx}" y="${cy - 18}" text-anchor="middle" fill="#f5c76b" font-size="9.5" font-weight="800" letter-spacing="1.2">~3500 BCE · PIE</text>
            <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#fffef9" font-size="20" font-weight="800">${escapeHtml(active.pie)}</text>
            <text x="${cx}" y="${cy + 24}" text-anchor="middle" fill="#cbe0d2" font-size="10.5">${escapeHtml(active.meaning.slice(0, 12))}</text>
          </g>

          <!-- Words on their Historical Ring -->
          <g>
            ${placed
              .map((p) => {
                const hw = Math.max(36, p.word.length * 4.7 + 16);
                return `
                <g class="starmap-sat-node" data-speak="${escapeHtml(p.word)}" tabindex="0" role="button" aria-label="点击朗读 ${escapeHtml(p.word)}">
                  <rect x="${(p.x - hw).toFixed(1)}" y="${(p.y - 13).toFixed(1)}" width="${(hw * 2).toFixed(1)}" height="26" rx="13" fill="rgba(10,29,25,0.94)" stroke="${p.ring.color}" stroke-width="1.5" />
                  <text x="${p.x.toFixed(1)}" y="${(p.y + 4.5).toFixed(1)}" text-anchor="middle" fill="#fffef9" font-size="12.5" font-weight="700">${escapeHtml(p.word)}</text>
                </g>`;
              })
              .join('')}
          </g>
        </svg>

        <div class="starmap-canvas-legend">
          <span><i class="legend-line solid" style="border-color:#cef579"></i> 内环：古英语 / 维京日耳曼层</span>
          <span><i class="legend-line solid" style="border-color:#f5c76b"></i> 中环：古典拉丁 / 法语层</span>
          <span><i class="legend-line solid" style="border-color:#73e2c8"></i> 外环：古希腊 / 科学层</span>
          <span class="starmap-canvas-tip">点击圆环上任意单词即可听美式朗读</span>
        </div>
      </div>

      <aside class="starmap-inspector" aria-label="历史星盘解读">
        <div class="inspector-domain-head">
          <span class="inspector-badge" style="color:#f5c76b;border-color:#f5c76b66">5,000 年历史地质层</span>
          <h3>${escapeHtml(active.pie)} · ${escapeHtml(active.meaning)}</h3>
          <p>${escapeHtml(active.story)}</p>
        </div>
        <div class="strata-summary-blocks">
          ${rings
            .map(
              (r) => `
            <div class="strata-block" style="border-left-color:${r.color}">
              <strong style="color:${r.color}">${escapeHtml(r.label)}</strong>
              <div>${r.words.map((w) => `<span>${escapeHtml(w)}</span>`).join('')}</div>
            </div>`,
            )
            .join('')}
        </div>
        <div class="inspector-domain-list" style="margin-top:6px">
          ${linkedFamilies
            .map(
              (f) => `
            <a class="inspector-mini-node" href="#/roots/${escapeHtml(f.slug)}">
              <div><strong>${escapeHtml(f.root)}</strong><span>${escapeHtml(f.title)}</span></div>
              <small>进入词族 →</small>
            </a>`,
            )
            .join('')}
        </div>
      </aside>
    </div>

    ${
      atlas.grimmsLaw?.length
        ? `
      <div class="grimms-law-bar">
        <div class="grimms-law-head">
          <span class="starmap-featured-label">${ICONS.sparkles} 格林定律（Grimm’s Law）语音密码对照表</span>
          <small>约 2,500 年前日耳曼语辅音系统推移：拉丁/希腊保留古音，英语本土按铁律变音，助你一眼认出远古双胞胎！</small>
        </div>
        <div class="grimms-law-grid">
          ${atlas.grimmsLaw
            .map(
              (grp) => `
            <div class="grimms-group">
              <h4>${escapeHtml(grp.group)}</h4>
              ${grp.rules
                .map(
                  (r) => `
                <div class="grimms-rule-row">
                  <span class="grimms-shift">${escapeHtml(r.shift)}</span>
                  <div class="grimms-examples">
                    <span><em>拉丁/希腊</em> ${escapeHtml(r.classic)}</span>
                    <span><b>英语本土</b> ${escapeHtml(r.english)}</span>
                  </div>
                  ${
                    r.slugs?.[0]
                      ? `<button type="button" class="grimms-jump" data-jump-star-slug="${escapeHtml(r.slugs[0])}" data-jump-star-word="">星图看 →</button>`
                      : ''
                  }
                </div>`,
                )
                .join('')}
            </div>`,
            )
            .join('')}
        </div>
      </div>`
        : ''
    }
  `;
}

/* ============================================================================
   LENS 3: Prefix × Root Combinatorial Star Matrix
   Clean, uncluttered orthogonal view: pick a super-prefix (or view the full matrix)
   to see how 12 prefixes × 16 verbal roots multiply into 300+ core English words!
   ============================================================================ */
function renderPrefixMatrixLens({ atlas, activePrefixId }) {
  const pm = atlas.prefixMatrix;
  if (!pm) return '';
  const activePref = pm.prefixes.find((p) => p.id === activePrefixId) || pm.prefixes[0];

  return `
    <!-- Clean 12 Super-Prefix Selector Bar -->
    <div class="starmap-domain-bar" role="tablist" aria-label="按超级前缀高亮构词矩阵">
      ${pm.prefixes
        .map(
          (p) => `
        <button
          type="button"
          role="tab"
          aria-selected="${p.id === activePref.id ? 'true' : 'false'}"
          class="starmap-domain-pill ${p.id === activePref.id ? 'is-active' : ''}"
          data-matrix-prefix="${escapeHtml(p.id)}"
          style="--domain-color:${p.color}"
        >
          <b style="background:${p.color}"></b>
          <strong>${escapeHtml(p.label)}</strong>
          <span>${escapeHtml(p.meaning)}</span>
        </button>`,
        )
        .join('')}
    </div>

    <!-- Active Prefix Highlight Banner -->
    <div class="matrix-highlight-banner" style="--pref-color:${activePref.color}">
      <div>
        <span class="inspector-badge" style="color:${activePref.color};border-color:${activePref.color}66">当前聚焦前缀</span>
        <h3>${escapeHtml(activePref.label)}（${escapeHtml(activePref.meaning)}）× 16 大核心拉丁词根</h3>
      </div>
      <div class="matrix-banner-words">
        ${pm.roots
          .flatMap((r) =>
            (pm.cells[`${activePref.id}:${r.slug}`] || []).slice(0, 2).map((w) => ({ w, r })),
          )
          .map(
            ({ w, r }) => `
          <a class="matrix-banner-chip" href="#/roots/${escapeHtml(r.slug)}" title="${escapeHtml(`${activePref.label} + ${r.root}（${r.meaning}）`)}">
            <strong>${escapeHtml(w)}</strong>
            <small>${escapeHtml(r.root)}</small>
          </a>`,
          )
          .join('')}
      </div>
    </div>

    <!-- Compact Interactive Matrix Table -->
    <div class="matrix-scroll-wrap">
      <table class="prefix-matrix-table">
        <thead>
          <tr>
            <th class="matrix-corner">词根 ＼ 前缀</th>
            ${pm.prefixes
              .map(
                (p) => `
              <th class="${p.id === activePref.id ? 'is-active-col' : ''}" data-matrix-prefix="${escapeHtml(p.id)}" style="cursor:pointer;--pref-color:${p.color}">
                <strong style="color:${p.color}">${escapeHtml(p.label)}</strong>
                <small>${escapeHtml(p.meaning)}</small>
              </th>`,
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${pm.roots
            .map(
              (r) => `
            <tr>
              <th class="matrix-row-head">
                <a href="#/roots/${escapeHtml(r.slug)}">
                  <strong>${escapeHtml(r.root)}</strong>
                  <small>${escapeHtml(r.meaning)}</small>
                </a>
              </th>
              ${pm.prefixes
                .map((p) => {
                  const words = pm.cells[`${p.id}:${r.slug}`] || [];
                  const colActive = p.id === activePref.id;
                  return `
                  <td class="${colActive ? 'is-active-col' : ''} ${words.length ? 'has-words' : 'is-empty'}">
                    ${
                      words.length
                        ? words
                            .slice(0, 2)
                            .map(
                              (w) =>
                                `<button type="button" class="matrix-word-pill" data-speak="${escapeHtml(w)}" title="点击朗读 ${escapeHtml(w)}">${escapeHtml(w)}</button>`,
                            )
                            .join('')
                        : '<span class="matrix-dot">·</span>'
                    }
                  </td>`;
                })
                .join('')}
            </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

/* ============================================================================
   LENS 4: Word-to-Word Relationship Web
   ============================================================================ */
function renderWordNetworkBody({ atlas, families, selectedWord, activeWordRelation }) {
  const W = 1180;
  const H = 740;
  const cx = W / 2;
  const cy = H / 2;
  const wordIndex = buildWordIndex(families);
  const { domainBySlug } = computeAtlasLayout(atlas, families);

  const visibleLinks = (atlas.wordLinks || []).filter(
    (l) => activeWordRelation === 'all' || l.type === activeWordRelation,
  );

  const domainOrder = new Map(atlas.domains.map((d, i) => [d.id, i]));
  const participating = new Map();
  for (const l of visibleLinks) {
    for (const w of [l.from, l.to]) {
      const k = normWord(w);
      const info = wordIndex.get(k);
      if (!info) continue;
      if (!participating.has(k)) {
        const domain = domainBySlug.get(info.family.slug) || atlas.domains[0];
        participating.set(k, {
          key: k,
          word: info.item.word,
          item: info.item,
          family: info.family,
          domain,
          domainIdx: domainOrder.get(domain.id) ?? 0,
          degree: 0,
        });
      }
      participating.get(k).degree += 1;
    }
  }

  const wordNodes = Array.from(participating.values()).sort(
    (a, b) => a.domainIdx - b.domainIdx || a.word.localeCompare(b.word),
  );

  const innerNodes = wordNodes.filter((n) => n.degree >= 2);
  const restNodes = wordNodes.filter((n) => n.degree < 2);
  const midNodes = restNodes.filter((_, i) => i % 2 === 0);
  const outerNodes = restNodes.filter((_, i) => i % 2 === 1);

  const positioned = new Map();
  innerNodes.forEach((node, i) => {
    const a = (i / Math.max(1, innerNodes.length)) * Math.PI * 2 - Math.PI / 2;
    positioned.set(node.key, { ...node, x: cx + Math.cos(a) * 195, y: cy + Math.sin(a) * 120 });
  });
  midNodes.forEach((node, i) => {
    const a = (i / Math.max(1, midNodes.length)) * Math.PI * 2 - Math.PI / 2 + 0.05;
    positioned.set(node.key, { ...node, x: cx + Math.cos(a) * 365, y: cy + Math.sin(a) * 220 });
  });
  outerNodes.forEach((node, i) => {
    const a = (i / Math.max(1, outerNodes.length)) * Math.PI * 2 - Math.PI / 2 + 0.11;
    positioned.set(node.key, { ...node, x: cx + Math.cos(a) * 522, y: cy + Math.sin(a) * 314 });
  });

  const activeKey =
    selectedWord && positioned.has(normWord(selectedWord))
      ? normWord(selectedWord)
      : wordNodes[0]?.key || null;
  const activeNode = activeKey ? positioned.get(activeKey) : null;

  const connectedKeys = new Set();
  if (activeNode) {
    connectedKeys.add(activeNode.key);
    for (const l of visibleLinks) {
      const a = normWord(l.from);
      const b = normWord(l.to);
      if (a === activeNode.key) connectedKeys.add(b);
      if (b === activeNode.key) connectedKeys.add(a);
    }
  }
  const activeLinks = activeNode
    ? visibleLinks
        .filter((l) => normWord(l.from) === activeNode.key || normWord(l.to) === activeNode.key)
        .map((l) => ({
          ...l,
          otherKey: normWord(l.from) === activeNode.key ? normWord(l.to) : normWord(l.from),
        }))
    : [];

  return `
    <div class="starmap-domain-bar" role="group" aria-label="按词间关系类型筛选">
      <button type="button" class="starmap-domain-pill ${activeWordRelation === 'all' ? 'is-active' : ''}" data-word-relation="all">
        <span>全部词桥（${atlas.wordLinks?.length || 0}）</span>
      </button>
      ${Object.entries(atlas.wordRelationTypes || {})
        .map(([key, meta]) => {
          const cnt = (atlas.wordLinks || []).filter((l) => l.type === key).length;
          return `
          <button type="button" class="starmap-domain-pill ${activeWordRelation === key ? 'is-active' : ''}" data-word-relation="${escapeHtml(key)}" style="--domain-color:${meta.color}">
            <b style="background:${meta.color}"></b>
            <span>${escapeHtml(meta.label)}</span>
            <small>${cnt}</small>
          </button>`;
        })
        .join('')}
    </div>

    <div class="starmap-stage-grid">
      <div class="starmap-canvas-wrap">
        <svg class="starmap-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="单词双生同源与跨族词桥星网">
          <defs>
            <radialGradient id="wordweb-sky" cx="50%" cy="50%" r="68%">
              <stop offset="0%" stop-color="#1b433a" />
              <stop offset="56%" stop-color="#102924" />
              <stop offset="100%" stop-color="#081613" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="${W}" height="${H}" rx="20" fill="url(#wordweb-sky)" />
          <g fill="none" stroke="rgba(206,245,121,0.08)">
            <ellipse cx="${cx}" cy="${cy}" rx="195" ry="120" stroke-dasharray="3 6" />
            <ellipse cx="${cx}" cy="${cy}" rx="365" ry="220" stroke-dasharray="2 8" />
            <ellipse cx="${cx}" cy="${cy}" rx="522" ry="314" stroke="rgba(255,254,249,0.06)" />
          </g>
          <g>${WORD_STARFIELD.map((s) => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" />`).join('')}</g>
          <g pointer-events="none">
            <circle cx="${cx}" cy="${cy}" r="50" fill="rgba(10,29,25,0.82)" stroke="rgba(245,199,107,0.36)" stroke-width="1.2" />
            <text x="${cx}" y="${cy - 5}" text-anchor="middle" fill="#cef579" font-size="11" font-weight="800" letter-spacing="1.4">WORD WEB</text>
            <text x="${cx}" y="${cy + 11}" text-anchor="middle" fill="#bcd3c5" font-size="10">${wordNodes.length} 词 · ${visibleLinks.length} 桥</text>
          </g>
          <g>
            ${visibleLinks
              .map((l) => {
                const a = positioned.get(normWord(l.from));
                const b = positioned.get(normWord(l.to));
                if (!a || !b) return '';
                const meta = atlas.wordRelationTypes[l.type];
                const isAct = activeNode && (a.key === activeNode.key || b.key === activeNode.key);
                return `
                <path class="starmap-edge ${isAct ? 'is-highlighted' : activeNode ? 'is-dimmed' : ''}" d="${linkCurvePath(a, b, cx, cy)}" stroke="${meta.color}" ${l.type === 'doublet' ? '' : l.type === 'shared-affix' ? 'stroke-dasharray="6 4"' : 'stroke-dasharray="2 4"'} data-word-node="${escapeHtml(a.word)}">
                  <title>${escapeHtml(`${a.word} ⟷ ${b.word}｜${l.label}`)}</title>
                </path>`;
              })
              .join('')}
          </g>
          <g>
            ${Array.from(positioned.values())
              .map((node) => {
                const isSel = activeNode && activeNode.key === node.key;
                const isNb = activeNode && connectedKeys.has(node.key);
                const r = isSel ? 8.5 : node.degree >= 2 ? 5.8 : 4.2;
                const showLbl = isSel || isNb || node.degree >= 2 || wordNodes.length <= 80;
                return `
                <g class="starmap-node ${isSel ? 'is-selected' : isNb ? 'is-connected' : activeNode ? 'is-dimmed' : ''}" data-word-node="${escapeHtml(node.word)}" tabindex="0" role="button">
                  <title>${escapeHtml(`${node.word} · ${node.item.meaning}`)}</title>
                  <circle class="starmap-node-halo" cx="${node.x.toFixed(1)}" cy="${node.y.toFixed(1)}" r="${(r + 4).toFixed(1)}" fill="${node.domain.color}" />
                  <circle cx="${node.x.toFixed(1)}" cy="${node.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${isSel ? '#fffef9' : node.domain.color}" stroke="${isSel ? '#cef579' : '#081814'}" stroke-width="${isSel ? '2.6' : '1.2'}" />
                  ${showLbl ? `<text class="starmap-node-label" x="${node.x.toFixed(1)}" y="${(node.y + r + 11.5).toFixed(1)}" text-anchor="middle">${escapeHtml(node.word)}</text>` : ''}
                </g>`;
              })
              .join('')}
          </g>
        </svg>
      </div>

      <aside class="starmap-inspector">
        ${
          activeNode
            ? `
          <div class="inspector-selected">
            ${
              activeNode.item.imageUrl
                ? `<div class="inspector-thumb"><img src="./${escapeHtml(activeNode.item.imageUrl)}" alt="${escapeHtml(activeNode.word)}" /><span class="inspector-domain-tag" style="background:${activeNode.domain.color}">${escapeHtml(activeNode.domain.name)}</span></div>`
                : `<div class="inspector-no-thumb"><span class="inspector-domain-pill-inline" style="background:${activeNode.domain.color}">${escapeHtml(activeNode.domain.name)}</span><span class="inspector-origin-inline">词根 ${escapeHtml(shortRootLabel(activeNode.family.root))}</span></div>`
            }
            <div class="inspector-body">
              <div class="inspector-root-row"><h3>${escapeHtml(activeNode.word)}</h3><span>${escapeHtml(activeNode.item.partOfSpeech)}</span></div>
              <p class="inspector-title">${escapeHtml(activeNode.item.meaning)}</p>
              <div class="inspector-word-literal">${escapeHtml(activeNode.item.literal)}</div>
              <a class="button primary inspector-open-btn" href="#/roots/${escapeHtml(activeNode.family.slug)}">进入所属词族「${escapeHtml(shortRootLabel(activeNode.family.root))}」 ${ICONS.arrowRight}</a>
              <div class="inspector-links-section">
                <div class="inspector-links-head"><span>直接相连的单词</span><strong>${activeLinks.length} 对</strong></div>
                <div class="inspector-links-list">
                  ${activeLinks
                    .map((l) => {
                      const other = positioned.get(l.otherKey);
                      const meta = atlas.wordRelationTypes[l.type];
                      if (!other) return '';
                      return `
                      <button type="button" class="inspector-link-card" data-word-node="${escapeHtml(other.word)}">
                        <div class="inspector-link-top"><span class="inspector-rel-tag" style="color:${meta.color};border-color:${meta.color}55">${escapeHtml(meta.short)}</span><strong>${escapeHtml(other.word)}</strong></div>
                        <div class="inspector-link-bridge">${escapeHtml(l.label)}</div>
                        <p>${escapeHtml(l.detail)}</p>
                      </button>`;
                    })
                    .join('')}
                </div>
              </div>
            </div>
          </div>`
            : ''
        }
      </aside>
    </div>
  `;
}

/* ============================================================================
   Detail Page: Radial Root -> Branch -> Word -> Cross-Family Word Galaxy
   ============================================================================ */
export function renderFamilyWordGalaxy({ atlas, families, family, focusedWord }) {
  const W = 1080;
  const H = 580;
  const cx = W / 2;
  const cy = H / 2;
  const wordIndex = buildWordIndex(families);
  const domain = atlas?.domains.find((d) => d.slugs.includes(family.slug));
  const accent = domain?.color || '#cef579';

  const branchMap = new Map();
  for (const item of family.words || []) {
    const list = branchMap.get(item.branch) || [];
    list.push(item);
    branchMap.set(item.branch, list);
  }
  const branches = Array.from(branchMap.entries()).map(([name, items]) => ({ name, items }));

  const branchNodes = [];
  const wordNodes = new Map();
  const totalWords = Math.max(1, (family.words || []).length);
  let runningIdx = 0;

  branches.forEach((b) => {
    const startIdx = runningIdx;
    const endIdx = runningIdx + b.items.length - 1;
    const midFrac = (startIdx + endIdx) / 2 / totalWords;
    const bAngle = midFrac * Math.PI * 2 - Math.PI / 2;
    const bx = cx + Math.cos(bAngle) * 148;
    const by = cy + Math.sin(bAngle) * 102;
    branchNodes.push({ name: b.name, x: bx, y: by, angle: bAngle });

    b.items.forEach((item) => {
      const wFrac = runningIdx / totalWords;
      const wAngle = wFrac * Math.PI * 2 - Math.PI / 2;
      const wx = cx + Math.cos(wAngle) * 308;
      const wy = cy + Math.sin(wAngle) * 198;
      wordNodes.set(normWord(item.word), {
        item,
        branch: b.name,
        branchPos: { x: bx, y: by },
        x: wx,
        y: wy,
        angle: wAngle,
      });
      runningIdx += 1;
    });
  });

  const allFamilyWordLinks = getWordLinksForFamily(atlas, family);
  const intraLinks = [];
  const crossLinks = [];
  const externalNodes = new Map();

  for (const l of allFamilyWordLinks) {
    const aKey = normWord(l.from);
    const bKey = normWord(l.to);
    const aIn = wordNodes.has(aKey);
    const bIn = wordNodes.has(bKey);
    if (aIn && bIn) {
      intraLinks.push({ ...l, a: wordNodes.get(aKey), b: wordNodes.get(bKey) });
    } else if (aIn || bIn) {
      const localNode = aIn ? wordNodes.get(aKey) : wordNodes.get(bKey);
      const extKey = aIn ? bKey : aKey;
      const extInfo = wordIndex.get(extKey);
      if (!extInfo) continue;
      if (!externalNodes.has(extKey)) {
        const idxOffset = externalNodes.size * 0.22 - 0.11;
        const angle = localNode.angle + idxOffset;
        externalNodes.set(extKey, {
          key: extKey,
          word: extInfo.item.word,
          item: extInfo.item,
          family: extInfo.family,
          x: Math.max(84, Math.min(W - 84, cx + Math.cos(angle) * 448)),
          y: Math.max(46, Math.min(H - 42, cy + Math.sin(angle) * 252)),
        });
      }
      crossLinks.push({ ...l, local: localNode, ext: externalNodes.get(extKey) });
    }
  }

  const activeWordKey =
    focusedWord && wordNodes.has(normWord(focusedWord)) ? normWord(focusedWord) : null;

  return `
    <section class="family-galaxy-section" aria-label="词根与同源词星系关系图">
      <div class="section-heading">
        <h2>${ICONS.compass} 词根与单词演化星系</h2>
        <span class="small muted">中心词源 → 语义分支 → 同源单词${
          crossLinks.length ? ` → 跨词族亲戚词（${crossLinks.length} 条外链）` : ''
        } · 点击单词定位图解</span>
      </div>

      <div class="family-galaxy-card">
        <svg class="family-galaxy-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(`${family.root} 词根演化星系`)}">
          <defs>
            <radialGradient id="fg-sky" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stop-color="#1d4a40" />
              <stop offset="58%" stop-color="#102a24" />
              <stop offset="100%" stop-color="#091916" />
            </radialGradient>
            <radialGradient id="fg-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${accent}" stop-opacity="0.34" />
              <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="${W}" height="${H}" rx="20" fill="url(#fg-sky)" />
          <g fill="none" stroke="rgba(206,245,121,0.1)">
            <ellipse cx="${cx}" cy="${cy}" rx="148" ry="102" stroke-dasharray="3 5" />
            <ellipse cx="${cx}" cy="${cy}" rx="308" ry="198" stroke-dasharray="2 7" />
          </g>
          <g>${FAMILY_STARFIELD.map((s) => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" />`).join('')}</g>
          <circle cx="${cx}" cy="${cy}" r="115" fill="url(#fg-core-glow)" pointer-events="none" />
          <g fill="none">
            ${branchNodes.map((b) => `<line x1="${cx}" y1="${cy}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.6" />`).join('')}
            ${Array.from(wordNodes.values()).map((w) => `<path d="${linkCurvePath(w.branchPos, w, cx, cy)}" stroke="${activeWordKey === normWord(w.item.word) ? '#cef579' : accent}" stroke-opacity="0.55" stroke-width="1.6" />`).join('')}
            ${intraLinks.map((l) => `<path d="${linkCurvePath(l.a, l.b, cx, cy)}" stroke="${atlas.wordRelationTypes[l.type].color}" stroke-width="2.2" stroke-opacity="0.88" stroke-dasharray="4 4" />`).join('')}
            ${crossLinks.map((l) => `<path d="${linkCurvePath(l.local, l.ext, cx, cy)}" stroke="${atlas.wordRelationTypes[l.type].color}" stroke-width="2" stroke-opacity="0.88" stroke-dasharray="5 4" />`).join('')}
          </g>
          <g>
            ${branchNodes
              .map((b) => {
                const pw = Math.max(76, b.name.length * 12 + 20);
                return `<g pointer-events="none"><rect x="${(b.x - pw / 2).toFixed(1)}" y="${(b.y - 12).toFixed(1)}" width="${pw}" height="24" rx="12" fill="rgba(13,38,32,0.92)" stroke="${accent}" stroke-opacity="0.6" stroke-width="1.1" /><text x="${b.x.toFixed(1)}" y="${(b.y + 4).toFixed(1)}" text-anchor="middle" fill="#e4f2d8" font-size="11" font-weight="700">${escapeHtml(b.name)}</text></g>`;
              })
              .join('')}
          </g>
          <g pointer-events="none">
            <circle cx="${cx}" cy="${cy}" r="60" fill="#12342c" stroke="${accent}" stroke-width="2.4" />
            <text x="${cx}" y="${cy - 16}" text-anchor="middle" fill="${accent}" font-size="9.5" font-weight="800" letter-spacing="1.2">ETYMON</text>
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#fffef9" font-size="16" font-weight="800">${escapeHtml(shortRootLabel(family.root))}</text>
            <text x="${cx}" y="${cy + 21}" text-anchor="middle" fill="#c3d9cb" font-size="10.5">${escapeHtml(family.coreMeaning.split('（')[0])}</text>
          </g>
          <g>
            ${Array.from(wordNodes.values())
              .map((w) => {
                const norm = normWord(w.item.word);
                const isFocus = activeWordKey === norm;
                const shortZh = w.item.meaning.split('；')[0].slice(0, 8);
                const bw = Math.max(96, Math.max(w.item.word.length * 8.2, shortZh.length * 10.5) + 24);
                return `<g class="fg-word-node ${isFocus ? 'is-focused' : ''}" data-focus-word="${escapeHtml(norm)}" tabindex="0" role="button"><rect x="${(w.x - bw / 2).toFixed(1)}" y="${(w.y - 21).toFixed(1)}" width="${bw.toFixed(1)}" height="42" rx="14" fill="${isFocus ? '#cef579' : '#14372f'}" stroke="${isFocus ? '#fffef9' : accent}" stroke-width="1.6" /><text x="${w.x.toFixed(1)}" y="${(w.y - 2).toFixed(1)}" text-anchor="middle" fill="${isFocus ? '#102922' : '#fffef9'}" font-size="14" font-weight="800">${escapeHtml(w.item.word)}</text><text x="${w.x.toFixed(1)}" y="${(w.y + 13).toFixed(1)}" text-anchor="middle" fill="${isFocus ? '#224c3e' : '#b7cfc0'}" font-size="10.5" font-weight="600">${escapeHtml(shortZh)}</text></g>`;
              })
              .join('')}
          </g>
          <g>
            ${Array.from(externalNodes.values())
              .map((ext) => {
                const bw = Math.max(94, ext.word.length * 8 + 26);
                return `<g class="fg-ext-node" data-open-family="${escapeHtml(ext.family.slug)}" tabindex="0" role="button"><rect x="${(ext.x - bw / 2).toFixed(1)}" y="${(ext.y - 19).toFixed(1)}" width="${bw.toFixed(1)}" height="38" rx="13" fill="rgba(245,199,107,0.14)" stroke="#f5c76b" stroke-width="1.4" stroke-dasharray="4 3" /><text x="${ext.x.toFixed(1)}" y="${(ext.y - 1).toFixed(1)}" text-anchor="middle" fill="#ffe5a3" font-size="13" font-weight="800">${escapeHtml(ext.word)} ↗</text><text x="${ext.x.toFixed(1)}" y="${(ext.y + 12).toFixed(1)}" text-anchor="middle" fill="#d7c99f" font-size="9.5">词根 ${escapeHtml(shortRootLabel(ext.family.root))}</text></g>`;
              })
              .join('')}
          </g>
        </svg>

        ${
          allFamilyWordLinks.length
            ? `
          <div class="fg-word-bridges-strip">
            <span class="fg-strip-title">${ICONS.sparkles} 本词族单词间高光关系：</span>
            <div class="fg-strip-list">
              ${allFamilyWordLinks
                .map((l) => {
                  const meta = atlas.wordRelationTypes[l.type];
                  return `<div class="fg-strip-item"><span class="fg-strip-tag" style="color:${meta.color};border-color:${meta.color}55">${escapeHtml(meta.short)}</span><strong>${escapeHtml(l.from)} ⟷ ${escapeHtml(l.to)}</strong><span>${escapeHtml(l.label)}</span><p>${escapeHtml(l.detail)}</p></div>`;
                })
                .join('')}
            </div>
          </div>`
            : ''
        }
      </div>
    </section>
  `;
}
