# Etyma

**Trace words back to their shared roots — with tactile visual stories.**

在线访问：**https://etyma.gyagp.workers.dev**

Etyma（源自拉丁/希腊语 *etymon*「词源本义」的复数）是一个视觉化英语词源图鉴应用。它把出自同一个古老源头（拉丁语、古希腊语、古诺尔斯语与日耳曼语）的英文单词聚合成词源家族，并为每个词配上形象插图，直观展现它们为何拥有同一血脉。

例如：
- **拉丁语 `filum`（细线）** → `file`（用线穿起的档案）、`profile`（一根线勾出的侧脸轮廓）、`filament`（灯泡里的发光细丝）、`fillet`（细带般的无骨鱼片）、`filigree`（金银花丝工艺）、`defile`（只能单行通过的峡谷隘口）。
- **古诺尔斯语 `oddr`（尖角、三角形的第三角）** → `odd`（两两配对后多出来的奇数/落单）、`odds`（多出的胜算与差距）、`oddity`（稀奇玩意儿）、`oddment`（零碎边角料）、`oddly`。

## 核心特性

- **43 组精选词族 · 234 张逐词原创插图**：开箱即用，零等待浏览拉丁、古希腊与古诺尔斯/日耳曼核心词根网络。
- **任意英文词 AI 动态寻根与按需配图**：输入任意英文词，服务端通过 Gemini 追溯真实语源并整理同源词族，再为每个词绘制 4:3 无文字形象插图，结果持久化到 Cloudflare D1 全站复用。
- **词库覆盖进度统计**：实时显示已生成溯源词占 20,360 英语总词库与 3,328 核心常用词的比例，每探索一个新词都在点亮词源版图。
- **语义演化树 + 看图识源小测**：源头 → 语义分支 → 同源词交互脉络，支持看图辨词巩固记忆。
- **音标、朗读与本地 FSRS 复习本**：内置 CMUdict 美式音标、浏览器英语朗读，以及基于 `ts-fsrs` 的本地间隔复习本（无需登录即可使用）。

## 本地开发

需要 Node.js 22+ 与 npm：

```bash
npm install
# 可选：配置 GOOGLE_API_KEY 以启用任意词 AI 寻根与实时配图
cp .dev.vars.example .dev.vars

npm run typegen
npm run db:local
npm run build
npm run dev:api
```

打开 `http://127.0.0.1:8788` 即可预览完整应用（含 Worker API 与 D1 缓存）。如需前端热更新，可另开终端运行 `npm run dev` 访问 `http://127.0.0.1:5174`。

## 验证与重新生成插图

```bash
npm test          # 单元测试（路由、43 组词族与 234 张静态插图校验、Gemini 寻根与 D1 缓存）
npm run build     # TypeScript 类型检查 + Vite 生产构建
npm run generate:art  # 使用 GOOGLE_API_KEY 为新增精选词条批量生成插图
```

## 部署到 Cloudflare Workers

1. 创建 D1 数据库并把返回的 `database_id` 写入 `wrangler.jsonc`：
   ```bash
   npx wrangler d1 create etyma-db
   npx wrangler d1 migrations apply etyma-db --remote
   ```
2. 配置服务端密钥并部署：
   ```bash
   npx wrangler secret put GOOGLE_API_KEY
   npm run deploy
   ```

## License

MIT
