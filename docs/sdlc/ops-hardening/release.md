# 发布检查单：ops hardening v0.2.9

- 版本：0.2.9
- 日期：2026-11-30
- 变更摘要：性能预算、DORA 基线、合规草案、发布证据一键 PR
- 影响范围：工具/文档/门禁；游戏运行时仅加 PERF 日志

## 1. G3 批准

- 批准人：lead（试点代跑）
- 批准 SHA：见 `docs/approvals/ops-hardening.json`
- 决定：☑ 发

## 2. 发布前

- [x] `npm test` 10/10
- [x] 覆盖率/依赖/SBOM/性能预算全部 pass
- [x] PR 过 `sdlc-gate` 合并
- [x] DORA/性能报告生成
- [x] 合规草案生成
- [ ] 真机低端机性能（仍需）

## 3. 回滚分类

- [x] 纯代码/文档，无状态
- 回滚：`git checkout v0.2.8`

## 4. 已知边界

- 性能是模拟器数据；
- 合规需人工补齐；
- DORA 部分指标 n/a。
