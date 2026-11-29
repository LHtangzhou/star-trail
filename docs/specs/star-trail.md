# 当前系统规格：星轨一笔画

## 1. 是什么

竖屏一笔画益智小游戏。玩家从有效起点出发，沿着星座的边拖动，每条边恰好走一次，走完所有边即过关。

## 2. 输入 / 输出

- 输入：触摸/鼠标在画布上的拖拽；底部按钮（撤销/重来/提示）；右上角选关。
- 输出：Canvas 画面、过关星级、解锁进度；本地存储 key `starTrailProgress.v1`。

## 3. 规则

- 12 个关卡，节点坐标 0–100，边为无向边。
- 每关连通，奇点数为 0 或 2。
- 奇点数为 2 时，只能从奇点开始；为 0 时任意点开始。
- 每条边只能使用一次；走完所有边即胜。
- 星级：0 次错误 3 星；1–2 次 2 星；≥3 次 1 星。
- 过关解锁下一关；进度持久化。

## 4. 平台

- 浏览器：`index.html`，DOM canvas + pointer events + localStorage。
- 抖音：`game.js`，`tt.createCanvas` / `tt.onTouch*` / `tt.getStorageSync` / `tt.setStorageSync`。
- 无网络请求、无第三方运行时依赖、无外部图片/音频。

## 5. 文件

- `src/levels.js`：关卡数据与校验。
- `src/engine.js`：状态机、Hierholzer 求解、提示 DFS。
- `src/render.js`：Canvas 绘制、命中测试。
- `src/platform.js`：浏览器/抖音适配。
- `src/main.js`：组装、输入、进度、循环。
- `tests/`：单元测试。
- `tools/build.js`：生成 `dist/`。

## 6. 部署与回滚

- 部署目标：本地 `public/`（静态文件），版本保存在 `releases/v<version>/`。
- `deploy -Version x.y.z -Change <id>`：校验 G3/tag/gate 同一 SHA，执行 `ops/deploy.ps1`，再跑 `ops/smoke.js`。
- `version.json` 写入 `version` / `deployedAt` / `tag`。
- `rollback -Version x.y.z`：把 `releases/v<version>/` 切回 `public/`，再冒烟。
- `public/`、`releases/` 不入库；部署/回滚证据入 `docs/releases/`。

## 8. CI 与分支保护

- `.github/workflows/sdlc-gate.yml`：PR/main push 时 checkout 项目 + `automation-hub`，运行 `ci/gate.ps1`，上传 `artifacts/`。
- `ci/gate.ps1`：从 `SDLC_HUB` 或 `../automation-hub` 找 hub，调用 `sdlc.ps1 gate -Full`；找不到 hub 直接失败，不静默降级。
- 分支保护：`main` 必须 PR、required check `sdlc-gate`、0 approval（单人不能自批）、禁止 force push/删除、管理员同样受限。仓库已 public。详见 hub `ci/README.md`。
- 本地 bare remote 钩子只做模拟：main 只接受 merge 提交，`v*` 只接受 annotated tag。

## 9. 非目标

- 不做三消/合成/经营/多人/排行榜/广告/内购/登录/服务端。
- 不做 12 关以外内容；不做正式上架。

## 7. 最后更新

2026-11-29
