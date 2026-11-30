# 立项卡：修复 iOS 领奖页下一关无响应

- 编号：win-tap-fix
- 日期：2026-11-30
- 档位：S
- 来源：iPhone 16 录屏（`docs/reports/ios-freeze-2026-11-30.md`）

## 一句话

领奖层按 `game.status==='won'` 绘制，但点击只认 `ui.screen==='win'`；状态不一致时会出现“领奖页可见、下一关点击被忽略”。

## 修改

1. `complete()` 先切 `ui.screen='win'`，再写进度；
2. 点击判定改为 `ui.screen==='win' || game.status==='won'`；
3. `debug=1` 时显示 tap 坐标/hit 结果 toast，便于复现。

## 成功标准

1. 第 9 关领奖页点“下一关”进入第 10 关；
2. 点“返回选关”进入选关页；
3. `npm test` 12/12；
4. debug 模式下能看到 tap/hit 日志。
