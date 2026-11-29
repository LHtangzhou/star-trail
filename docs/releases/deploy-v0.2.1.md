# 部署证据：v0.2.1

- 时间：2026-11-29 22:38:03
- 版本：v0.2.1
- 部署 SHA：c011d1c0a111e1c74479b549c4dbbb5fcd6985fd（c011d1c）
- 变更：rollback-fix
- 部署命令：pwsh -NoProfile -File .\ops\deploy.ps1 -Version 0.2.1
- 部署结果：pass
- 冒烟：pass

## 部署输出
```
上一版已保存：C:\Users\Administrator\Documents\deepseek-harness\default-workspace\star-trail\releases\previous-20261129-223802
已部署 v0.2.1 -> C:\Users\Administrator\Documents\deepseek-harness\default-workspace\star-trail\public
```
## 冒烟输出
```
smoke passed: version=0.2.1 port=7350
```

回滚：`sdlc.cmd rollback -Version <上一版本>`

