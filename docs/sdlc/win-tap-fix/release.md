# 发布检查单：领奖页下一关修复

- 版本：v0.2.10（待真机验证后）
- 变更摘要：修复 win 状态与点击判定不一致
- 影响：领奖页交互

## 检查

- [x] `npm test` 17/17
- [x] iPhone 16 第 9 关“下一关”截图 + debug toast
- [ ] iPhone 16 “返回选关/返回领奖层”独立截图（当前为 tester-confirmed）
- [ ] gate -Full（最终 SHA）
- [ ] G3 人工批准
- [ ] 上传测试版

## 回滚

- 还原 `src/main.js` 的 complete/onPointer 改动
