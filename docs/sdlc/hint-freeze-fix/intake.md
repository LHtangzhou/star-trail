# 立项卡：修复撤销后提示死机

- 编号：hint-freeze-fix
- 日期：2026-12-01
- 档位：S
- 来源：vivo 低端 Android 真机；第 9 关画到一半 → 撤销 → 提示

## 一句话

低端机提示线使用每帧 `shadowBlur` + 虚线动画，疑似 Canvas 渲染过重/异常导致卡死；改为低成本实线高亮，并给渲染循环加兜底。

## 修改

1. 提示线去掉 `shadowBlur`、`setLineDash`、`Date.now()` 动画，改为半透明粗线 + 实线；
2. `renderer.draw` 包 try/catch，单帧异常不再停掉 `raf`；
3. 新增：
   - 无 `setLineDash` Canvas 的提示绘制测试；
   - 第 9 关走到一半撤销后 `hint()` 仍返回合法边。

## 成功标准

1. `npm test` 14/14；
2. vivo 低端机：第 9 关画一半 → 撤销 → 提示，不再卡死；
3. 提示仍可见。
