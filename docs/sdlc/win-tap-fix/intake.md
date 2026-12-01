# 立项卡：修复 iOS 领奖页下一关无响应

- 编号：win-tap-fix
- 日期：2026-11-30
- 档位：S
- 来源：iPhone 16 录屏（`docs/reports/ios-freeze-2026-11-30.md`）

## 一句话

领奖层按 `game.status==='won'` 绘制，但点击只认 `ui.screen==='win'`；状态不一致时会出现“领奖页可见、下一关点击被忽略”。

**根因状态：未确认。** 本变更定位为“防御性兜底 + debug 埋点”，不宣称已证明 12.3s 静止的根因；`setItem` 内部吞异常，原“存盘抛错”假设不可达。

## 修改

1. `complete()` 先切 `ui.screen='win'`，再写进度；
2. 点击判定改为 `ui.screen==='win' || game.status==='won'`；
3. `act('back')` 在 `status==='won'` 时回到 `win`，避免返回选关后死局；
4. `undo` 清旧 hint；
5. `debug=1` 时显示 tap 坐标/hit 结果 toast。

## 成功标准

1. 第 9 关领奖页点“下一关”进入第 10 关；
2. 点“返回选关”进入选关页，返回后回到领奖层；
3. `npm test` 17/17；
4. debug 模式下能看到 tap/hit 日志。
