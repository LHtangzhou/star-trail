# 测试计划：release-pr 等待回归

| ID | 场景 | 期望 |
|---|---|---|
| T1 | release-pr | 不再 no checks |
| T2 | release PR | 创建并 pass |
| T3 | post-merge gate | pass |
| T4 | tag | v0.2.12 = 最终 main |
