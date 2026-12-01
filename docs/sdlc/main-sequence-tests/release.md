# 发布检查单：主状态序列

- 版本：v0.2.10（待真机）
- 变更摘要：main 状态序列测试 + back 死局修复
- 影响：撤销/提示/领奖返回

## 检查

- [x] `npm test` 17/17
- [x] 覆盖率 pass
- [ ] vivo 真机回归
- [ ] gate -Full

## 回滚

- 还原 `src/main.js` 的 undo/back 改动与测试
