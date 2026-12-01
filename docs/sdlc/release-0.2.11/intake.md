# 立项卡：版本 0.2.11 流程验证

- 编号：release-0.2.11
- 日期：2026-12-01
- 档位：S

## 一句话

用 0.2.11 验证新的 `release-pr`：证据 lint → 聚合 G3 → PR → 合并后 gate → 最终 main 打 tag。

## 修改

- `package.json` → 0.2.11
- `CHANGELOG.md` 增加 0.2.11
- 不改运行时

## 成功标准

1. 本变更 PR 合并；
2. `release-pr 0.2.11` 创建 release PR；
3. 合并后 gate pass；
4. tag `v0.2.11` 指向最终 main；
5. 远端 tag/main 一致。
