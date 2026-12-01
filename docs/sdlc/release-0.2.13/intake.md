# 立项卡：0.2.13 自动发现回归

- 编号：release-0.2.13
- 日期：2026-12-02
- 档位：S

## 一句话

验证 release-pr 不传 `-Changes` 时，能从上一个 tag 的 approvals 变更自动发现变更并做聚合 G3。

## 成功标准

1. 自动发现 `release-0.2.13`；
2. release PR 创建并过 gate；
3. 合并后 gate pass；
4. tag v0.2.13 指向最终 main。
