import { escapeHtml, ICONS } from './icons.js';

const VIEW_W = 1480;
const VIEW_H = 940;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2 + 8;

const DOMAIN_RX = 465;
const DOMAIN_RY = 285;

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
    const r = (0.55 + next() * 1.45).toFixed(2);
    const o = (0.14 + next() * 0.56).toFixed(2);
    const delay = (next() * 5).toFixed(2);
    const twinkle = i % 4 === 0;
    stars.push({ x, y, r, o, delay, twinkle });
  }
  return stars;
}

const STARFIELD = buildStarfield(140, VIEW_W, VIEW_H, 42071);
const WORD_STARFIELD = buildStarfield(110, 1200, 740, 91307);
const FAMILY_STARFIELD = buildStarfield(75, 1080, 580, 77123);

// Indexes BOTH featured illustrated words and extended cognate words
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

export function computeAtlasLayout(atlas, families) {
  const familyBySlug = new Map(families.map((f) => [f.slug, f]));
  const domainBySlug = new Map();
  const nodes = new Map();
  const domainCenters = [];

  for (const domain of atlas.domains) {
    const baseAngle = rad(domain.angle);
    const dcx = CX + Math.cos(baseAngle) * DOMAIN_RX;
    const dcy = CY + Math.sin(baseAngle) * DOMAIN_RY;

    const lx = CX + Math.cos(baseAngle) * (DOMAIN_RX + 158);
    const ly = CY + Math.sin(baseAngle) * (DOMAIN_RY + 132);

    domainCenters.push({
      ...domain,
      cx: dcx,
      cy: dcy,
      lx: Math.max(115, Math.min(VIEW_W - 115, lx)),
      ly: Math.max(36, Math.min(VIEW_H - 26, ly)),
    });

    const n = domain.slugs.length;
    // Arrange up to 80+ roots per domain cleanly using a golden-angle sunflower spiral
    // sorted by wordTotal descending so the brightest/biggest hubs sit near the heart of each nebula!
    const sortedSlugs = [...domain.slugs]
      .filter((s) => familyBySlug.has(s))
      .sort(
        (a, b) =>
          getFamilyTotalWordCount(familyBySlug.get(b)) -
          getFamilyTotalWordCount(familyBySlug.get(a)),
      );
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const maxRx = 186;
    const maxRy = 132;

    sortedSlugs.forEach((slug, idx) => {
      const family = familyBySlug.get(slug);
      if (!family) return;
      domainBySlug.set(slug, domain);

      let x = dcx;
      let y = dcy;
      if (idx > 0) {
        const frac = Math.sqrt(idx / Math.max(1, sortedSlugs.length - 1));
        const a = baseAngle + idx * goldenAngle;
        x = dcx + Math.cos(a) * (frac * maxRx);
        y = dcy + Math.sin(a) * (frac * maxRy);
      }

      x = Math.max(46, Math.min(VIEW_W - 46, x));
      y = Math.max(46, Math.min(VIEW_H - 42, y));

      nodes.set(slug, {
        slug,
        family,
        domain,
        x,
        y,
        rankInDomain: idx,
        label: shortRootLabel(family.root),
        wordTotal: getFamilyTotalWordCount(family),
        degree: 0,
      });
    });
  }

  for (const link of atlas.links) {
    const a = nodes.get(link.from);
    const b = nodes.get(link.to);
    if (a) a.degree += 1;
    if (b) b.degree += 1;
  }

  return { domainCenters, nodes, domainBySlug };
}

function linkCurvePath(a, b, cx = CX, cy = CY) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const pull = Math.min(0.28, 105 / (dist + 180));
  const qx = mx + (cx - mx) * pull;
  const qy = my + (cy - my) * pull;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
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

function computeViewBox({ baseW, baseH, zoom, focusPoint }) {
  const z = Math.max(1, Math.min(3.2, zoom || 1));
  if (z <= 1.01) return `0 0 ${baseW} ${baseH}`;
  const vw = baseW / z;
  const vh = baseH / z;
  const fx = focusPoint ? focusPoint.x : baseW / 2;
  const fy = focusPoint ? focusPoint.y : baseH / 2;
  const vx = Math.max(0, Math.min(baseW - vw, fx - vw / 2));
  const vy = Math.max(0, Math.min(baseH - vh, fy - vh / 2));
  return `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`;
}

/* ============================================================================
   Main Observatory with Clear Navigation HUD, Search Jump, Zoom & PIE Tracing
   ============================================================================ */
