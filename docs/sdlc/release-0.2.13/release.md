# 发布检查单：0.2.13 自动发现

- 版本：v0.2.13（流程验证）
- 变更摘要：release-pr 自动发现变更
- 影响：文档/版本元数据

## 检查

- [x] `npm test` 17/17
- [x] 证据路径：`docs/reports/iphone16-2026-12-01.md`、`artifacts/gate-latest.md`
- [x] gate -Full
- [x] G3
- [x] release-pr（流程验证，不上传/不部署）

## 流程验证说明

- 本版本用于验证 release-pr 自动发现；不上传测试版、不部署。
- G3 已批准；release-pr 将创建发布 PR 并在合并后 gate/tag。

