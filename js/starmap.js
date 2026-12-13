import { escapeHtml, ICONS } from './icons.js';

const VIEW_W = 1120;
const VIEW_H = 740;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2 + 8;

const DOMAIN_RX = 345;
const DOMAIN_RY = 212;

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function shortRootLabel(root) {
  return String(root || '')
    .split('/')[0]
    .replace(/\(.*?\)/g, '')
    .trim();
}

// Deterministic background starfield so the night sky stays stable across renders
function buildStarfield(count = 115) {
  let seed = 42071;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const stars = [];
  for (let i = 0; i < count; i++) {
    const x = Math.round(next() * VIEW_W * 10) / 10;
    const y = Math.round(next() * VIEW_H * 10) / 10;
    const r = (0.55 + next() * 1.45).toFixed(2);
    const o = (0.14 + next() * 0.58).toFixed(2);
    const delay = (next() * 5).toFixed(2);
    const twinkle = i % 4 === 0;
    stars.push({ x, y, r, o, delay, twinkle });
  }
  return stars;
}

const STARFIELD = buildStarfield();

export function computeAtlasLayout(atlas, families) {
  const familyBySlug = new Map(families.map((f) => [f.slug, f]));
  const domainBySlug = new Map();
  const nodes = new Map();
  const domainCenters = [];

  for (const domain of atlas.domains) {
    const baseAngle = rad(domain.angle);
    const dcx = CX + Math.cos(baseAngle) * DOMAIN_RX;
    const dcy = CY + Math.sin(baseAngle) * DOMAIN_RY;

    // Label sits slightly outside the cluster center
    const lx = CX + Math.cos(baseAngle) * (DOMAIN_RX + 118);
    const ly = CY + Math.sin(baseAngle) * (DOMAIN_RY + 106);

    domainCenters.push({
      ...domain,
      cx: dcx,
      cy: dcy,
      lx: Math.max(106, Math.min(VIEW_W - 106, lx)),
      ly: Math.max(36, Math.min(VIEW_H - 28, ly)),
    });

    const n = domain.slugs.length;
    // Arrange nodes in a neat local constellation ring (+ center anchor for 7-8 nodes)
    domain.slugs.forEach((slug, idx) => {
      const family = familyBySlug.get(slug);
      if (!family) return;
      domainBySlug.set(slug, domain);

      let x = dcx;
      let y = dcy;
      if (n <= 6) {
        const a = baseAngle + ((idx / n) * Math.PI * 2) + 0.35;
        const r = 74 + (idx % 2 === 0 ? 12 : -6);
        x = dcx + Math.cos(a) * (r * 1.14);
        y = dcy + Math.sin(a) * (r * 0.84);
      } else {
        if (idx === 0) {
          x = dcx;
          y = dcy;
        } else {
          const ringCount = n - 1;
          const a = baseAngle + (((idx - 1) / ringCount) * Math.PI * 2) + 0.25;
          const r = 82 + (idx % 2 === 0 ? 10 : -5);
          x = dcx + Math.cos(a) * (r * 1.18);
          y = dcy + Math.sin(a) * (r * 0.86);
        }
      }

      x = Math.max(54, Math.min(VIEW_W - 54, x));
      y = Math.max(58, Math.min(VIEW_H - 52, y));

      nodes.set(slug, {
        slug,
        family,
        domain,
        x,
        y,
        label: shortRootLabel(family.root),
        degree: 0,
      });
    });
  }

  // Count connection degrees for star magnitude sizing
  for (const link of atlas.links) {
    const a = nodes.get(link.from);
    const b = nodes.get(link.to);
    if (a) a.degree += 1;
    if (b) b.degree += 1;
  }

  return { domainCenters, nodes, domainBySlug };
}

function linkCurvePath(a, b) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  // Pull control point gently toward the galaxy center for graceful celestial arcs
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const pull = Math.min(0.28, 95 / (dist + 180));
  const cx = mx + (CX - mx) * pull;
  const cy = my + (CY - my) * pull;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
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

