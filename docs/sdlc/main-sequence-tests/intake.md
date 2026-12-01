# 立项卡：主状态序列测试

- 编号：main-sequence-tests
- 日期：2026-12-01
- 档位：S
- 来源：vivo 真机“撤销→提示”死机；reviewer B3/B4

## 一句话

把 `main.js` 的交互状态序列纳入自动测试，并修掉“领奖→返回选关→返回”后 `status='won'` 吞点击的死局。

## 修改

1. `act('undo')` 清掉旧 hint；
2. `act('back')` 在 `game.status==='won'` 时回到 `win` 层；
3. 新增 `tests/main-sequence.test.js`：
   - 第 9 关一半撤销→提示；
   - 领奖页→下一关进入第 10 关；
   - 领奖页→返回选关→返回回到领奖层。

## 成功标准

1. `npm test` 17/17；
2. 覆盖率 ≥ 阈值；
3. 三条状态序列在自动测试中通过。
