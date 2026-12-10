# D:\Site 工作区交接文档

- 盘点日期：2026-12-10
- 覆盖范围：个人主页仓库 `D:\Site`（yingqiu.me）及其下所有 Claude 工作树；顺带说明从这个工作区发起、实际改在博客仓库 `D:\blog`（blog.yingqiu.me）里的工作。
- 取代：主检出目录里未跟踪的 `HANDOFF_TO_CLAUDE.md`（2026-10-04 写的）。那份里的服务器、DNS、部署链路、博客内容模型仍然有效，可以当附录读；技术栈版本、页面列表、视觉方案、待办已经过时，以本文为准。

---

## 1. 一句话结论

所有工作都已合并上线，只剩一件没收尾：**主页 PR #10（404 页改成海报风格）还开着，等你合并。** 其余分支、工作树都是已合并的残留，可以清理。

---

## 2. 待你处理的事项（按优先级）

| # | 事项 | 位置 | 说明 |
| --- | --- | --- | --- |
| 1 | 合并 PR #10 | https://github.com/YingQiu0871/yuning-gu.github.io/pull/10 | 分支 `claude/hallmark-installation-f66410`，只有一个提交 `8d48a79`。可合并、无冲突；本地 typecheck / lint / build 已过，1280px 与 375px 都看过。合并后 Actions 自动部署。 |
| 2 | 更新主检出目录 | `D:\Site`（`main`） | 本地 `main` 停在 `8694387`，比 `origin/main` 落后 27 个提交（Hallmark 改版那一串）。在 `D:\Site` 执行 `git pull` 即可，没有本地提交会冲突。 |
| 3 | 清理已合并的工作树和分支 | 见第 4 节 | 全部已合并，删掉不会丢东西。 |
| 4 | 决定旧交接文件去留 | `D:\Site\HANDOFF_TO_CLAUDE.md`（未跟踪） | 建议删除或移出仓库目录，避免和本文冲突。 |
| 5 | 可选：`AGENTS.md` | `personal-website-maintenance-656ba3` 工作树里未跟踪 | 是 `next dev` 自动生成的 Next.js 代理提示，提交进仓库就不会反复出现；不提交也无害。 |

---

## 3. 主页现状（`origin/main` = `e479cfb`）

### 3.1 技术栈

- Next.js `16.4.6`、React `19.3.1`、TypeScript；ESLint 9 平面配置；`overrides.postcss = 8.5.31`。
- 静态导出：`output: 'export'`、`trailingSlash: true`、`images.unoptimized`、`experimental.globalNotFound`。
- 字体：`src/lib/fonts.ts` 用 `next/font/google`（Anton 标题、Public Sans 正文、Noto Sans SC 900 中文标题），构建时下载并自托管，线上不直连 Google。
- 样式：`src/app/tokens.css`（设计变量）、`base.css`、`globals.css`（约 3240 行）。
- `npm audit` 在 2026-11-23 升级到 16.4.6 时已清零。

### 3.2 视觉方案（2026-11-23 定稿）

经历过三轮：编辑风（PR #6）→ Hallmark Werkstatt 主题（PR #7/#8）→ **构成主义太空海报风（PR #9，现行）**，基于 Hallmark 的 Manifesto 主题。

- 首页是一张海报：斜向构图、红色星球、沿抛物线爬升的火箭、剪纸风肖像，加一段简介和目录。
- 肖像由 `scripts/portrait-shapes.py` 从照片生成平面色块（输出 `scripts/portrait.json` → `src/components/home/portraitShapes.ts`）；分享图 `public/og.png` 由 `scripts/og-image.py` 用同一套形状画出。改肖像要重跑这两个脚本，不要手改生成的坐标。
- 海报组件在 `src/components/poster/`（`PageArt`、`PortraitCutout`、`PortraitFigure`、`Rocket`），首页在 `src/components/home/`（`HeroPoster`、`HomePage`）。内页也已沿用海报语言。
- Hallmark 的工作记录目录 `.hallmark/` 已加入 `.gitignore`。

