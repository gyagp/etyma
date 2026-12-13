# Etyma

**Trace words back to their shared roots — with tactile visual stories.**

Etyma（源自拉丁/希腊语 *etymon*「词源本义」的复数）是一个纯静态、零依赖、零构建的视觉化英语词源图鉴。它把出自同一古老源头（拉丁语、古希腊语、古诺尔斯语与日耳曼语）的英文单词连成词源家族，并为每个词配上形象插图。

在线访问：**https://gyagp.github.io/etyma/**

## 核心特性

- **零 npm · 零构建 · 原生静态站点**：纯 HTML + CSS + 原生 ES Module JavaScript + JSON 数据，无需 `npm`、无需打包，直接托管在 GitHub Pages 根目录。
- **381 组核心词源 · 7,578 个常见同源词（覆盖 ~70% Core 3,328 核心词库、37.2% 全部 20,360 词库）· 432 条常用词组 · 353 张原创插图**：开箱即用，零构建、零 API 成本运行。
- **六大具身认知星域 + 14 大远古 PIE 超词根 + 交互式双层星图**：用 336 条跨词族引力连线与 115 对单词溯源桥串联词源与单词；内置搜索定位、面包屑路径、上一颗星回退与多级 LOD 缩放聚焦导航。
- **全端自适应布局**：针对超宽电脑屏（1440px+ 4 列卡片与宽幕星图观测台）与手机端（横向滑动标签条、可滑动画布与触摸友好胶囊）全面适配。
- **词库覆盖进度统计**：实时对照 20,360 英语总词库与 3,328 核心常用词展示已连接的词源比例。
- **美式音标与朗读**：内置 CMUdict 静态音标词典与浏览器英语朗读。

## 目录结构

```text
.
├── index.html          # 站点入口（GitHub Pages 直接托管）
├── 404.html            # SPA 回退页
├── .nojekyll           # 禁用 GitHub Pages Jekyll 处理
├── favicon.svg
├── styles/             # 原生 CSS 样式
│   ├── styles.css
│   └── word-roots.css
├── js/                 # 原生 ES Modules（零外部依赖）
│   ├── app.js          # 主应用、路由、检索、演化树与看图小测
│   ├── speech.js       # 静态 CMUdict 音标查询与 Web Speech 朗读
│   └── icons.js        # 内联 SVG 图标
├── data/
│   ├── word-roots.json # 381 组词源家族、7,578 个常见同源词与 432 条常用词组
│   ├── atlas.json      # 六大认知星域、14 大 PIE 超词根、336 条词根桥与 115 对词间关系
│   └── membership.json # 总词库与核心词索引
├── images/roots/       # 353 张逐词 4:3 WebP 原创插图
└── pronunciation/      # a-z.json 静态美式音标词典
```

## 本地预览

无需安装任何依赖，使用任意静态 HTTP 服务器即可在本地运行：

```bash
python -m http.server 8000
```

然后打开 `http://127.0.0.1:8000/` 即可预览。

## 扩展新词源

直接编辑 `data/word-roots.json`，在数组中添加新的词源家族或单词对象，并将对应的 4:3 插图放到 `images/roots/<slug>/<word>.webp`，推送到 `main` 分支后 GitHub Pages 即自动生效。

## License

MIT
