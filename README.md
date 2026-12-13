# Etyma

**Trace words back to their shared roots — with tactile visual stories.**

Etyma（源自拉丁/希腊语 *etymon*「词源本义」的复数）是一个纯静态、零依赖、零构建的视觉化英语词源图鉴。它把出自同一古老源头（拉丁语、古希腊语、古诺尔斯语与日耳曼语）的英文单词连成词源家族，并为每个词配上形象插图。

在线访问：**https://gyagp.github.io/etyma/**

## 核心特性

- **零 npm · 零构建 · 原生静态站点**：纯 HTML + CSS + 原生 ES Module JavaScript + JSON 数据，无需 `npm`、无需打包，直接托管在 GitHub Pages 根目录。
- **63 组精选词族 · 353 张逐词原创插图 · 93 条常用词组与习语**：覆盖拉丁、古希腊、古诺尔斯与日耳曼高频词根网络，开箱即用。
- **六大具身认知星域 + 交互式词源与单词双层星图**：将 63 组词源按身体与生命、视听与星辰、心灵与书写、流动与承载、造物与破立、秩序与烟火 6 大星域排布，用 59 条词根引力连线与 70 对单词关系桥揭示远古 PIE 同源、双生同源词、复合词枢纽与意象跳变。
- **语义演化树 + 看图识源小测**：源头 → 语义分支 → 同源词脉络，支持互动看图辨词巩固记忆。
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
│   ├── word-roots.json # 63 组词源家族、353 个同源词与 93 条常用词组（可直接编辑扩展）
│   ├── atlas.json      # 六大认知星域、59 条词根桥与 70 对词间关系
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
