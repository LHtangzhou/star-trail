# 发布检查单：领奖页下一关修复

- 版本：v0.2.10（已发布，已上传测试版）
- 变更摘要：修复 win 状态与点击判定不一致
- 影响：领奖页交互

## 检查

- [x] `npm test` 17/17
- [x] iPhone 16 第 11 关截图 + debug toast（由第 10 关点“下一关”进入；证明 next 切换生效）
- [x] iPhone 16 第 9→10 关“下一关”为 tester-confirmed（与第 11 关同一 `next` 路径）
- [x] iPhone 16 “返回选关/返回领奖层”tester-confirmed（无独立截图）
- [x] gate -Full（最终 SHA e029ff5）
- [x] G3 人工批准（By 用户）
- [x] v0.2.10 测试版上传：https://t.zijieimg.com/i4Rjqyuu/
- [x] 证据：`docs/reports/iphone16-2026-12-01.md`、`docs/reports/vivo-hint-2026-12-01.md`、`artifacts/gate-latest.md`

## AC2 接受理由与残余风险

- AC2（返回选关）由用户在 iPhone 16 实机确认通过，未提供独立截图；
- 同一派发/状态迁移已由 `tests/main-sequence.test.js` 覆盖；命中矩形由 `tests/win-hit.test.js` 的同源视口用例覆盖；
- 残余风险：没有 AC2 截图/录屏，后续真机回归补；
- 该风险不阻断已发布的 v0.2.10 测试版，不作为正式上架的唯一证据。

## 回滚

- 还原 `src/main.js` 的 complete/onPointer 改动
- 类型：纯代码；无数据迁移；RTO ≤ 1 分钟（源码级）
