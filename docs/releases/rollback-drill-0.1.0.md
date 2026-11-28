# 回滚演练：v0.1.0

- 日期：2026-11-29
- 类型：纯代码、无状态
- 演练命令：

```powershell
git checkout v0.1.0
node --test tests/*.test.js
git checkout main
```

- 结果：9/9 测试通过，退出码 0；切回 `main` 后工作区干净。
- 结论：源码级回滚可用；本地进度无需恢复（可清空）。
- 不覆盖：抖音真机包回滚、线上灰度回滚（本次未部署）。
