# 部署证据：v0.2.0

- 时间：2026-11-29 22:33:59
- 版本：v0.2.0
- 部署 SHA：d824e0f9b974cf968f544ebfccf1affb73bc8cc2（d824e0f）
- 变更：delivery-loop
- 部署命令：pwsh -NoProfile -File .\ops\deploy.ps1 -Version 0.2.0
- 部署结果：pass
- 冒烟：pass

## 部署输出
```
上一版已保存：C:\Users\Administrator\Documents\deepseek-harness\default-workspace\star-trail\releases\previous-20261129-223358
已部署 v0.2.0 -> C:\Users\Administrator\Documents\deepseek-harness\default-workspace\star-trail\public
```
## 冒烟输出
```
smoke passed: version=0.2.0 port=6371
```

回滚：`sdlc.cmd rollback -Version <上一版本>`