export function renderStarMap({
  atlas,
  families,
  selectedSlug,
  activeDomain,
  activeRelation,
  highlightPair,
  fullView = false,
}) {
  if (!atlas || !families.length) return '';

  const { domainCenters, nodes } = computeAtlasLayout(atlas, families);
  const selectedNode = selectedSlug ? nodes.get(selectedSlug) : null;

  // Determine which slugs and links are emphasized
  const visibleLinks = atlas.links.filter(
    (l) => activeRelation === 'all' || l.type === activeRelation,
  );

  const neighborSet = new Set();
  if (selectedNode) {
    neighborSet.add(selectedNode.slug);
    for (const l of visibleLinks) {
      if (l.from === selectedNode.slug) neighborSet.add(l.to);
      if (l.to === selectedNode.slug) neighborSet.add(l.from);
    }
  }

  const pairSet = highlightPair ? new Set([highlightPair.from, highlightPair.to]) : null;

  const totalWords = families.reduce((sum, f) => sum + f.words.length, 0);

  return `
    <section class="starmap-observatory ${fullView ? 'is-full' : ''}" aria-label="词源关系星图">
      <div class="starmap-top">
        <div class="starmap-title-block">
          <span class="starmap-kicker">
            ${ICONS.compass} ETYMOLOGY CONSTELLATION · 六大具身认知星域
          </span>
          <h2>英语词源关系星图</h2>
          <p>
            把 ${families.length} 组词根、${totalWords} 个同源词按人类认知的 6 大星域排布，用 <strong>${atlas.links.length} 条跨词族引力连线</strong>揭示隐藏在拉丁、希腊与日耳曼语之间的远古血缘与构词桥梁。
          </p>
        </div>

        <div class="starmap-relation-filters" role="group" aria-label="按关系类型筛选连线">
          <button
            type="button"
            class="starmap-rel-pill ${activeRelation === 'all' ? 'is-active' : ''}"
            data-map-relation="all"
          >
            <i style="background:#fffef9"></i> 全部关系（${atlas.links.length}）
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
      </div>

      <div class="starmap-domain-bar" role="tablist" aria-label="按六大认知星域聚焦">
        <button
          type="button"
          role="tab"
          aria-selected="${activeDomain === 'all' ? 'true' : 'false'}"
          class="starmap-domain-pill ${activeDomain === 'all' ? 'is-active' : ''}"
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

      <div class="starmap-stage-grid">
        <div class="starmap-canvas-wrap">
          <svg
            class="starmap-svg"
            viewBox="0 0 ${VIEW_W} ${VIEW_H}"
            role="img"
            aria-label="43 组英语词源家族与六大认知星域的交互式星座星图"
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
                  <stop offset="55%" stop-color="${d.color}" stop-opacity="0.06" />
                  <stop offset="100%" stop-color="${d.color}" stop-opacity="0" />
                </radialGradient>`,
                )
                .join('')}
            </defs>

            <rect x="0" y="0" width="${VIEW_W}" height="${VIEW_H}" rx="20" fill="url(#etyma-sky-grad)" />

            <!-- Celestial astrolabe orbital rings -->
            <g class="starmap-orbits" fill="none" stroke="rgba(206, 245, 121, 0.08)">
              <ellipse cx="${CX}" cy="${CY}" rx="155" ry="96" stroke-dasharray="3 6" />
              <ellipse cx="${CX}" cy="${CY}" rx="345" ry="212" stroke-dasharray="2 8" />
              <ellipse cx="${CX}" cy="${CY}" rx="475" ry="298" stroke="rgba(255, 254, 249, 0.05)" />
              <line x1="${CX - 490}" y1="${CY}" x2="${CX + 490}" y2="${CY}" stroke="rgba(255, 254, 249, 0.035)" />
              <line x1="${CX}" y1="${CY - 310}" x2="${CX}" y2="${CY + 310}" stroke="rgba(255, 254, 249, 0.035)" />
            </g>

            <!-- Background starfield -->
            <g class="starmap-bg-stars">
              ${STARFIELD.map(
                (s) =>
                  `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#eef5e1" opacity="${s.o}" ${
                    s.twinkle ? `class="starmap-twinkle" style="animation-delay:${s.delay}s"` : ''
                  } />`,
              ).join('')}
            </g>

            <!-- 6 Cognitive Domain Nebulae -->
            <g class="starmap-nebulae">
              ${domainCenters
                .map((d) => {
                  const dimmed = activeDomain !== 'all' && activeDomain !== d.id;
                  return `
                  <g class="starmap-nebula ${dimmed ? 'is-dimmed' : ''}" data-map-domain="${escapeHtml(d.id)}">
                    <ellipse cx="${d.cx.toFixed(1)}" cy="${d.cy.toFixed(1)}" rx="152" ry="118" fill="url(#nebula-${d.id})" />
                    <ellipse
                      cx="${d.cx.toFixed(1)}"
                      cy="${d.cy.toFixed(1)}"
                      rx="116"
                      ry="88"
                      fill="none"
                      stroke="${d.color}"
                      stroke-opacity="${activeDomain === d.id ? '0.45' : '0.16'}"
                      stroke-width="${activeDomain === d.id ? '1.4' : '1'}"
                      stroke-dasharray="4 6"
                    />
                  </g>`;
                })
                .join('')}
            </g>

            <!-- Center PIE Core Emblem -->
            <g class="starmap-core-emblem" pointer-events="none">
              <circle cx="${CX}" cy="${CY}" r="42" fill="rgba(11, 31, 26, 0.72)" stroke="rgba(206, 245, 121, 0.28)" stroke-width="1.2" />
              <circle cx="${CX}" cy="${CY}" r="34" fill="none" stroke="rgba(245, 199, 107, 0.2)" stroke-dasharray="2 4" />
              <text x="${CX}" y="${CY - 5}" text-anchor="middle" fill="#cef579" font-size="11" font-weight="800" letter-spacing="1.6">ETYMON</text>
              <text x="${CX}" y="${CY + 11}" text-anchor="middle" fill="#b7d2c1" font-size="10">印欧 · 具身原点</text>
            </g>

            <!-- Cross-Root Constellation Edges -->
            <g class="starmap-edges">
              ${visibleLinks
                .map((link) => {
                  const a = nodes.get(link.from);
                  const b = nodes.get(link.to);
                  if (!a || !b) return '';
                  const meta = atlas.relationTypes[link.type];
                  const isPair =
                    pairSet && pairSet.has(link.from) && pairSet.has(link.to);
                  const touchesSelected =
                    selectedNode &&
                    (link.from === selectedNode.slug || link.to === selectedNode.slug);
                  const touchesDomain =
                    activeDomain === 'all' ||
                    a.domain.id === activeDomain ||
                    b.domain.id === activeDomain;

                  let stateClass = '';
                  if (isPair || touchesSelected) {
                    stateClass = 'is-highlighted';
                  } else if (selectedNode || pairSet || !touchesDomain) {
                    stateClass = 'is-dimmed';
                  }

                  const dash =
                    link.type === 'pie'
                      ? ''
                      : link.type === 'compound'
                        ? '6 4'
                        : '2 4';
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
                  const dimmed = activeDomain !== 'all' && activeDomain !== d.id;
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
                      font-size="13"
                      font-weight="800"
                    >${escapeHtml(d.name)}</text>
                    <text
                      x="${d.lx.toFixed(1)}"
                      y="${(d.ly + 11).toFixed(1)}"
                      text-anchor="middle"
                      fill="rgba(220, 236, 224, 0.56)"
                      font-size="9"
                      font-weight="700"
                      letter-spacing="1.2"
                    >${escapeHtml(d.en)}</text>
                  </g>`;
                })
                .join('')}
            </g>

            <!-- 43 Root Star Nodes -->
            <g class="starmap-nodes">
              ${Array.from(nodes.values())
                .map((node) => {
                  const isSelected = selectedNode && selectedNode.slug === node.slug;
                  const isNeighbor = selectedNode && neighborSet.has(node.slug);
                  const isPair = pairSet && pairSet.has(node.slug);
                  const inDomain = activeDomain === 'all' || node.domain.id === activeDomain;

                  let nodeClass = '';
                  if (isSelected) nodeClass = 'is-selected';
                  else if (isPair || isNeighbor) nodeClass = 'is-connected';
                  else if (selectedNode || pairSet || !inDomain) nodeClass = 'is-dimmed';

                  const radius = isSelected
                    ? 9.5
                    : Math.min(8, 4.8 + node.degree * 0.75);
                  const haloRadius = radius + (isSelected ? 9 : 4.5);
                  const labelY = node.y + radius + 13;

                  return `
                  <g
                    class="starmap-node ${nodeClass}"
                    data-map-node="${escapeHtml(node.slug)}"
                    tabindex="0"
                    role="button"
                    aria-label="${escapeHtml(`${node.family.root}：${node.family.title}（${node.family.coreMeaning}）`)}"
                  >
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
                      stroke-width="${isSelected ? '3' : '1.6'}"
                      ${isSelected || isPair ? 'filter="url(#star-glow)"' : ''}
                    />
                    <text
                      class="starmap-node-label"
                      x="${node.x.toFixed(1)}"
                      y="${labelY.toFixed(1)}"
                      text-anchor="middle"
                    >${escapeHtml(node.label)}</text>
                  </g>`;
                })
                .join('')}
            </g>
          </svg>

          <div class="starmap-canvas-legend">
            <span><i class="legend-line solid" style="border-color:#f5c76b"></i> 实线：远古 PIE 同源</span>
            <span><i class="legend-line dashed" style="border-color:#cef579"></i> 虚线：复合词枢纽</span>
            <span><i class="legend-line dotted" style="border-color:#6bd3c2"></i> 点线：平行意象镜像</span>
            <span class="starmap-canvas-tip">点击任意星辰查看关联脉络 · 再次点击进入详情</span>
          </div>
        </div>

        <aside class="starmap-inspector" aria-label="星辰详情面板">
          ${renderInspector({ atlas, nodes, selectedNode, activeDomain, activeRelation })}
        </aside>
      </div>

      <div class="starmap-featured-bar">
        <span class="starmap-featured-label">${ICONS.sparkles} 惊艳跨族连接：</span>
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
    </section>
  `;
}

function renderInspector({ atlas, nodes, selectedNode, activeDomain, activeRelation }) {
  if (!selectedNode) {
    const focusedDomain =
      activeDomain !== 'all' ? atlas.domains.find((d) => d.id === activeDomain) : null;

    if (focusedDomain) {
      const domainNodes = focusedDomain.slugs.map((s) => nodes.get(s)).filter(Boolean);
      return `
        <div class="inspector-domain-head" style="--domain-color:${focusedDomain.color}">
          <span class="inspector-badge" style="color:${focusedDomain.color};border-color:${focusedDomain.color}55">
            ${escapeHtml(focusedDomain.en)}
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
              <small>${n.family.words.length} 词</small>
            </button>`,
            )
            .join('')}
        </div>
        <button type="button" class="button outline inspector-reset-btn" data-map-domain="all">
          返回全星图概览
        </button>
      `;
    }

    return `
      <div class="inspector-intro">
        <span class="inspector-badge">CONSTELLATION GUIDE</span>
        <h3>点亮任意一颗词源之星</h3>
        <p>
          每一颗星都是一组同源词族，星辰越大代表跨族连接越丰富。点击左侧星图中的节点，即可看到它跨越拉丁、希腊与日耳曼语支的隐藏血缘。
        </p>
        <div class="inspector-stat-grid">
          <div>
            <strong>${atlas.domains.length}</strong>
            <span>具身认知星域</span>
          </div>
          <div>
            <strong>${nodes.size}</strong>
            <span>词源星辰</span>
          </div>
          <div>
            <strong>${atlas.links.length}</strong>
            <span>跨族引力桥</span>
          </div>
        </div>
        <div class="inspector-highlights">
          <p class="inspector-subhead">试试点击这些枢纽星辰：</p>
          <div class="inspector-hub-chips">
            ${['kard-heart', 'specere-look', 'manus-hand', 'scribere-write', 'panis-bread', 'bios-life']
              .map((slug) => nodes.get(slug))
              .filter(Boolean)
              .map(
                (n) => `
              <button type="button" class="inspector-hub-chip" data-map-node="${escapeHtml(n.slug)}">
                <i style="background:${n.domain.color}"></i>
                <strong>${escapeHtml(n.label)}</strong>
                <span>${escapeHtml(n.family.coreMeaning.split('（')[0])}</span>
              </button>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  const family = selectedNode.family;
  const lead = family.words[0];
  const links = getLinksForSlug(atlas, selectedNode.slug).filter(
    (l) => activeRelation === 'all' || l.type === activeRelation,
  );

  return `
    <div class="inspector-selected">
      <div class="inspector-thumb">
        <img src="./${escapeHtml(lead.imageUrl)}" alt="${escapeHtml(lead.word)}" />
        <span class="inspector-domain-tag" style="background:${selectedNode.domain.color}">
          ${escapeHtml(selectedNode.domain.name)}
        </span>
        <span class="inspector-origin-tag">${escapeHtml(family.originLanguage)}</span>
      </div>

      <div class="inspector-body">
        <div class="inspector-root-row">
          <h3>${escapeHtml(family.root)}</h3>
          <span>${escapeHtml(family.coreMeaning)}</span>
        </div>
        <p class="inspector-title">${escapeHtml(family.title)}</p>
        <div class="inspector-words">
          ${family.words.map((w) => `<span>${escapeHtml(w.word)}</span>`).join('')}
        </div>

        <a class="button primary inspector-open-btn" href="#/roots/${escapeHtml(family.slug)}">
          进入词族完整图解（${family.words.length} 词） ${ICONS.arrowRight}
        </a>

        <div class="inspector-links-section">
          <div class="inspector-links-head">
            <span>跨词族引力连线</span>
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
              : `<p class="inspector-empty-links">当前筛选条件下暂无连线，可切换上方“全部关系”查看。</p>`
          }
        </div>
      </div>
    </div>
  `;
}
