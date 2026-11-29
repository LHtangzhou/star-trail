# 测试计划：选关页返回无效修复

| ID | 场景 | 步骤 | 期望 | 结果 |
|---|---|---|---|---|
| T1 | 进入选关 | 游戏页点选关 | screen=levels | pass |
| T2 | 返回 | 选关页点右上角返回 | screen=play，当前关卡不变 | pass |
| T3 | 单测 | `npm test` | 10/10 | pass |
| T4 | gate | `gate -Full` | pass | pass |

证据：console `[UI] screen=levels` → `[UI] screen=play`。