### 3.3 页面与内容

- 路由：`/`（英文首页直出）、`/en/…`、`/zh/…`；内容页只剩 `about`、`research`、`publications`、`experience`、`education`、`contact`。**旧版的 `projects`、`skills` 页已删除**（2026-11 内容调整时）。
- 导航：首页、关于、研究、论文、博客（外链 blog.yingqiu.me）、经历、联系。
- 内容唯一数据源仍是 `src/lib/site-content.ts`，中英两份结构对应。2026-11 已把定位改为制药技术方向，并写明在找的机会。
- SEO：`sitemap.ts` 的 `lastModified` 现为 `2026-11-23`，内容大改后记得更新；`PersonStructuredData` 输出 Schema.org Person JSON-LD，并关联 GitHub 账号 YingQiu0871（PR #4）。

### 3.4 常用命令

```powershell
npm install
npm run dev          # 本地预览；工作树里配置过端口 3123
npm run typecheck
npm run lint
npm run build        # 产出 out/
```

### 3.5 部署（未变）

push 到 `main` → GitHub Actions（Node 24）typecheck + lint + build → rsync 到 VPS `/var/www/site` → Caddy 托管，Cloudflare 代理。最近 5 次部署全部成功（最后一次 2026-11-23，PR #9）。服务器、Secrets、Caddyfile、DNS 细节见 `deploy/DEPLOY.md`。

---

## 4. 工作树与分支盘点

