# 测试计划：崩溃上报与基础埋点

| ID | 场景 | 步骤 | 期望 | 结果 |
|---|---|---|---|---|
| T1 | 启动埋点 | 启动游戏 | `game_start` | pass |
| T2 | 关卡埋点 | 进入/完成第 1 关 | `level_start` / `level_complete` | pass |
| T3 | 侧边栏埋点 | 点侧边栏 | `sidebar_open` | pass |
| T4 | 异常上报 | 模拟 JS 错误 | `js_error`，不崩游戏 | 待真机 |
| T5 | 失败不影响游戏 | 宿主无 reportAnalytics | 游戏正常 | pass |
| T6 | PR 强制 | 推 main | 被拒绝；PR 过 `sdlc-gate` 才能合 | pass |

## 证据

- 模拟器 console 无 error；
- `src/platform.js` 的 track/onError 代码；
- 直推 main 被 GitHub 拒绝；
- PR 的 `sdlc-gate` 结果。

## 已知限制

- 抖音后台是否收到事件需要真机/线上确认；
- `tt.reportAnalytics` 不存在时只打 console，不补第三方上报。
