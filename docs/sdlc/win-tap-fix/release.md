# 发布检查单：领奖页下一关修复

- 版本：v0.2.10（待真机验证后）
- 变更摘要：修复 win 状态与点击判定不一致
- 影响：领奖页交互

## 检查

- [x] `npm test` 17/17
- [x] iPhone 16 第 9 关“下一关”截图 + debug toast
- [x] iPhone 16 “返回选关/返回领奖层”tester-confirmed（无独立截图）
- [x] gate -Full（最终 SHA e029ff5）
- [x] G3 人工批准（By 用户）
- [x] v0.2.10 测试版上传：https://t.zijieimg.com/i4Rjqyuu/

## 回滚

- 还原 `src/main.js` 的 complete/onPointer 改动
