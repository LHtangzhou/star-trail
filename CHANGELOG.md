# Changelog

## [0.2.13] - 2026-12-02

- release-pr 自动发现变更回归。
- 无运行时变更。

## [0.2.12] - 2026-12-02

- release-pr 等待 sdlc-gate 注册的回归验证。
- 无运行时变更。

## [0.2.11] - 2026-12-01

- 流程验证：release-pr + 聚合 G3 + 合并后 gate + 最终 main tag。
- 无运行时变更。

## [0.2.10] - 2026-12-01

- 修复领奖页状态与点击判定不一致；返回选关后回到领奖层，不再吞点击。
- 低端机提示线改为实线高亮，去掉 shadowBlur/虚线动画；渲染循环单帧异常兜底。
- 新增 main 状态序列测试：undo→hint、win→next、win→select→back。
- 新增 iPhone 16 下一关真机证据、vivo 提示修复证据。

## [0.2.9] - 2026-11-30

- 新增性能预算门禁（包体/文件数）与启动/FPS 采样。
- 新增 DORA 基线、性能基线、SLO 草案。
- 新增隐私/儿童保护/软著/审核清单草案。
- 新增 `evidence-pr`：发布证据自动开 PR 过 `sdlc-gate` 合并。

## [0.2.8] - 2026-11-30

- 接入抖音基础埋点与崩溃上报：game_start/level_start/level_complete/sidebar_open/js_error。
- 增加 12 关真机验收清单；分支保护已开启（public + PR + sdlc-gate）。

## [0.2.7] - 2026-11-30

- 修复选关页“返回”被“选关”按钮命中吞掉的问题；返回当前关卡。

## [0.2.6] - 2026-11-30

- 修复第 9 关底部星点误触“下一关”按钮。
- 拖动时增加从当前星到手指的虚线预览，松手/过关后清除。

## [0.2.5] - 2026-11-30

- gate 新增覆盖率阈值、依赖审计、SBOM 三项必过检查。
- 新增 12 关自动通关测试；覆盖率 line 92.13% / branch 72.64% / funcs 90.24%。

## [0.2.4] - 2026-11-30

- 接入抖音必接的侧边栏复访能力：`tt.onShow`、`tt.checkScene`、`tt.navigateToScene`。
- 首页增加“侧边栏”入口，测试版本上传成功。

## [0.2.3] - 2026-11-30

- 接入抖音小游戏 AppID `tte7fb91467988595002`。
- 修复抖音模拟器编译/运行兼容：排除 tests/tools、window 判断、Canvas DPR 背景。
- 真机第 1 关、下一关、返回选关验证通过。

## [0.2.2] - 2026-11-29

- 增加 GitHub Actions `sdlc-gate` 工作流与 `ci/gate.ps1`。
- 增加分支保护 runbook 与本地 bare remote pre-receive 验证。

## [0.2.1] - 2026-11-29

- 修复回滚后 `version.json` 缺失：deploy 写入 release 目录，rollback 写入 public。

## [0.2.0] - 2026-11-29

- 新增 deploy / smoke / rollback 命令：G3+tag+gate 同 SHA 校验，部署后自动冒烟。
- star-trail 增加本地静态部署闭环：版本目录、public 切换、version.json、回滚。

## [0.1.0] - 2026-11-29

- 星轨一笔画 MVP：12 个手工星座关卡，一笔连完所有边。
- 核心操作：有效起点、不能重复边、撤销/重来/提示、1–3 星、解锁下一关、本地进度。
- 双入口：浏览器 `index.html`；抖音小游戏 `game.js` + `game.json` + `project.config.json`（appid 占位）。
- 测试：9 条 node:test（关卡合法性/欧拉解/状态机）+ Chrome DevTools UI smoke。



