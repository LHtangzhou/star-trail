# 测试计划：性能、合规与发布证据自动化

| ID | 场景 | 期望 | 结果 |
|---|---|---|---|
| T1 | 性能预算 | `npm run perf` < 3MB / 200 files | pass（51.6KB/10） |
| T2 | gate 集成 | 性能预算进 gate | pass |
| T3 | DORA | `npm run dora` 生成报告 | pass |
| T4 | 合规文档 | privacy/child/soft-copyright/review | 已生成草案 |
| T5 | 证据 PR | `evidence-pr` 创建 PR 并合并 | 发布后验证 |
| T6 | PR 自动化 | `sdlc pr` 过 sdlc-gate 合并 | pass（#3） |

## 证据

- `artifacts/perf.json`
- `docs/reports/dora-2026-11-30.md`
- `docs/reports/perf-2026-11-30.md`
- `docs/compliance/`

## 已知限制

- FPS/启动是模拟器，不是低端真机；
- DORA 的 lead time/MTTR 标 n/a，不伪造；
- 合规文档是草案，需主体/邮箱/软著材料。