`D:\Site\.claude\worktrees\` 下的所有工作树，对照 `origin/main`：

| 工作树目录 | 分支 | 状态 | 处理建议 |
| --- | --- | --- | --- |
| `hallmark-installation-f66410` | `claude/hallmark-installation-f66410` | 比 main 多 1 个提交，即 PR #10 | PR #10 合并后删除 |
| `academic-homepage-m1-to-m2-c2c7b0` | 同名 | 已合并（PR #3） | 删除 |
| `personal-website-maintenance-656ba3` | `design/editorial-refresh` | 已合并（PR #6）；有未跟踪 `AGENTS.md` | 删除 |
| `institutional-reports-article-b5ac82` | 同名 | 无自有提交；实际工作在博客 PR #23 | 删除 |
| `french-metal-cards-9672c9` | `claude/trading-knowledge-article-c6c939` | 无自有提交；实际工作在博客 PR #22 | 删除 |
| `juice-ai-setup-37c0e2` | 同名 | 无提交（Juice MCP 接入，属本机配置） | 删除 |
| `juice-mcp-oauth-login-8e05ff` | 同名 | 无提交（Juice 授权登录） | 删除 |
| `liusheng-netease-sync-30b5e4` | 同名 | 无自有提交；实际修复在博客 `fix/liusheng-scheduled-sync`，已进博客 main | 删除 |
| `social-analyzer-install-66236a` | 同名 | 无提交 | 删除 |
| `ignore-jspace-798496`、`read-folder-8bf713` | — | 空目录（PR #2、#1 早已合并） | 直接删目录 |
| `workspace-handover-doc-43e267` | 同名 | 本文档所在 | 本文 PR 合并后删除 |

另有本地分支 `claude/french-metal-cards-9672c9`、`claude/personal-website-maintenance-656ba3` 没挂工作树，也都已合并。远端残留分支：`claude/academic-homepage-m1-to-m2-c2c7b0`、`claude/personal-website-maintenance-656ba3`、`design/editorial-refresh`、`seo/github-discoverability-20261020`，均已合并，可在 GitHub 上删。

清理参考（在 `D:\Site` 里执行，逐个确认）：

```powershell
git worktree remove .claude/worktrees/<目录名>
```

```powershell
git branch -d <分支名>
```

```powershell
git worktree prune
```

`-d` 只删已合并分支，误删会被 git 拒绝。

---

## 5. 主页 PR 历史

| PR | 内容 | 状态 |
| --- | --- | --- |
| #1 | Caddyfile 加 evolune.yingqiu.me、三站部署文档 | 已合并 2026-10-04 |
| #2 | 忽略 `.jspace` | 已合并 2026-10-04 |
| #3 | 更新到 M2、中英排版 | 已合并 2026-10-04 |
| #4 | SEO：关联 GitHub 身份、Person JSON-LD | 已合并 2026-10-20 |
| #5 | 升级 Next/React，清 audit | 已合并 2026-10-25 |
| #6 | 编辑风改版 | 已合并 2026-10-25 |
| #7 | 内容转向制药技术 + Werkstatt 主题 + Next 16.4.6 | 已合并 2026-11-23 |
| #8 | Werkstatt 主题完整化 | 已合并 2026-11-23 |
| #9 | 构成主义太空海报风 | 已合并 2026-11-23 |
| #10 | 404 页改为海报风格 | **开放中** |

---

## 6. 从本工作区发起的博客工作（`D:\blog`）

博客仓库 YingQiu0871/yingqiu-blog 的 PR #1–#23 **全部已合并**，没有开放 PR。期间主要新增：学习笔记专栏（大一至 M2 各阶段、TU17/TU19/TU23 等课程）、拾句改为「笔谈」栏目及其下的 Bit 浪浪直播课、币圈笔记、美股笔记、多篇读书笔记，以及 2027 年展望文章（PR #23，2026-12-09）。流声栏目的网易云同步改为每日定时重建（`fix/liusheng-scheduled-sync`）。

博客本地状态（2026-12-10）：

- `D:\blog` 检出在已合并的 `feat/tu19-class-notes`，不是 `main`。切回 `main` 再 `git pull` 即可。
- 工作区里 `wangyi-playlist.mdx`、`feed.xml`、`public/music/*.json` 的改动是构建自动生成的，**不要提交**，可以直接丢弃。
- 未跟踪的 `drafts/`（美股笔记相关草稿）不在仓库里，留着还是删由你决定。
- 另有两个已合并的工作树：`D:\blog\.worktrees\bit-course`（`feat/us-stock-notes`）、`D:\blog-2027-outlooks`（`content/2027-outlooks`），以及一个落在 Claude 临时目录里的 `fix/liusheng-scheduled-sync` 工作树，都可以 `git worktree remove` 后 `prune`。
- 本机直接对 `D:\blog` 跑 git 会报 dubious ownership，用 `git -c safe.directory=* …` 或把它加进全局 `safe.directory`。

---

## 7. 约定（接手后照做）

- 改完直接推送并开 PR，不用先问；但**不要自己合并、不要开 auto-merge**，由仓库主人合并。
- 提交信息和 PR 正文里不加 `Co-Authored-By: Claude` 或 “Generated with Claude Code” 之类署名。
- 提交信息风格：`design:` / `content:` / `chore:` / `seo:` 前缀 + 英文短句。
- 博客中文文字要像博主本人写的：用 `qiushui-blog-voice` 技能，不要只做替换词式“去 AI 味”。
- 博客学习笔记的固定格式与必须排除的内容（个人身份信息、补考情况、讲师幻灯片图片等），按既有笔记的做法来，拿不准就问。
- 构建生成文件（博客 `feed.xml`、`music/*`、`wangyi-playlist`）不进提交。
- 主页仓库是公开的：`*.pem`、`.env*`、`.jspace/` 永远不提交。主检出目录根上有一个被 `*.pem` 忽略的服务器 SSH 私钥文件，不要复制、外发或写进任何文档。

---

## 8. 快速自检

```powershell
cd D:\Site; git pull; npm ci; npm run typecheck; npm run lint; npm run build
```

```powershell
curl.exe -I https://yingqiu.me/
```

```powershell
curl.exe -I https://blog.yingqiu.me/
```
