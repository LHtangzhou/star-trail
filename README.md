# 星轨一笔画（Star Trail）

> 仓库：https://github.com/LHtangzhou/star-trail

10 岁左右人群的益智小游戏 MVP：从一颗星开始，一笔连完整个星座的所有线，不能重复同一条边。

> 状态：可玩 MVP，**未上架**。抖音真机/开发者工具尚未验证；`project.config.json` 里的 appid 是占位符。

## 玩什么

- 12 个手工星座关卡，从三角形到六芒、三径、大三角。
- 从闪金圈的星开始（没有金圈时任意星都可以）。
- 拖到相邻星；同一条边不能走第二次。
- 底部：撤销 / 重来 / 提示；右上角：选关。
- 过关给 1–3 星（0 次错误 3 星，1–2 次 2 星，更多 1 星），解锁下一关。
- 进度存本地，刷新不丢。

## 本地打开

直接双击 `index.html`，或用任意静态服务器：

```powershell
# 可选：本地服务器
npx serve .
# 然后打开 http://localhost:3000
```

建议用 Chrome DevTools 的手机模拟（竖屏 390×844 或 430×932）试触摸。

## 抖音小游戏

1. 安装抖音开发者工具，导入本项目根目录（或 `dist/`）。
2. 把 `project.config.json` 里的 `appid` 换成你自己的小游戏 appid。
3. 入口是 `game.js`；`game.json` 已设置竖屏、隐藏状态栏。
4. 上架前必须在开发者工具/真机回归：`tt.createCanvas`、`tt.onTouchStart/Move/End`、`tt.getStorageSync`、`tt.shareAppMessage`。

适配层在 `src/platform.js`，浏览器与抖音共用同一套 `src/levels.js`、`src/engine.js`、`src/render.js`。

## CI 与分支保护

- 仓库已设为 **public**，`main` 已开启分支保护：必须 PR、required check `sdlc-gate`、0 approval（单人不能自批）、禁止直推/force push/删除，管理员同样受限。
- 实测直推 `main` 被拒绝：`Changes must be made through a pull request`。
- `.github/workflows/sdlc-gate.yml`：PR 时 checkout 项目 + `automation-hub`，运行 `ci/gate.ps1`。
- 需要仓库变量 `SDLC_HUB_REPOSITORY`（hub 仓库）和 `SDLC_HUB_REF`（固定 tag）；私有 hub 还需 `SDLC_HUB_TOKEN`。

## 观测

抖音端已接基础埋点（`tt.reportAnalytics`，失败不影响游戏）：

- `game_start`
- `level_start` / `level_complete`（含 stars / mistakes / steps）
- `sidebar_open`
- `js_error` / `js_rejection` / `boot_error`

入口：`src/platform.js`；数据在抖音开放平台的数据分析里看。没有自建后端。

## 交付闭环

`release` 只封版；部署/冒烟/回滚用：

```powershell
npm run build
.\sdlc.cmd deploy -Version 0.2.1 -Change <id>
.\sdlc.cmd smoke -Version 0.2.1
.\sdlc.cmd rollback -Version 0.1.0
```

受保护 main 下，发布证据用一条命令走 PR：

```powershell
npm run evidence-pr -- 0.2.8
```

它创建 `change/evidence-v<version>` 分支、提交 `docs/releases/`，再调用 `sdlc pr` 过 `sdlc-gate` 并合并。

- `ops/deploy.ps1`：`dist/` → `releases/v<version>/`，旧 `public/` 备份，再复制到 `public/`，写 `version.json`。
- `ops/smoke.js`：本地临时 HTTP 检查首页/入口/version.json。
- `ops/rollback.ps1`：`releases/v<version>/` 切回 `public/`，写版本文件。
- `public/`、`releases/` 是本地部署产物，gitignore；部署/回滚证据在 `docs/releases/`。

## 开发

```powershell
npm test          # node:test：关卡合法性、欧拉解、走边/撤销/提示/星级
npm run lint      # node --check 所有 JS
npm run build     # 生成 dist/，并检查包体 < 2MB
```

## 结构

```
index.html            浏览器入口
game.js               抖音小游戏入口（require src/main.js）
game.json             抖音小游戏配置（竖屏）
project.config.json   抖音开发者工具配置（appid 占位）
src/platform.js       浏览器/tt 适配：canvas、触摸、存储、分享
src/levels.js         12 关纯数据 + 度数/连通/校验
src/engine.js         纯状态机 + Hierholzer 求解 + 提示 DFS
src/render.js         Canvas 渲染、命中测试、HUD/弹层
src/main.js           组装、输入、进度、循环
tests/                单元测试
tools/build.js        生成 dist/
docs/sdlc/            本次变更的 PRD/RFC/测试/发布证据
```

## 设计取舍

- 不做三消/合成：美术、关卡、商业化重；一笔画规则简单、可验证、适合 30–90 秒单局。
- 不做音效/外部图片：先保证玩法和包体；所有视觉用 Canvas 画。
- 不做服务端/登录/广告/内购：MVP 只验证“好不好玩 + 能不能跑”。
- 关卡全部手工布局，`tests/levels.test.js` 校验连通、奇点数、可解性。

## 已知限制

- 抖音开发者工具/appid 不在开发机，未做真机验证；适配层只做了静态检查和浏览器模拟。
- 12 关之后没有内容；难度曲线需要真实儿童试玩后再调。
- 没有音效、分享按钮、排行榜、无障碍朗读。
- 没有做 iOS 安全区/刘海适配的精细处理；用整体等比缩放规避。
