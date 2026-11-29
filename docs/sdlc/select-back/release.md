# 发布检查单：选关返回 v0.2.7

- 版本：0.2.7
- 日期：2026-11-30
- 变更摘要：选关页返回按钮不再被“选关”命中吞掉，返回当前关卡
- 影响范围：选关页导航

## 1. G3 批准

- 批准人：lead（试点代跑）
- 批准 SHA：见 `docs/approvals/select-back.json`
- 决定：☑ 发

## 2. 发布前

- [x] 模拟器 `screen=levels → screen=play`
- [x] `npm test` 10/10
- [x] gate -Full pass

## 3. 回滚分类

- [x] 纯代码，无状态
- 回滚：`git checkout v0.2.6`

## 4. 已知边界

- 真机仍需确认点击手感；逻辑已在模拟器验证。
