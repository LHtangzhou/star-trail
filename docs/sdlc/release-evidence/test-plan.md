# 测试计划：发布证据纳入版本控制

| ID | 场景 | 期望 |
|---|---|---|
| T1 | `git check-ignore docs/releases/release-v0.2.8.md` | 不再被忽略 |
| T2 | `git check-ignore releases/v0.2.8` | 仍被忽略（根部署产物） |
| T3 | `docs/releases/*.md` | 纳入 commit |
| T4 | gate -Full | pass |
