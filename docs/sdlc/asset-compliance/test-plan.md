# 测试计划：素材合规

| ID | 场景 | 期望 |
|---|---|---|
| T1 | 无外部素材 | `asset-check` PASS，0 files |
| T2 | 未登记 `assets/unlisted.png` | FAIL，报 unregistered asset |
| T3 | 删除未登记文件 | 恢复 PASS |
| T4 | gate | 素材合规 required 且 pass |
