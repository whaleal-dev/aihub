# AIHub English Translation Progress

> 术语与硬规则真源：[TRANSLATION_GLOSSARY.md](./TRANSLATION_GLOSSARY.md)。
> 体检工具：`node scripts/check-translation.mjs`（在 `docs-site/` 下运行，报告型、不阻断 CI）。

## 口径（必须遵守）

- 英译只改 `i18n/en/docusaurus-plugin-content-docs/current/**/*.md`，**不改中文真源 `docs/`**、不改 `i18n.locales`、不改 URL/导航、不改 `baidu-seo/urls-docs-main.txt` 与 6 份 sitemap。
- 按 `docs-site-contract.md` §8：英文页面向 Google / 国际直访，**不进百度推送清单、不占每日 10 条配额**；Docusaurus sitemap 只列默认语言 URL，属既有行为。
- 译文须 frontmatter `title`/`description` + H1 + 正文全部英文；类名/接口名/包名/方法名/配置键/代码围栏/品牌协议名保持原样；保留 `tags`、`sidebar_position`、表格、代码块、链接结构。
- 交付判据：体检脚本的「纯英文篇数」上升、产物 `/aihub/en/**` 的 **`<title>` 主体（` | ` 之前部分）**/`<h1>`/description 为英文、`html.lang="en"`、hreflang 三语组与 canonical 自指不变；中文站页面信号零变化；`sitemap.xml` 仍 0 条 `/en/`。
- ⚠️ **已知项（不动）**：`<title>` 后缀 ` | AIHub Java 客户端` 来自 `docusaurus.config.ts` 的 `siteConfig.title`，Docusaurus 不按 locale 翻译该值；改它会连带改中文站全部文档页的 title 后缀（排名信号），按 locale 定制需 swizzle 组件 ⇒ 观察期不动，登记备查（与明暗切换 `aria-label` 中英混用同类）。

## 2026-12-26 首批（9/50 纯英文）

- `intro.md` 为本轮之前既有英文页。
- 本轮按术语表完成 8 篇短页（结构密度高、术语可核对，先做样板）：
  `reference/maps/architecture-at-a-glance.md`、`reference/maps/architecture-and-module-map.md`、
  `reference/maps/package-map.md`、`reference/reference-core-classes.md`、
  `production/security.md`、`production/troubleshooting.md`、`production/production-checklist.md`、
  `getting-started/first-tool-call.md`。
- 结果：50 篇中 **9 篇纯英文（6075 字符）/ 41 篇仍含中文（142944 字符）**；frontmatter 中文 title/description 与正文同步下降。

## 后续排期（须按批单独确认，不在本轮动作内）

按待译字符均分 4 批（短页优先，见体检脚本输出）：

| 批次 | 篇数 | 字符 | 说明 |
| --- | --- | --- | --- |
| 1 | 21 | 36068 | 短页为主，可复用首批术语 |
| 2 | 9 | 37999 | capabilities 中等篇幅 |
| 3 | 8 | 40702 | capabilities 中等篇幅 |
| 4 | 3 | 28175 | `chat.md` / `messages.md` / `responses.md` 三篇最长，最后做 |

🔴 不得为「凑双语」机翻后直接上线：低质译文挂在 `hreflang="en"` 的英文 URL 下，对 Google 是内容质量与语言信号不符风险；每批须译文审校 + 构建产物 + 线上验收后再推下一批。

## 其余 5 站补 `en`（公约 §8：须单独确认、按站排期）

- `mongo-analyzer` 成本最低：已有 `README.en.md`（6.5KB）、`docs/user-guide.en.md`（20KB）英文真源，且 `docs-site/docs/user-guide-en.md` 已是英文页。
- 阻塞点：开 `locales: ['zh-Hans','en']` 后，`design.md`（45KB）、`roadmap.md`（17KB）、`overview.md`、`index.md` 无英文真源；Docusaurus 缺译文会回落中文正文，生成「英文 URL + 中文内容」的空壳站，违反 §8「不得只加 locale 却不给译文」。
- ⇒ 需先备齐该站 6 页英文译文，再一次性加 locale + `i18n/en/` 字典 + `localeDropdown`；不得分两步上线。
