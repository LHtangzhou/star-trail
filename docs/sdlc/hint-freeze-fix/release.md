# 发布检查单：撤销后提示

- 版本：v0.2.10（待真机）
- 变更摘要：提示线低端安全化 + 渲染循环兜底
- 影响：提示渲染、渲染异常处理

## 检查

- [x] `npm test` 14/14
- [ ] vivo 低端机真机验证
- [ ] gate -Full
- [ ] 上传测试版

## 回滚

- 还原 `src/render.js` 提示块与 `src/main.js` loop try/catch
