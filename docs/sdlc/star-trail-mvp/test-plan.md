# 测试计划：星轨一笔画 MVP

- 编号：star-trail-mvp
- 日期：2026-11-29

## 1. 范围

测：12 关数据合法性、欧拉求解、状态机（走边/重复边/撤销/重来/提示/星级）、浏览器渲染可打开、抖音适配层静态检查。
不测：抖音真机、支付/广告/排行榜、长期留存。

## 2. 测试金字塔

- 单元测试：`node --test tests/*.test.js`（levels/engine）。
- 集成：`gate -Full`（语法、lint、测试、构建、密钥扫描）。
- E2E/视觉：Chrome DevTools Protocol 合成指针拖拽 + 截图。
- 抖音：静态检查 `game.js` 入口与 `tt` API 调用；上架前真机回归。

## 3. 用例

| ID | 场景 | 步骤 | 期望结果 | 类型 | 结果 |
|---|---|---|---|---|---|
| T1 | 关卡合法 | 遍历 12 关 | 连通、0/2 奇点、边≥3 | 单元 | pass（9/9） |
| T2 | 关卡可解 | 求解每关 | 覆盖所有边且不重复 | 单元 | pass |
| T3 | 重复边 | 走已用边 | 拒绝、错误+1、边不变 | 单元 | pass |
| T4 | 撤销 | 走两步后 undo | 回退一步、边恢复 | 单元 | pass |
| T5 | 提示 | 任意局面 hint | 返回一条可完成边 | 单元 | pass |
| T6 | 过关 | 走完所有边 | status=won、星级 1–3 | 单元 | pass |
| T7 | 浏览器 | 打开 index.html + UI smoke | 画面出现、拖拽过关 | 视觉/自动 | pass（截图） |
| T8 | 适配层 | 检查 game.js/tt | 入口/API 存在 | 静态 | pass（未真机） |

## 4. 追溯矩阵（AC → 测试 → 证据 → commit）

| AC | 测试用例 | 证据 | commit | 结果 |
|---|---|---|---|---|
| AC1 | T1/T2 | `artifacts/gate-latest.md` + 测试输出 | 见 release | pass |
| AC2 | T3/T4/T5 | 测试输出 | 见 release | pass |
| AC3 | T6/T7 | `screenshots/win.png` | 见 release | pass |
| AC4 | T7/T8 | `screenshots/level1.png` + 文件清单 | 见 release | 浏览器 pass / 抖音未真机 |

## 5. 环境与数据

- 环境：Windows + Node 24 + Chrome headless；抖音开发者工具不在本机。
- 测试数据：`src/levels.js` 内置 12 关，无外部数据。
- 清理：`dist/` 可删除；本地进度 key `starTrailProgress.v1`。

## 6. 准入 / 准出

- 准入：代码可加载、单测可跑、页面可打开。
- 准出：T1–T6 全过；T7 截图/自动拖拽通过；T8 静态通过；无 P0/P1。

## 7. 缺陷

| ID | 严重度 | 描述 | 状态 | Owner |
|---|---|---|---|---|
| B1 | P1 | 第 9 关不连通 | 已修 | dev |
| B2 | P2 | 合成 PointerEvent 的 setPointerCapture 抛错 | 已修 | dev |
| B3 | P2 | header 选关按钮裁切/重叠 | 已修 | dev |