export function renderStarMap({
  atlas,
  families,
  mode = 'roots',
  selectedSlug,
  selectedWord,
  activeDomain,
  activeRelation,
  activeWordRelation = 'all',
  activePieId = null,
  highlightPair,
  mapZoom = 1,
  mapSearch = '',
  mapHistory = [],
  fullView = false,
}) {
  if (!atlas || !families.length) return '';

  const totalUniqueWords = buildWordIndex(families).size;
  const wordLinksCount = atlas.wordLinks?.length || 0;
  const { domainCenters, nodes } = computeAtlasLayout(atlas, families);
  const selectedNode = selectedSlug ? nodes.get(selectedSlug) : null;
  const activeDomainObj =
    activeDomain !== 'all' ? atlas.domains.find((d) => d.id === activeDomain) : null;
  const activePieObj = activePieId
    ? (atlas.pieSuperRoots || []).find((p) => p.id === activePieId)
    : null;

  // Build live quick-jump matches when user types in the Star Map navigation bar
  const q = normWord(mapSearch);
  const searchMatches = [];
  if (q.length >= 2) {
    for (const f of families) {
      const hitFeatured = (f.words || []).find((w) => normWord(w.word) === q);
      const hitExt = (f.extendedWords || []).find((w) => normWord(w) === q);
      if (hitFeatured || hitExt) {
        searchMatches.push({
          word: hitFeatured ? hitFeatured.word : hitExt,
          slug: f.slug,
          root: shortRootLabel(f.root),
          coreMeaning: f.coreMeaning.split('（')[0],
          exact: true,
        });
      }
    }
    if (searchMatches.length < 6) {
      for (const f of families) {
        if (searchMatches.length >= 7) break;
        const already = searchMatches.some((m) => m.slug === f.slug);
        if (already) continue;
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
          const matchedWord =
            (f.words || []).find((w) => normWord(w.word).includes(q))?.word ||
            (f.extendedWords || []).find((w) => normWord(w).includes(q)) ||
            f.words[0]?.word;
          searchMatches.push({
            word: matchedWord,
            slug: f.slug,
            root: shortRootLabel(f.root),
            coreMeaning: f.coreMeaning.split('（')[0],
            exact: false,
          });
        }
      }
    }
  }

  return `
    <section class="starmap-observatory ${fullView ? 'is-full' : ''}" aria-label="词源与单词关系星图">
      <div class="starmap-top">
        <div class="starmap-title-block">
          <div class="starmap-kicker-row">
            <span class="starmap-kicker">
              ${ICONS.compass} ETYMOLOGY CONSTELLATION · ${families.length} 词源 · ${totalUniqueWords.toLocaleString()} 常见同源词
            </span>
            <div class="starmap-mode-switch" role="tablist" aria-label="切换星图层级">
              <button
                type="button"
                role="tab"
                aria-selected="${mode === 'roots' ? 'true' : 'false'}"
                class="starmap-mode-btn ${mode === 'roots' ? 'is-active' : ''}"
                data-map-mode="roots"
              >
                词源星图（${families.length} 词根）
              </button>
              <button
                type="button"
                role="tab"
                aria-selected="${mode === 'words' ? 'true' : 'false'}"
                class="starmap-mode-btn ${mode === 'words' ? 'is-active' : ''}"
                data-map-mode="words"
              >
                单词关系网（${wordLinksCount} 对词桥）
              </button>
            </div>
          </div>
          <h2>${mode === 'words' ? '单词之间的隐藏溯源关系网' : '英语词源与高频词汇关系星图'}</h2>
          <p>
            ${
              mode === 'words'
                ? `把 <strong>双生同源词</strong>（chief × chef、shirt × skirt、rule × right）、<strong>跨族构词拼合</strong> 与 <strong>意象跳变</strong>（cosmos × cosmetic、cure × curious、love × believe）织成一眼看透的单词关系星网。`
                : `用 <strong>6 大具身认知星域</strong>、<strong>${atlas.pieSuperRoots?.length || 8} 大原始印欧（PIE）超星系</strong> 与 <strong>${atlas.links.length} 条引力连线</strong>，把 <strong>${totalUniqueWords.toLocaleString()} 个英语常见词</strong> 收拢进同一片可导航星空。`
            }
          </p>
        </div>

        ${
          mode === 'words'
            ? renderWordRelationFilters(atlas, activeWordRelation)
            : renderRootRelationFilters(atlas, activeRelation)
        }
      </div>

      <!-- Clear Star Map Navigation HUD: Search Jump + Breadcrumb Trail + Zoom Controls -->
      <div class="starmap-nav-hud" aria-label="星图导航控制条">
        <div class="starmap-nav-search-wrap">
          <label class="starmap-nav-search">
            ${ICONS.search}
            <input
              id="starmap-jump-input"
              value="${escapeHtml(mapSearch)}"
              placeholder="在星图中定位任意单词或词根（如 knowledge、president、believe…）"
              autocomplete="off"
              spellcheck="false"
            />
            ${
              mapSearch
                ? `<button type="button" class="starmap-clear-search" data-action="clear-map-search" aria-label="清空星图定位">×</button>`
                : ''
            }
          </label>
          ${
            searchMatches.length
              ? `
            <div class="starmap-jump-results" role="listbox" aria-label="星图定位建议">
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
                  <span>→ 词根 ${escapeHtml(m.root)}（${escapeHtml(m.coreMeaning)}）</span>
                </button>`,
                )
                .join('')}
            </div>`
              : q.length >= 2
                ? `<div class="starmap-jump-results"><span class="starmap-jump-empty">当前星图暂未收录 “${escapeHtml(mapSearch)}”</span></div>`
                : ''
          }
        </div>

        <nav class="starmap-breadcrumb" aria-label="当前星图位置导航">
          <button type="button" class="crumb-btn" data-action="reset-map-view">全星图</button>
          ${
            activePieObj
              ? `<i>›</i><span class="crumb-active">PIE ${escapeHtml(activePieObj.pie)}（${escapeHtml(activePieObj.meaning)}）</span>`
              : ''
          }
          ${
            !activePieObj && activeDomainObj
              ? `<i>›</i><button type="button" class="crumb-btn" data-map-domain="${escapeHtml(activeDomainObj.id)}">${escapeHtml(activeDomainObj.name)}</button>`
              : ''
          }
          ${
            selectedNode
              ? `<i>›</i><button type="button" class="crumb-btn ${!selectedWord ? 'is-current' : ''}" data-map-node="${escapeHtml(selectedNode.slug)}">${escapeHtml(selectedNode.label)}</button>`
              : ''
          }
          ${
            selectedWord
              ? `<i>›</i><span class="crumb-active">${escapeHtml(selectedWord)}</span>`
              : ''
          }
        </nav>

        <div class="starmap-zoom-controls" role="group" aria-label="星图缩放与导航">
          ${
            mapHistory.length > 1
              ? `<button type="button" class="starmap-hud-btn" data-action="map-back" title="返回上一个查看的星辰">← 上一颗星</button>`
              : ''
          }
          <button type="button" class="starmap-hud-btn" data-map-zoom="out" aria-label="缩小星图" title="缩小">${ICONS.zoomOut}</button>
          <span class="starmap-zoom-readout">${Math.round((mapZoom || 1) * 100)}%</span>
          <button type="button" class="starmap-hud-btn" data-map-zoom="in" aria-label="放大聚焦当前星辰" title="放大聚焦">${ICONS.zoomIn}</button>
          <button type="button" class="starmap-hud-btn" data-action="reset-map-view" aria-label="重置全星图视角" title="重置视角">${ICONS.maximize} 重置</button>
        </div>
      </div>

      ${
        mode === 'words'
          ? renderWordNetworkBody({
              atlas,
              families,
              selectedWord,
              activeWordRelation,
              mapZoom,
            })
          : renderRootConstellationBody({
              atlas,
              families,
              domainCenters,
              nodes,
              selectedNode,
              selectedWord,
              activeDomain,
              activeRelation,
              activePieObj,
              highlightPair,
              mapZoom,
            })
      }
    </section>
  `;
}

function renderRootRelationFilters(atlas, activeRelation) {
  return `
    <div class="starmap-relation-filters" role="group" aria-label="按词根关系筛选连线">
      <button
        type="button"
        class="starmap-rel-pill ${activeRelation === 'all' ? 'is-active' : ''}"
        data-map-relation="all"
      >
        <i style="background:#fffef9"></i> 全部连线（${atlas.links.length}）
      </button>
      ${Object.entries(atlas.relationTypes)
        .map(([key, meta]) => {
          const count = atlas.links.filter((l) => l.type === key).length;
          return `
          <button
            type="button"
            class="starmap-rel-pill ${activeRelation === key ? 'is-active' : ''}"
            data-map-relation="${escapeHtml(key)}"
            title="${escapeHtml(meta.description)}"
          >
            <i style="background:${meta.color}"></i> ${escapeHtml(meta.label)}（${count}）
          </button>`;
        })
        .join('')}
    </div>
  `;
}

function renderWordRelationFilters(atlas, activeWordRelation) {
  const list = atlas.wordLinks || [];
  return `
    <div class="starmap-relation-filters" role="group" aria-label="按单词关系筛选连线">
      <button
        type="button"
        class="starmap-rel-pill ${activeWordRelation === 'all' ? 'is-active' : ''}"
        data-word-relation="all"
      >
        <i style="background:#fffef9"></i> 全部词桥（${list.length}）
      </button>
      ${Object.entries(atlas.wordRelationTypes || {})
        .map(([key, meta]) => {
          const count = list.filter((l) => l.type === key).length;
          return `
          <button
            type="button"
            class="starmap-rel-pill ${activeWordRelation === key ? 'is-active' : ''}"
            data-word-relation="${escapeHtml(key)}"
            title="${escapeHtml(meta.description)}"
          >
            <i style="background:${meta.color}"></i> ${escapeHtml(meta.label)}（${count}）
          </button>`;
        })
        .join('')}
    </div>
  `;
}

function renderRootConstellationBody({
  atlas,
  families,
  domainCenters,
  nodes,
  selectedNode,
  selectedWord,
  activeDomain,
  activeRelation,
  activePieObj,
  highlightPair,
  mapZoom,
}) {
  const wordIndex = buildWordIndex(families);
  const visibleLinks = atlas.links.filter(
    (l) => activeRelation === 'all' || l.type === activeRelation,
  );

  const pieSet = activePieObj ? new Set(activePieObj.slugs) : null;
  const neighborSet = new Set();
  if (selectedNode) {
    neighborSet.add(selectedNode.slug);
    for (const l of visibleLinks) {
      if (l.from === selectedNode.slug) neighborSet.add(l.to);
      if (l.to === selectedNode.slug) neighborSet.add(l.from);
    }
  }
  const pairSet = highlightPair ? new Set([highlightPair.from, highlightPair.to]) : null;

  // Focus point for smooth zoom navigation
  let focusPoint = null;
  if (selectedNode) {
    focusPoint = { x: selectedNode.x, y: selectedNode.y };
  } else if (activeDomain !== 'all') {
    const dc = domainCenters.find((d) => d.id === activeDomain);
    if (dc) focusPoint = { x: dc.cx, y: dc.cy };
  }
  const viewBox = computeViewBox({ baseW: VIEW_W, baseH: VIEW_H, zoom: mapZoom, focusPoint });

  // Compute orbiting word satellites around selected root star (shows up to 8 top words)
  const satellites = [];
  if (selectedNode) {
    const primary = selectedNode.family.words || [];
    const extra = (selectedNode.family.extendedWords || [])
      .slice(0, Math.max(0, 8 - primary.length))
      .map((w) => wordIndex.get(normWord(w))?.item)
      .filter(Boolean);
    const orbitWords = [...primary, ...extra].slice(0, 8);
    const count = orbitWords.length;
    const orbitR = 64;
    const inwardAngle = Math.atan2(CY - selectedNode.y, CX - selectedNode.x);
    orbitWords.forEach((w, idx) => {
      const angle = inwardAngle + (idx / count) * Math.PI * 2;
      const sx = Math.max(52, Math.min(VIEW_W - 52, selectedNode.x + Math.cos(angle) * orbitR));
      const sy = Math.max(40, Math.min(VIEW_H - 30, selectedNode.y + Math.sin(angle) * (orbitR * 0.84)));
      satellites.push({
        word: w.word,
        item: w,
        x: sx,
        y: sy,
        links: getWordLinksForWord(atlas, w.word),
      });
    });
  }

  return `
    <!-- 6 Cognitive Domain Navigator -->
    <div class="starmap-domain-bar" role="tablist" aria-label="按六大认知星域聚焦">
      <button
        type="button"
        role="tab"
        aria-selected="${activeDomain === 'all' && !activePieObj ? 'true' : 'false'}"
        class="starmap-domain-pill ${activeDomain === 'all' && !activePieObj ? 'is-active' : ''}"
        data-map-domain="all"
      >
        <span>全星图（${families.length}）</span>
      </button>
      ${atlas.domains
        .map(
          (d) => `
        <button
          type="button"
          role="tab"
          aria-selected="${activeDomain === d.id ? 'true' : 'false'}"
          class="starmap-domain-pill ${activeDomain === d.id ? 'is-active' : ''}"
          data-map-domain="${escapeHtml(d.id)}"
          style="--domain-color: ${d.color}"
        >
          <b style="background:${d.color}"></b>
          <span>${escapeHtml(d.name)}</span>
          <small>${d.slugs.length}</small>
        </button>`,
        )
        .join('')}
    </div>

    <!-- Ancient PIE Super-Root Ancestry Bar -->
    ${
      atlas.pieSuperRoots?.length
        ? `
      <div class="starmap-pie-bar" aria-label="远古原始印欧超词根溯源导航">
        <span class="starmap-pie-label">远古 PIE 溯源：</span>
        <div class="starmap-pie-chips">
          ${atlas.pieSuperRoots
            .map(
              (p) => `
            <button
              type="button"
              class="starmap-pie-chip ${activePieObj?.id === p.id ? 'is-active' : ''}"
              data-map-pie="${escapeHtml(p.id)}"
              title="${escapeHtml(p.story)}"
            >
              <strong>${escapeHtml(p.pie)}</strong>
              <span>${escapeHtml(p.meaning)}</span>
            </button>`,
            )
            .join('')}
        </div>
      </div>`
        : ''
    }

    <div class="starmap-stage-grid">
      <div class="starmap-canvas-wrap">
        <svg
          class="starmap-svg"
          viewBox="${viewBox}"
          role="img"
          aria-label="103 组英语词源家族、卫星同源词与六大认知星域的交互式星座星图"
        >
          <defs>
            <radialGradient id="etyma-sky-grad" cx="50%" cy="48%" r="65%">
              <stop offset="0%" stop-color="#193e36" />
              <stop offset="55%" stop-color="#0f2823" />
              <stop offset="100%" stop-color="#081714" />
            </radialGradient>
            <filter id="star-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            ${domainCenters
              .map(
                (d) => `
              <radialGradient id="nebula-${d.id}" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="${d.color}" stop-opacity="0.22" />
                <stop offset="58%" stop-color="${d.color}" stop-opacity="0.06" />
                <stop offset="100%" stop-color="${d.color}" stop-opacity="0" />
              </radialGradient>`,
              )
              .join('')}
          </defs>

          <rect x="0" y="0" width="${VIEW_W}" height="${VIEW_H}" rx="20" fill="url(#etyma-sky-grad)" />

          <g class="starmap-orbits" fill="none" stroke="rgba(206, 245, 121, 0.08)">
            <ellipse cx="${CX}" cy="${CY}" rx="180" ry="112" stroke-dasharray="3 6" />
            <ellipse cx="${CX}" cy="${CY}" rx="425" ry="258" stroke-dasharray="2 8" />
            <ellipse cx="${CX}" cy="${CY}" rx="590" ry="365" stroke="rgba(255, 254, 249, 0.05)" />
            <line x1="${CX - 600}" y1="${CY}" x2="${CX + 600}" y2="${CY}" stroke="rgba(255, 254, 249, 0.035)" />
            <line x1="${CX}" y1="${CY - 380}" x2="${CX}" y2="${CY + 380}" stroke="rgba(255, 254, 249, 0.035)" />
          </g>

          <g class="starmap-bg-stars">
            ${STARFIELD.map(
              (s) =>
                `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" ${
                  s.twinkle ? `class="starmap-twinkle" style="animation-delay:${s.delay}s"` : ''
                } />`,
            ).join('')}
          </g>

          <g class="starmap-nebulae">
            ${domainCenters
              .map((d) => {
                const dimmed = (activeDomain !== 'all' && activeDomain !== d.id) || !!pieSet;
                return `
                <g class="starmap-nebula ${dimmed ? 'is-dimmed' : ''}" data-map-domain="${escapeHtml(d.id)}">
                  <ellipse cx="${d.cx.toFixed(1)}" cy="${d.cy.toFixed(1)}" rx="228" ry="158" fill="url(#nebula-${d.id})" />
                  <ellipse
                    cx="${d.cx.toFixed(1)}"
                    cy="${d.cy.toFixed(1)}"
                    rx="198"
                    ry="140"
                    fill="none"
                    stroke="${d.color}"
                    stroke-opacity="${activeDomain === d.id ? '0.52' : '0.16'}"
                    stroke-width="${activeDomain === d.id ? '1.5' : '1'}"
                    stroke-dasharray="4 6"
                  />
                </g>`;
              })
              .join('')}
          </g>

          <g class="starmap-core-emblem" pointer-events="none">
            <circle cx="${CX}" cy="${CY}" r="48" fill="rgba(11, 31, 26, 0.78)" stroke="rgba(206, 245, 121, 0.32)" stroke-width="1.3" />
            <circle cx="${CX}" cy="${CY}" r="39" fill="none" stroke="rgba(245, 199, 107, 0.24)" stroke-dasharray="2 4" />
            <text x="${CX}" y="${CY - 7}" text-anchor="middle" fill="#cef579" font-size="11.5" font-weight="800" letter-spacing="1.6">ETYMON</text>
            <text x="${CX}" y="${CY + 9}" text-anchor="middle" fill="#c3d9cb" font-size="10">印欧 · 具身原点</text>
            <text x="${CX}" y="${CY + 23}" text-anchor="middle" fill="#8fb3a1" font-size="9">${families.length} 词源</text>
          </g>

          <!-- Cross-Root Constellation Edges -->
          <g class="starmap-edges">
            ${visibleLinks
              .map((link) => {
                const a = nodes.get(link.from);
                const b = nodes.get(link.to);
                if (!a || !b) return '';
                const meta = atlas.relationTypes[link.type];
                const isPair = pairSet && pairSet.has(link.from) && pairSet.has(link.to);
                const isPieHit = pieSet && pieSet.has(link.from) && pieSet.has(link.to);
                const touchesSelected =
                  selectedNode &&
                  (link.from === selectedNode.slug || link.to === selectedNode.slug);
                const touchesDomain =
                  activeDomain === 'all' ||
                  a.domain.id === activeDomain ||
                  b.domain.id === activeDomain;

                let stateClass = '';
                if (isPair || isPieHit || touchesSelected) stateClass = 'is-highlighted';
                else if (selectedNode || pairSet || pieSet || !touchesDomain) stateClass = 'is-dimmed';

                const dash =
                  link.type === 'pie' ? '' : link.type === 'compound' ? '6 4' : '2 4';
                return `
                <path
                  class="starmap-edge starmap-edge-${link.type} ${stateClass}"
                  d="${linkCurvePath(a, b)}"
                  stroke="${meta.color}"
                  ${dash ? `stroke-dasharray="${dash}"` : ''}
                  data-edge-from="${escapeHtml(link.from)}"
                  data-edge-to="${escapeHtml(link.to)}"
                >
                  <title>${escapeHtml(`${a.label} ⟷ ${b.label}｜${meta.short}：${link.bridge}`)}</title>
                </path>`;
              })
              .join('')}
          </g>

          <!-- Domain Constellation Labels -->
          <g class="starmap-domain-labels">
            ${domainCenters
              .map((d) => {
                const dimmed = (activeDomain !== 'all' && activeDomain !== d.id) || !!pieSet;
                return `
                <g
                  class="starmap-domain-label ${dimmed ? 'is-dimmed' : ''}"
                  data-map-domain="${escapeHtml(d.id)}"
                  style="cursor:pointer"
                >
                  <text
                    x="${d.lx.toFixed(1)}"
                    y="${(d.ly - 4).toFixed(1)}"
                    text-anchor="middle"
                    fill="${d.color}"
                    font-size="14"
                    font-weight="800"
                  >${escapeHtml(d.name)}</text>
                  <text
                    x="${d.lx.toFixed(1)}"
                    y="${(d.ly + 11).toFixed(1)}"
                    text-anchor="middle"
                    fill="rgba(220, 236, 224, 0.56)"
                    font-size="9.5"
                    font-weight="700"
                    letter-spacing="1.2"
                  >${escapeHtml(d.en)}</text>
                </g>`;
              })
              .join('')}
          </g>

          <!-- Root Star Nodes with clean progressive label LOD (Level of Detail) -->
          <g class="starmap-nodes">
            ${Array.from(nodes.values())
              .map((node) => {
                const isSelected = selectedNode && selectedNode.slug === node.slug;
                const isNeighbor = selectedNode && neighborSet.has(node.slug);
                const isPair = pairSet && pairSet.has(node.slug);
                const isPie = pieSet && pieSet.has(node.slug);
                const inDomain = activeDomain === 'all' || node.domain.id === activeDomain;

                let nodeClass = '';
                if (isSelected) nodeClass = 'is-selected';
                else if (isPair || isPie || isNeighbor) nodeClass = 'is-connected';
                else if (selectedNode || pairSet || pieSet || !inDomain) nodeClass = 'is-dimmed';

                // Star magnitude reflects total connected common words + cross-root degree
                const sizeBoost = Math.min(3.4, Math.log2(Math.max(2, node.wordTotal)) * 0.5);
                const radius = isSelected ? 9.5 : Math.min(7.8, 3.0 + sizeBoost + node.degree * 0.22);
                const haloRadius = radius + (isSelected ? 8.5 : 3.2);
                const labelY = node.y + radius + 11;

                // Level-of-detail labeling: show top hub labels at 100%, show more as user focuses domain or zooms in!
                const showLabel =
                  !isSelected &&
                  (isNeighbor ||
                    isPair ||
                    isPie ||
                    (mapZoom >= 1.75 && inDomain) ||
                    (activeDomain !== 'all' && inDomain && node.rankInDomain < 26) ||
                    (activeDomain === 'all' && node.rankInDomain < 9));

                return `
                <g
                  class="starmap-node ${nodeClass}"
                  data-map-node="${escapeHtml(node.slug)}"
                  tabindex="0"
                  role="button"
                  aria-label="${escapeHtml(`${node.family.root}：${node.family.title}（共 ${node.wordTotal} 个同源词）`)}"
                >
                  <title>${escapeHtml(`${node.family.root} · ${node.family.coreMeaning}（${node.wordTotal} 词）`)}</title>
                  <circle
                    class="starmap-node-halo"
                    cx="${node.x.toFixed(1)}"
                    cy="${node.y.toFixed(1)}"
                    r="${haloRadius.toFixed(1)}"
                    fill="${node.domain.color}"
                  />
                  <circle
                    class="starmap-node-dot"
                    cx="${node.x.toFixed(1)}"
                    cy="${node.y.toFixed(1)}"
                    r="${radius.toFixed(1)}"
                    fill="${isSelected ? '#fffef9' : node.domain.color}"
                    stroke="${isSelected ? node.domain.color : '#0c221d'}"
                    stroke-width="${isSelected ? '2.8' : '1.2'}"
                    ${isSelected || isPair || isPie ? 'filter="url(#star-glow)"' : ''}
                  />
                  ${
                    showLabel
                      ? `<text
                          class="starmap-node-label"
                          x="${node.x.toFixed(1)}"
                          y="${labelY.toFixed(1)}"
                          text-anchor="middle"
                        >${escapeHtml(node.label)}</text>`
                      : ''
                  }
                </g>`;
              })
              .join('')}
          </g>

          <!-- Orbiting Word Satellites around the selected Root Star -->
          ${
            selectedNode
              ? `
            <g class="starmap-satellites">
              <circle
                cx="${selectedNode.x.toFixed(1)}"
                cy="${selectedNode.y.toFixed(1)}"
                r="62"
                fill="rgba(8, 23, 20, 0.38)"
                stroke="${selectedNode.domain.color}"
                stroke-opacity="0.52"
                stroke-width="1.1"
                stroke-dasharray="3 4"
                pointer-events="none"
              />
              ${satellites
                .map((sat) => {
                  const isWordSelected =
                    selectedWord && normWord(selectedWord) === normWord(sat.word);
                  const hasCrossBridge = sat.links.some((l) => {
                    const other = wordIndex.get(normWord(l.otherWord));
                    return other && other.family.slug !== selectedNode.slug;
                  });
                  const halfW = Math.max(28, sat.word.length * 4.1 + 12);
                  return `
                  <line
                    x1="${selectedNode.x.toFixed(1)}"
                    y1="${selectedNode.y.toFixed(1)}"
                    x2="${sat.x.toFixed(1)}"
                    y2="${sat.y.toFixed(1)}"
                    stroke="${isWordSelected ? '#cef579' : selectedNode.domain.color}"
                    stroke-opacity="${isWordSelected ? '0.95' : '0.58'}"
                    stroke-width="${isWordSelected ? '1.8' : '1.1'}"
                    pointer-events="none"
                  />
                  <g
                    class="starmap-sat-node ${isWordSelected ? 'is-active' : ''}"
                    data-map-sat-word="${escapeHtml(sat.word)}"
                    tabindex="0"
                    role="button"
                    aria-label="${escapeHtml(`单词 ${sat.word}：${sat.item.meaning}`)}"
                  >
                    <rect
                      x="${(sat.x - halfW).toFixed(1)}"
                      y="${(sat.y - 10).toFixed(1)}"
                      width="${(halfW * 2).toFixed(1)}"
                      height="20"
                      rx="10"
                      fill="${isWordSelected ? '#cef579' : 'rgba(11, 31, 26, 0.94)'}"
                      stroke="${isWordSelected ? '#fffef9' : hasCrossBridge ? '#f5c76b' : selectedNode.domain.color}"
                      stroke-width="${isWordSelected ? '1.6' : '1.1'}"
                    />
                    <text
                      x="${sat.x.toFixed(1)}"
                      y="${(sat.y + 3.8).toFixed(1)}"
                      text-anchor="middle"
                      fill="${isWordSelected ? '#102822' : '#f4f8ec'}"
                      font-size="10.5"
                      font-weight="700"
                    >${escapeHtml(sat.word)}</text>
                  </g>`;
                })
                .join('')}
              <text
                class="starmap-node-label"
                x="${selectedNode.x.toFixed(1)}"
                y="${(selectedNode.y - 16).toFixed(1)}"
                text-anchor="middle"
                style="fill:#cef579;font-size:13.5px;font-weight:800"
              >${escapeHtml(selectedNode.label)}</text>
            </g>`
              : ''
          }
        </svg>

        <div class="starmap-canvas-legend">
          <span><i class="legend-line solid" style="border-color:#f5c76b"></i> 实线：远古 PIE 同源</span>
          <span><i class="legend-line dashed" style="border-color:#cef579"></i> 虚线：复合词枢纽</span>
          <span><i class="legend-line dotted" style="border-color:#6bd3c2"></i> 点线：平行意象镜像</span>
          <span class="starmap-canvas-tip">支持顶部搜索定位与缩放 · 点击词根展开卫星词</span>
        </div>
      </div>

      <aside class="starmap-inspector" aria-label="星辰与单词详情面板">
        ${renderRootInspector({
          atlas,
          nodes,
          wordIndex,
          selectedNode,
          selectedWord,
          activeDomain,
          activeRelation,
          activePieObj,
        })}
      </aside>
    </div>

    <div class="starmap-featured-bar">
      <span class="starmap-featured-label">${ICONS.sparkles} 惊艳跨族连接导览：</span>
      <div class="starmap-featured-chips">
        ${atlas.featuredLinks
          .map((item) => {
            const active =
              highlightPair &&
              highlightPair.from === item.from &&
              highlightPair.to === item.to;
            return `
            <button
              type="button"
              class="starmap-featured-chip ${active ? 'is-active' : ''}"
              data-featured-from="${escapeHtml(item.from)}"
              data-featured-to="${escapeHtml(item.to)}"
            >
              <strong>${escapeHtml(item.headline)}</strong>
              <span>${escapeHtml(item.teaser)}</span>
            </button>`;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderRootInspector({
  atlas,
  nodes,
  wordIndex,
  selectedNode,
  selectedWord,
  activeDomain,
  activeRelation,
  activePieObj,
}) {
  if (activePieObj && !selectedNode) {
    const pieNodes = activePieObj.slugs.map((s) => nodes.get(s)).filter(Boolean);
    return `
      <div class="inspector-domain-head">
        <span class="inspector-badge" style="color:#f5c76b;border-color:#f5c76b66">
          PROTO-INDO-EUROPEAN · 原始印欧超词根
        </span>
        <h3>${escapeHtml(activePieObj.pie)} · ${escapeHtml(activePieObj.meaning)}</h3>
        <p>${escapeHtml(activePieObj.story)}</p>
      </div>
      <div class="inspector-domain-list">
        ${pieNodes
          .map(
            (n) => `
          <button type="button" class="inspector-mini-node" data-map-node="${escapeHtml(n.slug)}">
            <div>
              <strong>${escapeHtml(n.family.root)}</strong>
              <span>${escapeHtml(n.family.coreMeaning)}</span>
            </div>
            <small>${n.wordTotal} 词</small>
          </button>`,
          )
          .join('')}
      </div>
      <button type="button" class="button outline inspector-reset-btn" data-action="reset-map-view">
        返回全星图概览
      </button>
    `;
  }

  if (!selectedNode) {
    const focusedDomain =
      activeDomain !== 'all' ? atlas.domains.find((d) => d.id === activeDomain) : null;

    if (focusedDomain) {
      const domainNodes = focusedDomain.slugs.map((s) => nodes.get(s)).filter(Boolean);
      const totalWords = domainNodes.reduce((s, n) => s + n.wordTotal, 0);
      return `
        <div class="inspector-domain-head" style="--domain-color:${focusedDomain.color}">
          <span class="inspector-badge" style="color:${focusedDomain.color};border-color:${focusedDomain.color}55">
            ${escapeHtml(focusedDomain.en)} · ${domainNodes.length} 词源 · ${totalWords} 词
          </span>
          <h3>${escapeHtml(focusedDomain.name)}</h3>
          <p>${escapeHtml(focusedDomain.subtitle)}</p>
        </div>
        <div class="inspector-domain-list">
          ${domainNodes
            .map(
              (n) => `
            <button type="button" class="inspector-mini-node" data-map-node="${escapeHtml(n.slug)}">
              <div>
                <strong>${escapeHtml(n.family.root)}</strong>
                <span>${escapeHtml(n.family.coreMeaning)}</span>
              </div>
              <small>${n.wordTotal} 词</small>
            </button>`,
            )
            .join('')}
        </div>
        <button type="button" class="button outline inspector-reset-btn" data-action="reset-map-view">
          返回全星图概览
        </button>
      `;
    }

    return `
      <div class="inspector-intro">
        <span class="inspector-badge">CONSTELLATION NAVIGATOR</span>
        <h3>点亮任意词源之星</h3>
        <p>
          点击任意星辰展开它的卫星词，或使用上方搜索框直接定位任意常见英语单词（如 <strong>knowledge</strong>、<strong>believe</strong>、<strong>president</strong>）。
        </p>
        <div class="inspector-stat-grid">
          <div>
            <strong>${nodes.size}</strong>
            <span>词源星辰</span>
          </div>
          <div>
            <strong>${wordIndex.size.toLocaleString()}</strong>
            <span>常见同源词</span>
          </div>
          <div>
            <strong>${atlas.links.length + (atlas.wordLinks?.length || 0)}</strong>
            <span>溯源连线</span>
          </div>
        </div>
        <div class="inspector-highlights">
          <p class="inspector-subhead">热门超大词源枢纽：</p>
          <div class="inspector-hub-chips">
            ${['stare-stand', 'facere-make', 'capere-take', 'regere-rule', 'gen-birth', 'gno-know']
              .map((slug) => nodes.get(slug))
              .filter(Boolean)
              .map(
                (n) => `
              <button type="button" class="inspector-hub-chip" data-map-node="${escapeHtml(n.slug)}">
                <i style="background:${n.domain.color}"></i>
                <strong>${escapeHtml(n.label)}</strong>
                <span>${n.wordTotal} 词</span>
              </button>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Word-level focus card when a satellite/extended word is selected
  const satLookup = selectedWord ? wordIndex.get(normWord(selectedWord)) : null;
  const satEntry =
    satLookup && satLookup.family.slug === selectedNode.slug ? satLookup.item : null;

  if (satEntry) {
    const wordLinks = getWordLinksForWord(atlas, satEntry.word);
    return `
      <div class="inspector-selected">
        ${
          satEntry.imageUrl
            ? `
          <div class="inspector-thumb">
            <img src="./${escapeHtml(satEntry.imageUrl)}" alt="${escapeHtml(satEntry.word)}" />
            <span class="inspector-domain-tag" style="background:${selectedNode.domain.color}">
              ${escapeHtml(satEntry.branch)}
            </span>
            <button type="button" class="inspector-back-root" data-map-node="${escapeHtml(selectedNode.slug)}">
              ← 回到词根 ${escapeHtml(selectedNode.label)}
            </button>
          </div>`
            : `
          <div class="inspector-no-thumb" style="--domain-color:${selectedNode.domain.color}">
            <span class="inspector-domain-pill-inline" style="background:${selectedNode.domain.color}">
              ${escapeHtml(selectedNode.domain.name)}
            </span>
            <button type="button" class="inspector-back-root-inline" data-map-node="${escapeHtml(selectedNode.slug)}">
              ← 回到词根 ${escapeHtml(selectedNode.label)}
            </button>
          </div>`
        }
        <div class="inspector-body">
          <div class="inspector-root-row">
            <h3>${escapeHtml(satEntry.word)}</h3>
            <span>${escapeHtml(satEntry.partOfSpeech)}</span>
          </div>
          <p class="inspector-title">${escapeHtml(satEntry.meaning)}</p>
          <div class="inspector-word-literal">${escapeHtml(satEntry.literal)}</div>
          <p class="inspector-word-conn">${escapeHtml(satEntry.connection)}</p>

          <a class="button primary inspector-open-btn" href="#/roots/${escapeHtml(selectedNode.slug)}">
            进入词族「${escapeHtml(selectedNode.label)}」（${selectedNode.wordTotal} 词） ${ICONS.arrowRight}
          </a>

          <div class="inspector-links-section">
            <div class="inspector-links-head">
              <span>与「${escapeHtml(satEntry.word)}」相连的单词</span>
              <strong>${wordLinks.length} 条</strong>
            </div>
            ${
              wordLinks.length
                ? `
              <div class="inspector-links-list">
                ${wordLinks
                  .map((wl) => {
                    const otherInfo = wordIndex.get(normWord(wl.otherWord));
                    const meta = atlas.wordRelationTypes[wl.type];
                    if (!otherInfo) return '';
                    return `
                    <button
                      type="button"
                      class="inspector-link-card"
                      data-jump-word="${escapeHtml(otherInfo.item.word)}"
                      data-jump-slug="${escapeHtml(otherInfo.family.slug)}"
                    >
                      <div class="inspector-link-top">
                        <span class="inspector-rel-tag" style="color:${meta.color};border-color:${meta.color}55">
                          ${escapeHtml(meta.short)}
                        </span>
                        <strong>${escapeHtml(otherInfo.item.word)}</strong>
                      </div>
                      <div class="inspector-link-bridge">${escapeHtml(wl.label)}</div>
                      <p>${escapeHtml(wl.detail)}</p>
                    </button>`;
                  })
                  .join('')}
              </div>`
                : `<p class="inspector-empty-links">它与同族其余 ${selectedNode.wordTotal - 1} 个常见词血脉相连，点击上方按钮查看完整同源词云。</p>`
            }
          </div>
        </div>
      </div>
    `;
  }

  const family = selectedNode.family;
  const lead = family.words?.[0];
  const links = getLinksForSlug(atlas, selectedNode.slug).filter(
    (l) => activeRelation === 'all' || l.type === activeRelation,
  );
  const extPreview = (family.extendedWords || []).slice(0, 10);
  const extMore = Math.max(0, (family.extendedWords?.length || 0) - extPreview.length);

  return `
    <div class="inspector-selected">
      ${
        lead?.imageUrl
          ? `
        <div class="inspector-thumb">
          <img src="./${escapeHtml(lead.imageUrl)}" alt="${escapeHtml(lead.word)}" />
          <span class="inspector-domain-tag" style="background:${selectedNode.domain.color}">
            ${escapeHtml(selectedNode.domain.name)}
          </span>
          <span class="inspector-origin-tag">${escapeHtml(family.originLanguage)}</span>
        </div>`
          : `
        <div class="inspector-no-thumb" style="--domain-color:${selectedNode.domain.color}">
          <span class="inspector-domain-pill-inline" style="background:${selectedNode.domain.color}">
            ${escapeHtml(selectedNode.domain.name)}
          </span>
          <span class="inspector-origin-inline">${escapeHtml(family.originLanguage)}</span>
        </div>`
      }

      <div class="inspector-body">
        <div class="inspector-root-row">
          <h3>${escapeHtml(family.root)}</h3>
          <span>${escapeHtml(family.coreMeaning)}</span>
        </div>
        <p class="inspector-title">${escapeHtml(family.title)}</p>
        <div class="inspector-words">
          ${(family.words || [])
            .map(
              (w) =>
                `<button type="button" class="inspector-word-btn" data-map-sat-word="${escapeHtml(w.word)}">${escapeHtml(w.word)}</button>`,
            )
            .join('')}
          ${extPreview
            .map(
              (w) =>
                `<button type="button" class="inspector-word-btn is-ext" data-map-sat-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`,
            )
            .join('')}
          ${extMore > 0 ? `<span class="inspector-word-more">+${extMore} 词</span>` : ''}
        </div>

        <a class="button primary inspector-open-btn" href="#/roots/${escapeHtml(family.slug)}">
          进入完整词族（共 ${selectedNode.wordTotal} 个常见同源词） ${ICONS.arrowRight}
        </a>

        <div class="inspector-links-section">
          <div class="inspector-links-head">
            <span>跨词族溯源连线</span>
            <strong>${links.length} 条</strong>
          </div>
          ${
            links.length
              ? `
            <div class="inspector-links-list">
              ${links
                .map((l) => {
                  const other = nodes.get(l.otherSlug);
                  const meta = atlas.relationTypes[l.type];
                  if (!other) return '';
                  return `
                  <button
                    type="button"
                    class="inspector-link-card"
                    data-map-node="${escapeHtml(other.slug)}"
                  >
                    <div class="inspector-link-top">
                      <span class="inspector-rel-tag" style="color:${meta.color};border-color:${meta.color}55">
                        ${escapeHtml(meta.short)}
                      </span>
                      <strong>${escapeHtml(other.family.root)}</strong>
                    </div>
                    <div class="inspector-link-bridge">${escapeHtml(l.bridge)}</div>
                    <p>${escapeHtml(l.detail)}</p>
                  </button>`;
                })
                .join('')}
            </div>`
              : `<p class="inspector-empty-links">当前筛选条件下暂无连线，可切换上方“全部连线”查看。</p>`
          }
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
   Mode 2: Global Word-to-Word Relationship Constellation Network
   ============================================================================ */
function renderWordNetworkBody({ atlas, families, selectedWord, activeWordRelation, mapZoom }) {
  const W = 1200;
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
    (a, b) =>
      a.domainIdx - b.domainIdx ||
      a.family.slug.localeCompare(b.family.slug) ||
      a.word.localeCompare(b.word),
  );

  // 3 clean concentric rings for up to 140+ linked words
  const innerNodes = wordNodes.filter((n) => n.degree >= 2);
  const restNodes = wordNodes.filter((n) => n.degree < 2);
  const midNodes = restNodes.filter((_, i) => i % 2 === 0);
  const outerNodes = restNodes.filter((_, i) => i % 2 === 1);

  const positioned = new Map();
  innerNodes.forEach((node, i) => {
    const a = (i / Math.max(1, innerNodes.length)) * Math.PI * 2 - Math.PI / 2;
    positioned.set(node.key, {
      ...node,
      x: cx + Math.cos(a) * 198,
      y: cy + Math.sin(a) * 124,
    });
  });

  midNodes.forEach((node, i) => {
    const a = (i / Math.max(1, midNodes.length)) * Math.PI * 2 - Math.PI / 2 + 0.05;
    positioned.set(node.key, {
      ...node,
      x: cx + Math.cos(a) * 372,
      y: cy + Math.sin(a) * 224,
    });
  });

  outerNodes.forEach((node, i) => {
    const a = (i / Math.max(1, outerNodes.length)) * Math.PI * 2 - Math.PI / 2 + 0.11;
    positioned.set(node.key, {
      ...node,
      x: cx + Math.cos(a) * 532,
      y: cy + Math.sin(a) * 318,
    });
  });

  const activeKey =
    selectedWord && positioned.has(normWord(selectedWord))
      ? normWord(selectedWord)
      : wordNodes[0]?.key || null;
  const activeNode = activeKey ? positioned.get(activeKey) : null;

  const viewBox = computeViewBox({
    baseW: W,
    baseH: H,
    zoom: mapZoom,
    focusPoint: activeNode ? { x: activeNode.x, y: activeNode.y } : null,
  });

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
    <div class="starmap-stage-grid">
      <div class="starmap-canvas-wrap">
        <svg
          class="starmap-svg"
          viewBox="${viewBox}"
          role="img"
          aria-label="英语单词双生同源、跨族拼合与意象跳变交互关系网"
        >
          <defs>
            <radialGradient id="wordweb-sky" cx="50%" cy="50%" r="68%">
              <stop offset="0%" stop-color="#1b433a" />
              <stop offset="55%" stop-color="#102924" />
              <stop offset="100%" stop-color="#081613" />
            </radialGradient>
            <filter id="word-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect x="0" y="0" width="${W}" height="${H}" rx="20" fill="url(#wordweb-sky)" />

          <g fill="none" stroke="rgba(206, 245, 121, 0.08)">
            <ellipse cx="${cx}" cy="${cy}" rx="198" ry="124" stroke-dasharray="3 6" />
            <ellipse cx="${cx}" cy="${cy}" rx="372" ry="224" stroke-dasharray="2 8" />
            <ellipse cx="${cx}" cy="${cy}" rx="532" ry="318" stroke="rgba(255,254,249,0.06)" />
          </g>

          <g>
            ${WORD_STARFIELD.map(
              (s) =>
                `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" ${
                  s.twinkle ? `class="starmap-twinkle" style="animation-delay:${s.delay}s"` : ''
                } />`,
            ).join('')}
          </g>

          <g pointer-events="none">
            <circle cx="${cx}" cy="${cy}" r="52" fill="rgba(10, 29, 25, 0.8)" stroke="rgba(245, 199, 107, 0.36)" stroke-width="1.2" />
            <text x="${cx}" y="${cy - 6}" text-anchor="middle" fill="#cef579" font-size="11.5" font-weight="800" letter-spacing="1.4">WORD WEB</text>
            <text x="${cx}" y="${cy + 10}" text-anchor="middle" fill="#bcd3c5" font-size="10">${wordNodes.length} 词 · ${visibleLinks.length} 桥</text>
          </g>

          <g>
            ${visibleLinks
              .map((l) => {
                const a = positioned.get(normWord(l.from));
                const b = positioned.get(normWord(l.to));
                if (!a || !b) return '';
                const meta = atlas.wordRelationTypes[l.type];
                const isActive =
                  activeNode && (a.key === activeNode.key || b.key === activeNode.key);
                const dash =
                  l.type === 'doublet' ? '' : l.type === 'shared-affix' ? '6 4' : '2 4';
                return `
                <path
                  class="starmap-edge ${isActive ? 'is-highlighted' : activeNode ? 'is-dimmed' : ''}"
                  d="${linkCurvePath(a, b, cx, cy)}"
                  stroke="${meta.color}"
                  ${dash ? `stroke-dasharray="${dash}"` : ''}
                  data-word-node="${escapeHtml(a.word)}"
                >
                  <title>${escapeHtml(`${a.word} ⟷ ${b.word}｜${meta.short}：${l.label}`)}</title>
                </path>`;
              })
              .join('')}
          </g>

          <g>
            ${Array.from(positioned.values())
              .map((node) => {
                const isSelected = activeNode && activeNode.key === node.key;
                const isNeighbor = activeNode && connectedKeys.has(node.key);
                const cls = isSelected
                  ? 'is-selected'
                  : isNeighbor
                    ? 'is-connected'
                    : activeNode
                      ? 'is-dimmed'
                      : '';
                const r = isSelected ? 8.5 : node.degree >= 2 ? 6.0 : 4.4;
                const showWordLabel = isSelected || isNeighbor || mapZoom >= 1.5 || node.degree >= 2 || wordNodes.length <= 95;
                return `
                <g
                  class="starmap-node ${cls}"
                  data-word-node="${escapeHtml(node.word)}"
                  tabindex="0"
                  role="button"
                  aria-label="${escapeHtml(`${node.word}（${node.item.meaning}）`)}"
                >
                  <title>${escapeHtml(`${node.word} · ${node.item.meaning}`)}</title>
                  <circle
                    class="starmap-node-halo"
                    cx="${node.x.toFixed(1)}"
                    cy="${node.y.toFixed(1)}"
                    r="${(r + (isSelected ? 8 : 3.5)).toFixed(1)}"
                    fill="${node.domain.color}"
                  />
                  <circle
                    class="starmap-node-dot"
                    cx="${node.x.toFixed(1)}"
                    cy="${node.y.toFixed(1)}"
                    r="${r.toFixed(1)}"
                    fill="${isSelected ? '#fffef9' : node.domain.color}"
                    stroke="${isSelected ? '#cef579' : '#081814'}"
                    stroke-width="${isSelected ? '2.8' : '1.3'}"
                    ${isSelected ? 'filter="url(#word-glow)"' : ''}
                  />
                  ${
                    showWordLabel
                      ? `<text
                          class="starmap-node-label"
                          x="${node.x.toFixed(1)}"
                          y="${(node.y + r + 11.5).toFixed(1)}"
                          text-anchor="middle"
                        >${escapeHtml(node.word)}</text>`
                      : ''
                  }
                </g>`;
              })
              .join('')}
          </g>
        </svg>

        <div class="starmap-canvas-legend">
          <span><i class="legend-line solid" style="border-color:#f59e6c"></i> 实线：双生同源词（rule × right、shirt × skirt）</span>
          <span><i class="legend-line dashed" style="border-color:#cef579"></i> 虚线：跨族构词拼合（bio- / tele- / -logy）</span>
          <span><i class="legend-line dotted" style="border-color:#b7a6ff"></i> 点线：意象跳变与反差</span>
        </div>
      </div>

      <aside class="starmap-inspector" aria-label="单词关系详情面板">
        ${
          activeNode
            ? `
          <div class="inspector-selected">
            ${
              activeNode.item.imageUrl
                ? `
              <div class="inspector-thumb">
                <img src="./${escapeHtml(activeNode.item.imageUrl)}" alt="${escapeHtml(activeNode.word)}" />
                <span class="inspector-domain-tag" style="background:${activeNode.domain.color}">
                  ${escapeHtml(activeNode.domain.name)}
                </span>
                <span class="inspector-origin-tag">词根 ${escapeHtml(shortRootLabel(activeNode.family.root))}</span>
              </div>`
                : `
              <div class="inspector-no-thumb" style="--domain-color:${activeNode.domain.color}">
                <span class="inspector-domain-pill-inline" style="background:${activeNode.domain.color}">
                  ${escapeHtml(activeNode.domain.name)}
                </span>
                <span class="inspector-origin-inline">词根 ${escapeHtml(shortRootLabel(activeNode.family.root))}</span>
              </div>`
            }
            <div class="inspector-body">
              <div class="inspector-root-row">
                <h3>${escapeHtml(activeNode.word)}</h3>
                <span>${escapeHtml(activeNode.item.partOfSpeech)}</span>
              </div>
              <p class="inspector-title">${escapeHtml(activeNode.item.meaning)}</p>
              <div class="inspector-word-literal">${escapeHtml(activeNode.item.literal)}</div>
              <a class="button primary inspector-open-btn" href="#/roots/${escapeHtml(activeNode.family.slug)}">
                进入所属词族「${escapeHtml(shortRootLabel(activeNode.family.root))}」 ${ICONS.arrowRight}
              </a>

              <div class="inspector-links-section">
                <div class="inspector-links-head">
                  <span>直接相连的单词</span>
                  <strong>${activeLinks.length} 对</strong>
                </div>
                <div class="inspector-links-list">
                  ${activeLinks
                    .map((l) => {
                      const other = positioned.get(l.otherKey);
                      const meta = atlas.wordRelationTypes[l.type];
                      if (!other) return '';
                      return `
                      <button
                        type="button"
                        class="inspector-link-card"
                        data-word-node="${escapeHtml(other.word)}"
                      >
                        <div class="inspector-link-top">
                          <span class="inspector-rel-tag" style="color:${meta.color};border-color:${meta.color}55">
                            ${escapeHtml(meta.short)}
                          </span>
                          <strong>${escapeHtml(other.word)}</strong>
                        </div>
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
   Detail Page: Interactive Radial Root -> Branch -> Word -> Cross-Family Word Graph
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
  for (const item of family.words) {
    const list = branchMap.get(item.branch) || [];
    list.push(item);
    branchMap.set(item.branch, list);
  }
  const branches = Array.from(branchMap.entries()).map(([name, items]) => ({ name, items }));

  const branchNodes = [];
  const wordNodes = new Map();
  const totalWords = family.words.length;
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
        const ex = Math.max(84, Math.min(W - 84, cx + Math.cos(angle) * 448));
        const ey = Math.max(46, Math.min(H - 42, cy + Math.sin(angle) * 252));
        externalNodes.set(extKey, {
          key: extKey,
          word: extInfo.item.word,
          item: extInfo.item,
          family: extInfo.family,
          x: ex,
          y: ey,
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
        <svg
          class="family-galaxy-svg"
          viewBox="0 0 ${W} ${H}"
          role="img"
          aria-label="${escapeHtml(`${family.root} 词根与同源词的可视化关系图`)}"
        >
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

          <g fill="none" stroke="rgba(206, 245, 121, 0.1)">
            <ellipse cx="${cx}" cy="${cy}" rx="148" ry="102" stroke-dasharray="3 5" />
            <ellipse cx="${cx}" cy="${cy}" rx="308" ry="198" stroke-dasharray="2 7" />
            ${
              externalNodes.size
                ? `<ellipse cx="${cx}" cy="${cy}" rx="448" ry="252" stroke="rgba(245, 199, 107, 0.12)" stroke-dasharray="2 9" />`
                : ''
            }
          </g>

          <g>
            ${FAMILY_STARFIELD.map(
              (s) =>
                `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" />`,
            ).join('')}
          </g>

          <circle cx="${cx}" cy="${cy}" r="115" fill="url(#fg-core-glow)" pointer-events="none" />

          <g fill="none">
            ${branchNodes
              .map(
                (b) => `
              <line
                x1="${cx}" y1="${cy}"
                x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"
                stroke="${accent}" stroke-opacity="0.45" stroke-width="1.6"
              />`,
              )
              .join('')}
            ${Array.from(wordNodes.values())
              .map((w) => {
                const isFocus = activeWordKey === normWord(w.item.word);
                return `
                <path
                  d="${linkCurvePath(w.branchPos, w, cx, cy)}"
                  stroke="${isFocus ? '#cef579' : accent}"
                  stroke-opacity="${isFocus ? '0.95' : '0.45'}"
                  stroke-width="${isFocus ? '2.4' : '1.4'}"
                />`;
              })
              .join('')}
          </g>

          <g fill="none">
            ${intraLinks
              .map((l) => {
                const meta = atlas.wordRelationTypes[l.type];
                const midX = (l.a.x + l.b.x) / 2;
                const midY = (l.a.y + l.b.y) / 2;
                return `
                <path
                  d="${linkCurvePath(l.a, l.b, cx, cy)}"
                  stroke="${meta.color}"
                  stroke-width="2.2"
                  stroke-opacity="0.88"
                  ${l.type === 'doublet' ? '' : l.type === 'shared-affix' ? 'stroke-dasharray="6 4"' : 'stroke-dasharray="3 4"'}
                >
                  <title>${escapeHtml(`${l.from} ⟷ ${l.to}｜${meta.short}：${l.label}`)}</title>
                </path>
                <g pointer-events="none">
                  <rect x="${(midX - 30).toFixed(1)}" y="${(midY - 9).toFixed(1)}" width="60" height="18" rx="9" fill="#0c241e" stroke="${meta.color}" stroke-width="1" />
                  <text x="${midX.toFixed(1)}" y="${(midY + 3.5).toFixed(1)}" text-anchor="middle" fill="${meta.color}" font-size="9.5" font-weight="700">${escapeHtml(meta.short)}</text>
                </g>`;
              })
              .join('')}
          </g>

          <g fill="none">
            ${crossLinks
              .map((l) => {
                const meta = atlas.wordRelationTypes[l.type];
                return `
                <path
                  d="${linkCurvePath(l.local, l.ext, cx, cy)}"
                  stroke="${meta.color}"
                  stroke-width="2"
                  stroke-opacity="0.88"
                  stroke-dasharray="5 4"
                >
                  <title>${escapeHtml(`${l.from} ⟷ ${l.to}｜${meta.short}：${l.label}`)}</title>
                </path>`;
              })
              .join('')}
          </g>

          <g>
            ${branchNodes
              .map((b) => {
                const pw = Math.max(76, b.name.length * 12 + 20);
                return `
                <g pointer-events="none">
                  <rect x="${(b.x - pw / 2).toFixed(1)}" y="${(b.y - 12).toFixed(1)}" width="${pw}" height="24" rx="12" fill="rgba(13, 38, 32, 0.92)" stroke="${accent}" stroke-opacity="0.6" stroke-width="1.1" />
                  <text x="${b.x.toFixed(1)}" y="${(b.y + 4).toFixed(1)}" text-anchor="middle" fill="#e4f2d8" font-size="11" font-weight="700">${escapeHtml(b.name)}</text>
                </g>`;
              })
              .join('')}
          </g>

          <g pointer-events="none">
            <circle cx="${cx}" cy="${cy}" r="60" fill="#12342c" stroke="${accent}" stroke-width="2.4" />
            <circle cx="${cx}" cy="${cy}" r="51" fill="none" stroke="rgba(255,254,249,0.18)" stroke-dasharray="2 4" />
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
                return `
                <g
                  class="fg-word-node ${isFocus ? 'is-focused' : ''}"
                  data-focus-word="${escapeHtml(norm)}"
                  tabindex="0"
                  role="button"
                  aria-label="${escapeHtml(`${w.item.word}：${w.item.meaning}`)}"
                >
                  <rect x="${(w.x - bw / 2).toFixed(1)}" y="${(w.y - 21).toFixed(1)}" width="${bw.toFixed(1)}" height="42" rx="14" fill="${isFocus ? '#cef579' : '#14372f'}" stroke="${isFocus ? '#fffef9' : accent}" stroke-width="${isFocus ? '2.2' : '1.4'}" />
                  <text x="${w.x.toFixed(1)}" y="${(w.y - 2).toFixed(1)}" text-anchor="middle" fill="${isFocus ? '#102922' : '#fffef9'}" font-size="14" font-weight="800">${escapeHtml(w.item.word)}</text>
                  <text x="${w.x.toFixed(1)}" y="${(w.y + 13).toFixed(1)}" text-anchor="middle" fill="${isFocus ? '#224c3e' : '#b7cfc0'}" font-size="10.5" font-weight="600">${escapeHtml(shortZh)}</text>
                </g>`;
              })
              .join('')}
          </g>

          <g>
            ${Array.from(externalNodes.values())
              .map((ext) => {
                const bw = Math.max(94, ext.word.length * 8 + 26);
                return `
                <g
                  class="fg-ext-node"
                  data-open-family="${escapeHtml(ext.family.slug)}"
                  tabindex="0"
                  role="button"
                  aria-label="${escapeHtml(`跨族关联词 ${ext.word}（属于 ${ext.family.root}）`)}"
                >
                  <rect x="${(ext.x - bw / 2).toFixed(1)}" y="${(ext.y - 19).toFixed(1)}" width="${bw.toFixed(1)}" height="38" rx="13" fill="rgba(245, 199, 107, 0.14)" stroke="#f5c76b" stroke-width="1.4" stroke-dasharray="4 3" />
                  <text x="${ext.x.toFixed(1)}" y="${(ext.y - 1).toFixed(1)}" text-anchor="middle" fill="#ffe5a3" font-size="13" font-weight="800">${escapeHtml(ext.word)} ↗</text>
                  <text x="${ext.x.toFixed(1)}" y="${(ext.y + 12).toFixed(1)}" text-anchor="middle" fill="#d7c99f" font-size="9.5">词根 ${escapeHtml(shortRootLabel(ext.family.root))}</text>
                </g>`;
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
                  return `
                  <div class="fg-strip-item">
                    <span class="fg-strip-tag" style="color:${meta.color};border-color:${meta.color}55">${escapeHtml(meta.short)}</span>
                    <strong>${escapeHtml(l.from)} ⟷ ${escapeHtml(l.to)}</strong>
                    <span>${escapeHtml(l.label)}</span>
                    <p>${escapeHtml(l.detail)}</p>
                  </div>`;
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
