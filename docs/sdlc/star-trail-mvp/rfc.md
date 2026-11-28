# 技术方案（RFC）：星轨一笔画 MVP

- 编号：star-trail-mvp
- 日期：2026-11-29
- 状态：已评审（G2）

## 1. 问题与目标

用最少依赖做一个竖屏、可触摸、可验证的一笔画游戏，同时能落到抖音小游戏结构里。目标不是上架，而是可玩 MVP + 可复用关卡/规则。

## 2. 非目标

- 不接广告/内购/排行榜/登录；不做服务端；不做多语言。
- 不做复杂物理/动画引擎。

## 3. 方案对比

| 方案 | 做法 | 优点 | 缺点 | 结论 |
|---|---|---|---|---|
| A 纯 Canvas + 原生 JS（UMD 模块） | 无框架；引擎/渲染/平台分离 | 零依赖、包体小、抖音/浏览器同一套 | 需要自己写 UI/输入 | **选 A** |
| B Phaser/Cocos 等引擎 | 用游戏引擎 | 功能多、动画方便 | 包体大、学习/适配成本高 | 不选 |
| C DOM/CSS + SVG | 用 DOM 画线 | 易调试 | 触摸/高频重绘/小游戏适配差 | 不选 |

## 4. 选定方案

```
index.html / game.js          ← 两个入口
src/platform.js               ← 浏览器 / 抖音 tt 适配（canvas、touch、storage、share）
src/levels.js                 ← 12 关纯数据 + 度数/连通/校验
src/engine.js                 ← 纯状态机：start/move/undo/reset/hint/stars/solve
src/render.js                 ← Canvas 绘制、命中测试、HUD/弹层
src/main.js                   ← 组装、输入、进度、循环
tests/*.test.js               ← node:test 单元测试
tools/build.js                ← 生成 dist/（可选打包）
```

- 坐标系：逻辑 750×1334，渲染时按屏幕等比缩放居中；命中测试用逆变换。
- 数据：节点 `[x,y]`，边 `[a,b]`；边 key `min-max`；已用边 Set。
- 规则：只允许从奇点（0 个奇点则任意点）开始；每次只能走未使用的相邻边；走完所有边即胜。
- 求解：Hierholzer 求欧拉路径；提示用 DFS 在剩余图上找“走这条边后仍可解”的边。
- 平台：`tt` 存在则用 `tt.createCanvas`/`tt.onTouchStart`/`tt.getStorageSync`；否则用 DOM canvas/pointer events/localStorage。
- 资源：全部 Canvas 绘制，无外部图片/音频；包体小。

## 5. 安全与隐私

- 无网络请求；无个人信息；只写 `localStorage`/`tt.setStorageSync` 的关卡进度。
- 不执行外部输入；关卡数据内置。

## 6. 性能与容量

- 12 关、每关 ≤ 12 条边；每帧只画几十个图元；目标 60fps。
- 页面初始加载 < 100KB（不含截图/文档）。

## 7. 兼容与迁移

- 浏览器：Chrome/Edge；`file://` 直接打开可玩。
- 抖音：`game.js` 入口 `require` 各模块；`game.json` 竖屏；`project.config.json` 放占位 appid，上架前替换。
- 回滚后的兼容性：无持久化 schema 变更；进度 key 带版本，读失败则重置。

## 8. 回滚方案

- 分类：**纯代码、无状态**（只有本地进度，无服务端/数据库）。
- 命令：`git checkout baseline-20261129-0140` 或 `git revert <commit>`；删除 `dist/` 即可。
- 数据恢复：无需；本地进度可清空。
- RTO/RPO：分钟级 / 无业务数据。
- 演练记录：本次试点执行一次 `git checkout` 到基线再切回，确认可回退。

## 9. 风险与缓解

| 风险 | 概率 | 影响 | 缓解 | Owner |
|---|---|---|---|---|
| 关卡无解/难度失衡 | 中 | 高 | 单元测试校验 + 求解器 + 人工试玩 | dev |
| 触摸命中不准 | 中 | 中 | 节点半径 ≥ 22 逻辑像素；拖拽容错 | dev |
| 抖音运行时差异 | 中 | 高 | 平台适配层 + 静态检查；上架前真机回归 | user |
| 美术太素 | 高 | 低 | Canvas 霓虹/星云；先保证玩法 | dev |

## 10. 评审记录

- 评审人/日期：用户授权试点，2026-11-29
- 结论：通过（G2）
