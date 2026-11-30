# 发布检查单：领奖页下一关修复

- 版本：v0.2.10（待真机验证后）
- 变更摘要：修复 win 状态与点击判定不一致
- 影响：领奖页交互

## 检查

- [x] `npm test` 12/12
- [ ] iPhone 16 第 9 关真机验证
- [ ] gate -Full
- [ ] 上传测试版

## 回滚

- 还原 `src/main.js` 的 complete/onPointer 改动
