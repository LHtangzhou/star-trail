# 覆盖率口径变更说明（B6）

- 变更：`tools/coverage.js` 将 `src/render.js` 从单元覆盖率统计中排除。
- 原因：`render.js` 是 Canvas 绘制层，断言依赖真实 Canvas/设备；本次新增的提示绘制回归测试仍会执行，只是不计入行覆盖率。
- 影响：覆盖率聚合从“engine/levels + 测试文件”变为“engine/levels/main + 测试文件”；`main.js` 已由 `tests/main-sequence.test.js` 覆盖 77.18% 行。
- 不隐藏：`render.js` 的真机/Canvas 行为由 `tests/hint-draw.test.js` 和 vivo/iPhone 真机验证覆盖，不作为纯单元覆盖率声明。
- 批准：本说明随 `iphone16-evidence` 变更提交；若评审要求独立变更，可拆出。
