# 立项卡：版本 0.2.12 release-pr 回归

- 编号：release-0.2.12
- 日期：2026-12-02
- 档位：S

## 一句话

验证 v0.9.1 的 release-pr 等待逻辑：先等 sdlc-gate 注册，再 watch；完整走 PR→合并后 gate→tag。

## 成功标准

1. release-pr 不再报 no checks；
2. release PR 创建并过 gate；
3. 合并后 gate pass；
4. tag v0.2.12 指向最终 main。
